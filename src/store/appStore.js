import { ambulanceProfile, activeEmergencies, emergencyTimeline, hospitals } from "../ambulance/mockData.js";
import { getWorkflow } from "../emergency/workflows.js";
import { initialVitals } from "../vitals/vitalsSimulator.js";
import { nearestReadyHospital } from "../services/etaService.js";
import { generateEmergencySummary } from "../services/summaryService.js";
import { loadSessions } from "../services/sessionStore.js";

function createInitialState() {
  const activeEmergency = activeEmergencies[0];
  const selectedHospital = nearestReadyHospital(hospitals);
  const workflow = getWorkflow(activeEmergency.type);
  const vitals = initialVitals;
  return {
    ambulance: ambulanceProfile,
    activeEmergencies,
    activeEmergency,
    hospitals,
    selectedHospital,
    timeline: emergencyTimeline,
    workflow,
    workflowAnswers: {},
    vitals,
    vitalsHistory: [{ ...vitals, timestamp: new Date().toISOString() }],
    notificationLog: [],
    sessions: loadSessions(),
    summary: generateEmergencySummary({
      emergency: activeEmergency,
      vitals,
      ambulance: ambulanceProfile,
      hospital: selectedHospital,
      workflow
    })
  };
}

let state = createInitialState();
const listeners = new Set();

export function getState() {
  return state;
}

export function setState(updater) {
  const patch = typeof updater === "function" ? updater(state) : updater;
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener(state));
}

export function setStateSilently(updater) {
  const patch = typeof updater === "function" ? updater(state) : updater;
  state = { ...state, ...patch };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
