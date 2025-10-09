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
};

export const districts = [
  { id: 1, name: "Visakhapatnam" },
  { id: 2, name: "Guntur" },
  { id: 3, name: "Krishna" },
  { id: 4, name: "East Godavari" },
  { id: 5, name: "Chittoor" },
];

export const mandals = [
  { id: 1, name: "Gajuwaka", districtId: 1 },
  { id: 2, name: "Anandapuram", districtId: 1 },
  { id: 3, name: "Tadepalle", districtId: 2 },
  { id: 4, name: "Mangalagiri", districtId: 2 },
  { id: 5, name: "Vijayawada (Urban)", districtId: 3 },
  { id: 6, name: "Machilipatnam", districtId: 3 },
  { id: 7, name: "Rajahmundry", districtId: 4 },
  { id: 8, name: "Kakinada", districtId: 4 },
  { id: 9, name: "Tirupati (Urban)", districtId: 5 },
  { id: 10, name: "Chittoor", districtId: 5 },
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
    feedbackSummary: "High attendance",
  },
  {
    id: 3,
    name: "Eye Care Camp",
    organization: "Lions Club",
    date: "2024-06-10",
    status: "completed",
    lat: 16.5167,
    lng: 80.6417,
    district: "Krishna",
    mandal: "Vijayawada (Urban)",
    services: ["Vision Test", "Cataract Screening", "Free Spectacles"],
    feedbackSummary: "Very successful, many cataract cases identified.",
  },
  {
    id: 4,
    name: "Women's Health Camp",
    organization: "Care India NGO",
    date: "2024-09-01",
    status: "upcoming",
    lat: 16.9891,
    lng: 82.2475,
    district: "East Godavari",
    mandal: "Kakinada",
    services: ["Cervical Cancer Screening", "Anemia Test", "Gynecologist Consultation"],
    feedbackSummary: "Awaited",
  },
  {
    id: 5,
    name: "Child Vaccination Drive",
    organization: "Govt. Primary Health Centre",
    date: "2024-05-25",
    status: "completed",
    lat: 13.6288,
    lng: 79.4192,
    district: "Chittoor",
    mandal: "Tirupati (Urban)",
    services: ["Polio Drops", "MMR Vaccine", "BCG Vaccine"],
    feedbackSummary: "Excellent turnout, vaccination goals met.",
  },
  {
    id: 6,
    name: "Cardiac Health Screening",
    organization: "Manipal Hospitals",
    date: "2024-07-25",
    status: "ongoing",
    lat: 16.5062,
    lng: 80.6480,
    district: "Krishna",
    mandal: "Vijayawada (Urban)",
    services: ["ECG", "Blood Pressure", "Cholesterol Test"],
    feedbackSummary: "Ongoing",
  },
];

export const dashboardStats = {
  totalCamps: 132,
  activeOrganizations: 28,
  mostActiveDistrict: "Visakhapatnam",
  upcomingCamps: 15,
};

export const diseaseTrends = [
  { name: 'Hypertension', value: 400, fill: "var(--color-chart-1)" },
  { name: 'Diabetes', value: 300, fill: "var(--color-chart-2)" },
  { name: 'Dental Caries', value: 250, fill: "var(--color-chart-3)" },
  { name: 'Anemia', value: 200, fill: "var(--color-chart-4)" },
  { name: 'Cataract', value: 150, fill: "var(--color-chart-5)" },
]

export const activeOrganizations = [
  { name: 'Apollo Hospitals', value: 25, fill: "var(--color-chart-1)" },
  { name: 'Govt. PHC', value: 20, fill: "var(--color-chart-2)" },
  { name: 'Lions Club', value: 18, fill: "var(--color-chart-3)" },
  { name: 'Smile Foundation', value: 15, fill: "var(--color-chart-4)" },
  { name: 'Care India NGO', value: 12, fill: "var(--color-chart-5)" },
]

export const sampleFeedback = `Overall, the medical camp was very well-organized. Many villagers mentioned the doctors were patient and thorough. The free distribution of medicines was a huge help for the elderly. However, the waiting time was too long, especially in the morning. Some people left without seeing a doctor. Also, there was a shortage of dental supplies by the afternoon, and the dental check-up section had to be closed early. It would be great if there were more registration counters next time to manage the crowd better. The awareness session on hygiene was very informative.`;
