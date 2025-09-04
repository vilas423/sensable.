
import { AccessibilityTag, DashboardData } from './types';

export const SAMPLE_IMAGE_URL = 'https://picsum.photos/id/1018/1000/600';

export const SAMPLE_TAGS: AccessibilityTag[] = [
  { id: 1, text: 'Uneven Pavement', position: { x: 55, y: 85 }, type: 'warning' },
  { id: 2, text: 'Trail Entrance', position: { x: 70, y: 60 }, type: 'info' },
  { id: 3, text: 'Sound of running water', position: { x: 20, y: 70 }, type: 'sound' },
];

export const SAMPLE_DASHBOARD_DATA: DashboardData[] = [
    { name: 'Obstacles', count: 42 },
    { name: 'Uneven Surfaces', count: 28 },
    { name: 'Loud Noises', count: 15 },
    { name: 'Poor Lighting', count: 22 },
    { name: 'Helpful Info', count: 56 },
];
