import { cache } from 'react';
import { q } from './db';

export const defaults = {
  finder: {
    title: 'Find your visa', sub: 'Choose your destination and visa category to see timing and documents.',
    citizens: ['Bangladesh', 'India', 'Pakistan', 'Nepal', 'Sri Lanka'],
    countries: [
      { name: 'Malaysia', flag: '🇲🇾', visas: [
        { type: 'Student Visa', fee: 'Contact us for the current fee', time: '4–8 weeks after offer letter', documents: ['Valid passport', 'Offer letter', 'Academic certificates', 'Bank statement', 'Passport size photos'], note: 'Edit this text in Admin → Visa finder.' },
        { type: 'Visitor Visa', fee: 'Contact us for the current fee', time: '1–3 weeks', documents: ['Valid passport', 'Bank statement', 'Travel itinerary'], note: '' }] },
      { name: 'Canada', flag: '🇨🇦', visas: [
        { type: 'Study Permit', fee: 'Contact us for the current fee', time: 'Varies', documents: ['Valid passport', 'Letter of acceptance', 'Proof of funds'], note: '' },
        { type: 'Visitor Visa', fee: 'Contact us for the current fee', time: 'Varies', documents: ['Valid passport', 'Photograph', 'Bank statement', 'Travel itinerary'], note: '' }] },
      { name: 'United Kingdom', flag: '🇬🇧', visas: [
        { type: 'Student Visa', fee: 'Contact us for the current fee', time: '3–6 weeks', documents: ['Valid passport', 'CAS letter', 'Proof of funds'], note: '' },
        { type: 'Visit Visa', fee: 'Contact us for the current fee', time: '3 weeks', documents: ['Valid passport', 'Bank statement', 'Travel itinerary'], note: '' }] },
    ],
  },
  blog: { title: 'Visa guides and updates', sub: 'Practical articles for students planning to study abroad.' },
  site: { name: 'Malaysia Study Abroad', logo: '', phone: '+880 1234 567890', email: 'info@malaysiastudy.com', address: 'Dhaka, Bangladesh', whatsapp: '8801234567890', messenger: '#', facebook: '#', youtube: '#', linkedin: '#', x: '', instagram: '', tiktok: '', applyText: 'Apply Now', loginText: 'Log In', profileText: 'Create Profile', navHome: 'Home', navBlog: 'Blog', navVisa: 'Student Visa', navContact: 'Contact', footerText: '© {year} Malaysia Study Abroad. All rights reserved.' },
  footer: { bg: '#021557', showRegion: true, region: 'Bangladesh | English', columns: [
    { title: 'Company', links: [{ label: 'About', url: '/#why', external: false }, { label: 'Careers', url: '#', external: true }, { label: 'Partner Universities', url: '/', external: false }, { label: 'Student Visa', url: '/student-visa', external: false }] },
    { title: 'News and Media', links: [{ label: 'Press Releases', url: '#', external: true }, { label: 'Newsroom', url: '#', external: true }, { label: 'Blog', url: '/blog', external: false }] },
    { title: 'Support', links: [{ label: 'Get Support', url: '/contact', external: false }, { label: 'Track your application', url: '/track', external: false }, { label: 'Contact us', url: '/contact', external: false }, { label: 'Visa rules and policy', url: '/student-visa', external: false }] },
    { title: 'Legal and Privacy', links: [{ label: 'Legal', url: '#', external: false }, { label: 'Privacy notice', url: '#', external: false }, { label: 'Cookie preferences', url: '#', external: true }, { label: 'Your Privacy Rights', url: '#', external: false }, { label: 'Accessibility', url: '#', external: true }] },
  ] },
  seo: { indexing: true, siteUrl: '', description: 'Malaysia student visa consultancy: free profile assessment, university admission and complete visa support for students.', ogImage: '', favicon: '',
    homeTitle: '', homeDesc: '', blogTitle: '', blogDesc: '', visaTitle: '', visaDesc: '', contactTitle: '', contactDesc: '', gsc: '', bing: '', ga4: '', gtm: '' },
  theme: { font: 'Poppins', brand: '#0b3a9e', accent: '#fbbf24' },
  home: {
    ticker: ['Free profile assessment for every student', 'Offer letters from top Malaysian universities', 'Track your application online, any time', 'Dedicated counsellor from start to finish', 'Scholarship guidance available'],
    eyebrow: 'STUDY • EXPLORE • BUILD YOUR FUTURE', title1: 'Malaysia', title2: 'Student Visa',
    subtitle: 'Your Global Education Journey Starts Here!', bullets: ['World-Class Education', 'Affordable Living', 'Easy Visa Process'],
    btn1: 'Apply for Malaysia Student Visa', btn2: 'Student Visa details', heroImage: '', heroImageAlt: '', heroSlides: [], heroInterval: '4', heroAuto: true,
    features: [{ icon: '🎓', title: 'Top Ranking Universities' }, { icon: '🌐', title: 'International Exposure' }, { icon: '🛡️', title: '100% Genuine Visa Support' }, { icon: '🎧', title: 'Expert Guidance' }, { icon: '🤝', title: 'Trusted by Thousands' }],
    uniTitle: 'Popular Universities in Malaysia', uniSub: 'Get admission in top Malaysian universities with expert support.',
    universities: [{ name: 'Universiti Malaya', logo: '' }, { name: 'UTM', logo: '' }, { name: "Taylor's University", logo: '' }, { name: 'UUM', logo: '' }, { name: 'MMU', logo: '' }, { name: 'INTEC', logo: '' }],
    whyTitle: 'Why Choose Us?', why: ['Professional & Experienced Team', 'Fast & Hassle-Free Process', 'Complete Guidance from A to Z', 'Affordable Consultancy Service', 'Dedicated Student Support'], whyBtn: 'Get Free Consultation', whyImage: '', whyImageAlt: '',
    stepsTitle: 'Our Simple Visa Process', stepsSub: 'Follow a few easy steps to make your dream come true.',
    steps: [{ icon: '📄', title: 'Choose Your Course' }, { icon: '📝', title: 'Submit Application' }, { icon: '✅', title: 'Get Offer Letter' }, { icon: '🛂', title: 'Apply for Student Visa' }, { icon: '✈️', title: 'Fly to Malaysia' }],
    stats: [{ value: '5000', suffix: '+', label: 'Students guided' }, { value: '98', suffix: '%', label: 'Visa success rate' }, { value: '25', suffix: '+', label: 'Partner universities' }, { value: '10', suffix: '+', label: 'Years of experience' }],
    storiesTitle: 'What Our Students Say', storiesSub: 'Real Stories. Real Dreams. Real Success.', writeReview: 'Write a Google review',
    stories: [{ name: 'Rahat Islam', uni: 'UTM, Malaysia', text: 'Thanks to this consultancy, I got my Malaysia Student Visa. Now I am studying at UTM.', image: '' }, { name: 'Ayesha Akter', uni: "Taylor's University", text: 'Excellent support and guidance. Highly recommended!', image: '' }, { name: 'Imran Hossain', uni: 'MMU, Malaysia', text: 'The process was very smooth. Thank you for your great service.', image: '' }],
    ctaTitle: 'Start Your Malaysia Study Journey Today!', ctaText: 'Get expert guidance and apply now for a brighter future.', ctaBtn: 'Contact Us Now',
  },
  visa: {
    title: 'Malaysia Student Visa',
    intro: 'Everything you need to know about studying in Malaysia.',
    heroImage: '', heroAlt: '',
    sections: [
      { heading: 'Who can apply?', text: 'Any international student with an offer letter from a Malaysian university.' },
      { heading: 'How long does it take?', text: 'Usually 4–8 weeks after the offer letter.' }
    ],
    requirements: ['Valid passport', 'Offer letter', 'Academic certificates', 'Bank statement', 'Passport size photos'],
    faqs: [
      { q: 'Who can apply for a Malaysia Student Visa?', a: 'Any international student who has received an offer letter from an approved Malaysian university or college.' },
      { q: 'How long does the visa process usually take?', a: 'Typically 4 to 8 weeks after receiving the offer letter and submitting complete documents.' },
      { q: 'Can I track my application status?', a: 'Yes, you can track your application progress anytime using our tracking page or by contacting your counsellor.' }
    ]
  },
  contact: { showMap: true, mapAddress: '', mapEmbed: '', mapTitle: 'Find us on the map', title: 'Contact Us', intro: 'Tell us about your plan and we will get back to you soon.', successMsg: 'Thank you! We will contact you soon.' },
};

