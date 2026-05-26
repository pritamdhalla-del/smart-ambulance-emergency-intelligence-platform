export function classifyVital(key, value) {
  const rules = {
    heartRate: value > 130 || value < 50 ? "critical" : value > 110 ? "warning" : "stable",
    systolic: value < 90 ? "critical" : value < 100 ? "warning" : "stable",
    spo2: value < 90 ? "critical" : value < 94 ? "warning" : "stable",
    respiration: value > 30 || value < 8 ? "critical" : value > 22 ? "warning" : "stable",
    temperature: value >= 39 || value < 35.5 ? "critical" : value >= 38 ? "warning" : "stable"
  };
  return rules[key] || "stable";
}

export function buildAlerts(vitals) {
  const alerts = [];
  if (vitals.spo2 < 90) alerts.push("Critical hypoxia: escalate oxygen/airway assessment.");
  if (vitals.systolic < 90) alerts.push("Hypotension detected: shock protocol review needed.");
  if (vitals.heartRate > 125) alerts.push("Tachycardia: continuous ECG and perfusion checks.");
  if (vitals.respiration > 30) alerts.push("Respiratory distress: prepare ventilation support.");
  if (vitals.temperature >= 38) alerts.push("Fever present: consider sepsis screen.");
  return alerts.length ? alerts : ["Vitals currently within monitored transport thresholds."];
}
