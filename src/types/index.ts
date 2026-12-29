export type StatItem = {
  target: number;
  label: string;
  suffix?: string;
};

export type ProgramItem = {
  title: string;
  description: string;
  icon: string;
  screen: 'Program' | 'Prestasi';
  anchor?: string;
};

export type FacilityItem = {
  title: string;
  description: string;
  image: any;
};

export type TestimonialItem = {
  text: string;
  name: string;
  role: string;
  image: any;
};

export type GalleryItem = {
  image: any;
  alt: string;
};

export type ContactInfoItem = {
  label: string;
  value: string;
  icon: string;
  href?: string;
};

export type NavLink = {
  label: string;
  screen: 'Home' | 'Program' | 'Prestasi';
  anchor?: string;
};
