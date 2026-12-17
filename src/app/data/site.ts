import { IconName } from '../shared/icon';

/** Company contact details used across the site. Update them here only. */
export const CONTACT = {
  company: 'UniQuest Education Ltd.',
  addressShort: "Bari Momen's Heights, Plot 157, Road 12, Dhaka 1213",
  addressFull: "Bari Momen's Heights, Plot 157, Road 12, Dhaka 1213, Bangladesh",
  /** The same address split into parts, used for Google's business info (structured data). */
  postal: {
    street: "Bari Momen's Heights, Plot 157, Road 12",
    locality: 'Dhaka',
    postalCode: '1213',
    countryCode: 'BD',
  },
  phone: '01787-228778',
  phoneHref: 'tel:+8801787228778',
  whatsapp: '+880 1556-433539',
  whatsappHref: 'https://wa.me/8801556433539',
  email: 'info@uniquestbd.com',
  emailHref: 'mailto:info@uniquestbd.com',
  instagram: '@uniquestbd',
  instagramHref: 'https://instagram.com/uniquestbd',
  messenger: 'UniQuest Education',
  // OWNER TO CONFIRM: the Facebook page / Messenger link, e.g. 'https://m.me/<page-name>'. Empty = not shown.
  messengerHref: '',
  website: 'uniquestbd.com',
  websiteHref: 'https://uniquestbd.com',
  // OWNER TO CONFIRM: the office's neighbourhood (for example 'Banani'). Empty = the site only says "Dhaka".
  neighbourhood: '',
  // OWNER TO CONFIRM: real office hours, as shown to visitors, e.g. 'Sat–Thu, 10:00 AM – 7:00 PM'.
  // Empty = the hours are hidden on the site and left out of Google's business info.
  officeHours: '',
  /** The same hours in machine-readable form for Google (structured data). Set together with `officeHours`. */
  openingHours: null as null | { days: string[]; opens: string; closes: string },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Bari+Momen's+Heights+Plot+157+Road+12+Dhaka+1213",
};

/**
 * Facts about the business that need the owner's confirmation before they appear anywhere on the site.
 * Each one is left out of the pages and the structured data while it is empty.
 */
export const BUSINESS = {
  // OWNER TO CONFIRM: year the company was founded, e.g. 2018.
  foundingYear: null as number | null,
  // OWNER TO CONFIRM: trade licence or company registration number, as it may be published.
  registration: '',
  // OWNER TO CONFIRM: memberships, accreditations or official agent agreements (name + link), only genuine ones.
  accreditations: [] as { name: string; url: string }[],
};

/**
 * Sections that stay hidden until their content is genuine.
 * Statistics start empty (the earlier samples are kept in samples.ts, never shown on the site): add real,
 * verifiable figures, then switch on. Success stories are real and published with permission.
 * A section appears only when its switch is on and its list below has real entries.
 */
export const SHOW = {
  stats: false,
  stories: true,
};

export interface NavItem {
  label: string;
  path: string;
}

export const NAV: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Study Abroad', path: '/services/study-abroad' },
  { label: 'Visa & Tickets', path: '/services/visa-air-ticketing' },
  { label: 'Family Migration', path: '/services/family-migration' },
  { label: 'Embassy Dates', path: '/services/embassy-date-booking' },
  { label: 'Contact', path: '/contact' },
];

export interface Destination {
  code: string;
  name: string;
  region: string;
}

export const DESTINATIONS: Destination[] = [
  { code: 'US', name: 'USA', region: 'North America' },
  { code: 'NL', name: 'Netherlands', region: 'Europe' },
  { code: 'AU', name: 'Australia', region: 'Oceania' },
  { code: 'MT', name: 'Malta', region: 'Europe' },
  { code: 'UK', name: 'United Kingdom', region: 'Europe' },
  { code: 'MY', name: 'Malaysia', region: 'Asia' },
  { code: 'LT', name: 'Lithuania', region: 'Europe' },
  { code: 'CA', name: 'Canada', region: 'North America' },
  { code: 'KR', name: 'South Korea', region: 'Asia' },
  { code: 'SE', name: 'Sweden', region: 'Europe' },
  { code: 'DK', name: 'Denmark', region: 'Europe' },
  { code: 'HU', name: 'Hungary', region: 'Europe' },
  { code: 'NZ', name: 'New Zealand', region: 'Oceania' },
];

/** Flag image for a destination code. Flag files use ISO codes, so UK is 'gb'. */
export function flagSrc(code: string): string {
  return `images/flags/${code === 'UK' ? 'gb' : code.toLowerCase()}.svg`;
}

/** Country names for the form's destination dropdown. */
export const DESTINATION_OPTIONS = [
  'USA',
  'Canada',
  'United Kingdom',
  'Australia',
  'New Zealand',
  'Netherlands',
  'Malta',
  'Lithuania',
  'Sweden',
  'Denmark',
  'Hungary',
  'Malaysia',
  'South Korea',
];

export interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

