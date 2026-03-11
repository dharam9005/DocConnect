// Mock data simulating a REST API backend
// In production, replace BASE_URL with your actual API endpoint

export const BASE_URL = 'https://api.docconnect.example.com';

export const SPECIALTIES = [
  { id: 'all',    label: 'All',          icon: '🩺' },
  { id: 'gp',     label: 'General',      icon: '👨‍⚕️' },
  { id: 'cardio', label: 'Cardiology',   icon: '❤️' },
  { id: 'derm',   label: 'Dermatology',  icon: '🔬' },
  { id: 'ortho',  label: 'Orthopaedics', icon: '🦴' },
  { id: 'neuro',  label: 'Neurology',    icon: '🧠' },
  { id: 'pedia',  label: 'Paediatrics',  icon: '👶' },
];

export const DOCTORS = [
  { id: 1, name: 'Dr. Priya Sharma',    specialty: 'gp',     rating: 4.8, experience: 12, fee: 400,  available: true,  img: '👩‍⚕️', hospital: 'Apollo Clinic, Pune' },
  { id: 2, name: 'Dr. Rahul Mehta',     specialty: 'cardio', rating: 4.9, experience: 18, fee: 800,  available: true,  img: '👨‍⚕️', hospital: 'Jehangir Hospital, Pune' },
  { id: 3, name: 'Dr. Anjali Desai',    specialty: 'derm',   rating: 4.7, experience: 8,  fee: 600,  available: false, img: '👩‍⚕️', hospital: 'Ruby Hall Clinic, Pune' },
  { id: 4, name: 'Dr. Vikram Joshi',    specialty: 'ortho',  rating: 4.6, experience: 15, fee: 700,  available: true,  img: '👨‍⚕️', hospital: 'KEM Hospital, Pune' },
  { id: 5, name: 'Dr. Sneha Patil',     specialty: 'neuro',  rating: 4.9, experience: 20, fee: 1000, available: true,  img: '👩‍⚕️', hospital: 'Deenanath Hospital, Pune' },
  { id: 6, name: 'Dr. Amit Kulkarni',   specialty: 'pedia',  rating: 4.8, experience: 10, fee: 500,  available: true,  img: '👨‍⚕️', hospital: 'Sahyadri Hospital, Pune' },
  { id: 7, name: 'Dr. Deepa Nair',      specialty: 'gp',     rating: 4.5, experience: 6,  fee: 350,  available: true,  img: '👩‍⚕️', hospital: 'Medicover Hospital, Pune' },
  { id: 8, name: 'Dr. Suresh Iyer',     specialty: 'cardio', rating: 4.7, experience: 14, fee: 750,  available: false, img: '👨‍⚕️', hospital: 'Columbia Asia, Pune' },
];

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM',
];

// Simulate API fetch with delay
export const fetchDoctors = (specialty = 'all') =>
  new Promise(resolve =>
    setTimeout(() =>
      resolve(specialty === 'all' ? DOCTORS : DOCTORS.filter(d => d.specialty === specialty)),
    400));

export const fetchSlots = (doctorId, date) =>
  new Promise(resolve =>
    setTimeout(() => {
      // Randomly mark some slots as booked
      const booked = [1, 4, 7, 9];
      resolve(TIME_SLOTS.map((slot, i) => ({ slot, booked: booked.includes(i) })));
    }, 300));
