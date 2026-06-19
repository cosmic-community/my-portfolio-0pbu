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

// Cosmic file/image metafield
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Skill category options
export type SkillCategory = 'Frontend' | 'Backend' | 'Design' | 'DevOps' | 'Mobile' | 'Other';

// Proficiency options
export type Proficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

// Project object
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    project_name?: string;
    description?: string;
    featured_screenshot?: CosmicImage;
    gallery?: CosmicImage[];
    tech_stack?: string[];
    live_url?: string;
    source_url?: string;
    featured?: boolean;
  };
}

// Skill object
export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    skill_name?: string;
    category?: SkillCategory | string;
    proficiency?: Proficiency | string;
  };
}

// Work experience object
export interface WorkExperience extends CosmicObject {
  type: 'work-experience';
  metadata: {
    job_title?: string;
    company?: string;
    company_logo?: CosmicImage;
    description?: string;
    start_date?: string;
    end_date?: string;
    currently_here?: boolean;
  };
}

// API response shape
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isSkill(obj: CosmicObject): obj is Skill {
  return obj.type === 'skills';
}

export function isWorkExperience(obj: CosmicObject): obj is WorkExperience {
  return obj.type === 'work-experience';
}