import Types "../types/weather-aircraft";
import Lib "../lib/weather-aircraft";
import Map "mo:core/Map";
import Time "mo:core/Time";
import OutCall "mo:caffeineai-http-outcalls/outcall";

/// Public API mixin for weather, aircraft tracking, and location context.
/// State (cache) is injected from main.mo.
mixin (weatherCache : Map.Map<Text, Types.WeatherCache>) {

  // ── HTTP transform (required by IC for outcalls) ──────────────────────────

  public query func transform(
    input : OutCall.TransformationInput
  ) : async OutCall.TransformationOutput {
    OutCall.transform(input)
  };

  // ── Weather ───────────────────────────────────────────────────────────────

  /// Fetch current weather for the given coordinates.
  /// Returns raw JSON string from OpenMeteo; caches result for 5 minutes.
  public shared func getWeather(lat : Float, lon : Float) : async Types.WeatherData {
    let cacheKey = Lib.weatherCacheKey(lat, lon);
    switch (Lib.getCachedWeather(weatherCache, cacheKey)) {
      case (?cached) { cached };
      case null {
        let url = Lib.buildWeatherUrl(lat, lon);
        let rawJson = await OutCall.httpGetRequest(url, [], transform);
        let now = Time.now();
        let data : Types.WeatherData = {
          rawJson;
          coords = { lat; lon };
          fetchedAt = now;
        };
        Lib.putWeatherCache(weatherCache, cacheKey, data);
        data
      };
    }
  };

  // ── Aircraft ─────────────────────────────────────────────────────────────

  /// Fetch aircraft within `radiusKm` of the given coordinates.
  /// Returns raw JSON string from adsb.lol.
  /// Uses 50 km radius if 0 is passed.
  public shared func getAircraft(lat : Float, lon : Float, radiusKm : Nat) : async Types.AircraftData {
    let r = if (radiusKm == 0) { 50 } else { radiusKm };
    let url = Lib.buildAircraftUrl(lat, lon, r);
    let rawJson = await OutCall.httpGetRequest(url, [], transform);
    {
      rawJson;
      coords = { lat; lon };
      radiusKm = r;
      fetchedAt = Time.now();
    }
  };

  // ── Location Context ─────────────────────────────────────────────────────

  /// Return terrain/landmark context for the given coordinates (Kenya region).
  public query func getLocationContext(lat : Float, lon : Float) : async Types.LocationContext {
    {
      coords = { lat; lon };
      landmarksJson = Lib.nearbyLandmarksJson(lat, lon);
    }
  };
};
