// Mock Data for Synapse AI Prototype
// Contains: Patients, Doctors, Appointments, EMR Systems

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  medicareNumber: string;
  avatar: string;
  medicalHistory: {
    allergies: Array<{
      name: string;
      severity: string;
      reaction: string;
    }>;
    currentMedications: Array<{
      name: string;
      dosage: string;
      frequency: string;
      indication: string;
    }>;
    pastConditions: Array<{
      condition: string;
      diagnosedDate: string;
      status: string;
    }>;
    familyHistory: {
      father?: string;
      mother?: string;
      brother?: string;
      sister?: string;
    };
    surgeries: Array<{
      procedure: string;
      date: string;
    }>;
  };
  currentSymptoms?: {
    chief: string;
    duration: string;
    severity: number;
    associated: string[];
    voiceNote?: string;
    aiSummary: string;
    aiConfidence: number;
    recommendedSpecialty: string;
    urgency: string;
    aiWarning?: string;
  };
  appointments: Array<{
    id: string;
    doctorId: string;
    date: string;
    time: string;
    status: string;
    type: string;
  }>;
}

export interface Doctor {
  id: string;
  employeeId: string;
  name: string;
  specialty: string;
  qualifications: string;
  experience: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  hospital: string;
  languages: string[];
  availability: Array<{
    date: string;
    slots: string[];
  }>;
  stats: {
    patientsThisMonth: number;
    avgConsultTime: number;
    patientSatisfaction: number;
    aiBriefUsageRate: number;
    timeSavedThisMonth: number;
  };
}

export interface EMRSystem {
  name: string;
  vendor: string;
  status: string;
  lastSync: string;
  recordsSynced: number | string;
  medicareIntegrated: boolean;
}

