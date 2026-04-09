import Map "mo:core/Map";
import Types "types/weather-aircraft";
import WeatherAircraftApi "mixins/weather-aircraft-api";

actor {
  let weatherCache = Map.empty<Text, Types.WeatherCache>();

  include WeatherAircraftApi(weatherCache);
};
