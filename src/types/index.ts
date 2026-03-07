export interface HeroContent {
    title: string;
    subtitle: string;
    ctaText: string;
}

export interface AboutContent {
    title: string;
    description: string;
}

export interface ProgramItem {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface ProgramsContent {
    title: string;
    items: ProgramItem[];
}

export interface ContactContent {
    title: string;
    address: string;
    phone: string;
    email: string;
}

export interface LandingContent {
    hero: HeroContent;
    about: AboutContent;
    programs: ProgramsContent;
    contact: ContactContent;
}

export interface AdminUser {
    username: string;
    password: string;
}
