import { Stat, Story } from './site';

/**
 * SAMPLE content, NOT real. Kept only to preview the statistics and success-story layouts locally
 * (temporarily point STATS / STORIES in site.ts at these while developing; never commit that).
 * Nothing imports this file, so it is never part of the live site.
 */

export const SAMPLE_STATS: Stat[] = [
  { value: '13', label: 'Destination countries' },
  { value: '1,200+', label: 'Students guided' },
  { value: '850+', label: 'Visas approved' },
  { value: '8', label: 'Years of experience' },
];

export const SAMPLE_STORIES: Story[] = [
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
