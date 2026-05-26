import { buildAlerts } from "../telemetry/alerts.js";

export function generateEmergencySummary({ emergency, vitals, ambulance, hospital, workflow }) {
  const bp = `${vitals.systolic}/${vitals.diastolic}`;
  const alerts = buildAlerts(vitals).slice(0, 2).join(" ");
  return `${emergency.patient} with ${emergency.type.toLowerCase()}, BP ${bp}, HR ${vitals.heartRate}, SpO2 ${vitals.spo2}%, RR ${vitals.respiration}, temp ${vitals.temperature}C. Suspected ${workflow.triage}; ${alerts} ETA ${ambulance.etaMinutes} mins to ${hospital.name}.`;
}

export function buildHandoffPayload({ emergency, vitals, ambulance, hospital, workflow, summary }) {
  return {
    sessionId: emergency.id,
    ambulanceId: ambulance.id,
    emergencyType: emergency.type,
    severity: workflow.severityBias,
    triage: workflow.triage,
    etaMinutes: ambulance.etaMinutes,
    destinationHospital: hospital.name,
    vitalsSnapshot: {
      heartRate: vitals.heartRate,
      bloodPressure: `${vitals.systolic}/${vitals.diastolic}`,
      spo2: vitals.spo2,
      respiration: vitals.respiration,
      temperature: vitals.temperature
    },
    summary,
    timestamp: new Date().toISOString()
  };
}
