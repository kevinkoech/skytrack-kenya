module {
  /// Unix timestamp in nanoseconds (from Time.now())
  public type Timestamp = Int;

  /// Geographic coordinates
  public type Coords = {
    lat : Float;
    lon : Float;
  };
};
