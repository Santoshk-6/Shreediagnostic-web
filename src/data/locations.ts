export interface ServiceArea {
  pincode: string;
  locality: string;
  city: string;
  isAvailable: boolean;
  estimatedTime: string;
}

export interface BranchLocation {
  id: string;
  slug: string;
  name: string;
  branchType: string;
  address: string;
  landmark: string;
  pincode: string;
  city: string;
  phone: string;
  timing: string;
  isMainBranch?: boolean;
  seoTitle: string;
  seoDescription: string;
  areaServed: string;
  servicesOffered: string[];
  faqs: Array<{ question: string; answer: string }>;
}

/**
 * Confirmed 4 Physical Laboratory & Hospital Branch Locations
 */
export const PHYSICAL_BRANCHES: BranchLocation[] = [
  {
    id: "branch-khed-shivapur-main",
    slug: "main-branch-khed-shivapur",
    name: "Main Branch – Khed Shivapur",
    branchType: "Central Reference Laboratory & Main Center",
    address: "At Post Khed Shivapur, Tal. Haveli, Sulochana Nivas, Ground Floor, Shop No. 1",
    landmark: "Sulochana Nivas, Ground Floor, Shop No. 1",
    pincode: "412205",
    city: "Khed Shivapur, Pune",
    phone: "+91 9028284747",
    timing: "Clinic Open Daily: 8:00 AM – 11:00 PM",
    isMainBranch: true,
    seoTitle: "Main Branch Khed Shivapur – Shree Diagnostic Center Pune (412205)",
    seoDescription: "Visit Shree Diagnostic Center Main Branch in Khed Shivapur, Tal. Haveli, Pune (412205) for CBC, Thyroid, Diabetes, Lipid Profile, Full Body Checkups & home sample collection.",
    areaServed: "Khed Shivapur, Haveli, Nasrapur, Shivapur-Kondhanpur Road",
    servicesOffered: [
      "Complete Blood Count (CBC) & Hematology",
      "Thyroid Profile (T3, T4, TSH)",
      "Diabetes Screening (HbA1c, Fasting & PP Glucose)",
      "Lipid Profile, Liver (LFT) & Kidney (KFT) Panels",
      "Full Body Preventive Health Checkup Packages",
      "Urine, Stool & Infectious Disease Screening"
    ],
    faqs: [
      {
        question: "Where is the Main Branch of Shree Diagnostic Center located in Khed Shivapur?",
        answer: "Our Main Branch is located at Post Khed Shivapur, Tal. Haveli, Sulochana Nivas, Ground Floor, Shop No. 1, Pune – 412205."
      },
      {
        question: "What are the opening hours of the Khed Shivapur Main Branch?",
        answer: "The clinic is open daily from 8:00 AM to 11:00 PM. Home sample collection pickups operate between 8:00 AM and 1:00 PM."
      },
      {
        question: "Can I book home blood sample collection in Khed Shivapur (412205)?",
        answer: "Yes. Pincode 412205 is a priority home collection zone with 30-minute morning pickup slots between 8:00 AM and 1:00 PM."
      }
    ]
  },
  {
    id: "branch-rajgad-hospital",
    slug: "rajgad-hospital-khedshivapur",
    name: "Rajgad Hospital",
    branchType: "Hospital Pathology & Diagnostic Unit",
    address: "At Post Khedshivapur, Kondhanpur Phata",
    landmark: "Kondhanpur Phata",
    pincode: "412205",
    city: "Khedshivapur, Pune",
    phone: "+91 9028284747",
    timing: "Clinic Open Daily: 8:00 AM – 11:00 PM",
    isMainBranch: false,
    seoTitle: "Rajgad Hospital Pathology Lab – Khedshivapur, Kondhanpur Phata (412205)",
    seoDescription: "Diagnostic & pathology laboratory at Rajgad Hospital, At Post Khedshivapur, Kondhanpur Phata (412205). Open 8:00 AM – 11:00 PM for blood tests, emergency panels & checkups.",
    areaServed: "Kondhanpur Phata, Khedshivapur, Sinhagad Foothills, Haveli",
    servicesOffered: [
      "Urgent Hospital & OPD Blood Testing",
      "Complete Blood Count (CBC), Dengue & Fever Panels",
      "Pre-Operative & Routine Biochemistry Profiles",
      "Thyroid, Diabetes (HbA1c) & Cardiac Risk Panels",
      "Liver Function (LFT) & Kidney Function (KFT) Tests"
    ],
    faqs: [
      {
        question: "Where is the Rajgad Hospital diagnostic branch located?",
        answer: "It is situated at Post Khedshivapur, Kondhanpur Phata, Pune – 412205."
      },
      {
        question: "Are walk-in blood tests available at Rajgad Hospital branch?",
        answer: "Yes, walk-in sample collection is available daily from 8:00 AM to 11:00 PM, or you can pre-book a walk-in slot online."
      },
      {
        question: "How can I contact the Rajgad Hospital pathology desk?",
        answer: "Call +91 9028284747, message WhatsApp at +91 7391914555, or email rajgadhospitalkk@gmail.com."
      }
    ]
  },
  {
    id: "branch-katraj",
    slug: "anand-siddhi-laboratory-katraj",
    name: "Katraj – Anand Siddhi Laboratory",
    branchType: "Clinical Pathology & Diagnostic Lab",
    address: "Near Sai Sneh Hospital, near Aadarsh Medical, Katraj",
    landmark: "Near Sai Sneh Hospital & Aadarsh Medical",
    pincode: "411046",
    city: "Katraj, Pune",
    phone: "+91 9028284747",
    timing: "Clinic Open Daily: 8:00 AM – 11:00 PM",
    isMainBranch: false,
    seoTitle: "Anand Siddhi Laboratory Katraj – Pathology & Blood Tests Pune (411046)",
    seoDescription: "Visit Katraj – Anand Siddhi Laboratory near Sai Sneh Hospital & Aadarsh Medical (411046) for accurate blood tests, thyroid panels, CBC, and doorstep home collection in Katraj, Pune.",
    areaServed: "Katraj, Ambegaon, Bharati Vidyapeeth, Dhankawadi, Pune 411046",
    servicesOffered: [
      "Complete Blood Count (CBC) & Infection Screening",
      "Thyroid Function Test (T3, T4, TSH)",
      "Diabetes (HbA1c, FBS/PPBS) & Lipid Profile",
      "Full Body Health Checkup Packages",
      "Maternal, Hormonal & Vitamin Screening (Vit D, B12)"
    ],
    faqs: [
      {
        question: "Where is Anand Siddhi Laboratory in Katraj?",
        answer: "Anand Siddhi Laboratory is located near Sai Sneh Hospital and near Aadarsh Medical in Katraj, Pune – 411046."
      },
      {
        question: "Does the Katraj branch offer home blood sample collection?",
        answer: "Yes, pincode 411046 (Katraj, Ambegaon, and nearby areas) is covered for doorstep sample collection between 8:00 AM and 1:00 PM."
      },
      {
        question: "What are the Katraj laboratory hours?",
        answer: "Walk-in visits are welcome daily from 8:00 AM to 11:00 PM."
      }
    ]
  },
  {
    id: "branch-kondhwa",
    slug: "shriram-shopping-complex-kondhwa",
    name: "Shriram Shopping Complex – Kondhwa",
    branchType: "Diagnostic Care & Sample Collection Lounge",
    address: "Kondhwa (B), opposite Sirimiri Hotel, behind Panchatirm Society, Shop No. 01",
    landmark: "Opposite Sirimiri Hotel, Behind Panchatirm Society",
    pincode: "411048",
    city: "Kondhwa, Pune",
    phone: "+91 9028284747",
    timing: "Clinic Open Daily: 8:00 AM – 11:00 PM",
    isMainBranch: false,
    seoTitle: "Kondhwa Diagnostic Branch – Shriram Shopping Complex Pune (411048)",
    seoDescription: "Shree Diagnostic Center Kondhwa branch at Shriram Shopping Complex, Kondhwa (B), opposite Sirimiri Hotel (411048). Book blood tests, health packages & home collection in Kondhwa, Pune.",
    areaServed: "Kondhwa (B), NIBM Road, Salunke Vihar, Undri, Wanowrie (411048)",
    servicesOffered: [
      "Morning Fasting Blood Collection & Walk-In Testing",
      "Preventive Full Body Health Checkup Packages",
      "Thyroid, Diabetes, Lipid & Liver Profiles",
      "Vitamin D, Vitamin B12 & Iron Deficiency Testing",
      "Digital WhatsApp & Email Report Delivery"
    ],
    faqs: [
      {
        question: "How do I find the Kondhwa branch of Shree Diagnostic Center?",
        answer: "It is at Shriram Shopping Complex, Kondhwa (B), opposite Sirimiri Hotel, behind Panchatirm Society, Shop No. 01, Pune – 411048."
      },
      {
        question: "Is home sample collection available in Kondhwa (411048)?",
        answer: "Yes, Kondhwa (411048) is an active home collection zone with 30-minute morning slots from 8:00 AM to 1:00 PM."
      },
      {
        question: "What time does the Kondhwa center open and close?",
        answer: "The center is open daily from 8:00 AM to 11:00 PM."
      }
    ]
  }
];

