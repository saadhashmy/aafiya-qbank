import type { Question } from '../types/qbank';

/**
 * Sample original clinical vignette questions showcasing every AMBOSS Qbank feature.
 * You can add your own questions here or import JSON directly via the Custom Session modal.
 */
export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 'q-cardio-01',
    system: 'Cardiovascular System',
    discipline: 'Medicine',
    topic: 'Ischemic Heart Disease',
    difficulty: 3,
    stem: 'A 58-year-old man is brought to the emergency department 90 minutes after the onset of crushing substernal chest pain radiating to his left jaw and arm. He has a history of hypertension and a 35-pack-year smoking history. On arrival, his blood pressure is 148/92 mm Hg, pulse is 96/min, and oxygen saturation is 97% on room air. Physical examination shows diaphoresis and an S4 gallop. A 12-lead ECG is obtained and shown below.\n\nWhich of the following is the most appropriate next step in management?',
    keyInfoPhrases: [
      '90 minutes after the onset',
      'crushing substernal chest pain',
      'radiating to his left jaw and arm',
      'diaphoresis and an S4 gallop',
      '12-lead ECG',
    ],
    attendingTip:
      'Look closely at leads V1–V4 on the [[stemi|12-lead ECG]] for convex ST-segment elevations. When a patient presents within 12 hours of symptom onset to a PCI-capable center, time to [[pci|reperfusion]] is critical.',
    media: {
      id: 'media-ecg-anterior',
      title: '12-Lead ECG: Anterior Wall STEMI',
      caption: 'ST-segment elevations in leads V1–V4 with reciprocal ST depressions in II, III, aVF.',
      type: 'ecg',
      overlayLabels: [
        { x: 32, y: 38, label: 'V2–V4 ST Elevation', detail: 'Convex ST-segment elevation >2 mm indicating anterior myocardial injury (LAD territory).' },
        { x: 72, y: 66, label: 'Reciprocal Depression', detail: 'Reciprocal ST-segment depression in inferior leads (III, aVF).' },
      ],
    },
    options: [
      {
        id: 'A',
        text: 'Immediate percutaneous coronary intervention (PCI)',
        isCorrect: true,
        peerPercentage: 78,
        explanation:
          'This patient presents with classic symptoms of [[stemi|ST-elevation myocardial infarction (STEMI)]] and anterior ST-segment elevations in V1–V4. Immediate [[pci|primary percutaneous coronary intervention (PCI)]] (goal door-to-balloon time ≤ 90 minutes) is the preferred reperfusion strategy when available, alongside dual antiplatelet therapy and anticoagulation.',
      },
      {
        id: 'B',
        text: 'Administer intravenous tissue plasminogen activator (tPA) immediately',
        isCorrect: false,
        peerPercentage: 11,
        explanation:
          '[[fibrinolysis|Fibrinolytic therapy (tPA)]] is indicated for STEMI only when primary PCI cannot be performed within 120 minutes of first medical contact (e.g., at a non-PCI-capable facility). When PCI is available, it has lower rates of reinfarction and intracranial hemorrhage.',
      },
      {
        id: 'C',
        text: 'Obtain serial serum troponin I levels before initiating therapy',
        isCorrect: false,
        peerPercentage: 6,
        explanation:
          'Waiting for [[stemi|troponin]] elevation delays life-saving reperfusion. Troponin levels may still be normal within the first 2–3 hours of myocardial infarction; STEMI is a clinical and ECG diagnosis.',
      },
      {
        id: 'D',
        text: 'Perform urgent CT pulmonary angiography',
        isCorrect: false,
        peerPercentage: 3,
        explanation:
          'CT pulmonary angiography evaluates for [[pe|pulmonary embolism]], which typically presents with pleuritic chest pain, dyspnea, tachycardia, and hypoxemia rather than crushing substernal pain with localized ST elevations.',
      },
      {
        id: 'E',
        text: 'Start oral metoprolol and schedule an exercise stress test',
        isCorrect: false,
        peerPercentage: 2,
        explanation:
          'Exercise stress testing is strictly contraindicated in acute [[stemi|myocardial infarction]] because increased myocardial oxygen demand can precipitate fatal arrhythmias or infarct extension.',
      },
    ],
    keyLearningPoint:
      'In patients presenting with [[stemi|anterior STEMI]] within 12 hours of symptom onset, [[pci|primary PCI]] (door-to-balloon ≤ 90 min) is the gold-standard reperfusion therapy and should not be delayed for cardiac biomarkers.',
    linkedArticleIds: ['stemi', 'pci', 'fibrinolysis'],
  },
  {
    id: 'q-pulm-02',
    system: 'Respiratory System',
    discipline: 'Medicine',
    topic: 'Pulmonary Vascular & PE',
    difficulty: 2,
    stem: 'A 46-year-old woman presents to the emergency department with sudden-onset shortness of breath and sharp, right-sided chest pain that worsens with deep inspiration. She returned 2 days ago from a 14-hour international flight. Her temperature is 37.4°C, blood pressure is 118/74 mm Hg, pulse is 112/min, and respiratory rate is 26/min. Pulse oximetry shows 91% on room air. Lung auscultation is clear bilaterally, and her right calf is mildly swollen and tender.\n\nWhich of the following is the most appropriate diagnostic test to confirm the suspected diagnosis?',
    keyInfoPhrases: [
      'sudden-onset shortness of breath',
      'sharp, right-sided chest pain that worsens with deep inspiration',
      '14-hour international flight',
      'pulse is 112/min',
      'right calf is mildly swollen and tender',
    ],
    attendingTip:
      'Calculate the [[pe|Wells score]] mentally: clinical signs of DVT (+3), tachycardia >100/min (+1.5), and PE as likely as or more likely than alternative diagnoses (+3) gives a high pretest probability. Avoid unnecessary intermediate steps when pretest probability is high.',
    options: [
      {
        id: 'A',
        text: 'CT pulmonary angiography (CTPA)',
        isCorrect: true,
        peerPercentage: 74,
        explanation:
          'This patient has a high pretest probability for [[pe|pulmonary embolism]] (Wells score > 4: recent immobilization from long-haul flight, pleuritic chest pain, tachycardia, hypoxemia, and unilateral calf swelling). [[pe|CT pulmonary angiography (CTPA)]] is the gold-standard imaging modality to confirm PE in hemodynamically stable patients without severe renal insufficiency.',
      },
      {
        id: 'B',
        text: 'Serum D-dimer assay',
        isCorrect: false,
        peerPercentage: 15,
        explanation:
          'A [[pe|D-dimer]] assay has high sensitivity but low specificity and is used to *rule out* PE only in patients with low or intermediate pretest probability. In high-risk patients, proceed directly to imaging.',
      },
      {
        id: 'C',
        text: 'Ventilation-perfusion (V/Q) scan',
        isCorrect: false,
        peerPercentage: 6,
        explanation:
          'A V/Q scan is reserved for patients with suspected [[pe|PE]] who have contraindications to iodinated contrast (e.g., severe contrast allergy or advanced renal failure) or in pregnancy when minimizing breast radiation.',
      },
      {
        id: 'D',
        text: 'Transthoracic echocardiography',
        isCorrect: false,
        peerPercentage: 5,
        explanation:
          'Echocardiography can detect right ventricular strain in massive [[pe|PE]] and helps risk-stratify patients, but it cannot directly visualize pulmonary arterial thrombi to confirm the diagnosis in a stable patient.',
      },
    ],
    keyLearningPoint:
      'In hemodynamically stable patients with high pretest probability for [[pe|pulmonary embolism]] (Wells score > 4), proceed directly to [[pe|CT pulmonary angiography]] rather than D-dimer testing.',
    linkedArticleIds: ['pe'],
  },
  {
    id: 'q-neuro-03',
    system: 'Nervous System',
    discipline: 'Medicine',
    topic: 'CNS Infections & Dementia',
    difficulty: 3,
    stem: 'A 74-year-old retired teacher is brought to the outpatient clinic by his son because of progressive forgetfulness over the past 2 years. He frequently misplaces his keys, repeats the same questions within minutes, and recently got lost driving home from a grocery store he has visited for decades. Neurological examination reveals no focal motor deficits, resting tremor, or gait instability. His Mini-Mental State Examination score is 20/30 with prominent deficits in delayed recall. MRI of the brain shows diffuse cortical atrophy most pronounced in the medial temporal lobes.\n\nWhich of the following is the most appropriate first-line pharmacotherapy?',
    keyInfoPhrases: [
      'progressive forgetfulness over the past 2 years',
      'no focal motor deficits, resting tremor, or gait instability',
      'deficits in delayed recall',
      'medial temporal lobes',
    ],
    attendingTip:
      'Insidious memory decline with hippocampal/medial temporal lobe atrophy is classic for [[alzheimers|Alzheimer disease]]. Think about which neurotransmitter system degenerates in the nucleus basalis of Meynert.',
    options: [
      {
        id: 'A',
        text: 'Donepezil',
        isCorrect: true,
        peerPercentage: 72,
        explanation:
          '[[alzheimers|Donepezil]] is a centrally acting reversible acetylcholinesterase inhibitor and is first-line therapy for mild-to-moderate [[alzheimers|Alzheimer disease]]. It increases cortical acetylcholine availability to compensate for degeneration of cholinergic neurons in the nucleus basalis of Meynert.',
      },
      {
        id: 'B',
        text: 'Memantine',
        isCorrect: false,
        peerPercentage: 16,
        explanation:
          '[[alzheimers|Memantine]] (an NMDA receptor antagonist) is typically added for moderate-to-severe Alzheimer disease or used when acetylcholinesterase inhibitors are contraindicated or not tolerated.',
      },
      {
        id: 'C',
        text: 'Carbidopa-levodopa',
        isCorrect: false,
        peerPercentage: 7,
        explanation:
          'Carbidopa-levodopa treats dopaminergic deficiency in [[parkinsons|Parkinson disease]], which presents with bradykinesia, rigidity, resting tremor, and postural instability—none of which are present here.',
      },
      {
        id: 'D',
        text: 'Riluzole',
        isCorrect: false,
        peerPercentage: 5,
        explanation:
          'Riluzole is a glutamate-modulating agent used to modestly prolong survival in amyotrophic lateral sclerosis (ALS), which presents with upper and lower motor neuron signs rather than isolated memory loss.',
      },
    ],
    keyLearningPoint:
      '[[alzheimers|Alzheimer disease]] is characterized by progressive episodic memory impairment and medial temporal lobe atrophy; first-line symptomatic treatment is an acetylcholinesterase inhibitor such as [[alzheimers|donepezil]].',
    linkedArticleIds: ['alzheimers', 'parkinsons'],
  },
  {
    id: 'q-endo-04',
    system: 'Endocrine System',
    discipline: 'Pharmacology',
    topic: 'Diabetes Drugs',
    difficulty: 2,
    stem: 'A 52-year-old man with type 2 diabetes mellitus is brought to the emergency department after experiencing diaphoresis, tremulousness, and confusion before dinner. His wife checked his capillary blood glucose at home, which read 42 mg/dL. After receiving intravenous dextrose, his symptoms resolve completely. His medications include lisinopril, atorvastatin, and a single oral antidiabetic agent started 3 weeks ago.\n\nWhich of the following medications is most likely responsible for this patient’s presentation?',
    keyInfoPhrases: [
      'diaphoresis, tremulousness, and confusion',
      'capillary blood glucose at home, which read 42 mg/dL',
      'single oral antidiabetic agent',
    ],
    attendingTip:
      'Not all oral [[diabetes_meds|diabetes medications]] cause hypoglycemia! Identify the class that stimulates insulin secretion independently of ambient blood glucose levels.',
    media: {
      id: 'media-beta-cell',
      title: 'Mechanism of Sulfonylureas on Pancreatic Beta Cells',
      caption: 'Closure of ATP-sensitive K+ channels leads to depolarization, Ca2+ influx, and insulin exocytosis.',
      type: 'nephron',
      overlayLabels: [
        { x: 28, y: 42, label: 'K-ATP Channel Blockade', detail: 'Sulfonylureas bind the SUR1 subunit of ATP-sensitive potassium channels.' },
        { x: 68, y: 58, label: 'Ca2+ Influx & Exocytosis', detail: 'Voltage-gated Ca2+ channels open, triggering insulin granule release regardless of serum glucose.' },
      ],
    },
    options: [
      {
        id: 'A',
        text: 'Glipizide',
        isCorrect: true,
        peerPercentage: 70,
        explanation:
          '[[diabetes_meds|Glipizide]] is a second-generation [[diabetes_meds|sulfonylurea]] that binds and closes ATP-sensitive potassium channels on pancreatic beta cells. Because it stimulates insulin release regardless of blood glucose concentration, it carries a high risk of severe hypoglycemia.',
      },
      {
        id: 'B',
        text: 'Metformin',
        isCorrect: false,
        peerPercentage: 14,
        explanation:
          '[[diabetes_meds|Metformin]] decreases hepatic gluconeogenesis and improves peripheral insulin sensitivity without stimulating pancreatic insulin secretion; therefore, it rarely causes hypoglycemia when used as monotherapy.',
      },
      {
        id: 'C',
        text: 'Pioglitazone',
        isCorrect: false,
        peerPercentage: 9,
        explanation:
          'Pioglitazone is a thiazolidinedione (PPAR-γ agonist) that reduces insulin resistance in adipose and muscle tissue. Its main adverse effects are fluid retention, weight gain, and heart failure exacerbation—not hypoglycemia.',
      },
      {
        id: 'D',
        text: 'Sitagliptin',
        isCorrect: false,
        peerPercentage: 7,
        explanation:
          'Sitagliptin is a DPP-4 inhibitor that potentiates endogenous GLP-1 in a glucose-dependent manner, resulting in minimal hypoglycemia risk when used alone.',
      },
    ],
    keyLearningPoint:
      '[[diabetes_meds|Sulfonylureas]] (e.g., glipizide, glimepiride) cause glucose-independent insulin secretion by closing pancreatic beta-cell K-ATP channels, making hypoglycemia their most common serious adverse effect.',
    linkedArticleIds: ['diabetes_meds'],
  },
  {
    id: 'q-nephro-05',
    system: 'Renal System',
    discipline: 'Medicine',
    topic: 'Glomerular Diseases',
    difficulty: 4,
    stem: 'A 9-year-old boy is brought to the pediatrician by his mother because of dark, tea-colored urine and puffy eyelids for the past 2 days. Three weeks ago, he had a sore throat that resolved without medical treatment. His blood pressure is 138/88 mm Hg. Physical examination reveals mild periorbital edema. Urinalysis shows 3+ blood, 1+ protein, and dysmorphic red blood cells with red blood cell casts. Serum C3 complement is markedly decreased, and antistreptolysin O (ASO) titer is elevated.\n\nWhich of the following best describes the underlying renal pathophysiology?',
    keyInfoPhrases: [
      'dark, tea-colored urine and puffy eyelids',
      'Three weeks ago, he had a sore throat',
      'blood pressure is 138/88 mm Hg',
      'dysmorphic red blood cells with red blood cell casts',
      'Serum C3 complement is markedly decreased',
    ],
    attendingTip:
      'Tea-colored urine, hypertension, periorbital edema, and RBC casts define [[psgn|nephritic syndrome]]. Notice the 3-week latency after pharyngitis and low C3 level.',
    options: [
      {
        id: 'A',
        text: 'Type III hypersensitivity with subepithelial immune complex humps',
        isCorrect: true,
        peerPercentage: 65,
        explanation:
          'This boy has [[psgn|poststreptococcal glomerulonephritis (PSGN)]], a type III hypersensitivity reaction occurring 1–3 weeks after Group A Streptococcus pharyngitis or impetigo. Electron microscopy classically shows electron-dense subepithelial immune complex deposits ("humps") with granular IgG and C3 immunofluorescence.',
      },
      {
        id: 'B',
        text: 'Linear IgG deposition along the glomerular basement membrane',
        isCorrect: false,
        peerPercentage: 14,
        explanation:
          'Linear IgG deposits along the GBM characterize [[psgn|Goodpasture syndrome]] (anti-GBM disease), a type II hypersensitivity reaction presenting with rapidly progressive glomerulonephritis and pulmonary hemorrhage.',
      },
      {
        id: 'C',
        text: 'Mesangial IgA deposition occurring concurrently with upper respiratory infection',
        isCorrect: false,
        peerPercentage: 13,
        explanation:
          'IgA nephropathy (Berger disease) causes synpharyngitic hematuria (1–3 days after URI onset) with normal serum C3 levels, rather than a 2–3 week delay and hypocomplementemia.',
      },
      {
        id: 'D',
        text: 'Podocyte foot process effacement without immune complex deposition',
        isCorrect: false,
        peerPercentage: 8,
        explanation:
          'Diffuse podocyte foot process effacement is seen in minimal change disease, which presents with [[psgn|nephrotic syndrome]] (heavy proteinuria >3.5 g/day, hypoalbuminemia, generalized edema) rather than hematuria and RBC casts.',
      },
    ],
    keyLearningPoint:
      '[[psgn|Poststreptococcal glomerulonephritis]] presents 1–3 weeks after GAS infection with nephritic syndrome, low C3, elevated ASO/anti-DNase B, and subepithelial immune complex humps on electron microscopy.',
    linkedArticleIds: ['psgn'],
  },
  {
    id: 'q-gi-06',
    system: 'Gastrointestinal System',
    discipline: 'Surgery',
    topic: 'Liver, Gallbladder & Pancreas',
    difficulty: 2,
    stem: 'A 67-year-old man is brought to the emergency department with fever, severe right upper quadrant abdominal pain, and yellowing of his eyes for 18 hours. His temperature is 39.2°C, blood pressure is 84/52 mm Hg, pulse is 124/min, and respiratory rate is 22/min. He is confused and lethargic. Physical examination shows scleral icterus and marked right upper quadrant tenderness. Laboratory studies show WBC 18,400/mm³, total bilirubin 6.8 mg/dL, and alkaline phosphatase 410 U/L.\n\nAfter initiating intravenous fluid resuscitation and broad-spectrum antibiotics, which of the following is the most appropriate next step?',
    keyInfoPhrases: [
      'fever, severe right upper quadrant abdominal pain, and yellowing of his eyes',
      'temperature is 39.2°C, blood pressure is 84/52 mm Hg',
      'confused and lethargic',
      'total bilirubin 6.8 mg/dL, and alkaline phosphatase 410 U/L',
    ],
    attendingTip:
      'Fever + RUQ pain + jaundice = Charcot triad. Add hypotension and altered mental status to get [[cholangitis|Reynolds pentad]]. This is a biliary surgical emergency.',
    options: [
      {
        id: 'A',
        text: 'Urgent endoscopic retrograde cholangiopancreatography (ERCP) with biliary decompression',
        isCorrect: true,
        peerPercentage: 76,
        explanation:
          'The patient exhibits [[cholangitis|Reynolds pentad]] (fever, RUQ pain, jaundice, hypotension, and altered mental status), diagnostic of severe [[cholangitis|acute ascending cholangitis]]. Alongside aggressive IV fluids and broad-spectrum antibiotics, urgent biliary decompression via [[cholangitis|ERCP]] (with sphincterotomy and stone extraction or stenting) is mandatory.',
      },
      {
        id: 'B',
        text: 'Elective laparoscopic cholecystectomy in 6 weeks',
        isCorrect: false,
        peerPercentage: 8,
        explanation:
          'Delaying intervention in suppurative cholangitis with septic shock leads to high mortality. Urgent biliary drainage is required first; cholecystectomy follows after stabilization.',
      },
      {
        id: 'C',
        text: 'Oral ursodeoxycholic acid therapy',
        isCorrect: false,
        peerPercentage: 4,
        explanation:
          'Ursodeoxycholic acid slowly dissolves small cholesterol gallstones over months and has no role in acute biliary obstruction or sepsis.',
      },
      {
        id: 'D',
        text: 'CT-guided percutaneous liver biopsy',
        isCorrect: false,
        peerPercentage: 12,
        explanation:
          'A liver biopsy is unnecessary and dangerous in acute biliary obstruction and sepsis; the cholestatic pattern and Reynolds pentad establish the diagnosis clinically.',
      },
    ],
    keyLearningPoint:
      '[[cholangitis|Acute cholangitis]] with Reynolds pentad requires immediate IV fluid resuscitation, empiric broad-spectrum antibiotics, and urgent biliary decompression via [[cholangitis|ERCP]].',
    linkedArticleIds: ['cholangitis'],
  },
  {
    id: 'q-id-07',
    system: 'Infectious Diseases',
    discipline: 'Medicine',
    topic: 'CNS Infections & Dementia',
    difficulty: 3,
    stem: 'A 24-year-old graduate student is brought to the emergency department with a 12-hour history of severe headache, fever, neck stiffness, and photophobia. His temperature is 39.4°C, blood pressure is 110/68 mm Hg, and pulse is 116/min. Physical examination reveals nuchal rigidity and scattered petechiae on his lower extremities. Kernig and Brudzinski signs are positive. No focal neurological deficits or papilledema are present.\n\nWhich of the following is the most appropriate immediate management?',
    keyInfoPhrases: [
      'severe headache, fever, neck stiffness, and photophobia',
      'nuchal rigidity and scattered petechiae',
      'No focal neurological deficits or papilledema',
    ],
    attendingTip:
      'Fever, nuchal rigidity, and petechiae strongly suggest [[meningitis|meningococcal meningitis]]. Remember when to obtain blood cultures and give empiric antibiotics relative to lumbar puncture.',
    options: [
      {
        id: 'A',
        text: 'Obtain blood cultures, perform immediate lumbar puncture, and administer IV ceftriaxone, vancomycin, and dexamethasone',
        isCorrect: true,
        peerPercentage: 68,
        explanation:
          'In suspected [[meningitis|acute bacterial meningitis]] without contraindications to lumbar puncture (no focal deficits, no papilledema, no immunocompromised state, no recent seizure), obtain blood cultures, perform immediate LP, and start empiric IV [[meningitis|vancomycin + ceftriaxone]] plus dexamethasone without delay.',
      },
      {
        id: 'B',
        text: 'Obtain a head CT scan first and wait for CSF Gram stain results before giving antibiotics',
        isCorrect: false,
        peerPercentage: 18,
        explanation:
          'Head CT before LP is only indicated in patients with high-risk features (immunocompromised, history of CNS disease, new-onset seizure, papilledema, altered consciousness, or focal neurologic deficit). Even when CT is needed, antibiotics must NEVER be delayed.',
      },
      {
        id: 'C',
        text: 'Administer oral ciprofloxacin monotherapy for 5 days',
        isCorrect: false,
        peerPercentage: 5,
        explanation:
          'Single-dose ciprofloxacin or rifampin is used for close-contact chemoprophylaxis of Neisseria meningitidis, not for treating active bacterial meningitis.',
      },
      {
        id: 'D',
        text: 'Start intravenous acyclovir alone pending viral PCR',
        isCorrect: false,
        peerPercentage: 9,
        explanation:
          'IV acyclovir treats HSV encephalitis, which typically presents with altered mental status, temporal lobe abnormalities, and lymphocytic CSF pleocytosis rather than petechial rash and classic meningismus.',
      },
    ],
    keyLearningPoint:
      'Suspected [[meningitis|bacterial meningitis]] requires rapid blood cultures, immediate LP (unless CT indications exist), and prompt empiric IV vancomycin + ceftriaxone + dexamethasone.',
    linkedArticleIds: ['meningitis'],
  },
  {
    id: 'q-pharm-08',
    system: 'Hematology & Oncology',
    discipline: 'Pharmacology',
    topic: 'Anticoagulants & Antiplatelets',
    difficulty: 4,
    stem: 'A 69-year-old woman with nonvalvular atrial fibrillation is brought to the emergency department after falling at home and hitting her head. She takes dabigatran 150 mg twice daily. On arrival, her blood pressure is 162/90 mm Hg and pulse is 88/min. Non-contrast head CT demonstrates an acute right-sided subdural hematoma with a 4-mm midline shift.\n\nIn addition to neurosurgical consultation, which of the following is the most appropriate specific reversal agent for this patient’s anticoagulant?',
    keyInfoPhrases: [
      'takes dabigatran 150 mg twice daily',
      'acute right-sided subdural hematoma with a 4-mm midline shift',
      'specific reversal agent',
    ],
    attendingTip:
      'Distinguish direct thrombin inhibitors ([[anticoagulants|dabigatran]]) from direct factor Xa inhibitors (apixaban, rivaroxaban) when choosing the targeted reversal agent.',
    options: [
      {
        id: 'A',
        text: 'Idarucizumab',
        isCorrect: true,
        peerPercentage: 64,
        explanation:
          '[[anticoagulants|Idarucizumab]] is a humanized monoclonal antibody fragment that binds specifically to [[anticoagulants|dabigatran]] (a direct thrombin inhibitor) with ~350 times higher affinity than thrombin, rapidly reversing its anticoagulant effect during life-threatening bleeding.',
      },
      {
        id: 'B',
        text: 'Andexanet alfa',
        isCorrect: false,
        peerPercentage: 19,
        explanation:
          '[[anticoagulants|Andexanet alfa]] is a recombinant modified factor Xa decoy protein used to reverse direct factor Xa inhibitors (apixaban, rivaroxaban), not dabigatran.',
      },
      {
        id: 'C',
        text: 'Vitamin K and 4-factor prothrombin complex concentrate',
        isCorrect: false,
        peerPercentage: 11,
        explanation:
          'Vitamin K + 4-factor PCC is the standard reversal regimen for [[anticoagulants|warfarin]] (vitamin K antagonist) overdose or life-threatening bleeding, not direct thrombin inhibitors.',
      },
      {
        id: 'D',
        text: 'Protamine sulfate',
        isCorrect: false,
        peerPercentage: 6,
        explanation:
          'Protamine sulfate reverses unfractionated heparin (completely) and low-molecular-weight heparin (partially), but has no effect on dabigatran.',
      },
    ],
    keyLearningPoint:
      '[[anticoagulants|Idarucizumab]] is the specific monoclonal antibody reversal agent for [[anticoagulants|dabigatran]] (direct thrombin inhibitor), whereas andexanet alfa reverses factor Xa inhibitors.',
    linkedArticleIds: ['anticoagulants'],
  },
];
