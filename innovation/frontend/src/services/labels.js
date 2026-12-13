// STATS19 severity codes. Unknown values are shown as they are stored.
const SEV = { 1: 'Fatal', 2: 'Serious', 3: 'Slight' };
export const sevLabel = (v) => SEV[v] ?? String(v);
export const sevColor = (v) => ({ 1: '#b3261e', 2: '#e9a800', 3: '#3c8d6e' }[v] ?? '#5b6b73');
export const nice = (col) => col.replace(/_/g, ' ').toLowerCase();
