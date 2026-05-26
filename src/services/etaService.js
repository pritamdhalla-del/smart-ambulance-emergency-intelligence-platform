export function estimateEtaMinutes(distanceKm, speedKph = 44) {
  return Math.max(3, Math.round(distanceKm / speedKph * 60));
}

export function nearestReadyHospital(hospitals) {
  const ready = hospitals.filter((hospital) => hospital.status === "Ready");
  return [...(ready.length ? ready : hospitals)].sort((a, b) => a.etaMinutes - b.etaMinutes)[0];
}

export function routeSimulation(ambulance, hospital) {
  return {
    origin: ambulance.gps,
    destination: hospital.name,
    etaMinutes: hospital.etaMinutes,
    distanceKm: hospital.distanceKm,
    confidence: hospital.status === "Ready" ? "High" : "Medium"
  };
}
