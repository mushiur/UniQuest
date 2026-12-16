import { IconName } from '../shared/icon';
import { Faq, Feature, Step } from './site';

export interface JourneyStep {
  title: string;
  text: string;
  icon: IconName;
}

export interface ServiceInfo {
  slug: string;
  name: string;
  icon: IconName;
  /** Page heading. `name` stays the short label used in menus, cards and breadcrumbs. */
  h1: string;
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
  /** Questions shown on the page. Keep answers general unless a fact is checked against an official source. */
  faqs: Faq[];
}

const NO_GUARANTEE: Faq = {
  question: 'Can you guarantee my visa?',
  answer:
    'No one can. Embassies and immigration authorities make every visa decision. What we do is make sure your file is complete, consistent and submitted on time, which avoids the most common reasons for delays and refusals.',
};

// Service details follow common consultancy practice. Check each item against what UniQuest offers.
export const SERVICES: ServiceInfo[] = [
  {
    slug: 'study-abroad',
    name: 'Study Abroad',
    h1: 'Study Abroad from Bangladesh',
    icon: 'cap',
    summary: 'Course and university selection, applications, offer letters and student visa files for 13 destinations.',
    metaTitle: 'Study Abroad Consultancy in Bangladesh',
    metaDescription:
      'Study abroad from Bangladesh with UniQuest in Dhaka: course and university selection, admission, offer letters and student visa files for 13 countries.',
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
    faqs: [
      {
        question: 'When should I start planning to study abroad?',
        answer:
          'Start as early as you can, ideally around a year before the intake you want. That leaves time for English tests, applications, offer letters, the student visa and finding accommodation without rushing.',
      },
      {
        question: 'Can you help me find a university that fits my budget?',
        answer:
          'Yes. We start with your results, English score and budget, then shortlist countries, universities and courses that fit them, so you only spend application fees where you have a real chance.',
      },
      {
        question: 'Do you guarantee admission?',
        answer:
          'No. Each university makes its own admission decision. We make sure your applications are complete, well presented and submitted before the deadlines, and we follow up until you hear back.',
      },
      {
        question: 'Do you also help with the student visa?',
        answer:
          'Yes. Once you accept an offer, we prepare and review your student visa file, help with the embassy or visa centre appointment and book your flight after the visa is approved.',
      },
    ],
  },
  {
    slug: 'visa-air-ticketing',
    name: 'Visa & Air Ticketing',
    h1: 'Visa Processing & Air Ticketing',
    icon: 'plane',
    summary: 'Visa file preparation and document review, plus air tickets booked for your travel date.',
    metaTitle: 'Visa & Air Ticketing in Dhaka, Bangladesh',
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
    faqs: [
      {
        question: 'Which visas can you help with?',
        answer:
          'We prepare files for students with an offer letter, workers with a job offer, family members joining a relative abroad and travellers. Your counsellor first checks which visa category fits your purpose.',
      },
      {
        question: 'When do you book my air ticket?',
        answer:
          'Once your visa is approved, so you never pay for a flight you cannot use. We book the date and route you need.',
      },
      {
        question: 'How long does a visa decision take?',
        answer:
          'It depends on the country, the visa type and the time of year. Your counsellor tells you the processing time the embassy currently publishes, so you can plan your travel date.',
      },
      NO_GUARANTEE,
    ],
  },
  {
    slug: 'family-migration',
    name: 'Family Migration',
    h1: 'Family Migration & Dependant Visas',
    icon: 'users',
    summary: 'Spouse and dependant visa guidance so your family can join you abroad.',
    metaTitle: 'Family Migration Consultancy in Bangladesh',
    metaDescription:
      'Family migration consultancy in Dhaka: spouse and dependant visa files, relationship and sponsor documents, and travel so your family can join you abroad.',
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
    faqs: [
      {
        question: 'Who counts as a dependant?',
        answer:
          "Usually a spouse or partner and children below a certain age, but every country sets its own definition, and the rules can depend on the sponsor's visa. We check this for your destination first.",
      },
      {
        question: 'Can my family apply together with me?',
        answer:
          'It depends on the destination and the visa. Some routes let dependants apply with the main applicant, some only later, and some do not allow dependants at all. We confirm the rules before anyone applies.',
      },
      {
        question: 'Do our documents need to be translated?',
        answer:
          'Documents that are not in English, or in the language the embassy asks for, usually need a certified translation. We tell you which of your documents need one.',
      },
      NO_GUARANTEE,
    ],
  },
  {
    slug: 'embassy-date-booking',
    name: 'Embassy Date Booking',
    h1: 'Embassy Appointment Booking',
    icon: 'calendar',
    summary: 'Help booking embassy and visa centre appointments through the official system, with your file checked before the day.',
    metaTitle: 'Embassy Appointment Booking Help in Dhaka',
    metaDescription:
      'Help booking embassy and visa centre appointments in Dhaka through the official channels, with a full file check so you arrive with every document in order.',
    lead: "Embassy and visa centre appointments are booked through each mission's official system, and suitable dates can be hard to find. We help you book through the right channel and make sure you arrive with a complete, well organised file.",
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
    includedLead: 'We do more than help with the booking. We make sure the appointment goes smoothly from the moment you walk in.',
    included: [
      { icon: 'calendar', title: 'Booking support', text: "We help you book your date through the embassy or visa application centre's official booking system." },
      { icon: 'mail', title: 'Booking confirmation', text: 'Your confirmation and appointment details shared with you clearly.' },
      { icon: 'filecheck', title: 'File check', text: 'A full review of your documents before the appointment so nothing is missing.' },
      { icon: 'scan', title: 'Biometrics guidance', text: 'What to expect at biometrics and submission, and what to bring with you.' },
      { icon: 'mic', title: 'Interview preparation', text: 'Practice for common visa interview questions where an interview is required.' },
      { icon: 'bell', title: 'Reminders', text: 'Reminders before your appointment so you arrive on time and prepared.' },
    ],
    stepsTitle: 'From slot search to appointment day',
    steps: [
      { title: 'Share details', text: 'Tell us your visa type, destination and preferred dates.' },
      { title: 'Slot search', text: 'We look for the earliest suitable date in the official booking system.' },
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
    faqs: [
      {
        question: 'Do I have to pay for the appointment itself?',
        answer:
          'Visa fees are paid to the embassy or its visa centre. VFS Global, which runs many visa application centres, says booking an appointment is free and warns against anyone who asks for payment to book one. Always book through the official channel.',
      },
      {
        question: 'Can you get me an earlier date?',
        answer:
          'No one can promise a specific date: embassies and visa centres release appointments themselves. We help you book through the official system and keep looking for a suitable earlier date where the system allows rescheduling.',
      },
      {
        question: 'Do I need to attend in person?',
        answer:
          'In most cases, yes. Applicants usually attend in person to submit documents and give fingerprints and a photo. Your counsellor confirms what your embassy requires.',
      },
      {
        question: 'What should I bring on the day?',
        answer:
          'Your passport, the appointment confirmation, the application form or reference number, the fee receipt, photos to the required size and the supporting documents for your visa type, with copies. We check the full list with you before the day.',
      },
    ],
  },
];

export function findService(slug: string): ServiceInfo | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
