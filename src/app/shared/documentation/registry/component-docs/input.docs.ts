
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A basic text input with a placeholder.',
  preview: {
    type: 'input',
    props: {
      placeholder: 'Enter your name',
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
              code: `<suv-input placeholder="Enter your name" />`,
            },
          ],
        },
      ],
    },
  ],
};

const labelExample: DocExample = {
  id: 'label',
  title: 'With Label',
  description: 'Add a label above the input using the label property.',
  preview: {
    type: 'input',
    props: {
      label: 'Full name',
      placeholder: 'Enter your full name',
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'label-usage',
          label: 'Label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Full name"
  placeholder="Enter your full name"
  floatLabel="over"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const inputTypesExample: DocExample = {
  id: 'input-types',
  title: 'Input Types',
  description: 'Choose from the supported native input types.',
  preview: {
    type: 'input',
    props: {
      type: 'email',
      label: 'Email address',
      placeholder: 'name@example.com',
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Email',
      codeGroups: [
        {
          id: 'input-types-usage',
          label: 'Input types',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  type="email"
  label="Email address"
  placeholder="name@example.com"
  floatLabel="over"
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
  description: 'Three sizes are available for different interface requirements.',
  preview: {
    type: 'input',
    props: {
      label: 'Medium input',
      placeholder: 'Enter value',
      floatLabel: 'over',
      size: 'md',
    },
  },
  variants: [
    {
  id: 'small',
  label: 'Small',
      codeGroups: [
        {
          id: 'small-size',
          label: 'Small',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input size="sm" label="Small input" floatLabel="over" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'medium',
      label: 'Medium',
      codeGroups: [
        {
          id: 'medium-size',
          label: 'Medium',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input size="md" label="Medium input" floatLabel="over" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'large',
      label: 'Large',
      codeGroups: [
        {
          id: 'large-size',
          label: 'Large',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input size="lg" label="Large input" floatLabel="over" />`,
            },
          ],
        },
      ],
    },
  ],
};

const floatingLabelsExample: DocExample = {
  id: 'floating-labels',
  title: 'Floating Labels',
  description: 'Choose how the label is positioned relative to the input.',
  preview: {
    type: 'input',
    props: {
      label: 'Username',
      placeholder: 'Enter username',
      floatLabel: 'in',
    },
  },
  variants: [
    {
      id: 'over',
      label: 'Over',
      codeGroups: [
        {
          id: 'over-label',
          label: 'Over',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input label="Username" floatLabel="over" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'in',
      label: 'In',
      codeGroups: [
        {
          id: 'in-label',
          label: 'In',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input label="Username" floatLabel="in" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'on',
      label: 'On',
      codeGroups: [
        {
          id: 'on-label',
          label: 'On',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input label="Username" floatLabel="on" />`,
            },
          ],
        },
      ],
    },
  ],
};

const helperTextExample: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description: 'Display additional guidance below the input.',
  preview: {
    type: 'input',
    props: {
      label: 'Password',
      placeholder: 'Enter password',
      helperText: 'Use at least 8 characters.',
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-usage',
          label: 'Helper text',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Password"
  placeholder="Enter password"
  helperText="Use at least 8 characters."
  floatLabel="over"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const errorExample: DocExample = {
  id: 'error',
  title: 'Error Message',
  description: 'Show a validation message below the input.',
  preview: {
    type: 'input',
    props: {
      label: 'Email address',
      placeholder: 'Enter email',
      errorMessage: 'Please enter a valid email address.',
      invalid: true,
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'error-usage',
          label: 'Error message',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Email address"
  type="email"
  errorMessage="Please enter a valid email address."
  [invalid]="true"
  floatLabel="over"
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
  title: 'Disabled State',
  description: 'Prevent interaction with the input using disabled.',
  preview: {
    type: 'input',
    props: {
      label: 'Username',
      placeholder: 'Disabled input',
      disabled: true,
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Username"
  placeholder="Disabled input"
  [disabled]="true"
  floatLabel="over"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const readonlyExample: DocExample = {
  id: 'readonly',
  title: 'Readonly State',
  description: 'Display a value that users cannot edit.',
  preview: {
    type: 'input',
    props: {
      label: 'Account ID',
      value: 'SUV-2026-001',
      readonly: true,
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly-usage',
          label: 'Readonly',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Account ID"
  value="SUV-2026-001"
  [readonly]="true"
  floatLabel="over"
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
  title: 'Required State',
  description: 'Display a required indicator alongside the label.',
  preview: {
    type: 'input',
    props: {
      label: 'Full name',
      placeholder: 'Enter your name',
      required: true,
      floatLabel: 'over',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required-usage',
          label: 'Required',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Full name"
  [required]="true"
  floatLabel="over"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectedContentExample: DocExample = {
  id: 'projected-content',
  title: 'Leading and Trailing Content',
  description: 'Project custom content using suvyomInputLeading and suvyomInputTrailing.',
  preview: {
    type: 'input',
    props: {
      label: 'Website',
      placeholder: 'example.com',
      floatLabel: 'over',
      leadingContent: 'https://',
      trailingContent: '.com',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'projected-content-usage',
          label: 'Projected content',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input
  label="Website"
  placeholder="example.com"
  floatLabel="over"
>
  <span suvyomInputLeading>https://</span>
  <span suvyomInputTrailing>.com</span>
</suv-input>`,
            },
          ],
        },
      ],
    },
  ],
};

export const INPUT_DOCS: DocPage = {
  title: 'Input',
  description:
    'Input is a customizable form control with support for multiple input types, sizes, floating labels, helper text, validation states, and projected content.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomInput } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        labelExample,
        inputTypesExample,
        sizesExample,
        floatingLabelsExample,
        helperTextExample,
        errorExample,
        disabledExample,
        readonlyExample,
        requiredExample,
        projectedContentExample,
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
            { name: 'type', type: 'SuvyomInputType', defaultValue: "'text'", description: 'Native input type. Supports text, email, password, number, and search.' },
            { name: 'size', type: 'SuvyomInputSize', defaultValue: "'md'", description: 'Controls the input size: sm, md, or lg.' },
            { name: 'label', type: 'string', defaultValue: "''", description: 'Label displayed with the input.' },
            { name: 'floatLabel', type: 'SuvyomFloatLabel', defaultValue: "'none'", description: 'Controls label positioning: none, over, in, or on.' },
            { name: 'placeholder', type: 'string', defaultValue: "''", description: 'Placeholder displayed when the input is empty.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Helper message displayed below the input.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Error message displayed below the input.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables user interaction.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Makes the input value read-only.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the input as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies invalid styling and sets aria-invalid.' },
            { name: 'autocomplete', type: 'string', defaultValue: "'off'", description: 'Sets the native autocomplete attribute.' },
            { name: 'name', type: 'string', defaultValue: "''", description: 'Sets the native input name.' },
            { name: 'inputId', type: 'string', defaultValue: "''", description: 'Sets the input ID. A generated ID is used when omitted.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'value', type: 'string | number', description: 'Current input value, managed through ControlValueAccessor.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: 'void', description: 'Writes a value from Angular Forms into the input.' },
            { name: 'registerOnChange', type: 'void', description: 'Registers the callback for value changes.' },
            { name: 'registerOnTouched', type: 'void', description: 'Registers the callback for touched state.' },
            { name: 'setDisabledState', type: 'void', description: 'Updates the disabled state from Angular Forms.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The input uses a native HTML input element.
- Labels are associated with the input using the effective input ID.
- Required state is reflected using the native required attribute.
- Invalid state is exposed through aria-invalid.
- Helper and error messages are connected through aria-describedby.
- Error messages use role="alert".
- Native focus and blur events are handled by the component.
- Use a meaningful label for every input, even when a placeholder is provided.
      `,
    },
  ],
};
