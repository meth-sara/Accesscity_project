
export type HazardType = 'Stairs' | 'Hole' | 'No Ramp' | 'Blocked' | 'Pothole';

export interface HazardMarker {
  id: string;
  lat: number;
  lng: number;
  type: HazardType;
  timestamp: number;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  voiceFeedback: boolean;
  fontSize: 'standard' | 'large' | 'extra-large';
}
