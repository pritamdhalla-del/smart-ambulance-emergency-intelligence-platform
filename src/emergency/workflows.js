export const emergencyWorkflows = {
  "Chest Pain": {
    severityBias: "Critical",
    triage: "ESI-1 / Red",
    questions: [
      "Age and sex?",
      "Pain onset time and duration?",
      "Chest pain character and radiation?",
      "Blood pressure, SpO2, and heart rate?",
      "ECG signs of STEMI or arrhythmia?",
      "Aspirin/nitro given and response?"
    ],
    recommendations: [
      "Obtain and transmit 12-lead ECG.",
      "Prepare STEMI alert if ECG or symptoms support it.",
      "Maintain SpO2 above 94% unless COPD protocol applies.",
      "Monitor rhythm continuously and prepare defibrillator."
    ]
  },
  Trauma: {
    severityBias: "High",
    triage: "Trauma Red",
    questions: [
      "Mechanism of injury?",
      "Airway status and C-spine risk?",
      "Visible bleeding or suspected internal hemorrhage?",
      "GCS and pupil response?",
      "Pelvic/chest/long bone injury signs?"
    ],
    recommendations: [
      "Follow XABCDE trauma sequence.",
      "Control catastrophic bleeding first.",
      "Immobilize C-spine when indicated.",
      "Pre-alert trauma bay with mechanism and vitals."
    ]
  },
  Stroke: {
    severityBias: "High",
    triage: "Stroke Alert",
    questions: [
      "Last known well time?",
      "FAST signs present?",
      "Blood glucose?",
      "Anticoagulant use?",
      "Speech, vision, motor deficit details?"
    ],
    recommendations: [
      "Confirm last known well and glucose immediately.",
      "Minimize scene time.",
      "Pre-alert CT/stroke team.",
      "Avoid hypotension and hypoxia."
    ]
  },
  Sepsis: {
    severityBias: "High",
    triage: "Sepsis Alert",
    questions: [
      "Suspected infection source?",
      "Temperature and mental status?",
      "Systolic BP or MAP?",
      "Respiratory rate and SpO2?",
      "Recent antibiotics or immunosuppression?"
    ],
    recommendations: [
      "Start sepsis alert if hypotension, tachypnea, or altered mentation.",
      "Support oxygenation and perfusion.",
      "Prepare IV access and fluid protocol per medical direction.",
      "Notify receiving hospital for early antibiotics/lactate workflow."
    ]
  },
  "Cardiac Arrest": {
    severityBias: "Critical",
    triage: "Resuscitation",
    questions: [
      "Witnessed arrest?",
      "Initial rhythm?",
      "Bystander CPR started?",
      "Defibrillation attempts and response?",
      "ROSC achieved?",
      "Reversible causes suspected?"
    ],
    recommendations: [
      "Continue high-quality CPR with minimal interruptions.",
      "Defibrillate shockable rhythms per protocol.",
      "Track epinephrine/amiodarone timing.",
      "Notify hospital with rhythm, downtime, and ROSC status."
    ]
  }
};

export function getWorkflow(type) {
  return emergencyWorkflows[type] || emergencyWorkflows["Chest Pain"];
}
