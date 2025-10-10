export type Camp = {
  id: number;
  name: string;
  organization: string;
  date: string;
  status: "upcoming" | "ongoing" | "completed";
  lat: number;
  lng: number;
  district: string;
  mandal: string;
  services: string[];
  feedbackSummary: string;
  imageUrl?: string;
};

const defaultImageUrl = "https://images.unsplash.com/photo-1627988450125-5e50c704c742?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


export const districts = [
    { id: 1, name: "Srikakulam" },
    { id: 2, name: "Vizianagaram" },
    { id: 3, name: "Parvathipuram Manyam" },
    { id: 4, name: "Alluri Sitharama Raju" },
    { id: 5, name: "Visakhapatnam" },
    { id: 6, name: "Anakapalli" },
    { id: 7, name: "Kakinada" },
    { id: 8, name: "Dr. B.R. Ambedkar Konaseema" },
    { id: 9, name: "East Godavari" },
    { id: 10, name: "West Godavari" },
    { id: 11, name: "Eluru" },
    { id: 12, name: "Krishna" },
    { id: 13, name: "NTR" },
    { id: 14, name: "Guntur" },
    { id: 15, name: "Bapatla" },
    { id: 16, name: "Palnadu" },
    { id: 17, name: "Prakasam" },
    { id: 18, name: "Sri Potti Sriramulu Nellore" },
    { id: 19, name: "Kurnool" },
    { id: 20, name: "Nandyal" },
    { id: 21, name: "Ananthapuramu" },
    { id: 22, name: "Sri Sathya Sai" },
    { id: 23, name: "YSR" },
    { id: 24, name: "Annamayya" },
    { id: 25, name: "Tirupati" },
    { id: 26, name: "Chittoor" },
];

export const mandals = [
    // Visakhapatnam
    { id: 1, name: "Gajuwaka", districtId: 5 },
    { id: 2, name: "Anandapuram", districtId: 5 },
    { id: 3, name: "Bheemunipatnam", districtId: 5 },
    { id: 4, name: "Padmanabham", districtId: 5 },
    { id: 5, name: "Visakhapatnam (Urban)", districtId: 5 },

    // Guntur
    { id: 6, name: "Tadepalle", districtId: 14 },
    { id: 7, name: "Mangalagiri", districtId: 14 },
    { id: 8, name: "Guntur East", districtId: 14 },
    { id: 9, name: "Guntur West", districtId: 14 },

    // Krishna
    { id: 10, name: "Machilipatnam", districtId: 12 },
    { id: 11, name: "Gudivada", districtId: 12 },
    { id: 12, name: "Pedana", districtId: 12 },

    // NTR
    { id: 13, name: "Vijayawada (Urban)", districtId: 13 },
    { id: 14, name: "Ibrahimpatnam", districtId: 13 },
    { id: 15, name: "Mylavaram", districtId: 13 },

    // East Godavari
    { id: 16, name: "Rajahmundry (Urban)", districtId: 9 },
    { id: 17, name: "Rajanagaram", districtId: 9 },

    // Kakinada
    { id: 18, name: "Kakinada (Urban)", districtId: 7 },
    { id: 19, name: "Samalkota", districtId: 7 },

    // Chittoor
    { id: 20, name: "Chittoor", districtId: 26 },
    { id: 21, name: "G.D. Nellore", districtId: 26 },

    // Tirupati
    { id: 22, name: "Tirupati (Urban)", districtId: 25 },
    { id: 23, name: "Srikalahasti", districtId: 25 }
];


