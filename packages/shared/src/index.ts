export interface IncidentSummary {
  id: string;
  title: string;
}

export function firstIncident(incidents: IncidentSummary[]): IncidentSummary | undefined {
  return incidents[0];
}
