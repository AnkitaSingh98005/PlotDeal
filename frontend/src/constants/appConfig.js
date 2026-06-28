import { Platform } from 'react-native';

// Real phone + Expo Go: set your PC's Wi-Fi IP here (run `ipconfig` → IPv4)
// Example: '192.168.1.5'. Leave null for emulator/simulator.
export const PHONE_API_HOST = null;

function getApiHost() {
  if (PHONE_API_HOST) return PHONE_API_HOST;
  return Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
}

export const API_BASE_URL = `http://${getApiHost()}:5000/api`;

export const APP_NAME = 'PlotDeal';
export const APP_TAGLINE = 'Find Your Perfect Plot';

export const PROPERTY_TYPES = [
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Agricultural', value: 'agricultural' },
  { label: 'Industrial', value: 'industrial' },
];

export const FACING_OPTIONS = [
  { label: 'North', value: 'north' },
  { label: 'South', value: 'south' },
  { label: 'East', value: 'east' },
  { label: 'West', value: 'west' },
  { label: 'North-East', value: 'north-east' },
  { label: 'North-West', value: 'north-west' },
  { label: 'South-East', value: 'south-east' },
  { label: 'South-West', value: 'south-west' },
];

export const SIZE_UNITS = [
  { label: 'Sq. Yards', value: 'sqyd' },
  { label: 'Sq. Feet', value: 'sqft' },
  { label: 'Acre', value: 'acre' },
  { label: 'Bigha', value: 'bigha' },
];
