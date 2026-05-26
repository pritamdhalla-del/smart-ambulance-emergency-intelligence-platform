import { emergencyWorkflows } from "../emergency/workflows.js";

export function renderWorkflowPanel(state) {
  const activeType = state.activeEmergency.type;
  const workflow = state.workflow;
  return `
    <section class="panel workflow-panel">
      <div class="panel-title">
        <span>Emergency AI Workflows</span>
        <small>structured protocol</small>
      </div>
      <div class="workflow-tabs">
        ${Object.keys(emergencyWorkflows).map((type) => `
          <button class="chip ${type === activeType ? "active" : ""}" data-workflow-type="${type}">${type}</button>
        `).join("")}
      </div>
      <div class="workflow-grid">
        ${workflow.questions.map((question, index) => `
          <label class="question">
            <span>${index + 1}. ${question}</span>
            <input data-answer-index="${index}" value="${state.workflowAnswers[index] || ""}" placeholder="Capture answer..." />
          </label>
        `).join("")}
      </div>
    </section>
  `;
}
