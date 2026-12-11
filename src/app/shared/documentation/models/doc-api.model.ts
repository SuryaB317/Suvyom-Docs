export type DocApiItemType =
  | 'input'
  | 'output'
  | 'model'
  | 'method';

export interface DocApiItem {
  /**
   * Public API property or method name.
   */
  name: string;

  /**
   * TypeScript type of the property or method.
   */
  type: string;

  /**
   * Description of what the API does.
   */
  description: string;

  /**
   * Whether this API is required.
   */
  required?: boolean;

  /**
   * Default value, when applicable.
   */
  defaultValue?: string;
}

export interface DocApiSection {
  /**
   * API category displayed as a table heading.
   */
  type: DocApiItemType;

  /**
   * Items belonging to this API category.
   */
  items: DocApiItem[];
}
