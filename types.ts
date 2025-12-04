// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Project interface matching the content model
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title: string;
    description: string;
    hero_image: {
      url: string;
      imgix_url: string;
    };
    category: {
      key: 'web' | 'brand' | 'ui' | 'print';
      value: 'Web Design' | 'Branding' | 'UI/UX' | 'Print Design';
    };
    project_url?: string;
  };
}

// About interface matching the content model
export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    bio: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    skills?: string[];
  };
}

// Contact Form Settings interface
export interface ContactFormSettings extends CosmicObject {
  type: 'contact-form';
  metadata: {
    form_title: string;
    success_message: string;
    email_recipient: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type guard functions
export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isAbout(obj: CosmicObject): obj is About {
  return obj.type === 'about';
}

export function isContactFormSettings(obj: CosmicObject): obj is ContactFormSettings {
  return obj.type === 'contact-form';
}

// Contact form data
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}