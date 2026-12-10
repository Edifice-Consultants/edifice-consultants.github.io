export type TeamDepartment =
  | 'All'
  | 'Leadership'
  | 'Architecture'
  | 'Engineering'
  | 'Management & Finance'
  | 'Studio Operations';

export interface TeamEmployee {
  id: string;
  employeeCode?: string;
  name: string;
  role: string;
  department: Exclude<TeamDepartment, 'All'>;
  qualification?: string;
  email?: string;
  phone?: string;
  phoneRaw?: string;
  bloodGroup?: string;
  issuedDate?: string;
  location: string;
  photoSrc?: string;
  visitingCardFront?: string;
  visitingCardBack?: string;
  bio?: string;
}

const STUDIO_OFFICE_ADDRESS = 'Floor-19, Planners Tower, Bangla Motor, Dhaka-1000';
const SHARED_VISITING_CARD_BACK = '/assets/team/cards/card_back.jpg';

export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  'All',
  'Leadership',
  'Architecture',
  'Engineering',
  'Management & Finance',
  'Studio Operations',
];

export const TEAM_EMPLOYEES: TeamEmployee[] = [
  {
    id: 'faruk-ahmed',
    employeeCode: 'MIAB A-140',
    name: 'Faruk Ahmed',
    role: 'Principal Architect & Proprietor',
    department: 'Leadership',
    qualification: 'Architect, MIAB A-140 · Former Faculty, Dept. of Architecture, BUET',
    email: 'faruk1207@gmail.com',
    phone: '+880 1682-947555',
    phoneRaw: '+8801682947555',
    location: STUDIO_OFFICE_ADDRESS,
    visitingCardFront: '/assets/aistudio/WhatsApp_Image_2026-_904e4bb9.jpeg',
    visitingCardBack:
      '/assets/aistudio/WhatsApp_Image_2026-11-16_at_12.08.02_PM_26a9b614.jpeg',
    bio: 'Principal Architect at Edifice Consultants and Proprietor & Designer at Edifice Home Appliances.',
  },
  {
    id: 'engr-md-masidul-alam',
    employeeCode: 'E-004',
    name: 'Engr. Md. Masidul Alam',
    role: 'Head of Engineer (Civil)',
    department: 'Engineering',
    email: 'masidul.alam06@gmail.com',
    phone: '+880 1722-684623',
    phoneRaw: '+8801722684623',
    bloodGroup: 'A+',
    issuedDate: '16.10.2011',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/engr_md_masidul_alam.jpg',
    bio: 'Civil Engineering Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'md-kamal-parvej',
    name: 'Md. Kamal Parvej',
    role: 'General Manager',
    department: 'Management & Finance',
    qualification: "B.Com Hon's, M.Com (Accounting)",
    email: 'kamalparvej1994@gmail.com',
    phone: '+880 1675-466905',
    phoneRaw: '+8801675466905',
    location: STUDIO_OFFICE_ADDRESS,
    visitingCardFront: '/assets/team/cards/md_kamal_parvej.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Architects · Engineers · Planners · Constructions · Developer · Interior Decoration.',
  },
  {
    id: 'b-majumder',
    name: 'B. Majumder',
    role: 'Marketing Manager',
    department: 'Management & Finance',
    email: 'bholanathmajumder4@gmail.com',
    phone: '+880 1795-744556',
    phoneRaw: '+8801795744556',
    location: STUDIO_OFFICE_ADDRESS,
    visitingCardFront: '/assets/team/cards/b_majumder.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Architects · Engineers · Planners · Constructions · Developer · Interior Decoration.',
  },
  {
    id: 'md-amanullah-aman',
    employeeCode: 'E-020',
    name: 'Md. Amanullah Aman',
    role: 'Architect',
    department: 'Architecture',
    email: 'architectamanullah@gmail.com',
    phone: '+880 1738-556037',
    phoneRaw: '+8801738556037',
    bloodGroup: 'O+',
    issuedDate: '25.09.2023',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/md_amanullah_aman.jpg',
    bio: 'Architecture Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'gourab-das',
    employeeCode: 'E-023',
    name: 'Gourab Das',
    role: 'Architect',
    department: 'Architecture',
    qualification: 'B.Arch (KUET)',
    email: 'das1725000@gmail.com',
    phone: '+880 1950-623186',
    phoneRaw: '+8801950623186',
    bloodGroup: 'O+',
    issuedDate: '08.07.2024',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/gourab_das.jpg',
    visitingCardFront: '/assets/team/cards/gourab_das.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Architecture Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'alvee-asad-arpita',
    name: 'Alvee Asad Arpita',
    role: 'Architect',
    department: 'Architecture',
    qualification: 'B.Arch (AUST)',
    email: 'alveeasadarpita@gmail.com',
    phone: '+880 1779-736694',
    phoneRaw: '+8801779736694',
    location: STUDIO_OFFICE_ADDRESS,
    visitingCardFront: '/assets/team/cards/alvee_asad_arpita.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Architecture Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'alve-ahmed-shatu',
    employeeCode: 'E-024',
    name: 'Alve Ahmed Shatu',
    role: 'Asst. Research Engineer / Electrical Engineer',
    department: 'Engineering',
    qualification: 'BSc EEE (AIUB)',
    email: 'alveahmed83@gmail.com',
    phone: '+880 1706-701643',
    phoneRaw: '+8801706701643',
    bloodGroup: 'A+',
    issuedDate: '10.11.2026',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/alve_ahmed_shatu.jpg',
    visitingCardFront: '/assets/team/cards/alve_ahmed_shatu.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Research & Electrical Engineering · Edifice Consultants, Dhaka.',
  },
  {
    id: 'md-jishan-ahmed',
    employeeCode: 'E-025',
    name: 'Md. Jishan Ahmed',
    role: 'Civil Engineer',
    department: 'Engineering',
    qualification: 'BSc Engineer (Civil)',
    email: 'mjjishan3@gmail.com',
    phone: '+880 1834-071717',
    phoneRaw: '+8801834071717',
    bloodGroup: 'A+',
    issuedDate: '02.06.2025',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/md_jishan_ahmed.jpg',
    visitingCardFront: '/assets/team/cards/md_jishan_ahmed.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Civil Engineering Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'md-rakib-hossain',
    name: 'Md. Rakib Hossain',
    role: 'Accountant',
    department: 'Management & Finance',
    qualification: 'BBA, MBA in Accounting',
    email: 'rakibibnanower@gmail.com',
    phone: '+880 1608-743911',
    phoneRaw: '+8801608743911',
    location: STUDIO_OFFICE_ADDRESS,
    visitingCardFront: '/assets/team/cards/md_rakib_hossain.jpg',
    visitingCardBack: SHARED_VISITING_CARD_BACK,
    bio: 'Accounts & Finance Division · Edifice Consultants, Dhaka.',
  },
  {
    id: 'md-sifat-hawladr',
    employeeCode: 'E-017',
    name: 'Md. Sifat Hawladr',
    role: 'Office Assistant',
    department: 'Studio Operations',
    phone: '+880 1793-597351',
    phoneRaw: '+8801793597351',
    issuedDate: '01.08.2023',
    location: STUDIO_OFFICE_ADDRESS,
    photoSrc: '/assets/team/md_sifat_hawladr.jpg',
    bio: 'Studio Administration & Support · Edifice Consultants, Dhaka.',
  },
];
