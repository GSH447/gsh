/**
 * Lead clinicians. One entry per profile page (/who-we-are/our-clinicians/<slug>).
 * n name · pn post-nominals · t title · sp specialty · img photo file in
 * /public/assets/images/clinicians · pos photo focus · intro · av availability
 * (blank = not shown) · g [[heading, [item | [item, [sub-items]]]]] · u service
 * pages this clinician leads (ids from routes.js) · svc service name for the form.
 * To add a clinician: add an entry here and a photo. Nothing else changes.
 */
export const CLINICIANS = {
  "augustine-olugbemi": {
    "n": "Dr Augustine Olugbemi",
    "pn": "BSc, MBBS, FWACS (CTh), FMCS (CTh), MMed",
    "t": "Consultant Cardiothoracic and Vascular Surgeon",
    "sp": "Cardiac, thoracic and vascular surgery",
    "img": "clin-augustine.jpg",
    "pos": "50% 30%",
    "intro": "Dr Augustine Olugbemi is a consultant cardiothoracic and vascular surgeon. He is the clinician for all cardiac, thoracic and vascular services at Gracespring Hospitals, for adults and children: open-heart surgery, bypass, pacemakers, lung, oesophageal and chest surgery, and operations on the arteries and veins, including aneurysms and varicose veins. His patients are supported on site by the adult intensive care unit, echocardiography, a laparoscopic tower for thoracoscopic (VATS) procedures, a C-arm for endovascular procedures, and the dialysis unit.",
    "av": "Based at Gracespring Hospitals full time.",
    "g": [
      [
        "Cardiac surgery",
        [
          "Open-heart surgery for adults and children",
          "Congenital heart conditions: ASD, VSD, tetralogy of Fallot and coarctation of the aorta",
          "PDA ligation",
          "Heart valve repair and replacement",
          "Coronary artery bypass grafting (CABG)",
          "Removal of heart tumours (atrial myxoma)",
          "Pacemaker insertion and device interrogation"
        ]
      ],
      [
        "Thoracic surgery",
        [
          "Open thoracic (chest) surgery, including lung and chest cancers",
          "Video-assisted thoracoscopic surgery (VATS), diagnostic and therapeutic, including lobectomy, PDA ligation, pleurodesis and excisions",
          "Diagnostic thoracoscopy and CT-guided thoracoscopic biopsies",
          "Flexible and rigid bronchoscopy, diagnostic and therapeutic, including foreign body removal",
          "Oesophageal operations, including rigid oesophagoscopy, foreign body removal and oesophageal stenting",
          "Diaphragmatic hernia, eventration of the diaphragm and hiatus hernia",
          "Chest drains and pleurodesis for fluid or air around the lung"
        ]
      ],
      [
        "Vascular surgery",
        [
          "Clot removal (embolectomy)",
          "Vascular bypass and limb revascularisation",
          "Aortic aneurysm repair, open and endovascular (EVAR)",
          "Varicose vein treatment",
          "Dialysis access: AV fistula and basilic vein transposition",
          "IVC filter insertion and removal",
          "PICC, Groshong and central venous lines"
        ]
      ]
    ],
    "u": [
      "heart",
      "thoracic",
      "vascular",
      "cardiac-devices"
    ],
    "svc": "Cardiothoracic and vascular consultation"
  },
  "jola-olugbemi": {
    "n": "Dr Jola Olugbemi",
    "pn": "FRCS (Gen Surg, Eng), FWACS (Gen Surg), FMCS (Gen Surg), ChM (Gen Surg), PgCert (Med Edu)",
    "t": "Consultant Colorectal and General Surgeon",
    "sp": "Colorectal and general surgery",
    "img": "clin-jola.jpg",
    "pos": "50% 30%",
    "intro": "Dr Jola Olugbemi is a consultant colorectal and general surgeon with specialist registration in Nigeria and the United Kingdom. She currently practises as a consultant surgeon in the UK, where she performs complex laparoscopic and robotic colorectal procedures, including cancer resections. She completed an Advanced Colorectal and Robotic Surgery Fellowship at the Royal Marsden Hospital, and is trained in open and keyhole (laparoscopic) surgery and in endoscopy.",
    "av": "Operates at Gracespring Hospitals on scheduled dates. Consultations in person or by teleconsultation.",
    "g": [
      [
        "General surgery",
        [
          "Groin hernias: inguinal, inguinoscrotal and femoral",
          "Abdominal wall hernias: umbilical, paraumbilical and epigastric",
          "Incisional hernia repair, including complex repairs",
          "Gallbladder removal (cholecystectomy) for gallstones",
          "Appendicectomy for appendicitis",
          "Diagnostic laparoscopy and adhesiolysis",
          "Pilonidal sinus, including recurrent and complex disease (Bascom, Karydakis, rhomboid flap)"
        ]
      ],
      [
        "Keyhole (minimally invasive) surgery",
        [
          "Laparoscopic rectal surgery, including rectal cancer operations",
          "Laparoscopic colon (bowel) surgery, including cancer resections",
          "Laparoscopic hernia repair",
          "Laparoscopic cholecystectomy (keyhole gallbladder removal)",
          "Laparoscopic appendicectomy"
        ]
      ],
      [
        "Colorectal specialist",
        [
          "Rectal cancer operations",
          "Bowel (colon) cancer, including complex cancer resections",
          "Small bowel cancer",
          "Stoma formation, closure and reversal",
          "Parastomal hernia repair",
          "Diverticular disease",
          "Haemorrhoids (piles): banding, injection sclerotherapy, haemorrhoidectomy, haemorrhoidal artery ligation operation (HALO)",
          "Anal fissure, fistula (fistulotomy, fistulectomy, seton) and skin tags",
          "Pelvic floor: rectal prolapse, faecal incontinence and chronic constipation"
        ]
      ],
      [
        "Endoscopy",
        [
          "Gastroscopy (upper GI endoscopy, OGD)",
          "Colonoscopy",
          "Flexible sigmoidoscopy",
          "Bowel cancer screening",
          "Polyp removal",
          "Colonic stenting"
        ]
      ]
    ],
    "u": [
      "surgery"
    ],
    "svc": "Colorectal and general surgery consultation"
  },
  "esther-aihevba": {
    "n": "Dr Esther Aihevba",
    "pn": "MBBS, FWACP (Family Medicine)",
    "t": "Consultant Family Physician",
    "sp": "Family medicine",
    "img": "clin-esther.jpg",
    "pos": "50% 30%",
    "intro": "Dr Esther Aihevba is a consultant family physician and a Fellow of the West African College of Physicians (Family Medicine). She provides consultant-led general medical care for children and adults, including older people, and coordinates care with Gracespring's specialists. She trained in family medicine at the University of Benin Teaching Hospital and has worked in hospital and general practice since 2008. Her particular interests are diabetes care and preventive health, which she brings to Gracespring's PrimeCheck health checks.",
    "av": "",
    "g": [
      [
        "Everyday and urgent care",
        [
          "Consultant-led general medical care for children and adults, including older people",
          "Fever, malaria and other infections",
          "New and undiagnosed symptoms, with referral to Gracespring's specialists when needed",
          "Minor procedures in clinic"
        ]
      ],
      [
        "Long-term conditions",
        [
          "Diabetes care, including blood sugar control and self-management",
          "High blood pressure",
          "Other long-term (chronic) conditions, reviewed over time"
        ]
      ],
      [
        "Prevention and PrimeCheck health checks",
        [
          "PrimeCheck health checks and screening for individuals, families and workplaces",
          "Pre-employment and periodic medical examinations",
          "Lifestyle and workplace health advice, including healthy routines and ergonomics",
          "Follow-up of health check results, with a plan you can act on"
        ]
      ]
    ],
    "u": [
      "primecheck",
      "online-consultations"
    ],
    "svc": "Family medicine consultation"
  }
};