/**
 * Doorstep Home Sample Collection Coverage Pincodes
 */
export const COVERED_PINCODES: Record<string, ServiceArea> = {
  // Core Regional / Branch Hubs
  "412205": { pincode: "412205", locality: "Khed Shivapur / Kondhanpur Phata", city: "Haveli / Pune District", isAvailable: true, estimatedTime: "Pickup within 30-45 mins (Priority Branch Zone)" },
  "411046": { pincode: "411046", locality: "Katraj / Ambegaon / Sai Sneh Area", city: "Pune City", isAvailable: true, estimatedTime: "Pickup within 30-45 mins (Priority Branch Zone)" },
  "411048": { pincode: "411048", locality: "Kondhwa (B) / Salunke Vihar / NIBM", city: "Pune City", isAvailable: true, estimatedTime: "Pickup within 30-45 mins (Priority Branch Zone)" },
  "411001": { pincode: "411001", locality: "Camp / Pune Station Area", city: "Pune Central Hub", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "411011": { pincode: "411011", locality: "Rasta Peth / Somwar Peth", city: "Pune Medical Hub", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "411038": { pincode: "411038", locality: "Kothrud / Paud Road", city: "Pune West Hub", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  
  // Broader Metro Coverage Network
  "110001": { pincode: "110001", locality: "Connaught Place / Central Metro", city: "Metro City", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "110016": { pincode: "110016", locality: "Hauz Khas / Green Park", city: "Metro City", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "110020": { pincode: "110020", locality: "Okhla / South District", city: "Metro City", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" },
  "110075": { pincode: "110075", locality: "Dwarka Sector 10-22", city: "Metro City", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" },
  "110085": { pincode: "110085", locality: "Rohini Sector 7-15", city: "Metro City", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" },
  "122001": { pincode: "122001", locality: "DLF Cyber City / Sector 29", city: "Gurugram Hub", isAvailable: true, estimatedTime: "Pickup within 30-60 mins" },
  "122018": { pincode: "122018", locality: "Sohna Road / Golf Course Ext.", city: "Gurugram Hub", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" },
  "201301": { pincode: "201301", locality: "Noida Sector 18 / Sector 62", city: "Noida Hub", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" },
  "400001": { pincode: "400001", locality: "Fort / Colaba", city: "South Metro", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "400050": { pincode: "400050", locality: "Bandra West / Khar", city: "Suburban Metro", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "560001": { pincode: "560001", locality: "MG Road / Indiranagar", city: "Silicon Hub", isAvailable: true, estimatedTime: "Pickup within 30-45 mins" },
  "560100": { pincode: "560100", locality: "Electronic City / HSR Layout", city: "Silicon Hub", isAvailable: true, estimatedTime: "Pickup within 45-60 mins" }
};

export const CITIES_SERVED = [
  { name: "Khed Shivapur & Haveli", count: "Main Reference Lab & Rajgad Hospital", icon: "Building2" },
  { name: "Katraj & South Pune", count: "Anand Siddhi Lab Branch", icon: "MapPin" },
  { name: "Kondhwa & NIBM Hub", count: "Shriram Shopping Complex Branch", icon: "Compass" },
  { name: "Pune Metropolitan Region", count: "15+ Doorstep Phlebotomy Routes", icon: "Cpu" }
];
