export function renderHospitalPanel(state) {
  return `
    <section class="panel hospital-panel">
      <div class="panel-title">
        <span>Hospital Notifications</span>
        <small>${state.selectedHospital.name}</small>
      </div>
      <div class="hospital-list">
        ${state.hospitals.map((hospital) => `
          <button class="hospital-card ${hospital.id === state.selectedHospital.id ? "selected" : ""}" data-hospital-id="${hospital.id}">
            <strong>${hospital.name}</strong>
            <span>${hospital.capability.join(" / ")}</span>
            <em>${hospital.status} - ${hospital.etaMinutes} min ETA</em>
          </button>
        `).join("")}
      </div>
      <div class="notify-actions">
        <button data-notify-channel="email">Email ER</button>
        <button data-notify-channel="webhook">Webhook</button>
        <button data-notify-channel="firebase">Firebase</button>
        <button data-notify-channel="whatsapp">WhatsApp</button>
      </div>
      <div class="notification-log">
        ${state.notificationLog.slice(0, 3).map((item) => `
          <div>
            <span>${item.channel}</span>
            <strong>${item.status}</strong>
          </div>
        `).join("") || "<p>No notifications sent yet.</p>"}
      </div>
    </section>
  `;
}
