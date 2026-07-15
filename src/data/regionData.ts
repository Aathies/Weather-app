export interface RegionClimateInfo {
  center: [number, number]; // lat, lon
  zoom: number;
  climateZone: string;
  avgAnnualTemp: string;
  rainSeason: string;
  season: string;
}

export const REGION_INFO: Record<string, RegionClimateInfo> = {
  // Major Indian States
  'Tamil Nadu': { center: [11.1271, 78.6569], zoom: 7, climateZone: 'Tropical Dry Sub-humid', avgAnnualTemp: '28°C', rainSeason: 'Oct–Dec', season: 'Summer' },
  'Kerala': { center: [10.8505, 76.2711], zoom: 7, climateZone: 'Tropical Wet Monsoon', avgAnnualTemp: '27°C', rainSeason: 'Jun–Sep', season: 'Pre-monsoon' },
  'Maharashtra': { center: [19.7515, 75.7139], zoom: 6, climateZone: 'Tropical Wet & Dry', avgAnnualTemp: '26°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'Karnataka': { center: [15.3173, 75.7139], zoom: 6.5, climateZone: 'Tropical Semi-arid', avgAnnualTemp: '25°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'Delhi': { center: [28.7041, 77.1025], zoom: 10, climateZone: 'Overlap Humid Subtropical', avgAnnualTemp: '25°C', rainSeason: 'Jul–Sep', season: 'Monsoon' },
  'Gujarat': { center: [22.2587, 71.1924], zoom: 7, climateZone: 'Semi-arid / Arid', avgAnnualTemp: '27°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'Rajasthan': { center: [27.0238, 74.2179], zoom: 6.5, climateZone: 'Hot Desert / Arid', avgAnnualTemp: '26°C', rainSeason: 'Jul–Sep', season: 'Dry Summer' },
  'West Bengal': { center: [22.9868, 87.855], zoom: 7, climateZone: 'Tropical Wet-Dry / Subtropical', avgAnnualTemp: '26°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'Uttar Pradesh': { center: [26.8467, 80.9462], zoom: 6.5, climateZone: 'Humid Subtropical', avgAnnualTemp: '25°C', rainSeason: 'Jun–Sep', season: 'Monsoon' },
  'Madhya Pradesh': { center: [22.9734, 78.6569], zoom: 6.5, climateZone: 'Sub-tropical Dry Sub-humid', avgAnnualTemp: '25°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'Jammu and Kashmir': { center: [33.7782, 76.5762], zoom: 7, climateZone: 'Alpine / Continental', avgAnnualTemp: '13°C', rainSeason: 'Mar–May', season: 'Spring' },
  'Goa': { center: [15.2993, 74.124], zoom: 10, climateZone: 'Tropical Maritime Monsoon', avgAnnualTemp: '27°C', rainSeason: 'Jun–Sep', season: 'Monsoon' },

  // Countries
  'India': { center: [20.5937, 78.9629], zoom: 5, climateZone: 'Tropical Monsoon / Varied', avgAnnualTemp: '24°C', rainSeason: 'Jun–Sep', season: 'Summer' },
  'United Kingdom': { center: [55.3781, -3.436], zoom: 5.5, climateZone: 'Temperate Maritime', avgAnnualTemp: '9°C', rainSeason: 'Oct–Jan', season: 'Summer' },
  'United States': { center: [37.0902, -95.7129], zoom: 4, climateZone: 'Continental / Subtropical', avgAnnualTemp: '12°C', rainSeason: 'Varies', season: 'Summer' },
  'Japan': { center: [36.2048, 138.2529], zoom: 5.5, climateZone: 'Temperate Maritime', avgAnnualTemp: '11°C', rainSeason: 'Jun–Jul', season: 'Summer' },
  'Australia': { center: [-25.2744, 133.7751], zoom: 4, climateZone: 'Arid / Semi-arid / Tropical', avgAnnualTemp: '21°C', rainSeason: 'Nov–Mar', season: 'Winter' },
  'South Africa': { center: [-30.5595, 22.9375], zoom: 5.5, climateZone: 'Subtropical / Semi-arid', avgAnnualTemp: '17°C', rainSeason: 'Nov–Mar', season: 'Winter' },
  'Brazil': { center: [-14.235, -51.9253], zoom: 4.5, climateZone: 'Tropical / Equatorial', avgAnnualTemp: '25°C', rainSeason: 'Nov–Mar', season: 'Wet Season' },
  'Egypt': { center: [26.8206, 30.8025], zoom: 5.5, climateZone: 'Hot Desert', avgAnnualTemp: '22°C', rainSeason: 'Dec–Jan', season: 'Hot Summer' },
};
