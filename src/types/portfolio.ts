export interface PortfolioLink {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly download?: boolean;
}

export interface ProfileRow {
  readonly label: string;
  readonly value: string;
  readonly kind?: 'text' | 'clock';
}

export interface ProjectItem {
  readonly id: string;
  readonly name: string;
  readonly summaryTech: readonly string[];
  readonly fullStack: readonly string[];
  readonly description: string;
  readonly repoUrl: string;
  readonly liveUrl?: string;
  readonly previewImage: string;
  readonly previewAlt: string;
}

export interface TechCategory {
  readonly category: string;
  readonly items: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly institution: string;
  readonly location: string;
  readonly expectedGraduation: string;
  readonly cgpa: string;
  readonly detailsNote: string;
}

export interface CurrentlyRow {
  readonly label: string;
  readonly value: string;
}

export interface PortfolioData {
  readonly name: string;
  readonly copyrightName: string;
  readonly role: string;
  readonly email: string;
  readonly resumePath: string;
  readonly repositoriesUrl: string;
  readonly introLines: readonly {
    readonly before: string;
    readonly italic?: string;
    readonly middle?: string;
    readonly secondItalic?: string;
    readonly after?: string;
  }[];
  readonly headerLinks: readonly PortfolioLink[];
  readonly profileRows: readonly ProfileRow[];
  readonly projects: readonly ProjectItem[];
  readonly techStack: readonly TechCategory[];
  readonly education: readonly EducationItem[];
  readonly currently: readonly CurrentlyRow[];
  readonly socialLinks: readonly PortfolioLink[];
}
