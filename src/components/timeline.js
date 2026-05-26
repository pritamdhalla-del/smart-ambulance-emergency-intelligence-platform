export function renderTimeline(items) {
  return `
    <section class="panel timeline-panel">
      <div class="panel-title">
        <span>Emergency Timeline</span>
        <small>transport log</small>
      </div>
      <div class="timeline">
        ${items.map((item) => `
          <div class="timeline-item ${item.tone}">
            <span>${item.time}</span>
            <p>${item.label}</p>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}
