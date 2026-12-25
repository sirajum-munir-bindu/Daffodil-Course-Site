export interface CurriculumModule {
  title: string;
  duration?: string;
  topics: string[];
}

export interface CategorySummary {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  image: string | null;
}

export interface CategoryWithCount extends CategorySummary {
  courseCount: number;
  createdAt: string;
  updatedAt: string;
}

export type CareerSectionStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "needs_review";

export type CareerSectionKey =
  | "jobMarket"
  | "skillsOutcomes"
  | "daffodilEcosystem"
  | "placementService"
  | "globalMarketSkillGap"
  | "higherStudies";

export interface CareerSectionSource {
  label: string;
  url?: string;
  date?: string;
  note?: string;
}

export interface CareerSubSection {
  heading: string;
  content: string;
  bullets: string[];
}

export interface CareerSectionData {
  title: string;
  summary: string;
  content: string;
  bullets: string[];
  keywords: string[];
  status: CareerSectionStatus;
  subSections?: CareerSubSection[];
  sources?: CareerSectionSource[];
  needsVerification?: boolean;
  verificationNotes?: string;
  aiGenerated?: boolean;
  updatedAt?: string;
}

export interface CourseSeoData {
  primaryKeyword: string;
  secondaryKeywords: string[];
  relatedKeywords: string[];
  longTailKeywords: string[];
  hashtags: string[];
  seoMetaTitle: string;
  seoMetaDescription: string;
}

export interface CareerCompletionSummary {
  completed: number;
  total: number;
  needsReview: number;
  inProgress: number;
  notStarted: number;
  isReadyToPublish: boolean;
}

export interface CourseCareerFrameworkData {
  jobMarket: CareerSectionData;
  skillsOutcomes: CareerSectionData;
  daffodilEcosystem: CareerSectionData;
  placementService: CareerSectionData;
  globalMarketSkillGap: CareerSectionData;
  higherStudies: CareerSectionData;
  seo: CourseSeoData;
  completedSectionsCount: number;
  needsReviewCount: number;
  updatedAt?: string;
}

export interface CourseCardData {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  thumbnail: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  instructorName: string;
  instructorDesignation?: string | null;
  instructorPhoto?: string | null;
  duration: string;
  level: string;
  courseType: string;
  price: number | null;
  language: string;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  careerCompletion?: {
    completed: number;
    total: number;
    needsReview: number;
  };
}

export interface CourseDetailData extends CourseCardData {
  description: string;
  instructorBio: string | null;
  learningOutcomes: string[];
  requirements: string[];
  targetAudience: string[];
  curriculum: CurriculumModule[];
  enrollmentUrl: string | null;
  updatedAt: string;
  careerFramework?: CourseCareerFrameworkData | null;
}

export interface CourseFilters {
  q?: string;
  category?: string;
  level?: string;
  courseType?: string;
  priceFilter?: "all" | "free" | "paid" | "under-5000" | "5000-15000" | "over-15000";
  featured?: boolean;
  sort?: "newest" | "oldest" | "title-asc" | "title-desc";
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  officeHours: string;
  currencySymbol: string;
  socialLinks: {
    facebook?: string;
    linkedin?: string;
    youtube?: string;
    twitter?: string;
  };
}

export interface AuthSessionPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
}

export interface HomeStats {
  totalCourses: number;
  totalCategories: number;
  totalPrograms: number;
  featuredCount: number;
}

export interface AdminDashboardStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  featuredCourses: number;
  totalCategories: number;
  unreadInquiries: number;
  incompleteCareerCourses: number;
  publishedIncompleteCareerCourses: number;
}

export interface CourseEnrollmentItem {
  id: string;
  courseId: string | null;
  courseTitle: string;
  courseSlug: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface EnrollmentFilters {
  q?: string;
  courseId?: string;
  page?: number;
  limit?: number;
}