export const camps: Camp[] = [
  {
    id: 1,
    name: "General Health Check-up",
    organization: "Apollo Hospitals",
    date: "2024-08-15",
    status: "upcoming",
    lat: 17.7263,
    lng: 83.2023,
    district: "Visakhapatnam",
    mandal: "Gajuwaka",
    services: ["BP Check", "Sugar Test", "General Consultation"],
    feedbackSummary: "Awaited",
    imageUrl: defaultImageUrl,
  },
  {
    id: 2,
    name: "Dental Care Camp",
    organization: "Smile Foundation",
    date: "2024-07-20",
    status: "ongoing",
    lat: 16.3563,
    lng: 80.4365,
    district: "Guntur",
    mandal: "Tadepalle",
    services: ["Dental Scaling", "Tooth Extraction", "Oral Hygiene Awareness"],
    feedbackSummary: "High attendance, good feedback on doctor's patience.",
    imageUrl: defaultImageUrl,
  },
  {
    id: 3,
    name: "Eye Care Screening",
    organization: "Lions Club",
    date: "2024-06-10",
    status: "completed",
    lat: 16.5167,
    lng: 80.6417,
    district: "NTR",
    mandal: "Vijayawada (Urban)",
    services: ["Vision Test", "Cataract Screening", "Free Spectacles"],
    feedbackSummary: "Very successful, over 200 spectacles distributed.",
    imageUrl: defaultImageUrl,
  },
  {
    id: 4,
    name: "Women's Health Camp",
    organization: "Care India NGO",
    date: "2024-09-01",
    status: "upcoming",
    lat: 16.9891,
    lng: 82.2475,
    district: "Kakinada",
    mandal: "Kakinada (Urban)",
    services: ["Cervical Cancer Screening", "Anemia Test", "Gynecologist Consultation"],
    feedbackSummary: "Awaited",
    imageUrl: defaultImageUrl,
  },
  {
    id: 5,
    name: "Child Vaccination Drive",
    organization: "Govt. Primary Health Centre",
    date: "2024-05-25",
    status: "completed",
    lat: 13.6288,
    lng: 79.4192,
    district: "Tirupati",
    mandal: "Tirupati (Urban)",
    services: ["Polio Drops", "MMR Vaccine", "BCG Vaccine"],
    feedbackSummary: "Excellent turnout, vaccination goals met.",
    imageUrl: defaultImageUrl,
  },
  {
    id: 6,
    name: "Cardiac Health Screening",
    organization: "Manipal Hospitals",
    date: "2024-07-28",
    status: "ongoing",
    lat: 16.5062,
    lng: 80.6480,
    district: "NTR",
    mandal: "Vijayawada (Urban)",
    services: ["ECG", "Blood Pressure", "Cholesterol Test"],
    feedbackSummary: "Ongoing",
    imageUrl: defaultImageUrl,
  },
  {
    id: 7,
    name: "Diabetes Awareness & Checkup",
    organization: "Rotary Club of Vizag",
    date: "2024-08-20",
    status: "upcoming",
    lat: 17.729,
    lng: 83.321,
    district: "Visakhapatnam",
    mandal: "Visakhapatnam (Urban)",
    services: ["Random Blood Sugar", "HbA1c Test", "Diabetic Dietician Consultation"],
    feedbackSummary: "Awaited",
    imageUrl: defaultImageUrl,
  },
  {
    id: 8,
    name: "Orthopedic Consultation Camp",
    organization: "Pinnacle Hospitals",
    date: "2024-07-05",
    status: "completed",
    lat: 17.740,
    lng: 83.318,
    district: "Visakhapatnam",
    mandal: "Anandapuram",
    services: ["Bone Density Test", "Joint Pain Consultation", "Physiotherapy Advice"],
    feedbackSummary: "High number of elderly patients attended. Request for more such camps.",
    imageUrl: defaultImageUrl,
  },
  {
    id: 9,
    name: "Mental Health Awareness",
    organization: "Mindful Foundation",
    date: "2024-09-10",
    status: "upcoming",
    lat: 16.306,
    lng: 80.436,
    district: "Guntur",
    mandal: "Guntur West",
    services: ["Stress Management Workshop", "One-on-one Counseling", "Depression Screening"],
    feedbackSummary: "Awaited",
    imageUrl: defaultImageUrl,
  },
    {
    id: 10,
    name: "ENT Check-up Camp",
    organization: "Govt. ENT Hospital",
    date: "2024-06-15",
    status: "completed",
    lat: 16.99,
    lng: 82.25,
    district: "East Godavari",
    mandal: "Rajahmundry (Urban)",
    services: ["Hearing Test", "Throat Examination", "Nasal Endoscopy"],
    feedbackSummary: "Good response. Identified several cases of hearing loss in children.",
    imageUrl: defaultImageUrl,
  },
];

export const dashboardStats = [
    { label: "Total Camps", value: "156", icon: "totalCamps" },
    { label: "Active Camps", value: "23", icon: "activeCamps" },
    { label: "Participants", value: "12,450", icon: "participants" },
    { label: "Hospitals", value: "45", icon: "hospitals" },
];

export const campStatusOverview = [
    { status: "upcoming", count: 35 },
    { status: "ongoing", count: 23 },
    { status: "completed", count: 98 },
];

export const topHealthIssues = [
    { name: "Diabetes", value: 2340, progress: 85 },
    { name: "Heart Disease", value: 1567, progress: 60 },
    { name: "Respiratory Issues", value: 1234, progress: 45 },
    { name: "Hypertension", value: 980, progress: 35 },
];

export const recentCamps = [
    { name: "General Health Checkup Camp", organization: "Apollo Hospitals", district: "Krishna District", status: "ongoing", date: "1/15/2024" },
    { name: "Eye Care Screening", organization: "LV Prasad Eye Institute", district: "Guntur District", status: "upcoming", date: "1/18/2024" },
    { name: "Diabetes Awareness Camp", organization: "Care Hospitals", district: "Chittoor District", status: "completed", date: "1/12/2024" },
];

export const districtPerformance = [
    { name: "Krishna", camps: 28, participants: "2,340" },
    { name: "Guntur", camps: 24, participants: "2,156" },
    { name: "Visakhapatnam", camps: 22, participants: "1,890" },
    { name: "Chittoor", camps: 18, participants: "1,567" },
    { name: "West Godavari", camps: 16, participants: "1,234" },
];

export const sampleFeedback = `Overall, the medical camp was very well-organized. Many villagers mentioned the doctors were patient and thorough. The free distribution of medicines was a huge help for the elderly. However, the waiting time was too long, especially in the morning. Some people left without seeing a doctor. Also, there was a shortage of dental supplies by the afternoon, and the dental check-up section had to be closed early. It would be great if there were more registration counters next time to manage the crowd better. The awareness session on hygiene was very informative.`;
