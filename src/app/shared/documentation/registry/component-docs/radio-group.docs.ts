import { DocExample, DocPage } from '../../models';

const basicOptions = [
  { label: 'Small', value: 'small' },
  { label: 'Medium', value: 'medium' },
  { label: 'Large', value: 'large' },
];

const detailedOptions = [
  {
    label: 'Free',
    value: 'free',
    description: 'For personal projects and exploration.',
  },
  {
    label: 'Pro',
    value: 'pro',
    description: 'For professionals and growing teams.',
  },
  {
    label: 'Enterprise',
    value: 'enterprise',
    description: 'For organizations with advanced needs.',
  },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A radio group with multiple options and a single selected value.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Choose a size',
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
              code: `<suv-radio-group
  [options]="sizes"
  label="Choose a size"
  [(ngModel)]="selectedSize"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `sizes = [
  { label: 'Small', value: 'small' },
  { label: 'Medium', value: 'medium' },
  { label: 'Large', value: 'large' }
];

selectedSize = 'medium';`,
            },
          ],
        },
      ],
    },
  ],
};

const layoutExample: DocExample = {
  id: 'layout',
  title: 'Layout',
  description: 'Arrange radio options vertically or horizontally.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Horizontal layout',
      layout: 'horizontal',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'layouts',
          label: 'Available layouts',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<!-- Vertical layout (default) -->
<suv-radio-group
  [options]="sizes"
  layout="vertical"
  [(ngModel)]="selectedSize"
/>

<!-- Horizontal layout -->
<suv-radio-group
  [options]="sizes"
  layout="horizontal"
  [(ngModel)]="selectedSize"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const cardExample: DocExample = {
  id: 'card',
  title: 'Card Variant',
  description: 'Present each radio option as a selectable card.',
  preview: {
    type: 'radio-group',
    props: {
      options: detailedOptions,
      label: 'Choose a plan',
      variant: 'card',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'card-variant',
          label: 'Card variant',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  [options]="plans"
  label="Choose a plan"
  variant="card"
  [(ngModel)]="selectedPlan"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `plans = [
  {
    label: 'Free',
    value: 'free',
    description: 'For personal projects and exploration.'
  },
  {
    label: 'Pro',
    value: 'pro',
    description: 'For professionals and growing teams.'
  },
  {
    label: 'Enterprise',
    value: 'enterprise',
    description: 'For organizations with advanced needs.'
  }
];

selectedPlan = 'pro';`,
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
  description: 'RadioGroup supports small, medium, and large radio sizes.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Large radio group',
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
              code: `<suv-radio-group
  [options]="sizes"
  size="sm"
  [(ngModel)]="selectedSize"
/>

<suv-radio-group
  [options]="sizes"
  size="md"
  [(ngModel)]="selectedSize"
/>

<suv-radio-group
  [options]="sizes"
  size="lg"
  [(ngModel)]="selectedSize"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const descriptionsExample: DocExample = {
  id: 'descriptions',
  title: 'Group Description',
  description: 'Provide context for the radio group using a description.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Preferred size',
      description: 'Select the size that best fits your needs.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'description',
          label: 'Group description',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  [options]="sizes"
  label="Preferred size"
  description="Select the size that best fits your needs."
  [(ngModel)]="selectedSize"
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
  description: 'Disable individual options without disabling the entire group.',
  preview: {
    type: 'radio-group',
    props: {
      options: [
        { label: 'Basic', value: 'basic' },
        { label: 'Professional', value: 'professional' },
        { label: 'Enterprise (Unavailable)', value: 'enterprise', disabled: true },
      ],
      label: 'Choose a plan',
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
              code: `plans = [
  { label: 'Basic', value: 'basic' },
  { label: 'Professional', value: 'professional' },
  {
    label: 'Enterprise (Unavailable)',
    value: 'enterprise',
    disabled: true
  }
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  [options]="plans"
  label="Choose a plan"
  [(ngModel)]="selectedPlan"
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
  title: 'Disabled Group',
  description: 'Disable all radio options in the group.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Choose a size',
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
          label: 'Disabled group',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  [options]="sizes"
  label="Choose a size"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredExample: DocExample = {
  id: 'required',
  title: 'Required',
  description: 'Mark the radio group as required.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Choose a size',
      required: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required',
          label: 'Required',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  [options]="sizes"
  label="Choose a size"
  [required]="true"
  [(ngModel)]="selectedSize"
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
  description: 'Display supporting guidance below the radio options.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Choose a size',
      helperText: 'You can change this selection later.',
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
              code: `<suv-radio-group
  [options]="sizes"
  label="Choose a size"
  helperText="You can change this selection later."
  [(ngModel)]="selectedSize"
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
  description: 'Show a validation error when the group is invalid.',
  preview: {
    type: 'radio-group',
    props: {
      options: basicOptions,
      label: 'Choose a size',
      invalid: true,
      errorMessage: 'Please select a size.',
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
              code: `<suv-radio-group
  [options]="sizes"
  label="Choose a size"
  [invalid]="true"
  errorMessage="Please select a size."
  [(ngModel)]="selectedSize"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const RADIO_GROUP_DOCS: DocPage = {
  title: 'Radio Group',
  description:
    'RadioGroup provides a single-selection group of radio options with form integration, layouts, card variants, descriptions, and validation states.',
  sections: [
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        layoutExample,
        cardExample,
        sizesExample,
        descriptionsExample,
        disabledOptionsExample,
        disabledExample,
        requiredExample,
        helperExample,
        invalidExample,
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
            { name: 'options', type: 'readonly SuvyomRadioOption[]', defaultValue: 'Required', description: 'Options available in the group.' },
            { name: 'label', type: 'string', defaultValue: "''", description: 'Legend displayed above the group.' },
            { name: 'description', type: 'string', defaultValue: "''", description: 'Description displayed below the legend.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Helper text displayed below the options.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Validation error displayed when invalid is true.' },
            { name: 'name', type: 'string', defaultValue: 'Generated group name', description: 'Name shared by the native radio inputs.' },
            { name: 'groupId', type: 'string', defaultValue: 'Generated group ID', description: 'ID prefix used to generate option IDs.' },
            { name: 'layout', type: "'horizontal' | 'vertical'", defaultValue: "'vertical'", description: 'Arrangement of radio options.' },
            { name: 'variant', type: "'standard' | 'card'", defaultValue: "'standard'", description: 'Visual variant passed to each radio option.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Size passed to each radio option.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the entire group.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the group as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies the invalid state and accessibility attribute.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomRadioOption', type: 'interface', description: 'Option structure with label, value, optional description, and optional disabled state.' },
            { name: 'SuvyomRadioLayout', type: "'horizontal' | 'vertical'", description: 'Supported option layouts.' },
            { name: 'SuvyomRadioSize', type: "'sm' | 'md' | 'lg'", description: 'Supported radio sizes.' },
            { name: 'SuvyomRadioVariant', type: "'standard' | 'card'", description: 'Supported radio variants.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: '(value: string | number | null) => void', description: 'Writes a value from the Angular forms API.' },
            { name: 'registerOnChange', type: '(fn: (value: string | number | null) => void) => void', description: 'Registers the Angular forms value-change callback.' },
            { name: 'registerOnTouched', type: '(fn: () => void) => void', description: 'Registers the Angular forms touched callback.' },
            { name: 'setDisabledState', type: '(disabled: boolean) => void', description: 'Updates the disabled state through Angular forms.' },
            { name: 'select', type: '(value: string | number) => void', description: 'Selects an enabled option and updates the form value.' },
            { name: 'markTouched', type: '() => void', description: 'Marks the group as touched.' },
            { name: 'optionId', type: '(index: number) => string', description: 'Generates an ID for an option.' },
            { name: 'optionDisabled', type: '(option: SuvyomRadioOption) => boolean', description: 'Determines whether an option is disabled.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- Options are rendered using native radio inputs.
- The group uses a fieldset and legend to provide semantic grouping.
- The group exposes its invalid state through \`aria-invalid\`.
- Description and error content are associated through \`aria-describedby\` when applicable.
- Disabled group state is applied to the fieldset.
- Each option can be disabled independently.
      `,
    },
  ],
};
