export interface Repository {
  name: string;
  description: string;
  url: string;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  repositories: Repository[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  icon: string;
  color: string;
  tools: string[];
  summary: string;
  problem: string;
  images: string[];
}

export interface Technology {
  name: string;
  icon: string;
  category: string;
  color: string;
  detail: string;
}

export interface Education {
  label: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: string;
}