const merge = (d, s) => {
  if (Array.isArray(d)) return Array.isArray(s) ? s : d;
  if (d && typeof d === 'object') { const o = {}; for (const k of Object.keys(d)) o[k] = merge(d[k], s?.[k]); return o; }
  return s === undefined || s === null ? d : s;
};

export const getContent = cache(async function getContent() {
  let c; try { const r = await q("SELECT v FROM settings WHERE k='content'"); c = merge(defaults, r[0] ? JSON.parse(r[0].v) : {}); } catch { c = merge(defaults, {}); }
  return withNav(c);
});

// The header has exactly four pages and no dropdowns. Only the labels are editable.
export const withNav = (c) => ({ ...c, nav: [
  { label: c.site.navHome || 'Home', href: '/' }, { label: c.site.navBlog || 'Blog', href: '/blog' },
  { label: c.site.navVisa || 'Student Visa', href: '/student-visa' }, { label: c.site.navContact || 'Contact', href: '/contact' }] });

export const img = (u) => u || '';

// Only lets safe link / image addresses through (blocks javascript:, data:, etc.)
export const safeUrl = (u) => { const v = String(u ?? '').trim(); return /^(?:\/(?!\/)|#|https?:\/\/|mailto:|tel:)[^\s<>"'`]*$/i.test(v) ? v : ''; };
