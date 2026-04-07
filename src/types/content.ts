export type NavItem = {
  label: string;
  href: string;
};

export type HoursItem = {
  day: string;
  hours: string;
};

export type Service = {
  name: string;
  description: string;
  price: string;
};

export type ServiceCategory = {
  title: string;
  description: string;
  services: Service[];
};

export type Testimonial = {
  name: string;
  quote: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type StaffProfile = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export type SiteContent = {
  business: {
    name: string;
    tagline: string;
    address: string;
    cityRegion: string;
    phone: string;
    phoneDisplay: string;
    email: string;
    bookingUrl: string;
    mapUrl: string;
    verificationNote: string;
  };
  navigation: NavItem[];
  ctas: {
    primary: string;
    secondary: string;
    contact: string;
  };
  hero: {
    headline: string;
    subheadline: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  about: {
    story: string;
    values: string[];
    experience: string;
  };
  whyChooseUs: string[];
  hours: HoursItem[];
  services: ServiceCategory[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  staff: StaffProfile[];
  socialLinks: { label: string; href: string }[];
};