// 5 Patient Personas (NSW-representative)
export const patients: Patient[] = [
  {
    id: 'PT001',
    name: 'Sarah Chen',
    age: 45,
    gender: 'Female',
    email: 'sarah.chen@email.com',
    phone: '0412 345 678',
    medicareNumber: '2950 12345 6',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    
    medicalHistory: {
      allergies: [
        { name: 'Penicillin', severity: 'Severe', reaction: 'Anaphylaxis' }
      ],
      currentMedications: [
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', indication: 'Type 2 Diabetes' }
      ],
      pastConditions: [
        { condition: 'Type 2 Diabetes', diagnosedDate: '2018-03', status: 'Ongoing' },
        { condition: 'Hypertension', diagnosedDate: '2020-06', status: 'Controlled' }
      ],
      familyHistory: {
        father: 'Heart disease (MI at 62)',
        mother: 'Type 2 Diabetes'
      },
      surgeries: []
    },
    
    currentSymptoms: {
      chief: 'Recurring headaches',
      duration: '3 weeks',
      severity: 7,
      associated: ['Sensitivity to light', 'Nausea'],
      voiceNote: 'The headaches usually start in the afternoon and get worse by evening. They feel like a tight band around my head, and bright lights make them much worse.',
      aiSummary: 'Patient reports recurring headaches over 3 weeks, rated 7/10 severity. Associated with photophobia and occasional nausea. No recent trauma. Symptoms consistent with tension-type headaches, possibly with migraine features. Family history includes migraines.',
      aiConfidence: 87,
      recommendedSpecialty: 'General Practice',
      urgency: 'Medium'
    },
    
    appointments: [
      {
        id: 'APT001',
        doctorId: 'DR001',
        date: '2026-02-08',
        time: '14:30',
        status: 'Scheduled',
        type: 'Consultation'
      }
    ]
  },
  
  {
    id: 'PT002',
    name: 'John Smith',
    age: 62,
    gender: 'Male',
    email: 'j.smith@email.com',
    phone: '0423 456 789',
    medicareNumber: '2951 23456 7',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    
    medicalHistory: {
      allergies: [
        { name: 'Shellfish', severity: 'Moderate', reaction: 'Hives' }
      ],
      currentMedications: [
        { name: 'Atorvastatin', dosage: '20mg', frequency: 'Daily', indication: 'High cholesterol' },
        { name: 'Ramipril', dosage: '5mg', frequency: 'Daily', indication: 'Hypertension' }
      ],
      pastConditions: [
        { condition: 'Hypertension', diagnosedDate: '2015-09', status: 'Controlled' },
        { condition: 'Hyperlipidemia', diagnosedDate: '2016-02', status: 'Ongoing' }
      ],
      familyHistory: {
        father: 'Coronary artery disease',
        mother: 'Stroke at 75'
      },
      surgeries: [
        { procedure: 'Appendectomy', date: '1998-05' }
      ]
    },
    
    currentSymptoms: {
      chief: 'Diabetes follow-up',
      duration: 'Ongoing',
      severity: 3,
      associated: ['Fatigue', 'Increased thirst'],
      aiSummary: 'Routine diabetes management follow-up. Patient reports good medication compliance. Recent HbA1c: 7.2% (6 months ago). Experiencing mild fatigue and increased thirst, suggesting possible need for medication adjustment.',
      aiConfidence: 92,
      recommendedSpecialty: 'Endocrinology',
      urgency: 'Low'
    },
    
    appointments: [
      {
        id: 'APT002',
        doctorId: 'DR002',
        date: '2026-02-08',
        time: '15:00',
        status: 'Scheduled',
        type: 'Follow-up'
      }
    ]
  },
  
  {
    id: 'PT003',
    name: 'Emma Wilson',
    age: 28,
    gender: 'Female',
    email: 'emma.w@email.com',
    phone: '0434 567 890',
    medicareNumber: '2952 34567 8',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    
    medicalHistory: {
      allergies: [],
      currentMedications: [
        { name: 'Oral contraceptive', dosage: 'Daily', frequency: 'Daily', indication: 'Contraception' }
      ],
      pastConditions: [
        { condition: 'Asthma', diagnosedDate: '2010-04', status: 'Well-controlled' }
      ],
      familyHistory: {
        mother: 'Breast cancer (remission)'
      },
      surgeries: []
    },
    
    currentSymptoms: {
      chief: 'Annual health check',
      duration: 'N/A',
      severity: 0,
      associated: [],
      aiSummary: 'Annual preventive health screening. No active concerns reported. Due for cervical screening and general wellness assessment. Patient maintaining healthy lifestyle.',
      aiConfidence: 95,
      recommendedSpecialty: 'General Practice',
      urgency: 'Low'
    },
    
    appointments: [
      {
        id: 'APT003',
        doctorId: 'DR001',
        date: '2026-02-08',
        time: '15:30',
        status: 'Scheduled',
        type: 'Preventive'
      }
    ]
  },
  
  {
    id: 'PT004',
    name: 'Mohammed Hassan',
    age: 51,
    gender: 'Male',
    email: 'm.hassan@email.com',
    phone: '0445 678 901',
    medicareNumber: '2953 45678 9',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    
    medicalHistory: {
      allergies: [
        { name: 'NSAIDs', severity: 'Moderate', reaction: 'Gastric irritation' }
      ],
      currentMedications: [
        { name: 'Omeprazole', dosage: '20mg', frequency: 'Daily', indication: 'GERD' },
        { name: 'Amlodipine', dosage: '5mg', frequency: 'Daily', indication: 'Hypertension' }
      ],
      pastConditions: [
        { condition: 'GERD', diagnosedDate: '2019-01', status: 'Ongoing' },
        { condition: 'Hypertension', diagnosedDate: '2021-07', status: 'Controlled' }
      ],
      familyHistory: {
        father: 'Type 2 Diabetes',
        brother: 'Hypertension'
      },
      surgeries: []
    },
    
    currentSymptoms: {
      chief: 'Chest discomfort',
      duration: '4 days',
      severity: 5,
      associated: ['Heartburn', 'Regurgitation after meals'],
      aiSummary: 'Patient with known GERD presenting with chest discomfort x4 days. Symptoms worsen after meals and when lying down. Consistent with acid reflux exacerbation. No cardiac red flags noted.',
      aiConfidence: 78,
      recommendedSpecialty: 'General Practice',
      urgency: 'Medium',
      aiWarning: 'Recommend ECG to rule out cardiac causes given patient age and chest discomfort presentation'
    },
    
    appointments: [
      {
        id: 'APT004',
        doctorId: 'DR003',
        date: '2026-02-09',
        time: '09:00',
        status: 'Scheduled',
        type: 'Consultation'
      }
    ]
  },
  
  {
    id: 'PT005',
    name: 'Linda Nguyen',
    age: 38,
    gender: 'Female',
    email: 'linda.nguyen@email.com',
    phone: '0456 789 012',
    medicareNumber: '2954 56789 0',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    
    medicalHistory: {
      allergies: [
        { name: 'Latex', severity: 'Mild', reaction: 'Contact dermatitis' }
      ],
      currentMedications: [
        { name: 'Levothyroxine', dosage: '50mcg', frequency: 'Daily', indication: 'Hypothyroidism' }
      ],
      pastConditions: [
        { condition: 'Hypothyroidism', diagnosedDate: '2020-03', status: 'Controlled' },
        { condition: 'Iron deficiency anemia', diagnosedDate: '2022-11', status: 'Resolved' }
      ],
      familyHistory: {
        mother: 'Thyroid disease',
        sister: 'Autoimmune conditions'
      },
      surgeries: [
        { procedure: 'C-section', date: '2019-08' }
      ]
    },
    
    currentSymptoms: {
      chief: 'Fatigue and weight changes',
      duration: '6 weeks',
      severity: 6,
      associated: ['Hair thinning', 'Cold intolerance', 'Brain fog'],
      aiSummary: 'Patient with known hypothyroidism reporting increased fatigue, cognitive difficulties, and weight gain over 6 weeks. Symptoms suggest possible suboptimal thyroid medication dosing. Last TSH check: 6 months ago. Recommend thyroid function testing.',
      aiConfidence: 84,
      recommendedSpecialty: 'Endocrinology',
      urgency: 'Medium'
    },
    
    appointments: [
      {
        id: 'APT005',
        doctorId: 'DR002',
        date: '2026-02-09',
        time: '10:00',
        status: 'Scheduled',
        type: 'Follow-up'
      }
    ]
  }
];

