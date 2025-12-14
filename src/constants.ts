//import { Course, Teacher, Testimonial, Question } from './types';
import type { Lead } from './types';
import type{Course}from'./types';
import type{Teacher}from'./types';
import type{Testimonial}from'./types';
import type{Question}from'./types';
export const COURSES: Course[] = [
  {
    id: 'ielts',
    title: 'IELTS Intensive',
    description: 'Yuqori ball (6.5+) olishni maqsad qilganlar uchun maxsus kurs. Barcha 4 ta skill chuqurlashtirib o‘rgatiladi.',
    level: 'Intermediate +',
    duration: '3 oy',
    price: '800,000 UZS / oy',
    features: ['Real Mock Exams', 'Speaking Club', 'Essay Checking', 'Certified Teachers'],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cefr',
    title: 'CEFR (General English)',
    description: 'Ingliz tilini noldan boshlab mukammal o‘rganing. Grammatika, so‘z boyligi va muloqotga urg‘u beriladi.',
    level: 'A1 - C1',
    duration: '6 oy',
    price: '600,000 UZS / oy',
    features: ['Interactive Lessons', 'Video Materials', 'Grammar Deep Dive', 'Monthly Tests'],
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kids',
    title: 'English for Kids',
    description: 'Bolalar uchun qiziqarli va o‘yinlarga boy ingliz tili darslari. Kichik yoshdagi bolalar psixologiyasiga moslangan.',
    level: 'Beginner',
    duration: 'Doimiy',
    price: '500,000 UZS / oy',
    features: ['Game based learning', 'Cartoons & Songs', 'Fun Atmosphere', 'Safe Environment'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }
];

export const TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'Aziz Rakhimov',
    role: 'Head IELTS Instructor',
    experience: '7 yil',
    ieltsScore: '8.5',
    bio: 'Xalqaro toifadagi oqituvchi, 1000 dan ortiq o‘quvchilarni IELTS imtihoniga tayyorlagan.',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 't2',
    name: 'Malika Karimova',
    role: 'Senior CEFR Teacher',
    experience: '5 yil',
    ieltsScore: '8.0',
    bio: 'Grammatika va so‘zlashuv bo‘yicha ekspert. Darslari interaktiv usulda o‘tadi.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 't3',
    name: 'Jahongir Aliev',
    role: 'Speaking Coach',
    experience: '4 yil',
    ieltsScore: '8.0',
    bio: 'Amerikada 2 yil tajriba orttirgan. Talaffuz va Speaking part bo‘yicha mutaxassis.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'r1',
    name: 'Bekzod T.',
    role: 'Student',
    result: 'IELTS 7.5',
    comment: 'Jafars Academy tufayli orzuimadagi universitetga kirdim. Ayniqsa Mock imtihonlar juda yordam berdi.',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'r2',
    name: 'Dildora S.',
    role: 'Student',
    result: 'CEFR C1',
    comment: '0 dan boshlab 6 oyda C1 darajasiga chiqdim. Ustozlar har bir o‘quvchi bilan individual ishlashadi.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
  }
];

export const PLACEMENT_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "I ______ from Uzbekistan.",
    options: ["is", "am", "are", "be"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "She ______ play tennis very well.",
    options: ["can", "do", "is", "have"],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "Yesterday, we ______ to the cinema.",
    options: ["go", "gone", "went", "going"],
    correctAnswer: 2
  },
  {
    id: 4,
    question: "This is the ______ book I have ever read.",
    options: ["interesting", "more interesting", "most interesting", "interest"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "If I ______ you, I would study harder.",
    options: ["was", "am", "were", "be"],
    correctAnswer: 2
  }
];

export const MOCK_LEADS: Lead[] = [
  { id: 1, name: "Sardor M.", phone: "+998 90 123 45 67", course: "IELTS", status: "new", date: "2023-10-25" },
  { id: 2, name: "Madina K.", phone: "+998 93 987 65 43", course: "CEFR", status: "contacted", date: "2023-10-24" },
  { id: 3, name: "Ali V.", phone: "+998 99 555 44 33", course: "IELTS", status: "enrolled", date: "2023-10-23" },
];