export const clinicianPath = (slug) => `/who-we-are/our-clinicians/${slug}`;
export const clinicianImg = (file) => `/assets/images/clinicians/${file}`;
/** Lead clinicians for a service page id (e.g. "surgery", "heart", "primecheck"). */
export const leadsFor = (id) => Object.entries(CLINICIANS).filter(([, c]) => c.u.includes(id)).map(([slug, c]) => ({ slug, ...c }));

/** "Find a specialist" on the Our clinicians page: [group, [[specialist title, service page id]]]. */
export const SPECIALISTS = [["Women & children", [["Obstetrician & gynaecologist", "maternity"], ["Fertility specialist", "fertility"], ["Paediatrician", "paediatrics"], ["Neonatologist (newborn care)", "icu"], ["Paediatric surgeon", "paediatric-surgery"]]], ["Medicine", [["Cardiologist (heart)", "cardiology"], ["Nephrologist (kidney)", "dialysis"], ["Gastroenterologist (stomach & liver)", "gastroenterology"], ["Pulmonologist (chest & lungs)", "pulmonology"], ["Endocrinologist (diabetes & hormones)", "endocrinology"], ["Neurologist (brain & nerves)", "neurology"], ["Rheumatologist (joints)", "rheumatology"], ["Haematologist (blood)", "haematology"], ["Oncologist (cancer medicine)", "chemotherapy"], ["Intensivist (critical care)", "icu"]]], ["Surgery", [["Breast & thyroid surgeon", "breast-thyroid"], ["Urologist", "urology"], ["Orthopaedic surgeon (bones & joints)", "orthopaedics"], ["Neurosurgeon (brain & spine)", "neurosurgery"], ["Plastic surgeon", "plastic-surgery"], ["General surgeons for emergencies", "surgery"]]], ["Other specialists", [["Ophthalmologist (eyes)", "eye-care"], ["Dentist", "dental"], ["Physiotherapist", "physiotherapy"], ["Radiologist (imaging)", "diagnostics"]]]];
