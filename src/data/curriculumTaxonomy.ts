export interface CoreTopicGroup {
  coreTopic: string;
  subtopics: string[];
}

export interface FirstAidSystemDef {
  name: string;
  section: 'General Principles' | 'Organ Systems';
  description: string;
}

export const FIRST_AID_SYSTEMS: FirstAidSystemDef[] = [
  { name: 'Biochemistry & Genetics', section: 'General Principles', description: 'Metabolism, molecular biology, vitamins & genetics' },
  { name: 'Immunology', section: 'General Principles', description: 'Innate/adaptive immunity, hypersensitivity & autoimmunity' },
  { name: 'Microbiology & Infectious', section: 'General Principles', description: 'Bacteriology, virology, parasitology, mycology & antimicrobials' },
  { name: 'Public Health & Biostatistics', section: 'General Principles', description: 'Epidemiology, study design, biostatistics & health programs' },
  { name: 'General Principles', section: 'General Principles', description: 'Cell injury, general pharmacology & general anatomy' },

  { name: 'Cardiovascular System', section: 'Organ Systems', description: 'IHD, arrhythmias, valvular disease, heart failure & HTN' },
  { name: 'Respiratory System', section: 'Organ Systems', description: 'Obstructive/restrictive lung disease, PE & respiratory infections' },
  { name: 'Gastrointestinal System', section: 'Organ Systems', description: 'Esophagus, stomach, small/large bowel & hernias' },
  { name: 'Hepatobiliary & Pancreas', section: 'Organ Systems', description: 'Liver, cirrhosis, biliary tract, gallbladder & pancreas' },
  { name: 'Renal & Urinary System', section: 'Organ Systems', description: 'GFR, glomerular diseases, AKI/CKD, electrolytes & urology' },
  { name: 'Endocrine System', section: 'Organ Systems', description: 'Diabetes, thyroid, parathyroid, adrenal & pituitary' },
  { name: 'Hematology & Oncology', section: 'Organ Systems', description: 'Anemias, coagulation, leukemias, lymphomas & neoplasia' },
  { name: 'Musculoskeletal System', section: 'Organ Systems', description: 'Fractures, dislocations, bone tumors, arthritis & plexuses' },
  { name: 'Skin & Subcutaneous Tissue', section: 'Organ Systems', description: 'Dermatoses, leprosy, cutaneous infections & skin tumors' },
  { name: 'Reproductive System', section: 'Organ Systems', description: 'Obstetrics, labor, gynecology & reproductive physiology' },
  { name: 'Nervous System & Special Senses', section: 'Organ Systems', description: 'CNS, cranial nerves, eye, ENT & psychiatry' },
];

export interface ConnectedTopicLink {
  subject: string;
  angle: string;
  keywords: string[];
}

export interface ConnectedTopicDef {
  id: string;
  title: string;
  category: string;
  summary: string;
  links: ConnectedTopicLink[];
}

