
import { DocExample, DocPage } from '../../models';

const basic: DocExample = {
  id: 'basic',
  title: 'Basic Select',
  description: 'Allow users to select one option from a dropdown.',
  preview: {
    type: 'select',
    props: {
      label: 'Country',
      placeholder: 'Choose a country',
      options: [
        { label: 'India', value: 'india' },
        { label: 'United States', value: 'usa' },
        { label: 'United Kingdom', value: 'uk' },
        { label: 'Australia', value: 'australia' },
      ],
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
              code: `<suv-select
  label="Country"
  placeholder="Choose a country"
  [options]="countries"
  [(ngModel)]="selectedCountry"
></suv-select>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `countries = [
  { label: 'India', value: 'india' },
  { label: 'United States', value: 'usa' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Australia', value: 'australia' },
];

selectedCountry = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const sizes: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Choose between small, medium, and large select controls.',
  preview: {
    type: 'select',
    props: {
      label: 'Select size',
      size: 'lg',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Large',
      codeGroups: [
        {
          id: 'sizes',
          label: 'Select size',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Select size"
  size="lg"
  [options]="sizes"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const variants: DocExample = {
  id: 'variants',
  title: 'Visual Variants',
  description: 'Choose between outlined, filled, and underlined appearances.',
  preview: {
    type: 'select',
    props: {
      label: 'Filled select',
      variant: 'filled',
      options: [
        { label: 'Option 1', value: 'one' },
        { label: 'Option 2', value: 'two' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Filled',
      codeGroups: [
        {
          id: 'variants',
          label: 'Visual variants',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose an option"
  variant="filled"
  [options]="options"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const searchable: DocExample = {
  id: 'searchable',
  title: 'Searchable Select',
  description: 'Allow users to filter options by typing in the search field.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose a framework',
      searchable: true,
      searchPlaceholder: 'Search frameworks...',
      options: [
        { label: 'Angular', value: 'angular' },
        { label: 'React', value: 'react' },
        { label: 'Vue', value: 'vue' },
        { label: 'Svelte', value: 'svelte' },
        { label: 'Solid', value: 'solid' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Searchable',
      codeGroups: [
        {
          id: 'searchable',
          label: 'Searchable select',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose a framework"
  [searchable]="true"
  [options]="frameworks"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const multiple: DocExample = {
  id: 'multiple',
  title: 'Multiple Selection',
  description: 'Allow users to select multiple options. Selected values appear as chips.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose technologies',
      multiple: true,
      searchable: true,
      options: [
        { label: 'Angular', value: 'angular' },
        { label: 'TypeScript', value: 'typescript' },
        { label: 'JavaScript', value: 'javascript' },
        { label: 'Node.js', value: 'node' },
        { label: 'RxJS', value: 'rxjs' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Multiple',
      codeGroups: [
        {
          id: 'multiple',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose technologies"
  [multiple]="true"
  [searchable]="true"
  [options]="technologies"
  [(ngModel)]="selectedTechnologies"
></suv-select>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `selectedTechnologies: string[] = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const grouped: DocExample = {
  id: 'grouped',
  title: 'Grouped Options',
  description: 'Organize options under group headings.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose a technology',
      options: [
        { label: 'Angular', value: 'angular', group: 'Frontend' },
        { label: 'React', value: 'react', group: 'Frontend' },
        { label: 'Vue', value: 'vue', group: 'Frontend' },
        { label: 'Node.js', value: 'node', group: 'Backend' },
        { label: 'NestJS', value: 'nestjs', group: 'Backend' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Grouped',
      codeGroups: [
        {
          id: 'grouped',
          label: 'Grouped options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose a technology"
  [options]="technologies"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const descriptions: DocExample = {
  id: 'descriptions',
  title: 'Option Descriptions',
  description: 'Provide additional information for each option.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose a plan',
      options: [
        {
          label: 'Basic',
          description: 'Essential features for individuals.',
          value: 'basic',
        },
        {
          label: 'Professional',
          description: 'Advanced features for teams.',
          value: 'professional',
        },
        {
          label: 'Enterprise',
          description: 'Flexible features for organizations.',
          value: 'enterprise',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Descriptions',
      codeGroups: [
        {
          id: 'descriptions',
          label: 'Option descriptions',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose a plan"
  [options]="plans"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledOption: DocExample = {
  id: 'disabled-option',
  title: 'Disabled Option',
  description: 'Disable specific options while keeping the rest selectable.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose an option',
      options: [
        { label: 'Available option', value: 'available' },
        { label: 'Unavailable option', value: 'unavailable', disabled: true },
        { label: 'Another option', value: 'another' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled option',
      codeGroups: [
        {
          id: 'disabled-option',
          label: 'Disabled option',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose an option"
  [options]="options"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const clearable: DocExample = {
  id: 'clearable',
  title: 'Clearable Select',
  description: 'Allow users to clear an existing selection.',
  preview: {
    type: 'select',
    props: {
      label: 'Country',
      value: 'india',
      clearable: true,
      options: [
        { label: 'India', value: 'india' },
        { label: 'United States', value: 'usa' },
        { label: 'Australia', value: 'australia' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Clearable',
      codeGroups: [
        {
          id: 'clearable',
          label: 'Clear selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Country"
  [clearable]="true"
  [options]="countries"
  [(ngModel)]="selectedCountry"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const helperText: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description: 'Display additional guidance below the select control.',
  preview: {
    type: 'select',
    props: {
      label: 'Department',
      helperText: 'Choose the department you belong to.',
      options: [
        { label: 'Engineering', value: 'engineering' },
        { label: 'Design', value: 'design' },
        { label: 'Marketing', value: 'marketing' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Helper text',
      codeGroups: [
        {
          id: 'helper-text',
          label: 'Helper text',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Department"
  helperText="Choose the department you belong to."
  [options]="departments"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const invalid: DocExample = {
  id: 'invalid',
  title: 'Invalid State',
  description: 'Display a validation message when the selection is invalid.',
  preview: {
    type: 'select',
    props: {
      label: 'Country',
      invalid: true,
      errorMessage: 'Please select a country.',
      options: [
        { label: 'India', value: 'india' },
        { label: 'United States', value: 'usa' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Invalid',
      codeGroups: [
        {
          id: 'invalid',
          label: 'Invalid state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Country"
  [invalid]="true"
  errorMessage="Please select a country."
  [options]="countries"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const required: DocExample = {
  id: 'required',
  title: 'Required',
  description: 'Mark the select control as required.',
  preview: {
    type: 'select',
    props: {
      label: 'Account type',
      required: true,
      options: [
        { label: 'Personal', value: 'personal' },
        { label: 'Business', value: 'business' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Required',
      codeGroups: [
        {
          id: 'required',
          label: 'Required select',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Account type"
  [required]="true"
  [options]="accountTypes"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabled: DocExample = {
  id: 'disabled',
  title: 'Disabled',
  description: 'Prevent users from opening and interacting with the select.',
  preview: {
    type: 'select',
    props: {
      label: 'Country',
      disabled: true,
      options: [
        { label: 'India', value: 'india' },
        { label: 'Australia', value: 'australia' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled select',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Country"
  [disabled]="true"
  [options]="countries"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

const loading: DocExample = {
  id: 'loading',
  title: 'Loading',
  description: 'Display a loading indicator while options are being loaded.',
  preview: {
    type: 'select',
    props: {
      label: 'Choose a location',
      loading: true,
      options: [],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Loading',
      codeGroups: [
        {
          id: 'loading',
          label: 'Loading state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-select
  label="Choose a location"
  [loading]="isLoading"
  [options]="locations"
></suv-select>`,
            },
          ],
        },
      ],
    },
  ],
};

export const SELECT_DOCS: DocPage = {
  title: 'Select',
  description:
    'Select provides a customizable dropdown control for choosing one or multiple options. It supports search, grouped options, descriptions, clearable selections, loading states, validation, and Angular Forms integration.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomSelect } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basic,
        sizes,
        variants,
        searchable,
        multiple,
        grouped,
        descriptions,
        disabledOption,
        clearable,
        helperText,
        invalid,
        required,
        disabled,
        loading,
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
              type: 'readonly SuvyomSelectOption[]',
              description: 'Required list of selectable options.',
              required: true,
            },
            {
              name: 'label',
              type: 'string',
              defaultValue: "''",
              description: 'Label displayed above the select.',
            },
            {
              name: 'placeholder',
              type: 'string',
              defaultValue: "'Select an option'",
              description: 'Placeholder displayed when nothing is selected.',
            },
            {
              name: 'helperText',
              type: 'string',
              defaultValue: "''",
              description: 'Supporting text displayed below the select.',
            },
            {
              name: 'errorMessage',
              type: 'string',
              defaultValue: "''",
              description: 'Validation message displayed when invalid.',
            },
            {
              name: 'emptyMessage',
              type: 'string',
              defaultValue: "'No results found'",
              description: 'Message displayed when there are no matching options.',
            },
            {
              name: 'searchPlaceholder',
              type: 'string',
              defaultValue: "'Search options...'",
              description: 'Placeholder displayed in the search input.',
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'Identifier assigned to the trigger and listbox.',
            },
            {
              name: 'name',
              type: 'string',
              defaultValue: "''",
              description: 'Name input exposed by the component.',
            },
            {
              name: 'multiple',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables multiple option selection.',
            },
            {
              name: 'searchable',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables filtering options through a search input.',
            },
            {
              name: 'clearable',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays a clear control when a selection exists.',
            },
            {
              name: 'required',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Marks the control as required.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables user interaction.',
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
              description: 'Displays a loading indicator and prevents opening the dropdown.',
            },
            {
              name: 'closeOnSelect',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls whether the dropdown closes after a single selection.',
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              defaultValue: "'md'",
              description: 'Controls the size of the select trigger.',
            },
            {
              name: 'variant',
              type: "'outlined' | 'filled' | 'underlined'",
              defaultValue: "'outlined'",
              description: 'Controls the visual appearance of the select.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'value',
              type: 'SuvyomSelectValue',
              defaultValue: 'null',
              description: 'Selected value. Supports a string, number, null, or an array of string and number values. Integrates with Angular Forms.',
            },
            {
              name: 'SuvyomSelectOption',
              type: 'interface',
              description: 'Option structure containing label, value, and optional description, disabled, and group properties.',
            },
            {
              name: 'SuvyomSelectValue',
              type: 'type',
              description: 'Selection value type: string, number, null, or an array of string and number values.',
            },
            {
              name: 'SuvyomSelectSize',
              type: "'sm' | 'md' | 'lg'",
              description: 'Supported select sizes.',
            },
            {
              name: 'SuvyomSelectVariant',
              type: "'outlined' | 'filled' | 'underlined'",
              description: 'Supported select variants.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'open',
              type: '() => void',
              description: 'Opens the dropdown.',
            },
            {
              name: 'close',
              type: '() => void',
              description: 'Closes the dropdown and marks the control as touched.',
            },
            {
              name: 'toggle',
              type: '() => void',
              description: 'Toggles the dropdown open or closed.',
            },
            {
              name: 'select',
              type: '(option: SuvyomSelectOption) => void',
              description: 'Selects or toggles an option.',
            },
            {
              name: 'clear',
              type: '(event?: Event) => void',
              description: 'Clears the current selection.',
            },
            {
              name: 'removeSelected',
              type: '(value: string | number, event: Event) => void',
              description: 'Removes an individual selected value in multiple mode.',
            },
            {
              name: 'isSelected',
              type: '(option: SuvyomSelectOption) => boolean',
              description: 'Checks whether an option is selected.',
            },
            {
              name: 'onSearch',
              type: '(value: string) => void',
              description: 'Updates the search term used to filter options.',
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
- The options container uses the listbox role.
- Each option uses the option role and exposes its selected state.
- Multiple selection exposes aria-multiselectable on the listbox.
- The control exposes required and invalid states.
- Keyboard interaction supports Enter, Space, ArrowUp, ArrowDown, Home, End, Escape, and Tab.
- Disabled options cannot be selected.
- Use a descriptive label or placeholder to identify the purpose of the select.
      `,
    },
  ],
};
