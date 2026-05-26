export const ambulanceProfile = {
  id: "AMB-AIR-07",
  unitType: "Air Ambulance",
  crew: ["Paramedic Lead", "Flight Nurse", "Pilot"],
  gps: { lat: 28.6139, lng: 77.209, status: "LOCKED" },
  connection: "ONLINE",
  emergencyLevel: "RED",
  etaMinutes: 12
};

export const activeEmergencies = [
  {
    id: "EMR-2401",
    type: "Chest Pain",
    patient: "65M",
    location: "NH-48, sector 22",
    severity: "Critical",
    startedAt: new Date(Date.now() - 9 * 60 * 1000).toISOString()
  },
  {
    id: "EMR-2398",
    type: "Trauma",
    patient: "32F",
    location: "Airport access road",
    severity: "High",
    startedAt: new Date(Date.now() - 34 * 60 * 1000).toISOString()
  },
  {
    id: "EMR-2392",
    type: "Stroke",
    patient: "71F",
    location: "Civil lines",
    severity: "Medium",
    startedAt: new Date(Date.now() - 51 * 60 * 1000).toISOString()
  }
];

export const hospitals = [
  {
    id: "HSP-01",
    name: "Metro Heart & Trauma ER",
    capability: ["Cath Lab", "Trauma Bay", "ICU"],
    distanceKm: 8.4,
    status: "Ready",
    etaMinutes: 12
  },
  {
    id: "HSP-02",
    name: "City Neuro Emergency",
    capability: ["Stroke Unit", "CT", "Neuro ICU"],
    distanceKm: 13.2,
    status: "Busy",
    etaMinutes: 19
  },
  {
    id: "HSP-03",
    name: "Regional Critical Care",
    capability: ["ICU", "Sepsis Team", "Ventilator"],
    distanceKm: 17.8,
    status: "Ready",
    etaMinutes: 24
  }
];

export const emergencyTimeline = [
  { time: "-09m", label: "Dispatch accepted", tone: "info" },
  { time: "-07m", label: "Patient contact established", tone: "info" },
  { time: "-05m", label: "Oxygen support started", tone: "warning" },
  { time: "-02m", label: "12-lead ECG requested", tone: "critical" }
];
