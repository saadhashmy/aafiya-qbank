import type { LabValueItem } from '../types/qbank';

export const LAB_VALUES: LabValueItem[] = [
  { id: 'na', name: 'Sodium (Na⁺)', category: 'Serum & Plasma', siRange: '136–145 mmol/L', usRange: '136–145 mEq/L' },
  { id: 'k', name: 'Potassium (K⁺)', category: 'Serum & Plasma', siRange: '3.5–5.0 mmol/L', usRange: '3.5–5.0 mEq/L' },
  { id: 'cl', name: 'Chloride (Cl⁻)', category: 'Serum & Plasma', siRange: '95–105 mmol/L', usRange: '95–105 mEq/L' },
  { id: 'hco3', name: 'Bicarbonate (HCO₃⁻)', category: 'Serum & Plasma', siRange: '22–28 mmol/L', usRange: '22–28 mEq/L' },
  { id: 'bun', name: 'Urea nitrogen (BUN)', category: 'Serum & Plasma', siRange: '2.5–7.1 mmol/L', usRange: '7–20 mg/dL' },
  { id: 'cr', name: 'Creatinine', category: 'Serum & Plasma', siRange: '53–106 µmol/L', usRange: '0.6–1.2 mg/dL' },
  { id: 'glu', name: 'Glucose (fasting)', category: 'Serum & Plasma', siRange: '3.9–5.5 mmol/L', usRange: '70–99 mg/dL' },
  { id: 'ca', name: 'Calcium (total)', category: 'Serum & Plasma', siRange: '2.1–2.6 mmol/L', usRange: '8.4–10.2 mg/dL' },
  { id: 'tbil', name: 'Bilirubin, total', category: 'Serum & Plasma', siRange: '2–17 µmol/L', usRange: '0.1–1.0 mg/dL' },
  { id: 'alp', name: 'Alkaline phosphatase (ALP)', category: 'Serum & Plasma', siRange: '25–100 U/L', usRange: '25–100 U/L' },
  { id: 'ast', name: 'AST / ALT', category: 'Serum & Plasma', siRange: '8–40 U/L', usRange: '8–40 U/L' },
  { id: 'trop', name: 'Troponin I (high-sensitivity)', category: 'Serum & Plasma', siRange: '< 14 ng/L', usRange: '< 0.04 ng/mL' },

  { id: 'hb', name: 'Hemoglobin (male / female)', category: 'Hematology & Coagulation', siRange: '135–175 / 120–160 g/L', usRange: '13.5–17.5 / 12.0–16.0 g/dL' },
  { id: 'wbc', name: 'Leukocyte count (WBC)', category: 'Hematology & Coagulation', siRange: '4.5–11.0 × 10⁹/L', usRange: '4,500–11,000/mm³' },
  { id: 'plt', name: 'Platelet count', category: 'Hematology & Coagulation', siRange: '150–400 × 10⁹/L', usRange: '150,000–400,000/mm³' },
  { id: 'inr', name: 'INR (Prothrombin time)', category: 'Hematology & Coagulation', siRange: '0.8–1.1', usRange: '11–15 sec' },
  { id: 'aptt', name: 'Activated PTT', category: 'Hematology & Coagulation', siRange: '25–40 sec', usRange: '25–40 sec' },
  { id: 'ddimer', name: 'D-dimer', category: 'Hematology & Coagulation', siRange: '< 500 µg/L FEU', usRange: '< 0.5 µg/mL FEU' },

  { id: 'u_prot', name: 'Urine total protein', category: 'Urine', siRange: '< 0.15 g/24h', usRange: '< 150 mg/24h' },
  { id: 'u_sg', name: 'Specific gravity', category: 'Urine', siRange: '1.003–1.030', usRange: '1.003–1.030' },
  { id: 'u_na', name: 'Urine sodium (spot)', category: 'Urine', siRange: '20–40 mmol/L', usRange: '20–40 mEq/L' },

  { id: 'abg_ph', name: 'Arterial pH', category: 'CSF & ABG', siRange: '7.35–7.45', usRange: '7.35–7.45' },
  { id: 'abg_pco2', name: 'Arterial PaCO₂', category: 'CSF & ABG', siRange: '4.4–5.9 kPa', usRange: '33–45 mm Hg' },
  { id: 'abg_po2', name: 'Arterial PaO₂', category: 'CSF & ABG', siRange: '10.0–13.3 kPa', usRange: '75–100 mm Hg' },
  { id: 'csf_prot', name: 'CSF protein', category: 'CSF & ABG', siRange: '0.15–0.45 g/L', usRange: '15–45 mg/dL' },
  { id: 'csf_glu', name: 'CSF glucose', category: 'CSF & ABG', siRange: '2.2–3.9 mmol/L', usRange: '40–70 mg/dL' },
  { id: 'csf_wbc', name: 'CSF cell count (WBC)', category: 'CSF & ABG', siRange: '0–5 × 10⁶/L', usRange: '0–5/mm³' },
];