// 5 Doctor Profiles (GP-focused, NSW)
export const doctors: Doctor[] = [
  {
    id: 'DR001',
    employeeId: 'DR2024001',
    name: 'Dr. Michael Roberts',
    specialty: 'General Practice',
    qualifications: 'MBBS, FRACGP',
    experience: '15 years',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop',
    rating: 4.8,
    reviewCount: 247,
    hospital: 'Sydney Central Medical Centre',
    languages: ['English', 'Spanish'],
    
    availability: [
      { date: '2026-02-08', slots: ['14:30', '15:30', '16:00'] },
      { date: '2026-02-09', slots: ['09:00', '10:30', '14:00'] },
      { date: '2026-02-10', slots: ['09:30', '11:00', '15:30'] }
    ],
    
    stats: {
      patientsThisMonth: 127,
      avgConsultTime: 12,
      patientSatisfaction: 4.8,
      aiBriefUsageRate: 98,
      timeSavedThisMonth: 12.7
    }
  },
  
  {
    id: 'DR002',
    employeeId: 'DR2024002',
    name: 'Dr. Priya Sharma',
    specialty: 'General Practice / Endocrinology',
    qualifications: 'MBBS, FRACP',
    experience: '12 years',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop',
    rating: 4.9,
    reviewCount: 189,
    hospital: 'North Shore Health Clinic',
    languages: ['English', 'Hindi', 'Punjabi'],
    
    availability: [
      { date: '2026-02-08', slots: ['15:00', '16:30'] },
      { date: '2026-02-09', slots: ['10:00', '11:30', '15:00'] },
      { date: '2026-02-10', slots: ['09:00', '13:30', '16:00'] }
    ],
    
    stats: {
      patientsThisMonth: 98,
      avgConsultTime: 14,
      patientSatisfaction: 4.9,
      aiBriefUsageRate: 100,
      timeSavedThisMonth: 9.2
    }
  },
  
  {
    id: 'DR003',
    employeeId: 'DR2024003',
    name: 'Dr. James Chen',
    specialty: 'General Practice',
    qualifications: 'MBBS, FRACGP, Dip. Sports Med',
    experience: '9 years',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop',
    rating: 4.7,
    reviewCount: 156,
    hospital: 'Westmead Family Practice',
    languages: ['English', 'Mandarin', 'Cantonese'],
    
    availability: [
      { date: '2026-02-09', slots: ['09:00', '10:00', '14:30'] },
      { date: '2026-02-10', slots: ['09:30', '11:00', '15:00'] },
      { date: '2026-02-11', slots: ['10:00', '14:00'] }
    ],
    
    stats: {
      patientsThisMonth: 114,
      avgConsultTime: 11,
      patientSatisfaction: 4.7,
      aiBriefUsageRate: 95,
      timeSavedThisMonth: 11.4
    }
  },
  
  {
    id: 'DR004',
    employeeId: 'DR2024004',
    name: 'Dr. Sarah Thompson',
    specialty: 'General Practice / Women\'s Health',
    qualifications: 'MBBS, FRACGP, DCH',
    experience: '18 years',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop',
    rating: 4.9,
    reviewCount: 312,
    hospital: 'Eastern Suburbs Medical Hub',
    languages: ['English'],
    
    availability: [
      { date: '2026-02-08', slots: ['09:30', '13:00', '15:00'] },
      { date: '2026-02-09', slots: ['09:00', '10:30', '16:00'] },
      { date: '2026-02-10', slots: ['10:00', '14:30'] }
    ],
    
    stats: {
      patientsThisMonth: 142,
      avgConsultTime: 13,
      patientSatisfaction: 4.9,
      aiBriefUsageRate: 97,
      timeSavedThisMonth: 14.8
    }
  },
  
  {
    id: 'DR005',
    employeeId: 'DR2024005',
    name: 'Dr. David Kim',
    specialty: 'General Practice / Mental Health',
    qualifications: 'MBBS, FRACGP, Grad Dip Mental Health',
    experience: '11 years',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop',
    rating: 4.8,
    reviewCount: 203,
    hospital: 'Liverpool Community Health',
    languages: ['English', 'Korean'],
    
    availability: [
      { date: '2026-02-08', slots: ['10:00', '14:00'] },
      { date: '2026-02-09', slots: ['13:00', '15:30'] },
      { date: '2026-02-10', slots: ['09:00', '11:30', '16:00'] }
    ],
    
    stats: {
      patientsThisMonth: 105,
      avgConsultTime: 15,
      patientSatisfaction: 4.8,
      aiBriefUsageRate: 92,
      timeSavedThisMonth: 8.5
    }
  }
];

