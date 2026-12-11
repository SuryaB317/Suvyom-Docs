import { DocSection } from './doc-section.model';

export interface DocPage {
  /**
   * Page title.
   * Example: AutoComplete
   */
  title: string;

  /**
   * Short introduction displayed below the page title.
   */
  description: string;

  /**
   * All documentation sections displayed on this page.
   */
  sections: DocSection[];
}
