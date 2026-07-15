export interface CityMarker {
  name: string;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

export const CITY_MARKERS: CityMarker[] = [
  // Global Metros
  { name: 'London', lat: 51.5074, lon: -0.1278, country: 'GB' },
  { name: 'New York', lat: 40.7128, lon: -74.006, country: 'US', state: 'New York' },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, country: 'JP' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, country: 'AU' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, country: 'FR' },
  { name: 'Cairo', lat: 30.0444, lon: 31.2357, country: 'EG' },
  { name: 'Moscow', lat: 55.7558, lon: 37.6173, country: 'RU' },
  { name: 'Cape Town', lat: -33.9249, lon: 18.4241, country: 'ZA' },
  { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729, country: 'BR' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, country: 'AE' },
  
  // Indian State Capitals / Key Cities
  { name: 'Chennai', lat: 13.0827, lon: 80.2707, country: 'IN', state: 'Tamil Nadu' },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777, country: 'IN', state: 'Maharashtra' },
  { name: 'New Delhi', lat: 28.6139, lon: 77.209, country: 'IN', state: 'Delhi' },
  { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, country: 'IN', state: 'Karnataka' },
  { name: 'Hyderabad', lat: 17.385, lon: 78.4867, country: 'IN', state: 'Telangana' },
  { name: 'Kolkata', lat: 22.5726, lon: 88.3639, country: 'IN', state: 'West Bengal' },
  { name: 'Kochi', lat: 9.9312, lon: 76.2673, country: 'IN', state: 'Kerala' },
  { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714, country: 'IN', state: 'Gujarat' },
  { name: 'Lucknow', lat: 26.8467, lon: 80.9462, country: 'IN', state: 'Uttar Pradesh' },
  { name: 'Jaipur', lat: 26.9124, lon: 75.7873, country: 'IN', state: 'Rajasthan' },
  { name: 'Bhopal', lat: 23.2599, lon: 77.4126, country: 'IN', state: 'Madhya Pradesh' },
  { name: 'Patna', lat: 25.5941, lon: 85.1376, country: 'IN', state: 'Bihar' },
  { name: 'Guwahati', lat: 26.1158, lon: 91.7086, country: 'IN', state: 'Assam' },
  { name: 'Srinagar', lat: 34.0837, lon: 74.7973, country: 'IN', state: 'Jammu and Kashmir' },
  { name: 'Panaji', lat: 15.4909, lon: 73.8278, country: 'IN', state: 'Goa' },
  { name: 'Bhubaneswar', lat: 20.304, lon: 85.8189, country: 'IN', state: 'Odisha' },
  { name: 'Ranchi', lat: 23.3441, lon: 85.3096, country: 'IN', state: 'Jharkhand' },
  { name: 'Dehradun', lat: 30.3165, lon: 78.0322, country: 'IN', state: 'Uttarakhand' },
  { name: 'Shimla', lat: 31.1048, lon: 77.1734, country: 'IN', state: 'Himachal Pradesh' },
  { name: 'Chandigarh', lat: 30.7333, lon: 76.7794, country: 'IN', state: 'Punjab' },
];
