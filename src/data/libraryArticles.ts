import type { LibraryArticle } from '../types/qbank';

export const LIBRARY_ARTICLES: Record<string, LibraryArticle> = {
  stemi: {
    id: 'stemi',
    title: 'ST-elevation myocardial infarction (STEMI)',
    subtitle: 'Acute Coronary Syndrome · Cardiology',
    category: 'Article',
    lastEdited: 'Dec 2026',
    summary:
      'ST-elevation myocardial infarction (STEMI) is an acute transmural myocardial ischemia caused by complete coronary artery occlusion, typically due to atherosclerotic plaque rupture and thrombus formation.',
    sections: [
      {
        id: 'overview',
        title: 'Overview & Diagnostic Criteria',
        content:
          'Diagnosis requires ischemic symptoms plus new ST-segment elevation at the J-point in two contiguous leads: ≥2 mm in men (≥1.5 mm in women) in leads V2–V3, or ≥1 mm in all other leads, or a new left bundle branch block with Sgarbossa criteria.',
      },
      {
        id: 'management',
        title: 'Acute Management',
        content:
          'Immediate dual antiplatelet therapy (aspirin + P2Y12 inhibitor such as ticagrelor or prasugrel), anticoagulation (unfractionated heparin or bivalirudin), and emergent reperfusion via primary PCI (door-to-balloon ≤ 90 minutes) or fibrinolysis if PCI cannot be achieved within 120 minutes.',
      },
    ],
    references: [
      'ACC/AHA Guideline for the Management of ST-Elevation Myocardial Infarction',
      'ESC Guidelines for the management of acute coronary syndromes',
    ],
  },
  pci: {
    id: 'pci',
    title: 'Percutaneous coronary intervention (PCI)',
    subtitle: 'Revascularization · Cardiology',
    category: 'Article',
    lastEdited: 'Dec 2026',
    summary:
      'Primary PCI is the preferred reperfusion strategy for STEMI when performed by an experienced team within 90 minutes of first medical contact (or within 120 minutes if transfer is required).',
    sections: [
      {
        id: 'indications',
        title: 'Indications & Timing',
        content:
          'Indicated for all patients with STEMI presenting within 12 hours of symptom onset, or 12–24 hours with ongoing ischemia, cardiogenic shock, or heart failure.',
      },
    ],
    references: ['SCAI/ACC/AHA Expert Consensus on Primary PCI'],
  },
  fibrinolysis: {
    id: 'fibrinolysis',
    title: 'Fibrinolytic therapy (tPA)',
    subtitle: 'Thrombolytics · Pharmacology',
    category: 'Drug',
    lastEdited: 'Nov 2026',
    summary:
      'Tissue plasminogen activators (alteplase, tenecteplase) convert plasminogen to plasmin, lysing fibrin clots. Used in STEMI when PCI is unavailable within 120 minutes.',
    sections: [
      {
        id: 'contraindications',
        title: 'Absolute Contraindications',
        content:
          'Any prior intracranial hemorrhage, known cerebral vascular lesion, ischemic stroke within 3 months, suspected aortic dissection, or active internal bleeding.',
      },
    ],
    references: ['AHA/ACC STEMI Reperfusion Guidelines'],
  },
  pe: {
    id: 'pe',
    title: 'Pulmonary embolism (PE)',
    subtitle: 'Venous Thromboembolism · Pulmonology',
    category: 'Article',
    lastEdited: 'Dec 2026',
    summary:
      'Pulmonary embolism is occlusion of the pulmonary arterial bed by a thrombus, most commonly originating from deep vein thrombosis (DVT) of the lower extremities.',
    sections: [
      {
        id: 'diagnosis',
        title: 'Diagnostic Algorithm (Wells Score)',
        content:
          'Low/intermediate probability (Wells ≤ 4): obtain high-sensitivity D-dimer; if negative, PE is ruled out. High probability (Wells > 4): proceed directly to CT pulmonary angiography (CTPA).',
      },
      {
        id: 'treatment',
        title: 'Initial Anticoagulation',
        content:
          'Initiate parenteral anticoagulation (LMWH, UFH, or fondaparinux) or direct oral anticoagulants (rivaroxaban, apixaban). Massive PE with hemodynamic instability warrants systemic thrombolysis.',
      },
    ],
    references: ['CHEST Guideline for Antithrombotic Therapy for VTE Disease'],
  },
  alzheimers: {
    id: 'alzheimers',
    title: 'Alzheimer disease',
    subtitle: 'Neurocognitive Disorders · Neurology',
    category: 'Article',
    lastEdited: 'Dec 2026',
    summary:
      'Alzheimer disease is the most common cause of dementia, characterized by progressive episodic memory loss, cortical atrophy (especially medial temporal lobe/hippocampus), amyloid-beta plaques, and hyperphosphorylated tau neurofibrillary tangles.',
    sections: [
      {
        id: 'pharmacology',
        title: 'Pharmacotherapy',
        content:
          'Mild-to-moderate disease: centrally acting acetylcholinesterase inhibitors (donepezil, rivastigmine, galantamine). Moderate-to-severe disease: add memantine (NMDA receptor antagonist).',
      },
    ],
    references: ['AAN Practice Guideline on Mild Cognitive Impairment and Dementia'],
  },
  parkinsons: {
    id: 'parkinsons',
    title: 'Parkinson disease',
    subtitle: 'Movement Disorders · Neurology',
    category: 'Article',
    lastEdited: 'Nov 2026',
    summary:
      'Progressive neurodegenerative disorder caused by loss of dopaminergic neurons in the substantia nigra pars compacta, presenting with bradykinesia, cogwheel rigidity, pill-rolling resting tremor, and postural instability.',
    sections: [
      {
        id: 'treatment',
        title: 'Treatment',
        content:
          'Carbidopa-levodopa is the most effective symptomatic agent; dopamine agonists (pramipexole, ropinirole) and MAO-B inhibitors (selegiline, rasagiline) are alternatives in younger patients.',
      },
    ],
    references: ['MDS Evidence-Based Review on Parkinson Disease'],
  },
  diabetes_meds: {
    id: 'diabetes_meds',
    title: 'Diabetes medications',
    subtitle: 'Antihyperglycemic Agents · Pharmacology',
    category: 'Drug',
    lastEdited: 'Dec 2026',
    summary:
      'Overview of oral and injectable glucose-lowering agents, including metformin (first-line), SGLT2 inhibitors, GLP-1 receptor agonists, DPP-4 inhibitors, thiazolidinediones, and sulfonylureas.',
    sections: [
      {
        id: 'sulfonylureas',
        title: 'Sulfonylureas (Glipizide, Glimepiride)',
        content:
          'Mechanism: bind SUR1 subunit and close ATP-sensitive K+ channels on pancreatic beta cells → membrane depolarization → Ca2+ influx → insulin exocytosis. Key adverse effect: hypoglycemia and weight gain.',
      },
      {
        id: 'metformin',
        title: 'Biguanides (Metformin)',
        content:
          'Inhibits hepatic gluconeogenesis and increases peripheral insulin sensitivity. Weight-neutral with minimal hypoglycemia risk; rare risk of lactic acidosis in severe renal impairment.',
      },
    ],
    references: ['ADA Standards of Care in Diabetes'],
  },
  psgn: {
    id: 'psgn',
    title: 'Poststreptococcal glomerulonephritis (PSGN)',
    subtitle: 'Nephritic Syndromes · Nephrology',
    category: 'Article',
    lastEdited: 'Dec 2026',
    summary:
      'Immune-complex-mediated nephritic syndrome developing 1–3 weeks after Group A beta-hemolytic Streptococcus pharyngitis or skin infection.',
    sections: [
      {
        id: 'labs',
        title: 'Laboratory & Biopsy Findings',
        content:
          'Elevated ASO/anti-DNase B titers, depressed serum C3, normal C4, dysmorphic RBCs and RBC casts on urinalysis. Electron microscopy reveals subepithelial electron-dense humps.',
      },
    ],
    references: ['KDIGO Clinical Practice Guideline for Glomerular Diseases'],
  },
  cholangitis: {
    id: 'cholangitis',
    title: 'Acute ascending cholangitis',
    subtitle: 'Biliary Emergencies · Surgery',
    category: 'Guideline',
    lastEdited: 'Dec 2026',
    summary:
      'Life-threatening bacterial infection of the biliary tract secondary to biliary obstruction (most commonly choledocholithiasis).',
    sections: [
      {
        id: 'presentation',
        title: 'Charcot Triad & Reynolds Pentad',
        content:
          'Charcot triad: fever, RUQ pain, jaundice. Reynolds pentad adds hypotension (septic shock) and altered mental status.',
      },
      {
        id: 'management',
        title: 'Management',
        content:
          'IV fluids, broad-spectrum antibiotics covering Gram-negatives and anaerobes (e.g., piperacillin-tazobactam), and urgent biliary decompression via ERCP.',
      },
    ],
    references: ['Tokyo Guidelines for Acute Cholangitis'],
  },
  meningitis: {
    id: 'meningitis',
    title: 'Acute bacterial meningitis',
    subtitle: 'CNS Infections · Infectious Diseases',
    category: 'Guideline',
    lastEdited: 'Dec 2026',
    summary:
      'Medical emergency characterized by inflammation of the meninges. Classic triad: fever, nuchal rigidity, and altered mental status.',
    sections: [
      {
        id: 'empiric',
        title: 'Empiric Therapy',
        content:
          'Adults 2–50 years: Vancomycin + Ceftriaxone (+ Dexamethasone given before or with first antibiotic dose). Adults >50 years or immunocompromised: add Ampicillin for Listeria monocytogenes.',
      },
    ],
    references: ['IDSA Practice Guidelines for Bacterial Meningitis'],
  },
  anticoagulants: {
    id: 'anticoagulants',
    title: 'Anticoagulants & Reversal Agents',
    subtitle: 'Hematology · Pharmacology',
    category: 'Drug',
    lastEdited: 'Dec 2026',
    summary:
      'Targeted reversal agents for direct oral anticoagulants (DOACs), warfarin, and heparins in life-threatening hemorrhage.',
    sections: [
      {
        id: 'reversal',
        title: 'Reversal Matrix',
        content:
          'Dabigatran → Idarucizumab. Apixaban / Rivaroxaban → Andexanet alfa (or 4-factor PCC). Warfarin → Vitamin K + 4-factor PCC. Unfractionated Heparin → Protamine sulfate.',
      },
    ],
    references: ['ACC Expert Consensus Decision Pathway on Management of Bleeding'],
  },
};