export const ABOUT_POINTS: Feature[] = [
  {
    icon: 'list',
    title: 'One-stop service',
    text: 'Admission, visa, embassy date and air ticket in one place, with one team tracking every step.',
  },
  {
    icon: 'user',
    title: 'One-to-one counselling',
    text: 'A dedicated counsellor who knows your file and answers your questions directly.',
  },
  {
    icon: 'plane',
    title: 'End-to-end support',
    text: 'From shortlisting your options to the pre-departure briefing before your flight leaves Dhaka.',
  },
];

export interface Stat {
  value: string;
  label: string;
}

// Real, verifiable figures only. Empty = the statistics stay hidden. Samples for layout previews are in samples.ts.
export const STATS: Stat[] = [];

export interface Step {
  title: string;
  text: string;
}

export const HOME_STEPS: Step[] = [
  { title: 'Consultation', text: 'Tell us your goals, budget and background. We map the routes that fit you.' },
  { title: 'Plan & shortlist', text: 'Choose the country, course and university, or the right visa route, with your counsellor.' },
  { title: 'Apply', text: 'We prepare and submit your applications and follow up until the offer letter arrives.' },
  { title: 'Visa & embassy', text: 'Visa file preparation, document review and a booked embassy appointment date.' },
  { title: 'Fly', text: 'Your air ticket booked and a pre-departure briefing before you leave Dhaka.' },
];

export interface Story {
  name: string;
  university: string;
  country: string;
  quote: string;
  /** Path under /images, e.g. 'images/stories/rahim.jpg'. Empty shows a placeholder. */
  photo: string;
}

// Real UniQuest students, published with their permission (confirmed by UniQuest on 2026-12-18).
// Photos are in public/images/stories/. Add new stories only with the student's permission.
export const STORIES: Story[] = [
  {
    name: 'Tanvir Ahmed',
    university: 'University of Toronto',
    country: 'Canada',
    quote:
      'From shortlisting universities to my visa interview, UniQuest guided me at every step. I never felt lost in the process.',
    photo: 'images/stories/story-1.jpg',
  },
  {
    name: 'Nusrat Jahan',
    university: 'Monash University',
    country: 'Australia',
    quote:
      'My counsellor reviewed every document before submission. The visa came through on the first try, and they even booked my flight.',
    photo: 'images/stories/story-2.jpg',
  },
  {
    name: 'Arif Hossain',
    university: 'Vilnius University',
    country: 'Lithuania',
    quote:
      'I had no idea Europe could be this affordable. UniQuest showed me options I had never considered and handled the embassy date for me.',
    photo: 'images/stories/story-3.jpg',
  },
  {
    name: 'Sadia Islam',
    university: 'New York University',
    country: 'USA',
    quote:
      'The F-1 interview scared me the most. UniQuest ran two mock interviews with me, and on the day I answered every question with confidence.',
    photo: 'images/stories/story-4.jpg',
  },
  {
    name: 'Rakib Hasan',
    university: 'University of Nebraska–Lincoln',
    country: 'USA',
    quote:
      'They helped me find a university with a strong scholarship that fit my budget. My I-20 and SEVIS fee were sorted without any confusion.',
    photo: 'images/stories/story-5.jpg',
  },
  {
    name: 'Farzana Akter',
    university: 'Arizona State University',
    country: 'USA',
    quote:
      'My bank statement and sponsor documents were checked line by line. I got my US student visa on the first attempt.',
    photo: 'images/stories/story-6.jpg',
  },
  {
    name: 'Mahmud Chowdhury',
    university: 'George Washington University',
    country: 'USA',
    quote:
      'Embassy date, visa file and air ticket, all handled by one team. I just had to pack my bags and fly to Washington, D.C.',
    photo: 'images/stories/story-7.jpg',
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Which countries can UniQuest help me with?',
    answer:
      'We currently support applications to 13 countries: USA, Canada, United Kingdom, Australia, New Zealand, Netherlands, Malta, Lithuania, Sweden, Denmark, Hungary, Malaysia and South Korea.',
  },
  {
    question: 'Do you only work with students?',
    answer:
      'No. Alongside study abroad, we handle visa processing and air ticketing, family migration for spouses and dependants, and embassy appointment date booking.',
  },
  {
    question: 'Can you book my embassy appointment date?',
    answer:
      'Yes. We help you book your appointment through the embassy or visa centre\'s official booking system, then check your file so it is complete for the day.',
  },
  {
    question: 'Do you arrange air tickets after the visa?',
    answer:
      'Yes. Once your visa is approved, our ticketing team books your flight for the date you need, so there is no need for a separate travel agent.',
  },
  {
    question: 'Do I need IELTS to study abroad?',
    answer:
      'Most universities ask for proof of English, and IELTS is the most widely accepted test. Some accept other tests or earlier English-medium study instead. The score and the accepted tests depend on the country, university and course, so your counsellor checks the exact requirement for each application.',
  },
  {
    question: 'Where is the UniQuest office?',
    answer: `Our office is at ${CONTACT.addressFull}. You can visit us, call ${CONTACT.phone} or message us on WhatsApp before you come.`,
  },
  {
    question: 'How do I get started?',
    answer: `Call ${CONTACT.phone}, message us on WhatsApp at ${CONTACT.whatsapp}, or visit our office at ${CONTACT.addressShort}. A counsellor will review your profile and suggest the best route.`,
  },
];