export const CONNECTED_TOPICS: ConnectedTopicDef[] = [
  {
    id: 'tb',
    title: 'Tuberculosis (TB) — Multidisciplinary Chain',
    category: 'Infectious · Multisystem · Skin',
    summary: 'Follows Mycobacterium tuberculosis from acid-fast microbiology & caseating granulomas to cutaneous TB (Lupus vulgaris, scrofuloderma), pulmonary/Pott TB, NTEP, and RIPE pharmacology.',
    links: [
      { subject: 'Microbiology', angle: 'Ziehl-Neelsen, LJ medium, Mantoux & IGRA', keywords: ['tuberculosis', 'mycobacter', 'ziehl', 'lj medium', 'acid fast', 'afb', 'mantoux'] },
      { subject: 'Pathology', angle: 'Caseating granuloma, Langhans giant cell & Ghon complex', keywords: ['tuberculosis', 'caseous', 'caseating', 'granuloma', 'ghon', 'langhans'] },
      { subject: 'Dermatology', angle: 'Lupus vulgaris (apple-jelly), Scrofuloderma & TVC', keywords: ['lupus vulgaris', 'apple jelly', 'apple-jelly', 'scrofuloderma', 'verrucosa cutis', 'cutaneous tuberculosis', 'erythema induratum', 'bazin', 'tuberculid', 'diascopy'] },
      { subject: 'Medicine', angle: 'Pulmonary, miliary, pleural & CNS TB', keywords: ['tuberculosis', 'mantoux', 'pleural', 'ada', 'miliary', 'tuberculous meningitis'] },
      { subject: 'Pharmacology', angle: 'RIPE, Bedaquiline, Linezolid & adverse effects', keywords: ['isoniazid', 'rifampicin', 'pyrazinamide', 'ethambutol', 'bedaquiline', 'streptomycin'] },
      { subject: 'Orthopedics', angle: 'Pott spine, gibbus & cold abscess', keywords: ['pott', 'caries spine', 'cold abscess', 'gibbus', 'tuberculous'] },
      { subject: 'Community Medicine', angle: 'NTEP / RNTCP, DOTS & BCG vaccine', keywords: ['ntep', 'rntcp', 'bcg', 'dots', 'nikshay'] },
    ],
  },
  {
    id: 'tinea',
    title: 'Tinea & Superficial Mycoses',
    category: 'Micro · Skin · Pharma',
    summary: 'Connects dermatophyte mycology (Trichophyton, Microsporum, Epidermophyton) with clinical tinea presentations and antifungal therapy.',
    links: [
      { subject: 'Microbiology', angle: 'Dermatophytes & KOH mount', keywords: ['dermatophyte', 'tinea', 'malassezia', 'trichophyton', 'koh'] },
      { subject: 'Dermatology', angle: 'Tinea capitis, corporis & Wood lamp', keywords: ['tinea', 'pityriasis', 'wood lamp', 'kerion'] },
      { subject: 'Pharmacology', angle: 'Terbinafine, Griseofulvin & Azoles', keywords: ['terbinafine', 'griseofulvin', 'fluconazole', 'itraconazole', 'ketoconazole'] },
    ],
  },
  {
    id: 'sti',
    title: 'STIs & Genital Ulcer Syndromes',
    category: 'Micro · Skin · OBG · Pharma',
    summary: 'Links Syphilis, Chancroid, LGV, Donovanosis, and HSV across pathogen lab diagnosis, ulcer morphology, pregnancy risk, and syndromic treatment.',
    links: [
      { subject: 'Microbiology', angle: 'Treponema, H. ducreyi & Chlamydia', keywords: ['syphilis', 'treponema', 'chancroid', 'chlamydia', 'lgv', 'gonorrhoeae'] },
      { subject: 'Dermatology', angle: 'Painful vs painless genital ulcers', keywords: ['chancre', 'chancroid', 'donovanosis', 'syphilis', 'lgv'] },
      { subject: 'Obstetrics & Gynecology', angle: 'PID, vertical transmission & screening', keywords: ['syphilis', 'vdrl', 'pid', 'gonorrhea'] },
      { subject: 'Pharmacology', angle: 'Benzathine penicillin, Azithromycin & Doxycycline', keywords: ['benzathine', 'penicillin', 'azithromycin', 'doxycycline', 'ceftriaxone'] },
    ],
  },
  {
    id: 'diabetes',
    title: 'Diabetes Mellitus & Complications',
    category: 'Biochem · Path · Med · Eye · Pharma',
    summary: 'Continuous chain from insulin/glucagon biochemistry and islet pathology to DKA/HHS, diabetic retinopathy, and oral/injectable drugs.',
    links: [
      { subject: 'Biochemistry', angle: 'Glycolysis, ketogenesis & GLUT4', keywords: ['insulin', 'glucagon', 'ketone', 'glut', 'hba1c'] },
      { subject: 'Pathology', angle: 'Islet amyloid & Kimmelstiel-Wilson', keywords: ['diabetes', 'kimmelstiel', 'amyloid'] },
      { subject: 'Medicine', angle: 'DKA, HHS & chronic complications', keywords: ['diabetes', 'dka', 'hhs', 'hypoglycemia'] },
      { subject: 'Ophthalmology', angle: 'NPDR, PDR & macular edema', keywords: ['diabetic retinopathy', 'neovascularization'] },
      { subject: 'Pharmacology', angle: 'Metformin, Sulfonylureas, SGLT2i & GLP-1', keywords: ['metformin', 'glipizide', 'glimepiride', 'empagliflozin', 'liraglutide', 'sitagliptin'] },
    ],
  },
  {
    id: 'hypertension',
    title: 'Hypertension, RAAS & Antihypertensives',
    category: 'Physio · Med · OBG · Pharma',
    summary: 'Links baroreceptor/RAAS physiology to essential/secondary hypertension, preeclampsia, and targeted antihypertensive pharmacology.',
    links: [
      { subject: 'Physiology', angle: 'Baroreceptors & RAAS regulation', keywords: ['baroreceptor', 'renin', 'angiotensin', 'aldosterone', 'blood pressure'] },
      { subject: 'Medicine', angle: 'Secondary HTN & hypertensive crisis', keywords: ['hypertension', 'pheochromocytoma', 'coarctation'] },
      { subject: 'Obstetrics & Gynecology', angle: 'Preeclampsia, eclampsia & MgSO4', keywords: ['preeclampsia', 'eclampsia', 'magnesium sulfate'] },
      { subject: 'Pharmacology', angle: 'ACEi, ARBs, CCBs & Diuretics', keywords: ['enalapril', 'losartan', 'amlodipine', 'furosemide', 'hydrochlorothiazide', 'labetalol'] },
    ],
  },
  {
    id: 'thyroid',
    title: 'Thyroid & Parathyroid Axis',
    category: 'Anat · Physio · Path · Surg · Pharma',
    summary: 'Traces thyroid embryology & RLN anatomy through T3/T4 synthesis, thyroiditis/carcinomas, thyroidectomy, and antithyroid drugs.',
    links: [
      { subject: 'Anatomy', angle: 'Thyroid blood supply & RLN', keywords: ['thyroid', 'recurrent laryngeal', 'thyroglossal'] },
      { subject: 'Physiology', angle: 'Iodide trapping & T3/T4', keywords: ['thyroid', 't3', 't4', 'pth', 'calcitonin'] },
      { subject: 'Pathology', angle: 'Papillary, follicular & Hashimoto', keywords: ['papillary', 'hashimoto', 'graves', 'medullary'] },
      { subject: 'Surgery', angle: 'Thyroidectomy & MEN syndromes', keywords: ['thyroidectomy', 'parathyroid', 'men 2'] },
      { subject: 'Pharmacology', angle: 'PTU, Methimazole & Levothyroxine', keywords: ['propylthiouracil', 'methimazole', 'levothyroxine'] },
    ],
  },
  {
    id: 'malaria',
    title: 'Malaria & Vector Control',
    category: 'Micro · Path · Med · Pharma · PSM',
    summary: 'Follows Plasmodium life cycle and peripheral smear findings through severe malaria, artemisinin therapy, and vector control.',
    links: [
      { subject: 'Microbiology', angle: 'Plasmodium spp. & peripheral smear', keywords: ['malaria', 'plasmodium', 'falciparum', 'vivax'] },
      { subject: 'Medicine', angle: 'Cerebral malaria & blackwater fever', keywords: ['malaria', 'cerebral'] },
      { subject: 'Pharmacology', angle: 'ACT, Chloroquine & Primaquine', keywords: ['chloroquine', 'artemisinin', 'primaquine', 'artesunate'] },
      { subject: 'Community Medicine', angle: 'Anopheles control & NVBDCP', keywords: ['anopheles', 'nvbdcp', 'malaria'] },
    ],
  },
  {
    id: 'hiv',
    title: 'HIV & Opportunistic Infections',
    category: 'Micro · Med · Pharma · PSM',
    summary: 'Connects HIV structure and CD4 decline to Pneumocystis, Cryptococcus, Toxoplasma, and HAART regimens.',
    links: [
      { subject: 'Microbiology', angle: 'HIV replication & opportunistic fungi', keywords: ['hiv', 'gp120', 'pneumocystis', 'cryptococcus', 'toxoplasma'] },
      { subject: 'Medicine', angle: 'AIDS-defining illnesses & prophylaxis', keywords: ['hiv', 'cd4', 'kaposi'] },
      { subject: 'Pharmacology', angle: 'NRTIs, NNRTIs & Integrase inhibitors', keywords: ['tenofovir', 'zidovudine', 'ritonavir', 'efavirenz', 'dolutegravir'] },
      { subject: 'Community Medicine', angle: 'NACO guidelines & PEP', keywords: ['naco', 'hiv'] },
    ],
  },
  {
    id: 'ihd',
    title: 'Ischemic Heart Disease & ACS',
    category: 'Anat · Physio · Path · Med · Pharma',
    summary: 'Links coronary anatomy and ECG physiology to MI pathology timeline, STEMI reperfusion, and antiplatelet/statin therapy.',
    links: [
      { subject: 'Anatomy', angle: 'Coronary arteries & dominance', keywords: ['coronary', 'lad', 'circumflex'] },
      { subject: 'Physiology', angle: 'Coronary flow & cardiac cycle', keywords: ['coronary', 'frank-starling', 'ecg'] },
      { subject: 'Pathology', angle: 'Atherosclerosis & MI timeline', keywords: ['myocardial infarction', 'atherosclerosis', 'contraction band'] },
      { subject: 'Medicine', angle: 'STEMI, NSTEMI & arrhythmias', keywords: ['stemi', 'troponin', 'angina', 'pci'] },
      { subject: 'Pharmacology', angle: 'Antiplatelets, anticoagulants & statins', keywords: ['clopidogrel', 'aspirin', 'atorvastatin', 'heparin', 'tpa'] },
    ],
  },
  {
    id: 'jaundice',
    title: 'Jaundice & Bilirubin Metabolism',
    category: 'Biochem · Path · Surg · Peds',
    summary: 'Connects heme catabolism and UDP-GT conjugation to viral hepatitis, obstructive jaundice/ERCP, and neonatal kernicterus.',
    links: [
      { subject: 'Biochemistry', angle: 'Heme breakdown & bilirubin conjugation', keywords: ['bilirubin', 'heme', 'glucuronyl', 'crigler'] },
      { subject: 'Medicine', angle: 'Viral hepatitis & cirrhosis', keywords: ['hepatitis', 'cirrhosis', 'jaundice'] },
      { subject: 'Surgery', angle: 'Choledocholithiasis, cholangitis & ERCP', keywords: ['cholangitis', 'cholecyst', 'ercp', 'gallstone'] },
      { subject: 'Pediatrics', angle: 'Neonatal jaundice & kernicterus', keywords: ['kernicterus', 'phototherapy', 'biliary atresia', 'neonatal'] },
    ],
  },
  {
    id: 'anemia',
    title: 'Anemias & Hematopoiesis',
    category: 'Biochem · Path · Med',
    summary: 'Traces iron/folate/B12 biochemistry through microcytic, megaloblastic, and hemolytic anemias.',
    links: [
      { subject: 'Biochemistry', angle: 'Iron absorption, B12 & folate trap', keywords: ['folate', 'b12', 'iron', 'heme'] },
      { subject: 'Pathology', angle: 'Microcytic, megaloblastic & hemolytic', keywords: ['anemia', 'thalassemia', 'sickle', 'spherocytosis', 'g6pd'] },
      { subject: 'Medicine', angle: 'Clinical workup & transfusions', keywords: ['anemia', 'reticulocyte', 'ferritin'] },
    ],
  },
  {
    id: 'sle',
    title: 'Systemic Lupus Erythematosus (SLE) & Autoimmunity',
    category: 'Immuno · Path · Derma · Med · OBG',
    summary: 'Connects Type III hypersensitivity & ANA/anti-dsDNA serology to malar/discoid rash, lupus nephritis, neonatal lupus, and immunosuppressants.',
    links: [
      { subject: 'Pathology', angle: 'Type III hypersensitivity, Libman-Sacks & wire-loop', keywords: ['sle', 'lupus', 'ana', 'dsdna', 'libman', 'wire-loop', 'hematoxylin body'] },
      { subject: 'Dermatology', angle: 'Malar butterfly rash, discoid lupus & photosensitivity', keywords: ['lupus erythematosus', 'malar', 'discoid', 'butterfly rash', 'photosensitivity'] },
      { subject: 'Medicine', angle: 'Lupus nephritis, SLICC criteria & antiphospholipid', keywords: ['sle', 'lupus', 'antiphospholipid', 'anti-smith', 'dsdna'] },
      { subject: 'Pharmacology', angle: 'Hydroxychloroquine, Steroids & Belimumab', keywords: ['hydroxychloroquine', 'belimumab', 'azathioprine', 'mycophenolate'] },
    ],
  },
  {
    id: 'epilepsy',
    title: 'Seizures, Epilepsy & Antiepileptics',
    category: 'Physio · Med · Peds · Pharma',
    summary: 'Links EEG rhythms and synaptic neurotransmission to status epilepticus, febrile seizures, and antiepileptic mechanisms.',
    links: [
      { subject: 'Physiology', angle: 'EEG waves & GABA/Glutamate', keywords: ['eeg', 'synapse', 'gaba'] },
      { subject: 'Medicine', angle: 'Status epilepticus & seizure types', keywords: ['seizure', 'status epilepticus', 'epilepsy'] },
      { subject: 'Pediatrics', angle: 'Febrile seizures & West syndrome', keywords: ['febrile seizure', 'west syndrome', 'infantile spasm'] },
      { subject: 'Pharmacology', angle: 'Valproate, Phenytoin & Ethosuximide', keywords: ['phenytoin', 'valproate', 'carbamazepine', 'ethosuximide', 'levetiracetam'] },
    ],
  },
];

