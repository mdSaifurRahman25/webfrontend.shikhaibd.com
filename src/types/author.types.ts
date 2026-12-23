export interface AuthorSocialLinks {
  website?: string;
  github?: string;
  youtube?: string;
  linkedin?: string;
  instagram?: string;
  facebook?: string;
  x?: string;
}

export interface AuthorProfile {
  slug: string;
  name: string;
  banglaName: string;
  role: string;
  location: string;
  initials: string;
  image: string;
  avatarGradient: string;
  shortBio: string;
  fullBio: string[];
  expertise: string[];
  credentials: string[];
  socials: AuthorSocialLinks;
}
