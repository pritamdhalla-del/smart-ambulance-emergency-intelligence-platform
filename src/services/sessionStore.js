const STORAGE_KEY = "smart_ambulance_emergency_sessions";

export function loadSessions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveSession(session) {
  const sessions = loadSessions();
  const next = [session, ...sessions.filter((item) => item.id !== session.id)].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function exportSessionSnapshot(state) {
  return {
    id: `${state.activeEmergency.id}-${Date.now()}`,
    emergency: state.activeEmergency,
    ambulance: state.ambulance,
    hospital: state.selectedHospital,
    vitals: state.vitals,
    summary: state.summary,
    notifications: state.notificationLog,
    savedAt: new Date().toISOString(),
    syncStatus: "offline-ready"
  };
}
