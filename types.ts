
export interface AnalyzedObject {
  name: string;
  description: string;
  type: 'obstacle' | 'interactive' | 'pathway' | 'person' | 'other';
}

export interface AnalysisResponse {
  description: string;
  objects: AnalyzedObject[];
}

export interface AccessibilityTag {
  id: number;
  text: string;
  position: { x: number; y: number };
  type: 'info' | 'warning' | 'sound';
}

export interface DashboardData {
  name: string;
  count: number;
}
