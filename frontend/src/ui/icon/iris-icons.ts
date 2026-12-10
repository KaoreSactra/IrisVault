import { createLucideIcon } from 'lucide-react';

/** Moonlight versions of a few lucide icons; same grid and props. */

const sparkle = (cx: number, cy: number, r: number) => {
  const k = r * 0.22;
  return `M${cx} ${cy - r}L${cx + k} ${cy - k}L${cx + r} ${cy}L${cx + k} ${cy + k}L${cx} ${cy + r}L${cx - k} ${cy + k}L${cx - r} ${cy}L${cx - k} ${cy - k}Z`;
};

export const SaveIcon = createLucideIcon('iris-save', [
  [ 'path', { d: 'M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z', key: 'body' } ],
  [ 'path', { d: 'M8 3v6h7V3', key: 'slot' } ],
  [ 'path', { d: sparkle(11, 15, 3.4), key: 'star' } ],
]);

export const SettingsIcon = createLucideIcon('iris-settings', [
  [ 'circle', { cx: '12', cy: '12', r: '3', key: 'core' } ],
  [ 'ellipse', { cx: '12', cy: '12', rx: '10', ry: '5.5', transform: 'rotate(-30 12 12)', key: 'orbit' } ],
  [ 'path', { d: sparkle(19, 5, 2.8), key: 'star' } ],
]);

export const CalendarSyncIcon = createLucideIcon('iris-sync', [
  [ 'path', { d: 'M5 9a7.5 7.5 0 0 1 12-3l2 2M19 4v4h-4M19 15a7.5 7.5 0 0 1-12 3l-2-2M5 20v-4h4', key: 'arrows' } ],
  [ 'path', { d: sparkle(12, 12, 3.2), key: 'star' } ],
]);

export const StarIcon = createLucideIcon('iris-star', [
  [ 'path', { d: sparkle(12, 12, 10), key: 'star' } ],
]);

export const DexIcon = createLucideIcon('iris-dex', [
  [ 'circle', { cx: '12', cy: '12', r: '9', key: 'ring' } ],
  [ 'path', { d: 'M3 12h5.5M15.5 12H21', key: 'line' } ],
  [ 'circle', { cx: '12', cy: '12', r: '3.5', key: 'core' } ],
]);
