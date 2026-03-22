export interface APIEndpoint {
  id: string;
  name: string;
  status: 'safe' | 'risk' | 'zombie';
  calls: number;
  lastActive: string;
}

export interface Vulnerability {
  id: string;
  apiName: string;
  type: string;
  severity: 'high' | 'critical' | 'medium';
  description: string;
}

export interface AgentStatus {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'scanning' | 'idle';
  activity: string;
}

export const mockAPIs: APIEndpoint[] = [
  { id: 'api-1', name: '/api/v1/auth/login', status: 'safe', calls: 14500, lastActive: '2s ago' },
  { id: 'api-2', name: '/api/v1/user/profile', status: 'risk', calls: 3200, lastActive: '1m ago' },
  { id: 'api-3', name: '/api/internal/legacy_payment', status: 'zombie', calls: 45, lastActive: '412d ago' },
  { id: 'api-4', name: '/api/v2/data/export', status: 'safe', calls: 890, lastActive: '5m ago' },
  { id: 'api-5', name: '/dev/test_endpoint_xyz', status: 'zombie', calls: 12, lastActive: '89d ago' },
];

export const mockVulnerabilities: Vulnerability[] = [
  { id: 'vuln-1', apiName: '/api/internal/legacy_payment', type: 'SQL Injection', severity: 'critical', description: 'Unsanitized input in legacy payment gateway.' },
  { id: 'vuln-2', apiName: '/dev/test_endpoint_xyz', type: 'Auth Bypass', severity: 'high', description: 'Endpoint lacks authentication middleware.' },
  { id: 'vuln-3', apiName: '/api/v1/user/profile', type: 'Data Leak', severity: 'medium', description: 'Excessive PII returned in response.' },
];

export const mockAgents: AgentStatus[] = [
  { id: 'agent-1', name: 'Sentinel-X', role: 'Detection', status: 'active', activity: 'Monitoring 1,432 live endpoints' },
  { id: 'agent-2', name: 'Hunter-ZAP', role: 'Attack Sim', status: 'scanning', activity: 'Injecting payloads into /dev/*' },
  { id: 'agent-3', name: 'PhantomTrap', role: 'Honeypot', status: 'active', activity: '3 unauthorized access attempts blocked' },
  { id: 'agent-4', name: 'Oracle-X', role: 'Prediction', status: 'idle', activity: 'Analyzing last 24h traffic patterns' },
];

export const activityData = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i}:00`,
  safeCount: Math.floor(Math.random() * 5000) + 10000,
  riskCount: Math.floor(Math.random() * 500) + 100,
  zombieTraffic: Math.floor(Math.random() * 50),
}));
