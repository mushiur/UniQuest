import { CountryPage } from '../content';

// DRAFT. Facts taken from GOV.UK on 2026-12-17 (see `sources`). Before approval, a UniQuest representative must
// re-check every figure on the live GOV.UK pages: fees, money amounts and the Graduate visa length change often.
export const UK: CountryPage = {
  slug: 'uk',
  code: 'UK',
  country: 'the UK',
  keyword: 'study in UK from Bangladesh',
  metaTitle: 'Study in the UK from Bangladesh: Student Visa Guide',
  metaDescription:
    'Study in the UK from Bangladesh: CAS, bank balance, English level, TB test, visa fee and dependant rules for the UK Student visa, from official GOV.UK sources.',
  h1: 'Study in the UK from Bangladesh',
  lead: 'What students from Bangladesh need for a UK Student visa: the offer and CAS, the money to show, English, the TB test, costs and the rules for family members, with links to the official GOV.UK pages.',
  service: 'study-abroad',
  published: '',
  updated: '2026-12-17',
  review: { status: 'draft', reviewedBy: '', reviewedOn: '' },
  sections: [
    {
      heading: 'How the UK Student visa works',
      paragraphs: [
        'To study a full-time course in the UK you need a Student visa. You can apply if you are 16 or over, have been offered a place by a licensed student sponsor, have enough money to support yourself and pay for your course, and can speak, read, write and understand English.',
        'Once you accept an unconditional offer, your university sends you a Confirmation of Acceptance for Studies (CAS) reference number. You need the CAS before you apply, and you must apply within 6 months of receiving it.',
      ],
      bullets: [
        'The earliest you can apply from outside the UK is 6 months before your course starts.',
        'From outside the UK you usually get a decision within 3 weeks.',
        'Degree-level courses: you can usually stay up to 5 years. Below degree level: up to 2 years.',
        'You can arrive up to 1 month before a course longer than 6 months, but not before the start date on your visa.',
      ],
    },
    {
      heading: 'The money you need to show',
      paragraphs: [
        'You must show enough money to pay your course fees for one academic year (up to 9 months), plus your living costs. Your CAS states the course fee amount.',
      ],
      bullets: [
        'Living costs for courses in London: £1,570 per month, for up to 9 months.',
        'Living costs for courses outside London: £1,203 per month, for up to 9 months.',
        'You must have held the money for at least 28 days in a row, ending within 31 days of the date you apply.',
        'If a student loan or official sponsor pays, the evidence must come from that loan or sponsorship organisation.',
      ],
      note: 'These amounts are set by the UK Home Office and change from time to time. Check the GOV.UK "Money you need" page before you prepare your bank statements.',
    },
    {
      heading: 'English language requirement',
      paragraphs: [
        'For a degree-level course you need English equivalent to CEFR level B2; below degree level, CEFR level B1. Universities can assess your English themselves for degree-level study, but the level must still be equivalent to B2.',
        'You can usually prove your English with a Secure English Language Test (SELT) from an approved provider, or in some cases with a qualifying UK qualification or a degree taught in English. Your university confirms which evidence it accepts.',
      ],
    },
    {
      heading: 'Documents and the TB test',
      bullets: [
        'A current passport.',
        'Your CAS reference number from the university.',
        'Proof of funds, if you need to show money.',
        'Tuberculosis (TB) test results: Bangladesh is on the list of countries where applicants need a TB test, taken at a clinic approved by the Home Office.',
        'An ATAS certificate, only if your course or research needs one.',
        'If you are under 18: written consent from both parents or legal guardians and a birth certificate.',
      ],
    },
    {
      heading: 'Visa costs and the application',
      bullets: [
        'Visa fee from outside the UK: £558, and the same for each family member who joins you.',
        'Immigration health surcharge: paid with the application; the amount depends on how long your visa lasts.',
        'You apply online, then prove your identity with the UK Immigration: ID Check app or by giving fingerprints and a photo at a visa application centre.',
        'Most visa application centres offer free appointments within 5 working days; in some locations a standard appointment costs £76.50.',
      ],
    },
    {
      heading: 'Bringing your spouse or children',
      paragraphs: [
        'Most students can no longer bring family members. Your partner and children can apply as your dependants only if you are a government-sponsored student on a course longer than 6 months, or a full-time postgraduate student on a course of 9 months or longer that is a PhD or other doctorate, or a research-based higher degree (for courses starting on or after 1 January 2024).',
        'Each dependant needs their own money: £845 a month for courses in London or £680 a month outside London, for up to 9 months, on top of your own funds.',
      ],
      note: 'Planning to move as a family? Our Family Migration service checks which route fits before anyone applies.',
    },
    {
      heading: 'After you graduate',
      paragraphs: [
        'After your course you may be able to apply for the Graduate visa. GOV.UK states that it lasts 2 years for applications made on or before 31 December 2026, and 18 months for applications made on or after 1 January 2027.',
      ],
    },
    {
      heading: 'How UniQuest helps',
      bullets: [
        'Shortlisting UK universities and courses that fit your results, English score and budget.',
        'Applications and follow-up until your offer letter and CAS arrive.',
        'Checking your bank statements and sponsor documents against the money rules.',
        'Preparing and reviewing your Student visa file before you submit it.',
        'Guidance on the TB test, the visa centre appointment and your flight once the visa is approved.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How much bank balance do I need for a UK student visa?',
      answer:
        'Your first year of course fees (up to 9 months, as shown on your CAS) plus living costs of £1,570 a month in London or £1,203 a month elsewhere, for up to 9 months, held for 28 days in a row. Check the current amounts on GOV.UK before you apply.',
    },
    {
      question: 'Do students from Bangladesh need a TB test for the UK?',
      answer:
        'Yes. Bangladesh is on the GOV.UK list of countries where you need a TB test for a UK visa application. The test must be done at a clinic approved by the Home Office.',
    },
    {
      question: 'Can I take my spouse with me on a UK student visa?',
      answer:
        'Only in limited cases: if you are government-sponsored on a course longer than 6 months, or studying a full-time PhD, other doctorate or research-based higher degree lasting 9 months or more. Most taught master’s students cannot bring dependants.',
    },
    {
      question: 'Is IELTS required for a UK student visa?',
      answer:
        'You must prove English at CEFR B2 for degree-level study (B1 below degree level). A Secure English Language Test (SELT) from an approved provider is one way; some universities assess English themselves. Your university confirms what it accepts.',
    },
  ],
  sources: [
    { title: 'Student visa: overview', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa', checked: '2026-12-17' },
    { title: 'Student visa: your course', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/course', checked: '2026-12-17' },
    { title: 'Student visa: money you need', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/money', checked: '2026-12-17' },
    { title: 'Student visa: knowledge of English', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/knowledge-of-english', checked: '2026-12-17' },
    { title: 'Student visa: documents you must provide', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/documents-you-must-provide', checked: '2026-12-17' },
    { title: 'Student visa: family members', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/family-members', checked: '2026-12-17' },
    { title: 'Student visa: apply', publisher: 'GOV.UK', url: 'https://www.gov.uk/student-visa/apply-online', checked: '2026-12-17' },
    { title: 'Countries where you need a TB test for your UK visa application', publisher: 'GOV.UK', url: 'https://www.gov.uk/tb-test-visa/countries-where-you-need-a-tb-test-to-enter-the-uk', checked: '2026-12-17' },
  ],
};
