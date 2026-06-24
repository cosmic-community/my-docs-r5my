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

// Section
export interface Section extends CosmicObject {
  type: 'sections';
  metadata: {
    name?: string;
    description?: string;
    icon?: string;
    display_order?: number;
  };
}

// Version status literal
export type VersionStatus = 'Current' | 'Beta' | 'Deprecated' | 'Legacy';

// Version
export interface Version extends CosmicObject {
  type: 'versions';
  metadata: {
    version_number?: string;
    release_date?: string;
    status?: VersionStatus | string;
    release_notes?: string;
  };
}

// Doc Page
export interface DocPage extends CosmicObject {
  type: 'doc-pages';
  metadata: {
    title?: string;
    summary?: string;
    content?: string;
    reading_time?: number;
    section?: Section;
    applies_to_version?: Version;
    display_order?: number;
  };
}

// Changelog change type literal
export type ChangeType = 'Added' | 'Changed' | 'Fixed' | 'Removed' | 'Deprecated' | 'Security';

// Changelog Entry
export interface ChangelogEntry extends CosmicObject {
  type: 'changelog-entries';
  metadata: {
    title?: string;
    change_type?: ChangeType | string;
    description?: string;
    related_version?: Version;
    date?: string;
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
export function isDocPage(obj: CosmicObject): obj is DocPage {
  return obj.type === 'doc-pages';
}

export function isSection(obj: CosmicObject): obj is Section {
  return obj.type === 'sections';
}