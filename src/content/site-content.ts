import { SiteContent } from '@/types/content';

export const siteContent: SiteContent = {
  business: {
    name: 'Moraga Salon',
    tagline: 'Refined cuts, lived-in color, and thoughtful care in San Diego.',
    address: '4390 Moraga Ave, San Diego, CA 92117',
    cityRegion: 'Bay Ho, San Diego, California',
    phone: '+1-619-555-0148',
    phoneDisplay: '(619) 555-0148 (verify with owner)',
    email: 'hello@moragasalon.com (verify with owner)',
    bookingUrl: '/contact',
    mapUrl: 'https://maps.google.com/?q=4390+Moraga+Ave,+San+Diego,+CA+92117',
    verificationNote:
      'Hours, phone, and booking details should be verified with the owner before launch.'
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' }
  ],
  ctas: {
    primary: 'Request an Appointment',
    secondary: 'Explore Services',
    contact: 'Call the Salon'
  },
  hero: {
    headline: 'A warm, modern salon experience in the heart of Bay Ho.',
    subheadline:
      'Moraga Salon blends polished technique with relaxed hospitality, so every visit feels personal and beautifully done.'
  },
  seo: {
    title: 'Moraga Salon | Hair Salon in San Diego, CA',
    description:
      'Moraga Salon is a local hair salon in San Diego offering precision haircuts, color services, styling, and personalized care.',
    keywords: ['San Diego hair salon', 'Moraga Salon', 'hair color San Diego', 'Bay Ho salon']
  },
  about: {
    story:
      'Moraga Salon was created as a neighborhood studio where artistry and consistency come first. Every service is tailored to your routine, your texture, and your goals.',
    values: ['Personalized consultations', 'Healthy-hair-first approach', 'Welcoming, calm environment'],
    experience:
      'From first consultation to final style check, guests receive clear recommendations, transparent service planning, and detail-oriented execution.'
  },
  whyChooseUs: [
    'Consultation-led appointments tailored to your lifestyle',
    'Experienced stylists focused on healthy, long-term results',
    'Comfortable, boutique setting with one-on-one attention',
    'Convenient local location in San Diego'
  ],
  hours: [
    { day: 'Monday', hours: 'Closed' },
    { day: 'Tuesday', hours: '9:00 AM - 6:00 PM (verify with owner)' },
    { day: 'Wednesday', hours: '9:00 AM - 6:00 PM (verify with owner)' },
    { day: 'Thursday', hours: '10:00 AM - 7:00 PM (verify with owner)' },
    { day: 'Friday', hours: '10:00 AM - 7:00 PM (verify with owner)' },
    { day: 'Saturday', hours: '9:00 AM - 5:00 PM (verify with owner)' },
    { day: 'Sunday', hours: 'Closed' }
  ],
  services: [
    {
      title: 'Haircuts & Styling',
      description: 'Clean shape, movement, and finish for your everyday look or special event.',
      services: [
        { name: "Women\'s Haircut", description: 'Shampoo, cut, and style finish.', price: '$70+' },
        { name: "Men\'s Haircut", description: 'Tailored cut and grooming finish.', price: '$45+' },
        { name: 'Blowout / Styling', description: 'Smooth, volume, or event-ready styling.', price: '$55+' },
        { name: 'Curly Hair Service', description: 'Texture-aware shaping and hydration guidance.', price: 'Call for pricing' }
      ]
    },
    {
      title: 'Color Services',
      description: 'Dimension-focused color work customized to maintenance preferences.',
      services: [
        { name: 'Single Process Color', description: 'Root touch-up or all-over refresh.', price: '$95+' },
        { name: 'Highlights', description: 'Partial or full foil placement for brightness.', price: '$145+' },
        { name: 'Balayage', description: 'Soft lived-in dimension and blend.', price: '$180+' },
        { name: 'Gloss / Toner', description: 'Tone refinement and shine boost.', price: '$45+' }
      ]
    },
    {
      title: 'Treatments',
      description: 'Restore strength, softness, and scalp comfort with targeted care.',
      services: [
        { name: 'Deep Conditioning', description: 'Moisture recovery treatment.', price: '$35+' },
        { name: 'Bond Repair Treatment', description: 'Strength-focused service for processed hair.', price: '$50+' },
        { name: 'Scalp Reset', description: 'Clarifying and soothing scalp treatment.', price: 'Call for pricing' }
      ]
    }
  ],
  testimonials: [
    {
      name: 'Alyssa R.',
      quote:
        'The consultation was thoughtful and my color turned out exactly how I hoped. The salon feels calm and genuinely welcoming.'
    },
    {
      name: 'Jordan M.',
      quote:
        'Great cut, no rushing, and easy maintenance tips I actually use. Highly recommend for anyone in the neighborhood.'
    },
    {
      name: 'Priya S.',
      quote:
        'I appreciated how clearly they explained options and upkeep. Professional, warm, and detail-oriented from start to finish.'
    }
  ],
  gallery: [
    {
      src: '/images/gallery/style-1.svg',
      alt: 'Soft layered brunette haircut with natural movement',
      caption: 'Layered cut with polished finish'
    },
    {
      src: '/images/gallery/style-2.svg',
      alt: 'Warm balayage hair color with subtle dimension',
      caption: 'Dimensional balayage'
    },
    {
      src: '/images/gallery/style-3.svg',
      alt: 'Blowout styling with volume and smooth shine',
      caption: 'Signature blowout'
    },
    {
      src: '/images/gallery/style-4.svg',
      alt: 'Rich brunette color refresh with gloss treatment',
      caption: 'Color refresh and gloss'
    }
  ],
  staff: [
    {
      name: 'Maya Lopez',
      role: 'Lead Stylist',
      bio: 'Specializes in lived-in color and precision cutting for effortless daily styling.',
      image: '/images/staff/staff-1.svg'
    },
    {
      name: 'Elena Park',
      role: 'Color Specialist',
      bio: 'Known for dimensional blonding, balayage transitions, and tone-corrective work.',
      image: '/images/staff/staff-2.svg'
    }
  ],
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' }
  ]
};
