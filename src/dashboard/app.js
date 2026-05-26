import { renderDashboard } from "../layouts/dashboardLayout.js";
import { getState, setState, setStateSilently, subscribe } from "../store/appStore.js";
import { getWorkflow } from "../emergency/workflows.js";
import { nextVitals, appendVitals } from "../vitals/vitalsSimulator.js";
import { generateEmergencySummary } from "../services/summaryService.js";
import { notifyHospital } from "../notifications/notificationService.js";
import { exportSessionSnapshot, saveSession } from "../services/sessionStore.js";
import { startInterval } from "../hooks/useInterval.js";

const root = document.getElementById("root");

function refreshDerived(state) {
  return {
    summary: generateEmergencySummary({
      emergency: state.activeEmergency,
      vitals: state.vitals,
      ambulance: state.ambulance,
      hospital: state.selectedHospital,
      workflow: state.workflow
    })
  };
}

function render(state = getState()) {
  root.innerHTML = renderDashboard(state);
}

function wireEvents() {
  root.addEventListener("click", async (event) => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.dataset.windowClose !== undefined) {
      window.electron?.ipcRenderer?.send?.("window-close");
      return;
    }

    if (target.dataset.windowMin !== undefined) {
      window.electron?.ipcRenderer?.send?.("window-min");
      return;
    }

    if (target.dataset.emergencyId) {
      const state = getState();
      const activeEmergency = state.activeEmergencies.find((item) => item.id === target.dataset.emergencyId);
      const workflow = getWorkflow(activeEmergency.type);
      setState((current) => ({
        activeEmergency,
        workflow,
        workflowAnswers: {},
        ...refreshDerived({ ...current, activeEmergency, workflow })
      }));
      return;
    }

    if (target.dataset.workflowType) {
      const state = getState();
      const activeEmergency = { ...state.activeEmergency, type: target.dataset.workflowType };
      const workflow = getWorkflow(activeEmergency.type);
      setState((current) => ({
        activeEmergency,
        workflow,
        workflowAnswers: {},
        ...refreshDerived({ ...current, activeEmergency, workflow })
      }));
      return;
    }

    if (target.dataset.hospitalId) {
      const state = getState();
      const selectedHospital = state.hospitals.find((hospital) => hospital.id === target.dataset.hospitalId);
      setState((current) => ({
        selectedHospital,
        ambulance: { ...current.ambulance, etaMinutes: selectedHospital.etaMinutes },
        ...refreshDerived({ ...current, selectedHospital, ambulance: { ...current.ambulance, etaMinutes: selectedHospital.etaMinutes } })
      }));
      return;
    }

    if (target.dataset.notifyChannel) {
      const notification = await notifyHospital({ state: getState(), channel: target.dataset.notifyChannel });
      setState((state) => ({ notificationLog: [notification, ...state.notificationLog] }));
      return;
    }

    if (target.dataset.saveSession !== undefined) {
      const sessions = saveSession(exportSessionSnapshot(getState()));
      setState({ sessions });
    }
  });

  root.addEventListener("input", (event) => {
    const input = event.target.closest("[data-answer-index]");
    if (!input) return;
    const index = input.dataset.answerIndex;
    setStateSilently((state) => ({
      workflowAnswers: { ...state.workflowAnswers, [index]: input.value }
    }));
  });
}

subscribe(render);
wireEvents();
render();

startInterval(() => {
  const state = getState();
  const vitals = nextVitals(state.vitals);
  const vitalsHistory = appendVitals(state.vitalsHistory, vitals);
  setState((current) => ({
    vitals,
    vitalsHistory,
    ...refreshDerived({ ...current, vitals, vitalsHistory })
  }));
}, 1800);
