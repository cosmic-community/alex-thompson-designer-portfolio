import { createBucketClient } from '@cosmicjs/sdk';
import type { Project, About, ContactFormSettings, CosmicResponse } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all projects
export async function getProjects(): Promise<Project[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'projects' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects as Project[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch projects');
  }
}

// Fetch single project by slug
export async function getProject(slug: string): Promise<Project | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'projects', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const project = response.object as Project;
    
    if (!project || !project.metadata) {
      return null;
    }
    
    return project;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch project');
  }
}

// Fetch about page data
export async function getAbout(): Promise<About | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'about' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const about = response.objects[0] as About;
    
    if (!about || !about.metadata) {
      return null;
    }
    
    return about;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch about data');
  }
}

// Fetch contact form settings
export async function getContactFormSettings(): Promise<ContactFormSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'contact-form' })
      .props(['id', 'metadata'])
      .depth(1);
    
    const settings = response.objects[0] as ContactFormSettings;
    
    if (!settings || !settings.metadata) {
      return null;
    }
    
    return settings;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch contact form settings');
  }
}