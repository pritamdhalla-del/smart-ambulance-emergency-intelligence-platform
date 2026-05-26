const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const initialVitals = {
  heartRate: 118,
  systolic: 88,
  diastolic: 58,
  spo2: 88,
  respiration: 26,
  temperature: 38.1
};

export function nextVitals(previous = initialVitals) {
  const drift = (amount) => (Math.random() - 0.48) * amount;
  return {
    heartRate: Math.round(clamp(previous.heartRate + drift(7), 82, 152)),
    systolic: Math.round(clamp(previous.systolic + drift(5), 72, 138)),
    diastolic: Math.round(clamp(previous.diastolic + drift(4), 44, 92)),
    spo2: Math.round(clamp(previous.spo2 + drift(3), 82, 99)),
    respiration: Math.round(clamp(previous.respiration + drift(3), 12, 38)),
    temperature: Number(clamp(previous.temperature + drift(0.18), 35.5, 40.5).toFixed(1))
  };
}

export function appendVitals(history, vitals) {
  const point = { ...vitals, timestamp: new Date().toISOString() };
  return [...history.slice(-47), point];
}
