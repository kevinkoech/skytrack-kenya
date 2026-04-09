import CommonTypes "common";

module {
  public type Timestamp = CommonTypes.Timestamp;
  public type Coords = CommonTypes.Coords;

  // ── Weather ──────────────────────────────────────────────────────────────

  /// Current weather snapshot returned to the frontend (JSON raw text)
  public type WeatherData = {
    /// Raw JSON string from external weather API
    rawJson : Text;
    /// Coordinates used for this fetch
    coords : Coords;
    /// Time the data was fetched (nanoseconds)
    fetchedAt : Timestamp;
  };

  /// Cached weather entry stored in the backend
  public type WeatherCache = {
    data : WeatherData;
    expiresAt : Timestamp;
  };

  // ── Aircraft ─────────────────────────────────────────────────────────────

  /// Raw aircraft data returned to frontend (JSON string from OpenSky/ADS-B)
  public type AircraftData = {
    /// Raw JSON string from external aircraft API
    rawJson : Text;
    /// Center coordinates used for the search
    coords : Coords;
    /// Search radius in km
    radiusKm : Nat;
    /// Time of fetch
    fetchedAt : Timestamp;
  };

  // ── Location Context ─────────────────────────────────────────────────────

  /// Terrain/landmark context for a given coordinate (Kenya region)
  public type LocationContext = {
    coords : Coords;
    /// Raw JSON string describing nearby mountains/landmarks
    landmarksJson : Text;
  };
};
