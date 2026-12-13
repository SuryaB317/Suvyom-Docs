import { DocExample, DocPage } from '../../models';

const options = [
  { label: 'Angular', value: 'angular' },
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' },
];

const groupedOptions = [
  {
    label: 'Angular',
    value: 'angular',
    group: 'Frontend',
    description: 'Component-based framework',
  },
  {
    label: 'React',
    value: 'react',
    group: 'Frontend',
    description: 'UI library',
  },
  {
    label: 'Node.js',
    value: 'node',
    group: 'Backend',
    description: 'JavaScript runtime',
  },
  {
    label: 'Express',
    value: 'express',
    group: 'Backend',
    description: 'Node.js web framework',
  },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A basic multi-select dropdown that allows users to select multiple options.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      placeholder: 'Select technologies',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'basic-usage',
          label: 'Basic usage',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Technologies"
  placeholder="Select technologies"
  [(ngModel)]="selectedTechnologies"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `technologies = [
  { label: 'Angular', value: 'angular' },
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Svelte', value: 'svelte' }
];

selectedTechnologies: string[] = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const displayExample: DocExample = {
  id: 'display',
  title: 'Display Modes',
  description: 'Display selected options as removable chips or as comma-separated text.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      display: 'comma',
      placeholder: 'Select technologies',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'display-modes',
          label: 'Display modes',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<!-- Chip display -->
<suv-multi-select
  [options]="technologies"
  display="chip"
  [(ngModel)]="selectedChips"
/>

<!-- Comma-separated display -->
<suv-multi-select
  [options]="technologies"
  display="comma"
  [(ngModel)]="selectedComma"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'MultiSelect supports small, medium, and large sizes.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Large size',
      size: 'lg',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sizes',
          label: 'Available sizes',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  size="sm"
  placeholder="Small"
/>

<suv-multi-select
  [options]="technologies"
  size="md"
  placeholder="Medium"
/>

<suv-multi-select
  [options]="technologies"
  size="lg"
  placeholder="Large"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const filteringExample: DocExample = {
  id: 'filtering',
  title: 'Filtering Options',
  description: 'Enable or disable the search field used to filter options.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Search technologies',
      filter: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'filtering',
          label: 'Filtering',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Search technologies"
  [filter]="true"
  [(ngModel)]="selected"
/>

<!-- Without filtering -->
<suv-multi-select
  [options]="technologies"
  [filter]="false"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const groupedExample: DocExample = {
  id: 'grouped',
  title: 'Grouped Options',
  description: 'Organize options into groups using the group property.',
  preview: {
    type: 'multi-select',
    props: {
      options: groupedOptions,
      label: 'Development tools',
      placeholder: 'Choose tools',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'grouped-options',
          label: 'Grouped options',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `options = [
  {
    label: 'Angular',
    value: 'angular',
    group: 'Frontend',
    description: 'Component-based framework'
  },
  {
    label: 'React',
    value: 'react',
    group: 'Frontend',
    description: 'UI library'
  },
  {
    label: 'Node.js',
    value: 'node',
    group: 'Backend',
    description: 'JavaScript runtime'
  },
  {
    label: 'Express',
    value: 'express',
    group: 'Backend',
    description: 'Node.js web framework'
  }
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="options"
  label="Development tools"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const selectionLimitExample: DocExample = {
  id: 'selection-limit',
  title: 'Selection Limit',
  description: 'Restrict the maximum number of options that can be selected.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Choose up to two technologies',
      selectionLimit: 2,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'selection-limit',
          label: 'Selection limit',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Choose up to two technologies"
  [selectionLimit]="2"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const selectAllExample: DocExample = {
  id: 'select-all',
  title: 'Select All',
  description: 'Allow users to select or clear all currently visible enabled options.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      showSelectAll: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'select-all',
          label: 'Select all',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  [showSelectAll]="true"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledOptionsExample: DocExample = {
  id: 'disabled-options',
  title: 'Disabled Options',
  description: 'Individual options can be disabled so they cannot be selected.',
  preview: {
    type: 'multi-select',
    props: {
      options: [
        { label: 'Angular', value: 'angular' },
        { label: 'React', value: 'react' },
        { label: 'Vue (Unavailable)', value: 'vue', disabled: true },
        { label: 'Svelte', value: 'svelte' },
      ],
      label: 'Technologies',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-options',
          label: 'Disabled options',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `options = [
  { label: 'Angular', value: 'angular' },
  { label: 'React', value: 'react' },
  { label: 'Vue (Unavailable)', value: 'vue', disabled: true },
  { label: 'Svelte', value: 'svelte' }
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="options"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const loadingExample: DocExample = {
  id: 'loading',
  title: 'Loading State',
  description: 'Show a loading message while options are being loaded.',
  preview: {
    type: 'multi-select',
    props: {
      options: [],
      label: 'Technologies',
      loading: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'loading',
          label: 'Loading state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="options"
  [loading]="isLoading"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const helperExample: DocExample = {
  id: 'helper',
  title: 'Helper Text',
  description: 'Provide additional guidance below the MultiSelect.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      helperText: 'Select all technologies you have experience with.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-text',
          label: 'Helper text',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Technologies"
  helperText="Select all technologies you have experience with."
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const invalidExample: DocExample = {
  id: 'invalid',
  title: 'Invalid State',
  description: 'Use invalid and errorMessage to communicate a validation error.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      invalid: true,
      errorMessage: 'Please select at least one technology.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid-state',
          label: 'Invalid state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Technologies"
  [invalid]="true"
  errorMessage="Please select at least one technology."
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled',
  description: 'Disable the entire MultiSelect control.',
  preview: {
    type: 'multi-select',
    props: {
      options,
      label: 'Technologies',
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-multi-select
  [options]="technologies"
  label="Technologies"
  [disabled]="true"
  [(ngModel)]="selected"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const MULTI_SELECT_DOCS: DocPage = {
  title: 'MultiSelect',
  description:
    'MultiSelect allows users to select multiple options from a dropdown list. It supports filtering, grouped options, selection limits, chip display, and form integration.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomMultiSelect } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        displayExample,
        sizesExample,
        filteringExample,
        groupedExample,
        selectionLimitExample,
        selectAllExample,
        disabledOptionsExample,
        loadingExample,
        helperExample,
        invalidExample,
        disabledExample,
      ],
    },
    {
      id: 'api',
      title: 'API Reference',
      type: 'api',
      api: [
        {
          type: 'input',
          items: [
            {
              name: 'options',
              type: 'SuvyomMultiSelectOption[]',
              defaultValue: '[]',
              description: 'Options available for selection.',
            },
            {
              name: 'label',
              type: 'string',
              defaultValue: "''",
              description: 'Label displayed above the control.',
            },
            {
              name: 'placeholder',
              type: 'string',
              defaultValue: "'Select options'",
              description: 'Placeholder displayed when no options are selected.',
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              defaultValue: "'md'",
              description: 'Controls the size of the trigger.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables the entire control.',
            },
            {
              name: 'required',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Marks the control as required in its label and accessibility attributes.',
            },
            {
              name: 'invalid',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Applies the invalid visual state.',
            },
            {
              name: 'loading',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays a loading message in the options panel.',
            },
            {
              name: 'filter',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Shows the option filtering input.',
            },
            {
              name: 'showSelectAll',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Shows the select-all or clear-visible-selection action.',
            },
            {
              name: 'showClear',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Shows the clear-all action when there are selected values.',
            },
            {
              name: 'display',
              type: "'comma' | 'chip'",
              defaultValue: "'chip'",
              description: 'Controls how selected option labels are displayed.',
            },
            {
              name: 'maxSelectedLabels',
              type: 'number',
              defaultValue: '3',
              description: 'Maximum number of selected labels shown as chips before a remaining-count indicator appears.',
            },
            {
              name: 'selectionLimit',
              type: 'number | null',
              defaultValue: 'null',
              description: 'Maximum number of values that can be selected. Null means no limit.',
            },
            {
              name: 'inputId',
              type: 'string',
              defaultValue: "'suvyom-multi-select'",
              description: 'ID used by the trigger and its associated listbox.',
            },
            {
              name: 'name',
              type: 'string',
              defaultValue: "''",
              description: 'Name value for form integration.',
            },
            {
              name: 'helperText',
              type: 'string',
              defaultValue: "''",
              description: 'Helper text displayed below the control.',
            },
            {
              name: 'errorMessage',
              type: 'string',
              defaultValue: "''",
              description: 'Error message displayed when invalid is true.',
            },
            {
              name: 'emptyMessage',
              type: 'string',
              defaultValue: "'No options found'",
              description: 'Message displayed when filtering produces no matching options.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "''",
              description: 'Accessible label used when no visible label is provided.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'Array<string | number>',
              description: 'Emits the selected option values whenever the selection changes.',
            },
            {
              name: 'selectedChange',
              type: 'SuvyomMultiSelectOption[]',
              description: 'Emits the selected option objects whenever the selection changes.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomMultiSelectOption',
              type: 'interface',
              description:
                'Option structure with label, value, and optional group, description, and disabled properties.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'writeValue',
              type: '(value: Array<string | number> | null) => void',
              description: 'Writes a value from the Angular forms API.',
            },
            {
              name: 'registerOnChange',
              type: '(fn: (value: Array<string | number>) => void) => void',
              description: 'Registers the callback used to report value changes to Angular forms.',
            },
            {
              name: 'registerOnTouched',
              type: '(fn: () => void) => void',
              description: 'Registers the callback used to report touched state to Angular forms.',
            },
            {
              name: 'setDisabledState',
              type: '(disabled: boolean) => void',
              description: 'Updates the disabled state through Angular forms.',
            },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The trigger uses the combobox role and exposes its expanded state.
- The options container uses the listbox role with \`aria-multiselectable="true"\`.
- Each option exposes its selected state through \`aria-selected\`.
- A visible label is associated with the trigger through \`aria-labelledby\`.
- Use \`ariaLabel\` when a visible label is not provided.
- Disabled options cannot be selected.
- The trigger supports Enter and Space to open, ArrowDown to open or focus the filter, Escape to close, and Tab to close and mark the control touched.
      `,
    },
  ],
};
