import { IconName } from '../shared/icon';
import { Feature, Step } from './site';

export interface JourneyStep {
  title: string;
  text: string;
  icon: IconName;
}

export interface ServiceInfo {
  slug: string;
  name: string;
  icon: IconName;
  /** One line used on cards that link to this service. */
  summary: string;
  /** Search result title (before the brand), around 40–55 characters. */
  metaTitle: string;
  /** Search result and social preview text, around 140–160 characters. */
  metaDescription: string;
  lead: string;
  journey: JourneyStep[];
  glance: { label: string; value: string }[];
  includedTitle: string;
  includedLead: string;
  included: Feature[];
  stepsTitle: string;
  steps: Step[];
  documents: string[];
  documentsNote: string;
  audience: string[];
  ctaTitle: string;
}

// Service details follow common consultancy practice. Check each item against what UniQuest offers.
export const SERVICES: ServiceInfo[] = [
  {
    slug: 'study-abroad',
    name: 'Study Abroad',
    icon: 'cap',
    summary: 'Course and university selection, applications, offer letters and student visa files for 13 destinations.',
    metaTitle: 'Study Abroad Consultancy in Dhaka',
    metaDescription:
      'Study abroad from Bangladesh with UniQuest, Dhaka: university selection, admission, offer letters and student visa files for USA, UK, Canada, Australia and Europe.',
    lead: 'Find the right course and university in one of 13 countries. We handle the applications, offer letter follow-up and student visa file with you, step by step.',
    journey: [
      { title: 'Course shortlist', text: 'Matched to your profile', icon: 'search' },
      { title: 'Offer letter', text: 'From your chosen university', icon: 'mail' },
      { title: 'Student visa', text: 'File prepared and reviewed', icon: 'filecheck' },
    ],
    glance: [
      { label: 'Destinations', value: '13 countries' },
      { label: 'Counselling', value: 'One-to-one' },
      { label: 'Covers', value: 'Course choice to flight' },
      { label: 'First step', value: 'A consultation' },
    ],
    includedTitle: 'Everything you need to study abroad, in one plan',
    includedLead: 'One counsellor guides you from choosing a course to boarding your flight, so nothing falls between the cracks.',
    included: [
      { icon: 'user', title: 'Profile assessment', text: 'We review your results, English test scores, budget and goals before suggesting any option.' },
      { icon: 'globe', title: 'Country and course selection', text: 'A shortlist of countries, courses and universities that fit your profile and career plans.' },
      { icon: 'file', title: 'Application support', text: 'Application forms, statement of purpose guidance and document checks before anything is submitted.' },
      { icon: 'mail', title: 'Offer letter follow-up', text: 'We track every application and follow up with universities until your offer letter arrives.' },
      { icon: 'filecheck', title: 'Student visa file', text: 'Financial documents, forms and supporting papers prepared and reviewed for your student visa.' },
      { icon: 'plane', title: 'Pre-departure', text: 'Embassy date, air ticket and a briefing on what to expect when you land.' },
    ],
    stepsTitle: 'From first chat to first class',
    steps: [
      { title: 'Consultation', text: 'Share your results, budget and the goals you have for your career.' },
      { title: 'Shortlist', text: 'Choose the country, course and university together with your counsellor.' },
      { title: 'Apply', text: 'We submit your applications and follow up until the offer letter arrives.' },
      { title: 'Student visa', text: 'Your visa file is prepared, checked and submitted on time.' },
      { title: 'Fly', text: 'Embassy date, air ticket and a pre-departure briefing in Dhaka.' },
    ],
    documents: [
      'Valid passport',
      'Academic certificates and transcripts',
      'English test results (IELTS or equivalent)',
      'Statement of purpose',
      'CV or resume',
      'Recommendation letters',
      'Bank statements and sponsor documents',
      'Recent passport size photos',
    ],
    documentsNote: 'Requirements change by country, university and course. Your counsellor confirms the exact list for your application.',
    audience: [
      'Students finishing HSC, A Levels or equivalent',
      "Graduates planning a master's degree",
      'Professionals returning to study',
      'Anyone who wants help with the student visa',
    ],
    ctaTitle: 'Ready to plan your studies abroad?',
  },
  {
    slug: 'visa-air-ticketing',
    name: 'Visa & Air Ticketing',
    icon: 'plane',
    summary: 'Visa file preparation and document review, plus air tickets booked for your travel date.',
    metaTitle: 'Visa & Air Ticketing Service in Dhaka',
    metaDescription:
      'Visa file preparation, document review and air ticket booking in Dhaka. UniQuest prepares your visa application and books your flight once the visa is approved.',
    lead: 'Visa files prepared and reviewed with care, then your flight booked for the date you need once the visa is approved. One team, from paperwork to boarding pass.',
    journey: [
      { title: 'Document checklist', text: 'Made for your visa type', icon: 'list' },
      { title: 'Visa file', text: 'Prepared and reviewed', icon: 'filecheck' },
      { title: 'Air ticket', text: 'Booked for your date', icon: 'ticket' },
    ],
    glance: [
      { label: 'Visa files', value: 'Prepared and reviewed' },
      { label: 'Air tickets', value: 'Booked for your date' },
      { label: 'Destinations', value: '13 countries' },
      { label: 'First step', value: 'A consultation' },
    ],
    includedTitle: 'A visa file done right, then a seat on the plane',
    includedLead: 'We take care of the details that delay visas, and book your travel as soon as you are cleared to fly.',
    included: [
      { icon: 'search', title: 'Visa assessment', text: 'We check which visa category fits your purpose and profile before you spend on an application.' },
      { icon: 'list', title: 'Document checklist', text: 'A clear list of everything your file needs for your country and visa type, so nothing is missing.' },
      { icon: 'file', title: 'File preparation', text: 'Forms completed, cover letters drafted and supporting documents organised into a complete file.' },
      { icon: 'shield', title: 'Review before submission', text: 'Every file is reviewed for gaps and inconsistencies before it is submitted.' },
      { icon: 'ticket', title: 'Air ticket booking', text: 'Flights booked for your travel date once the visa is approved, with the routing you need.' },
      { icon: 'info', title: 'Travel guidance', text: 'Advice on travel documents and what to carry on the day you fly.' },
    ],
    stepsTitle: 'From checklist to boarding',
    steps: [
      { title: 'Consultation', text: 'Tell us where you are going, why, and when you need to travel.' },
      { title: 'Checklist', text: 'Gather your papers using a checklist made for your visa type.' },
      { title: 'File review', text: 'We prepare your file and review every document for gaps.' },
      { title: 'Submission', text: 'Your application is submitted and tracked until a decision.' },
      { title: 'Ticket', text: 'Your flight is booked as soon as the visa is approved.' },
    ],
    documents: [
      'Valid passport with blank pages',
      'Completed visa application form',
      "Photos to the embassy's specification",
      'Bank statements and financial documents',
      'Purpose documents (offer letter, job offer or invitation)',
      'Travel or health insurance where required',
      'Previous visas and travel history',
      'Police clearance where required',
    ],
    documentsNote: 'Every country and visa category has its own list. Your counsellor confirms exactly what your file needs.',
    audience: [
      'Students with an offer letter',
      'Workers with a job offer abroad',
      'Families joining a relative overseas',
      'Travellers who want visa and ticket handled together',
    ],
    ctaTitle: 'Need a visa file you can trust?',
  },
  {
    slug: 'family-migration',
    name: 'Family Migration',
    icon: 'users',
    summary: 'Spouse and dependant visa guidance so your family can join you abroad.',
    metaTitle: 'Family & Dependant Visa from Bangladesh',
    metaDescription:
      'Spouse and dependant visa support from Dhaka. UniQuest prepares family migration files, relationship and sponsor documents so your family can join you abroad.',
    lead: 'Bring your spouse and children to join you abroad. We prepare dependant visa files carefully and make sure every relationship document is in order.',
    journey: [
      { title: 'Eligibility check', text: 'Who can join you', icon: 'search' },
      { title: 'Dependant visas', text: 'One file per family member', icon: 'filecheck' },
      { title: 'Family together', text: 'Travel booked for all', icon: 'home' },
    ],
    glance: [
      { label: 'For', value: 'Spouses and children' },
      { label: 'Counselling', value: 'One-to-one' },
      { label: 'Covers', value: 'Eligibility to arrival' },
      { label: 'First step', value: 'A consultation' },
    ],
    includedTitle: 'Bringing your family together, step by step',
    includedLead: "Family files need extra care. We check eligibility, prepare each member's documents and plan the move with you.",
    included: [
      { icon: 'search', title: 'Eligibility check', text: "We confirm whether your family members qualify as dependants under the destination's rules." },
      { icon: 'heart', title: 'Relationship evidence', text: 'Guidance on marriage, birth and relationship documents that show a genuine family tie.' },
      { icon: 'wallet', title: 'Sponsor documents', text: "Help preparing the sponsor's financial, job or study documents." },
      { icon: 'filecheck', title: 'Dependant visa files', text: 'Forms and supporting papers prepared and reviewed for each family member.' },
      { icon: 'calendar', title: 'Embassy appointments', text: 'Appointment dates booked for the family, with preparation for the day.' },
      { icon: 'plane', title: 'Family travel', text: 'Air tickets booked so the family can travel together once visas are approved.' },
    ],
    stepsTitle: 'From eligibility to reunion',
    steps: [
      { title: 'Consultation', text: 'Tell us about the sponsor abroad and the family members joining.' },
      { title: 'Eligibility', text: 'We check who qualifies and which visa route fits your family.' },
      { title: 'Documents', text: 'Relationship, sponsor and financial documents prepared for each member.' },
      { title: 'Submission', text: 'Files submitted and embassy appointments booked for the family.' },
      { title: 'Reunite', text: 'Air tickets booked so your family can travel together.' },
    ],
    documents: [
      'Passports for every family member',
      'Marriage certificate (translated where needed)',
      'Birth certificates for children',
      "Sponsor's visa or residence permit",
      "Sponsor's job, study or income documents",
      'Bank statements',
      'Proof of accommodation abroad',
      'Photos and other relationship evidence',
    ],
    documentsNote: "Dependant rules differ by country and by the sponsor's visa. Your counsellor confirms what each family member needs.",
    audience: [
      'Students abroad bringing a spouse',
      'Workers abroad bringing their family',
      'Spouses and children joining a sponsor',
      'Families planning to settle together',
    ],
    ctaTitle: 'Ready to bring your family together?',
  },
  {
    slug: 'embassy-date-booking',
    name: 'Embassy Date Booking',
    icon: 'calendar',
    summary: 'Embassy and visa centre appointments secured, with your file checked before the day.',
    metaTitle: 'Embassy Appointment Date Booking in Dhaka',
    metaDescription:
      'Embassy and visa centre appointment booking in Dhaka. UniQuest secures your embassy date and checks your file so you arrive with every document in order.',
    lead: 'Appointment slots at embassies and visa centres can be hard to find. We book your date and make sure you arrive with a complete, well organised file.',
    journey: [
      { title: 'Slot booked', text: 'Embassy or visa centre', icon: 'calendar' },
      { title: 'File checked', text: 'Nothing missing', icon: 'filecheck' },
      { title: 'Appointment day', text: 'Arrive prepared', icon: 'clock' },
    ],
    glance: [
      { label: 'Appointments', value: 'Embassy and visa centre' },
      { label: 'Includes', value: 'File check before the day' },
      { label: 'Counselling', value: 'One-to-one' },
      { label: 'First step', value: 'A consultation' },
    ],
    includedTitle: 'Your appointment secured and your file ready',
    includedLead: 'We do more than find a slot. We make sure the appointment goes smoothly from the moment you walk in.',
    included: [
      { icon: 'calendar', title: 'Slot booking', text: 'We secure an appointment date at the embassy or visa application centre.' },
      { icon: 'mail', title: 'Booking confirmation', text: 'Your confirmation and appointment details shared with you clearly.' },
      { icon: 'filecheck', title: 'File check', text: 'A full review of your documents before the appointment so nothing is missing.' },
      { icon: 'scan', title: 'Biometrics guidance', text: 'What to expect at biometrics and submission, and what to bring with you.' },
      { icon: 'mic', title: 'Interview preparation', text: 'Practice for common visa interview questions where an interview is required.' },
      { icon: 'bell', title: 'Reminders', text: 'Reminders before your appointment so you arrive on time and prepared.' },
    ],
    stepsTitle: 'From slot search to appointment day',
    steps: [
      { title: 'Share details', text: 'Tell us your visa type, destination and preferred dates.' },
      { title: 'Slot search', text: 'We look for the earliest suitable appointment for you.' },
      { title: 'Booked', text: 'Your appointment is confirmed and the details shared.' },
      { title: 'File check', text: 'We review your documents and prepare you for the day.' },
      { title: 'Appointment', text: 'You arrive on time with a complete, organised file.' },
    ],
    documents: [
      'Valid passport',
      'Visa application form or reference number',
      'Appointment confirmation',
      'Photos to the required specification',
      'Visa fee payment receipt',
      'Supporting documents for your visa type',
      'Copies of all documents',
      'Previous passports, if any',
    ],
    documentsNote: 'What you bring depends on the embassy and visa category. Your counsellor confirms the list before your date.',
    audience: [
      'Applicants struggling to find an open slot',
      'Students with tight intake dates',
      'Families booking appointments together',
      'Anyone who wants their file checked before the day',
    ],
    ctaTitle: 'Need an embassy date?',
  },
];

export function findService(slug: string): ServiceInfo | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
