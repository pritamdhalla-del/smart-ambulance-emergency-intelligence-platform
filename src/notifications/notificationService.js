import { buildHandoffPayload } from "../services/summaryService.js";

export async function notifyHospital({ state, channel = "email" }) {
  const payload = buildHandoffPayload({
    emergency: state.activeEmergency,
    vitals: state.vitals,
    ambulance: state.ambulance,
    hospital: state.selectedHospital,
    workflow: state.workflow,
    summary: state.summary
  });

  const endpoint = localStorage.getItem("smart_ambulance_webhook_url");
  if (channel === "webhook" && endpoint) {
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }

  return {
    id: `NTF-${Date.now()}`,
    channel,
    payload,
    status: channel === "webhook" && endpoint ? "sent" : "queued-offline",
    createdAt: new Date().toISOString()
  };
}