// NSW EMR Systems (Real names used in NSW, Australia)
export const emrSystems: EMRSystem[] = [
  {
    name: 'Best Practice',
    vendor: 'Best Practice Software',
    status: 'Connected',
    lastSync: '2 hours ago',
    recordsSynced: 1247,
    medicareIntegrated: true
  },
  {
    name: 'Medical Director',
    vendor: 'Telstra Health',
    status: 'Connected',
    lastSync: '4 hours ago',
    recordsSynced: 892,
    medicareIntegrated: true
  },
  {
    name: 'Genie',
    vendor: 'Communicare',
    status: 'Connected',
    lastSync: '1 hour ago',
    recordsSynced: 567,
    medicareIntegrated: true
  },
  {
    name: 'Zedmed',
    vendor: 'Zedmed',
    status: 'Connected',
    lastSync: '3 hours ago',
    recordsSynced: 423,
    medicareIntegrated: true
  },
  {
    name: 'Medicare Australia',
    vendor: 'Services Australia',
    status: 'Live Sync',
    lastSync: 'Real-time',
    recordsSynced: 'All',
    medicareIntegrated: true
  }
];

// Helper function to get patient by ID
export const getPatientById = (id: string): Patient | undefined => {
  return patients.find(p => p.id === id);
};

// Helper function to get doctor by ID
export const getDoctorById = (id: string): Doctor | undefined => {
  return doctors.find(d => d.id === id);
};

// Helper function to get doctor's upcoming patients
export const getDoctorUpcomingPatients = (doctorId: string) => {
  const today = '2026-02-08';
  return patients.filter(patient => 
    patient.appointments.some(apt => 
      apt.doctorId === doctorId && 
      apt.date === today &&
      apt.status === 'Scheduled'
    )
  ).sort((a, b) => {
    const aTime = a.appointments.find(apt => apt.doctorId === doctorId)?.time || '';
    const bTime = b.appointments.find(apt => apt.doctorId === doctorId)?.time || '';
    return aTime.localeCompare(bTime);
  });
};

// Current logged in patient (for demo)
export const currentPatient = patients[0]; // Sarah Chen

// Current logged in doctor (for demo)
export const currentDoctor = doctors[0]; // Dr. Michael Roberts
