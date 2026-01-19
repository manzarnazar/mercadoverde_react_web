import MainApi from "../../MainApi";

export const GoogleApi = {
  placeApiAutocomplete: (search) => {
    if (search && search !== "") {
      return MainApi.get(
        `/api/v1/config/place-api-autocomplete?search_text=${search}`
      );
    }
  },
  placeApiDetails: (placeId) => {
    return MainApi.get(`/api/v1/config/place-api-details?placeid=${placeId}`);
  },
  getZoneId: (location) => {
    if (!location || !location.lat || !location.lng) {
      throw new Error("Location with lat and lng must be provided");
    }
    return MainApi.get(
      `/api/v1/config/get-zone-id?lat=${location.lat}&lng=${location.lng}`
    );
  },
  distanceApi: (origin, destination) => {
    if(!origin || !destination) {
      throw new Error("Origin and destination must be provided");
    }
    const originLat = origin.latitude;
    const originLng = origin.longitude;
    const destLat = destination.lat || destination?.latitude;
    const destLng = destination.lng || destination?.longitude;
    
    if(!originLat || !originLng) {
      throw new Error("Origin must have latitude and longitude");
    }
    if(!destLat || !destLng) {
      throw new Error("Destination must have latitude and longitude");
    }
    
    return MainApi.get(
      `/api/v1/config/distance-api?origin_lat=${originLat}&origin_lng=${originLng}&destination_lat=${destLat}&destination_lng=${destLng}&mode=WALK`
    );
  },
  geoCodeApi: (location) => {
    return MainApi.get(
      `/api/v1/config/geocode-api?lat=${location.lat}&lng=${location.lng}`
    );
  },
};
