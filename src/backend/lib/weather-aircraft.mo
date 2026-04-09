import Types "../types/weather-aircraft";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Float "mo:core/Float";
import Int "mo:core/Int";

module {
  // ── Cache TTL ─────────────────────────────────────────────────────────────
  /// 5-minute cache TTL in nanoseconds (300_000_000_000 ns)
  public let WEATHER_CACHE_TTL_NS : Int = 300_000_000_000;

  // ── Helpers ───────────────────────────────────────────────────────────────

  /// Format a Float to Text with 4 decimal places for URL building.
  func floatToText(f : Float) : Text {
    let scaled : Int = (f * 10000.0).toInt();
    let absScaled : Nat = Int.abs(scaled);
    let intPart : Nat = absScaled / 10000;
    let fracPart : Nat = absScaled % 10000;
    let sign = if (f < 0.0) "-" else "";
    let fracStr = if (fracPart < 10) {
      "000" # fracPart.toText()
    } else if (fracPart < 100) {
      "00" # fracPart.toText()
    } else if (fracPart < 1000) {
      "0" # fracPart.toText()
    } else {
      fracPart.toText()
    };
    sign # intPart.toText() # "." # fracStr
  };

  // ── Weather ───────────────────────────────────────────────────────────────

  /// Build the OpenMeteo API URL for a given coordinate.
  public func buildWeatherUrl(lat : Float, lon : Float) : Text {
    "https://api.open-meteo.com/v1/forecast?latitude=" # floatToText(lat)
    # "&longitude=" # floatToText(lon)
    # "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure"
    # "&wind_speed_unit=ms"
  };

  /// Return a cached WeatherData entry if still valid, else null.
  public func getCachedWeather(
    cache : Map.Map<Text, Types.WeatherCache>,
    cacheKey : Text,
  ) : ?Types.WeatherData {
    switch (cache.get(cacheKey)) {
      case null { null };
      case (?entry) {
        let now = Time.now();
        if (now < entry.expiresAt) {
          ?entry.data
        } else {
          null
        }
      };
    }
  };

  /// Store a WeatherData entry in the cache with an expiry timestamp.
  public func putWeatherCache(
    cache : Map.Map<Text, Types.WeatherCache>,
    cacheKey : Text,
    data : Types.WeatherData,
  ) {
    let expiresAt : Int = Time.now() + WEATHER_CACHE_TTL_NS;
    cache.add(cacheKey, { data; expiresAt });
  };

  /// Derive a stable cache key from coordinates rounded to ~1 km precision.
  /// Truncates lat/lon to 2 decimal places (~1.1 km grid).
  public func weatherCacheKey(lat : Float, lon : Float) : Text {
    let latRounded : Int = (lat * 100.0).toInt();
    let lonRounded : Int = (lon * 100.0).toInt();
    latRounded.toText() # ":" # lonRounded.toText()
  };

  // ── Aircraft ─────────────────────────────────────────────────────────────

  /// Build the adsb.lol API URL. Radius is in km; API wants nautical miles.
  /// Conversion: nm = km * 0.539957  (minimum 1 nm)
  public func buildAircraftUrl(lat : Float, lon : Float, radiusKm : Nat) : Text {
    let radiusNm : Int = (radiusKm.toInt().toFloat() * 0.539957).toInt();
    let distText = if (radiusNm < 1) { "1" } else { radiusNm.toText() };
    "https://api.adsb.lol/v2/lat/" # floatToText(lat)
    # "/lon/" # floatToText(lon)
    # "/dist/" # distText
  };

  // ── Location Context ─────────────────────────────────────────────────────

  /// Haversine distance in km between two lat/lon points.
  func haversineKm(lat1 : Float, lon1 : Float, lat2 : Float, lon2 : Float) : Float {
    let r : Float = 6371.0;
    let pi : Float = 3.14159265358979;
    let toRad = func(deg : Float) : Float { deg * pi / 180.0 };
    let dLat = toRad(lat2 - lat1);
    let dLon = toRad(lon2 - lon1);
    let sinDLat = Float.sin(dLat / 2.0);
    let sinDLon = Float.sin(dLon / 2.0);
    let a = sinDLat * sinDLat
      + Float.cos(toRad(lat1)) * Float.cos(toRad(lat2))
      * sinDLon * sinDLon;
    let c = 2.0 * Float.arctan2(Float.sqrt(a), Float.sqrt(1.0 - a));
    r * c
  };

  /// Return a JSON string listing nearby Kenya mountains/landmarks for coords.
  /// Only includes landmarks within 200 km. Hardcoded — no external API call.
  public func nearbyLandmarksJson(lat : Float, lon : Float) : Text {
    // (name, lat, lon, elevationM)
    let landmarks : [(Text, Float, Float, Float)] = [
      ("Mount Kenya",      -0.1521,  37.3084, 5199.0),
      ("Mount Longonot",   -0.9149,  36.4571, 2776.0),
      ("Mount Elgon",       1.1368,  34.5590, 4321.0),
      ("Aberdare Range",   -0.4000,  36.7000, 4001.0),
      ("Ol Doinyo Lengai", -2.7619,  35.9147, 2962.0),
      ("Kilimanjaro",      -3.0674,  37.3556, 5895.0),
      ("Suswa Volcano",    -1.1766,  36.3534, 2357.0),
    ];

    let maxRadiusKm : Float = 200.0;
    var entries : Text = "";
    var first = true;

    for ((name, mlat, mlon, elevation) in landmarks.vals()) {
      let dist = haversineKm(lat, lon, mlat, mlon);
      if (dist <= maxRadiusKm) {
        let comma = if (first) { first := false; "" } else { "," };
        let distInt : Int = dist.toInt();
        let elevInt : Int = elevation.toInt();
        entries #= comma
          # "{\"name\":\"" # name # "\""
          # ",\"distanceKm\":" # distInt.toText()
          # ",\"elevationM\":" # elevInt.toText()
          # ",\"lat\":" # floatToText(mlat)
          # ",\"lon\":" # floatToText(mlon)
          # "}"
      }
    };

    "[" # entries # "]"
  };
};
