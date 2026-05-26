import { classifyVital } from "../telemetry/alerts.js";

const vitalMeta = {
  heartRate: { label: "Heart Rate", unit: "bpm" },
  systolic: { label: "Blood Pressure", unit: "mmHg" },
  spo2: { label: "SpO2", unit: "%" },
  respiration: { label: "Respiration", unit: "rpm" },
  temperature: { label: "Temperature", unit: "C" }
};

function waveformPath(history, key, width = 180, height = 42) {
  const points = history.slice(-32);
  const values = points.map((point) => point[key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  return values.map((value, index) => {
    const x = values.length === 1 ? 0 : index / (values.length - 1) * width;
    const y = height - ((value - min) / range * (height - 8) + 4);
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

export function renderVitalCard(key, vitals, history) {
  const meta = vitalMeta[key];
  const value = key === "systolic" ? `${vitals.systolic}/${vitals.diastolic}` : vitals[key];
  const tone = classifyVital(key, key === "systolic" ? vitals.systolic : vitals[key]);
  return `
    <article class="vital-card ${tone}">
      <div class="vital-head">
        <span>${meta.label}</span>
        <strong>${value}<small>${meta.unit}</small></strong>
      </div>
      <svg viewBox="0 0 180 42" class="waveform" aria-hidden="true">
        <path d="${waveformPath(history, key)}"></path>
      </svg>
      <div class="vital-foot">
        <span>${tone.toUpperCase()}</span>
        <span>live</span>
      </div>
    </article>
  `;
}
