import {API_URL, getJson} from '../../shared/api/httpClient';
// Contract: GET /api/audit -> [{time, who, action, change}], newest first
export async function fetchAudit(bridge) {
  if (API_URL) return getJson('/api/audit');
  return bridge.read('S.audit').map(([time, who, action, change]) => ({time, who, action, change}));
}
