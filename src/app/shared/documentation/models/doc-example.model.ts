
import { DocCodeVariant } from './doc-code.model';

export interface AutocompletePreviewConfig {
  type: 'autocomplete';

  props: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    minLength?: number;
    invalid?: boolean;
    disabled?: boolean;
    required?: boolean;
    loading?: boolean;
    showClear?: boolean;
  };

  options: {
    label: string;
    value: string | number;
    description?: string;
    disabled?: boolean;
  }[];

  showSelectedValue?: boolean;
  selectedValueLabel?: string;
}

export type DocPreviewConfig = AutocompletePreviewConfig;

export interface DocExample {
  /**
   * Unique identifier for this example.
   */
  id: string;

  /**
   * Example heading.
   */
  title: string;

  /**
   * Short explanation of what this example demonstrates.
   */
  description: string;

  /**
   * Configuration used by the shared live preview renderer.
   */
  preview: DocPreviewConfig;

  /**
   * Available implementation approaches and their source code.
   */
  variants: DocCodeVariant[];

  /**
   * Variant selected when the example initially opens.
   */
  defaultVariant?: string;
}
