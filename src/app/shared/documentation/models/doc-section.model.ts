import { DocApiSection } from './doc-api.model';
import { DocExample } from './doc-example.model';

export type DocSectionType =
 | 'usage'
  | 'content'
  | 'examples'
  | 'api'
  | 'accessibility';

export interface DocSection {
  id: string;
  title: string;
  description?: string;
  type: DocSectionType;

  // Text content for introductory or accessibility sections
  content?: string;

  // Live examples with previews and code variants
  examples?: DocExample[];

  // Component API documentation
  api?: DocApiSection[];
}
