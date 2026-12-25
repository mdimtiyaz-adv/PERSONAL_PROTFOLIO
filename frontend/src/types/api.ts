export interface ProjectCaseStudyResponse {
  overview: string;
  problem: string;
  features: string[];
}

export interface ProjectResponse {
  id: string;
  title: string;
  description: string;
  stack: string[];
  tone: string;
  preview: string;
  previewAlt: string;
  previewFit?: string;
  caseStudy?: ProjectCaseStudyResponse;
  github: string;
  demo?: string;
  featured: boolean;
}

export interface SkillGroupResponse {
  name: string;
  items: string[];
}

export interface ContactSubmissionRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
}

export interface ApiErrorResponse {
  error: string;
}
