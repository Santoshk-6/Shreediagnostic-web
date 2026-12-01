export interface ServiceArea {
  pincode: string;
  locality: string;
  city: string;
  isAvailable: boolean;
  estimatedTime: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  branchType: string;
  address: string;
  landmark: string;
  pincode: string;
  city: string;
  phone: string;
  timing: string;
  isMainBranch?: boolean;
}

/**
 * Confirmed 4 Physical Laboratory & Hospital Branch Locations
 */
export const PHYSICAL_BRANCHES: BranchLocation[] = [
  {
    id: "branch-khed-shivapur-main",
    name: "Main Branch – Khed Shivapur",
    branchType: "Central Reference Laboratory & Main Center",
    address: "At Post Khed Shivapur, Tal. Haveli, Sulochana Nivas, Ground Floor, Shop No. 1",
    landmark: "Sulochana Nivas, Ground Floor, Shop No. 1",
    pincode: "412205",
    city: "Pune District",
    phone: "+91 98765 43210",
    timing: "Monday – Sunday: 6:30 AM – 8:30 PM (365 Days)",
    isMainBranch: true
  },
  {
    id: "branch-rajgad-hospital",
    name: "Rajgad Hospital",
    branchType: "Hospital Pathology & Diagnostic Unit",
    address: "At Post Khedshivapur, Kondhanpur Phata",
    landmark: "Kondhanpur Phata",
    pincode: "412205",
    city: "Pune District",
    phone: "+91 98765 43210",
    timing: "24/7 Emergency & Daily OPD: 7:00 AM – 9:00 PM",
    isMainBranch: false
  },
  {
    id: "branch-katraj",
    name: "Katraj – Anand Siddhi Laboratory",
    branchType: "Clinical Pathology & Diagnostic Lab",
    address: "Near Sai Sneh Hospital, near Aadarsh Medical, Katraj",
    landmark: "Near Sai Sneh Hospital & Aadarsh Medical",
    pincode: "411046",
    city: "Pune City",
    phone: "+91 98765 43210",
    timing: "Monday – Sunday: 7:00 AM – 8:30 PM",
    isMainBranch: false
  },
  {
    id: "branch-kondhwa",
    name: "Shriram Shopping Complex – Kondhwa",
    branchType: "Diagnostic Care & Sample Collection Lounge",
    address: "Kondhwa (B), opposite Sirimiri Hotel, behind Panchatirm Society, Shop No. 01",
    landmark: "Opposite Sirimiri Hotel, Behind Panchatirm Society",
    pincode: "411048",
    city: "Pune City",
    phone: "+91 98765 43210",
    timing: "Monday – Sunday: 7:00 AM – 8:00 PM",
    isMainBranch: false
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