/**
 * Complete 19-Subject MBBS Curriculum Taxonomy (Core Topics -> Subtopics).
 * Subtopics with 0 questions render as blank squares in the Heatmap Grid
 * so new questions can be added to them over time.
 */
export const SUBJECT_TAXONOMY: Record<string, CoreTopicGroup[]> = {
  Anatomy: [
    { coreTopic: 'General & Embryology', subtopics: ['General Anatomy', 'Gametogenesis & Early Embryo', 'Pharyngeal Arches', 'Cardiovascular Embryology', 'Neuroembryology', 'Histology'] },
    { coreTopic: 'Upper Limb', subtopics: ['Brachial Plexus', 'Shoulder & Axilla', 'Arm & Forearm', 'Hand & Wrist'] },
    { coreTopic: 'Lower Limb', subtopics: ['Gluteal Region & Hip', 'Thigh & Femoral Triangle', 'Knee & Leg', 'Foot & Ankle'] },
    { coreTopic: 'Head & Neck', subtopics: ['Skull & Osteology', 'Face & Scalp', 'Neck & Triangles', 'Cranial Nerves', 'Pharynx & Larynx'] },
    { coreTopic: 'Thorax & Abdomen', subtopics: ['Thoracic Wall & Mediastinum', 'Heart & Great Vessels', 'GI Tract & Peritoneum', 'Liver, Biliary & Pancreas', 'Retroperitoneum & Kidney'] },
    { coreTopic: 'Pelvis & Neuroanatomy', subtopics: ['Pelvis & Perineum', 'Spinal Cord & Brainstem', 'Cerebrum & Basal Ganglia', 'Cerebellum & Ventricles'] },
  ],
  Physiology: [
    { coreTopic: 'General & Nerve-Muscle', subtopics: ['Cell Membrane & Transport', 'Homeostasis & Body Fluids', 'Neuromuscular Junction', 'Skeletal & Smooth Muscle'] },
    { coreTopic: 'Cardiovascular', subtopics: ['Cardiac Action Potential', 'Cardiac Cycle & Output', 'Hemodynamics & BP', 'Coronary & Special Circulations'] },
    { coreTopic: 'Respiratory', subtopics: ['Mechanics of Breathing', 'Spirometry & Lung Volumes', 'Gas Exchange & Transport', 'Regulation of Respiration'] },
    { coreTopic: 'Renal & Acid-Base', subtopics: ['GFR & Renal Clearance', 'Tubular Reabsorption', 'Countercurrent Mechanism', 'Acid-Base Balance'] },
    { coreTopic: 'GI & Endocrine', subtopics: ['GI Motility & Secretions', 'Pituitary & Hypothalamus', 'Thyroid & Parathyroid', 'Adrenal & Pancreas', 'Reproductive Physiology'] },
    { coreTopic: 'Neurophysiology', subtopics: ['Sensory & Pain Pathways', 'Motor Control & Reflexes', 'Sleep, EEG & Limbic System', 'Special Senses Physiology'] },
  ],
  Biochemistry: [
    { coreTopic: 'Enzymes & Bioenergetics', subtopics: ['Enzyme Kinetics', 'Enzyme Inhibition', 'Electron Transport Chain', 'Oxidative Phosphorylation'] },
    { coreTopic: 'Carbohydrates', subtopics: ['Glycolysis & PDH', 'TCA Cycle', 'Gluconeogenesis', 'Glycogen Metabolism', 'HMP Shunt & Fructose/Galactose'] },
    { coreTopic: 'Lipids', subtopics: ['Fatty Acid Oxidation', 'Ketone Bodies', 'Lipid Synthesis', 'Cholesterol & Lipoproteins', 'Sphingolipidoses'] },
    { coreTopic: 'Amino Acids & Proteins', subtopics: ['Protein Structure & Collagen', 'Urea Cycle', 'Aromatic Amino Acids', 'Sulfur Amino Acids', 'Heme & Porphyrias'] },
    { coreTopic: 'Molecular & Genetics', subtopics: ['DNA Replication & Repair', 'Transcription & RNA', 'Translation & Regulation', 'Recombinant DNA & PCR', 'Purine & Pyrimidine Metabolism'] },
    { coreTopic: 'Nutrition & Vitamins', subtopics: ['Water-Soluble Vitamins', 'Fat-Soluble Vitamins', 'Minerals & Trace Elements'] },
  ],
  Pathology: [
    { coreTopic: 'General Pathology', subtopics: ['Cell Injury & Necrosis', 'Apoptosis & Autophagy', 'Acute & Chronic Inflammation', 'Wound Healing & Repair', 'Hemodynamics & Shock', 'Amyloidosis'] },
    { coreTopic: 'Neoplasia & Genetics', subtopics: ['Neoplasia Biology', 'Oncogenes & Tumor Suppressors', 'Paraneoplastic Syndromes', 'Mendelian Genetics', 'Chromosomal Disorders'] },
    { coreTopic: 'Immunopathology', subtopics: ['Hypersensitivity Reactions', 'Autoimmune Diseases', 'Transplant Rejection', 'Immunodeficiency'] },
    { coreTopic: 'Hematopathology', subtopics: ['Microcytic & Megaloblastic Anemia', 'Hemolytic Anemias', 'Acute & Chronic Leukemias', 'Lymphomas (HL & NHL)', 'Plasma Cell Disorders', 'Coagulation & Platelets'] },
    { coreTopic: 'Systemic Pathology', subtopics: ['Cardiovascular Pathology', 'Pulmonary Pathology', 'GI & Liver Pathology', 'Renal Pathology', 'CNS & Endocrine Pathology'] },
  ],
  Pharmacology: [
    { coreTopic: 'General & Autonomic', subtopics: ['Pharmacokinetics', 'Pharmacodynamics', 'Cholinergic Drugs', 'Anticholinergic Drugs', 'Adrenergic Agonists', 'Adrenergic Antagonists'] },
    { coreTopic: 'Cardiovascular & Renal', subtopics: ['Antihypertensives', 'Diuretics', 'Antiarrhythmics', 'Heart Failure & Antianginals', 'Hypolipidemic Drugs', 'Anticoagulants & Antiplatelets'] },
    { coreTopic: 'CNS Pharmacology', subtopics: ['Sedatives & Anxiolytics', 'Antidepressants & Mood', 'Antipsychotics', 'Antiepileptics', 'Opioids & Analgesics', 'Parkinson & Dementia Drugs'] },
    { coreTopic: 'Antimicrobials', subtopics: ['Beta-Lactams', 'Protein Synthesis Inhibitors', 'Fluoroquinolones & Folate', 'Antitubercular Drugs', 'Antivirals', 'Antifungals & Antiparasitics'] },
    { coreTopic: 'Endocrine, GI & Chemo', subtopics: ['Diabetes Drugs', 'Thyroid & Corticosteroids', 'GI & Respiratory Drugs', 'Cancer Chemotherapy', 'Monoclonal Antibodies & Toxicology'] },
  ],
  Microbiology: [
    { coreTopic: 'General & Immunology', subtopics: ['General Microbiology', 'Sterilization & Disinfection', 'Innate & Adaptive Immunity', 'Antibodies & Complement', 'Hypersensitivity & Vaccines'] },
    { coreTopic: 'Bacteriology', subtopics: ['Gram-Positive Cocci', 'Gram-Positive Bacilli', 'Gram-Negative Cocci', 'Enterobacteriaceae', 'Non-Fermenters & Vibrios', 'Mycobacteria', 'Spirochetes & Atypicals'] },
    { coreTopic: 'Virology', subtopics: ['DNA Viruses', 'RNA Respiratory Viruses', 'Hepatitis Viruses', 'Retroviruses (HIV)', 'Arboviruses & Rabies'] },
    { coreTopic: 'Parasitology', subtopics: ['Protozoology (Intestinal)', 'Protozoology (Blood & Tissue)', 'Helminthology (Cestodes)', 'Helminthology (Trematodes)', 'Helminthology (Nematodes)'] },
    { coreTopic: 'Mycology', subtopics: ['Superficial & Subcutaneous Mycoses', 'Systemic & Opportunistic Mycoses'] },
  ],
  Medicine: [
    { coreTopic: 'Cardiology', subtopics: ['Ischemic Heart Disease', 'Arrhythmias & ECG', 'Valvular Heart Disease', 'Heart Failure & Cardiomyopathy', 'Hypertension & Pericardium'] },
    { coreTopic: 'Pulmonology', subtopics: ['Obstructive Lung Disease', 'Restrictive & Interstitial', 'Pleural Disease & Pneumothorax', 'Pulmonary Vascular & PE', 'Respiratory Infections'] },
    { coreTopic: 'Neurology', subtopics: ['Stroke & Cerebrovascular', 'Seizures & Epilepsy', 'Movement Disorders', 'Demyelinating & Neuromuscular', 'CNS Infections & Dementia'] },
    { coreTopic: 'GI & Hepatology', subtopics: ['Esophagus & Stomach', 'IBD & Malabsorption', 'Viral Hepatitis & Cirrhosis', 'Portal Hypertension & Ascites', 'Pancreatitis & Biliary'] },
    { coreTopic: 'Nephrology & Endo', subtopics: ['AKI & CKD', 'Glomerular Diseases', 'Electrolytes & Acid-Base', 'Diabetes & Metabolic', 'Thyroid, Adrenal & Pituitary'] },
    { coreTopic: 'Rheumatology & Heme', subtopics: ['SLE & Vasculitis', 'Arthritis & Gout', 'Anemias & Bleeding', 'Hematologic Malignancies', 'Infectious Medicine & HIV'] },
  ],
  Surgery: [
    { coreTopic: 'General & Trauma', subtopics: ['Shock & Resuscitation', 'Trauma & ATLS', 'Burns & Wound Healing', 'Sutures & Surgical Infections', 'Fluid & Nutrition'] },
    { coreTopic: 'GI & Hepatobiliary', subtopics: ['Esophagus & Stomach', 'Small Bowel & Appendix', 'Colorectal Surgery', 'Hernias & Abdominal Wall', 'Liver, Gallbladder & Pancreas'] },
    { coreTopic: 'Endocrine & Breast', subtopics: ['Breast Disease', 'Thyroid & Parathyroid', 'Adrenal & MEN Syndromes'] },
    { coreTopic: 'Vascular & Thoracic', subtopics: ['Arterial Disease & Aneurysms', 'Venous Disease & DVT', 'Thoracic & Cardiothoracic'] },
    { coreTopic: 'Urology & Neurosurgery', subtopics: ['Renal Stones & Obstruction', 'Prostate & Bladder', 'Testicular & Scrotal', 'Neurosurgery & Head Injury'] },
  ],
  'Obstetrics & Gynecology': [
    { coreTopic: 'Obstetrics', subtopics: ['Antenatal Care & Physiology', 'Early Pregnancy & Ectopic', 'Hypertensive Disorders', 'Antepartum Hemorrhage', 'Medical Disorders in Pregnancy', 'Twin & Rh Isoimmunization'] },
    { coreTopic: 'Labor & Puerperium', subtopics: ['Normal Labor & Partograph', 'Malpresentations', 'Operative Delivery', 'Postpartum Hemorrhage & Sepsis'] },
    { coreTopic: 'Gynecology', subtopics: ['Menstrual Disorders & PCOS', 'Amenorrhea & Infertility', 'Endometriosis & Fibroids', 'Pelvic Organ Prolapse', 'Contraception'] },
    { coreTopic: 'Gynecologic Oncology', subtopics: ['Cervical Cancer & Screening', 'Endometrial Cancer', 'Ovarian Tumors', 'Gestational Trophoblastic Disease'] },
  ],
  Pediatrics: [
    { coreTopic: 'Neonatology', subtopics: ['Neonatal Resuscitation & Apgar', 'Neonatal Jaundice', 'Neonatal Respiratory Distress', 'Neonatal Sepsis & Prematurity'] },
    { coreTopic: 'Growth & Nutrition', subtopics: ['Normal Growth & Milestones', 'Malnutrition (PEM)', 'Vitamin Deficiencies & Rickets', 'Immunization & Breastfeeding'] },
    { coreTopic: 'Systemic Pediatrics', subtopics: ['Congenital Heart Disease', 'Pediatric Nephrology', 'Pediatric Neurology', 'Pediatric GI & Diarrhea', 'Pediatric Hematology & Oncology'] },
    { coreTopic: 'Genetics & Infections', subtopics: ['Chromosomal & Metabolic Disorders', 'Pediatric Infectious Diseases'] },
  ],
  'Community Medicine': [
    { coreTopic: 'Epidemiology', subtopics: ['Measures of Disease Frequency', 'Observational Studies', 'Experimental Studies (RCT)', 'Screening & Diagnostic Tests', 'Bias & Confounding'] },
    { coreTopic: 'Biostatistics', subtopics: ['Measures of Central Tendency', 'Normal Distribution & Sampling', 'Tests of Significance', 'Correlation & Regression'] },
    { coreTopic: 'Programs & Vaccines', subtopics: ['Immunization & Cold Chain', 'National Health Programs', 'Communicable Disease Control', 'Vector-Borne Diseases'] },
    { coreTopic: 'Environment & Health', subtopics: ['Water, Air & Waste Management', 'Nutrition & Epidemiology', 'Demography & Family Planning', 'Occupational & Disaster Health'] },
  ],
  Ophthalmology: [
    { coreTopic: 'Anterior Segment', subtopics: ['Conjunctiva & Trachoma', 'Cornea & Keratitis', 'Uvea & Sclera', 'Lens & Cataract', 'Glaucoma'] },
    { coreTopic: 'Posterior Segment', subtopics: ['Retinal Vascular Disease', 'Retinal Detachment & Macula', 'Optic Nerve & Papilledema'] },
    { coreTopic: 'Refraction & Orbit', subtopics: ['Optics & Refractive Errors', 'Strabismus & Squint', 'Eyelids, Lacrimal & Orbit', 'Neuro-Ophthalmology'] },
  ],
  ENT: [
    { coreTopic: 'Otology', subtopics: ['External & Middle Ear', 'CSOM & Cholesteatoma', 'Otosclerosis & Hearing Tests', 'Inner Ear & Vertigo', 'Facial Nerve'] },
    { coreTopic: 'Rhinology', subtopics: ['Nasal Septum & Epistaxis', 'Sinusitis & Polyps', 'Nasal Masses & Angiofibroma'] },
    { coreTopic: 'Larynx & Neck', subtopics: ['Pharynx & Tonsils', 'Larynx & Vocal Cords', 'Tracheostomy & Stridor', 'Neck Spaces & Salivary Glands'] },
  ],
  'Forensic Medicine': [
    { coreTopic: 'Identification & Thanatology', subtopics: ['Personal Identification & Age', 'Changes After Death', 'Asphyxial Deaths', 'Autopsy & Exhumation'] },
    { coreTopic: 'Traumatology & Law', subtopics: ['Mechanical Injuries', 'Firearm & Thermal Injuries', 'Sexual Offenses', 'Medical Jurisprudence & IPC/BNS'] },
    { coreTopic: 'Toxicology', subtopics: ['Corrosives & Heavy Metals', 'Agricultural & Plant Poisons', 'CNS Poisons & Alcohol', 'Snakebite & Envenomation'] },
  ],
  Orthopedics: [
    { coreTopic: 'Trauma', subtopics: ['Upper Limb Fractures', 'Lower Limb Fractures', 'Dislocations', 'Pelvis & Spine Trauma', 'Peripheral Nerve Injuries'] },
    { coreTopic: 'Infections & Tumors', subtopics: ['Osteomyelitis & Septic Arthritis', 'Skeletal Tuberculosis', 'Benign Bone Tumors', 'Malignant Bone Tumors'] },
    { coreTopic: 'Pediatric & Degenerative', subtopics: ['Pediatric Orthopedics', 'Metabolic Bone Disease', 'Arthritis & Spine Disorders'] },
  ],
  Dermatology: [
    { coreTopic: 'Infections', subtopics: ['Bacterial & Viral Skin', 'Fungal Infections', 'Leprosy (Hansen Disease)', 'STIs & Genital Ulcers', 'Parasitic Infestations'] },
    { coreTopic: 'Inflammatory & Bullous', subtopics: ['Papulosquamous Disorders', 'Eczema & Contact Dermatitis', 'Vesiculobullous Disorders', 'Drug Reactions & Urticaria'] },
    { coreTopic: 'Appendages & Pigment', subtopics: ['Pigmentary Disorders', 'Hair & Nail Disorders', 'Skin Tumors'] },
  ],
  Psychiatry: [
    { coreTopic: 'Psychotic & Mood', subtopics: ['Schizophrenia & Psychosis', 'Depressive Disorders', 'Bipolar & Mania'] },
    { coreTopic: 'Neurotic & Eating', subtopics: ['Anxiety & Panic Disorders', 'OCD & PTSD', 'Somatoform & Dissociative', 'Eating & Sleep Disorders'] },
    { coreTopic: 'Organic, Substance & Child', subtopics: ['Substance Use Disorders', 'Delirium & Dementia', 'Child Psychiatry & Personality', 'Psychopharmacology & ECT'] },
  ],
  Radiology: [
    { coreTopic: 'Physics & Contrast', subtopics: ['Radiation Physics & Protection', 'Contrast Media', 'Ultrasound & Doppler'] },
    { coreTopic: 'Systemic Imaging', subtopics: ['Chest & Cardiac Imaging', 'Neuroradiology', 'GI & Hepatobiliary Imaging', 'GU & Musculoskeletal Imaging', 'Nuclear Medicine & Radiotherapy'] },
  ],
  Anesthesia: [
    { coreTopic: 'Pharmacology', subtopics: ['Inhalational Anesthetics', 'Intravenous Anesthetics', 'Muscle Relaxants', 'Local Anesthetics'] },
    { coreTopic: 'Airway & Techniques', subtopics: ['Airway Management', 'Anesthesia Circuits & Monitoring', 'Regional & Spinal Anesthesia', 'CPR & Critical Care'] },
  ],
};
