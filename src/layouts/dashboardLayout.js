import { renderVitalCard } from "../components/vitalCard.js";
import { renderTimeline } from "../components/timeline.js";
import { renderWorkflowPanel } from "../components/workflowPanel.js";
import { renderHospitalPanel } from "../components/hospitalPanel.js";
import { buildAlerts } from "../telemetry/alerts.js";
import { routeSimulation } from "../services/etaService.js";

function renderSidebar(state) {
  return `
    <aside class="sidebar">
      <div class="brand-lockup">
        <div class="brand-mark">SA</div>
        <div>
          <strong>Smart Ambulance</strong>
          <span>Emergency Intelligence</span>
        </div>
      </div>
      <nav>
        <button class="active">Active Emergencies</button>
        <button>Ambulances</button>
        <button>Alerts</button>
        <button>Hospitals</button>
        <button>Sessions</button>
      </nav>
      <div class="emergency-stack">
        ${state.activeEmergencies.map((item) => `
          <button class="emergency-item ${item.id === state.activeEmergency.id ? "selected" : ""}" data-emergency-id="${item.id}">
            <span>${item.id}</span>
            <strong>${item.type}</strong>
            <em>${item.patient} - ${item.severity}</em>
          </button>
        `).join("")}
      </div>
    </aside>
  `;
}

function renderTopbar(state) {
  return `
    <header class="topbar">
      <div>
        <span>Ambulance ID</span>
        <strong>${state.ambulance.id}</strong>
      </div>
      <div>
        <span>GPS</span>
        <strong class="ok">${state.ambulance.gps.status}</strong>
      </div>
      <div>
        <span>Emergency Level</span>
        <strong class="critical-text">${state.ambulance.emergencyLevel}</strong>
      </div>
      <div>
        <span>Connection</span>
        <strong class="ok">${state.ambulance.connection}</strong>
      </div>
      <button class="window-control" data-window-min>-</button>
      <button class="window-control" data-window-close>x</button>
    </header>
  `;
}

function renderPatientCard(state) {
  const route = routeSimulation(state.ambulance, state.selectedHospital);
  return `
    <section class="panel patient-card">
      <div class="panel-title">
        <span>Patient Emergency Card</span>
        <small>${state.activeEmergency.id}</small>
      </div>
      <div class="patient-grid">
        <div>
          <span>Patient</span>
          <strong>${state.activeEmergency.patient}</strong>
        </div>
        <div>
          <span>Emergency</span>
          <strong>${state.activeEmergency.type}</strong>
        </div>
        <div>
          <span>Location</span>
          <strong>${state.activeEmergency.location}</strong>
        </div>
        <div>
          <span>Destination</span>
          <strong>${route.destination}</strong>
        </div>
      </div>
      <div class="eta-band">
        <div>
          <span>ETA</span>
          <strong>${route.etaMinutes} min</strong>
        </div>
        <div>
          <span>Distance</span>
          <strong>${route.distanceKm} km</strong>
        </div>
        <div>
          <span>Route Confidence</span>
          <strong>${route.confidence}</strong>
        </div>
      </div>
    </section>
  `;
}

function renderVitals(state) {
  return `
    <section class="panel vitals-panel">
      <div class="panel-title">
        <span>Live Vitals</span>
        <small>simulated telemetry</small>
      </div>
      <div class="vitals-grid">
        ${["heartRate", "systolic", "spo2", "respiration", "temperature"].map((key) => renderVitalCard(key, state.vitals, state.vitalsHistory)).join("")}
      </div>
    </section>
  `;
}

function renderRecommendations(state) {
  const alerts = buildAlerts(state.vitals);
  return `
    <section class="panel recommendations">
      <div class="panel-title">
        <span>AI Emergency Recommendations</span>
        <small>${state.workflow.triage}</small>
      </div>
      <div class="alert-strip">
        ${alerts.map((alert) => `<p>${alert}</p>`).join("")}
      </div>
      <ul>
        ${state.workflow.recommendations.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </section>
  `;
}

function renderRightPanel(state) {
  return `
    <aside class="right-panel">
      ${renderHospitalPanel(state)}
      <section class="panel summary-panel">
        <div class="panel-title">
          <span>AI Emergency Summary</span>
          <small>handoff ready</small>
        </div>
        <p>${state.summary}</p>
        <button data-save-session>Save Offline Session</button>
      </section>
      <section class="panel protocol-panel">
        <div class="panel-title">
          <span>Protocol Suggestions</span>
          <small>${state.workflow.severityBias}</small>
        </div>
        <ol>
          ${state.workflow.recommendations.slice(0, 3).map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </section>
    </aside>
  `;
}

export function renderDashboard(state) {
  return `
    <div class="app-shell">
      ${renderSidebar(state)}
      <main class="dashboard">
        ${renderTopbar(state)}
        <div class="dashboard-grid">
          <div class="center-column">
            ${renderPatientCard(state)}
            ${renderVitals(state)}
            ${renderRecommendations(state)}
            ${renderWorkflowPanel(state)}
            ${renderTimeline(state.timeline)}
          </div>
          ${renderRightPanel(state)}
        </div>
      </main>
    </div>
  `;
}
