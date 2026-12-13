import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A password input with a visibility toggle.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      placeholder: 'Enter your password',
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
              code: `<suv-password
  label="Password"
  placeholder="Enter your password"
  [(ngModel)]="password"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `password = '';`,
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
  description: 'Password supports small, medium, and large sizes.',
  preview: {
    type: 'password',
    props: {
      label: 'Large password',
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
              code: `<suv-password size="sm" placeholder="Small" />

<suv-password size="md" placeholder="Medium" />

<suv-password size="lg" placeholder="Large" />`,
            },
          ],
        },
      ],
    },
  ],
};

const visibilityExample: DocExample = {
  id: 'visibility',
  title: 'Visibility Toggle',
  description: 'Control whether users can show or hide the password.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      showToggle: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'visibility',
          label: 'Visibility toggle',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<!-- Toggle enabled by default -->
<suv-password
  label="Password"
  [showToggle]="true"
/>

<!-- Hide the visibility toggle -->
<suv-password
  label="Password"
  [showToggle]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const strengthExample: DocExample = {
  id: 'strength',
  title: 'Password Strength',
  description: 'Display a strength indicator based on the enabled password requirements.',
  preview: {
    type: 'password',
    props: {
      label: 'Create password',
      showStrength: true,
      minLength: 8,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'strength',
          label: 'Password strength',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-password
  label="Create password"
  [showStrength]="true"
  [minLength]="8"
  [(ngModel)]="password"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const requirementsExample: DocExample = {
  id: 'requirements',
  title: 'Password Requirements',
  description: 'Show a live checklist of enabled password requirements.',
  preview: {
    type: 'password',
    props: {
      label: 'Create password',
      showRequirements: true,
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumber: true,
      requireSpecial: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'requirements',
          label: 'Requirements',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-password
  label="Create password"
  [showRequirements]="true"
  [minLength]="8"
  [requireUppercase]="true"
  [requireLowercase]="true"
  [requireNumber]="true"
  [requireSpecial]="true"
  [(ngModel)]="password"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const customRequirementsExample: DocExample = {
  id: 'custom-requirements',
  title: 'Custom Requirements',
  description: 'Choose which character requirements are included in the strength calculation and checklist.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      showStrength: true,
      showRequirements: true,
      minLength: 10,
      requireUppercase: false,
      requireLowercase: true,
      requireNumber: true,
      requireSpecial: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-requirements',
          label: 'Custom requirements',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-password
  label="Password"
  [showStrength]="true"
  [showRequirements]="true"
  [minLength]="10"
  [requireUppercase]="false"
  [requireLowercase]="true"
  [requireNumber]="true"
  [requireSpecial]="false"
  [(ngModel)]="password"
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
  description: 'Provide additional guidance below the password input.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      helperText: 'Use a secure password that you have not used elsewhere.',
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
              code: `<suv-password
  label="Password"
  helperText="Use a secure password that you have not used elsewhere."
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
  description: 'Display an error message when the password is invalid.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      invalid: true,
      errorMessage: 'Password does not meet the required criteria.',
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
              code: `<suv-password
  label="Password"
  [invalid]="true"
  errorMessage="Password does not meet the required criteria."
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
  description: 'Disable the password input and visibility toggle.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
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
              code: `<suv-password
  label="Password"
  [disabled]="true"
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
  title: 'Readonly',
  description: 'Prevent editing while keeping the password input available for interaction.',
  preview: {
    type: 'password',
    props: {
      label: 'Password',
      readonly: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-password
  label="Password"
  [readonly]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const autocompleteExample: DocExample = {
  id: 'autocomplete',
  title: 'Autocomplete',
  description: 'Configure the browser autocomplete behavior for the password field.',
  preview: {
    type: 'password',
    props: {
      label: 'New password',
      autocomplete: 'new-password',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'autocomplete',
          label: 'Autocomplete',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-password
  label="New password"
  autocomplete="new-password"
/>

<suv-password
  label="Current password"
  autocomplete="current-password"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const PASSWORD_DOCS: DocPage = {
  title: 'Password',
  description:
    'Password provides a password input with visibility control, configurable strength evaluation, and live password requirement indicators.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomPassword } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        sizesExample,
        visibilityExample,
        strengthExample,
        requirementsExample,
        customRequirementsExample,
        helperExample,
        invalidExample,
        disabledExample,
        readonlyExample,
        autocompleteExample,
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
            { name: 'label', type: 'string', defaultValue: "''", description: 'Visible label for the password field.' },
            { name: 'placeholder', type: 'string', defaultValue: "'Enter password'", description: 'Placeholder displayed in the input.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the input size.' },
            { name: 'inputId', type: 'string', defaultValue: 'Generated unique ID', description: 'ID assigned to the native input.' },
            { name: 'name', type: 'string', defaultValue: "''", description: 'Name assigned to the native input.' },
            { name: 'autocomplete', type: 'string', defaultValue: "'new-password'", description: 'Native autocomplete attribute.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the input and visibility toggle.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents editing the password value.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the native input as required and displays a required indicator.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies the invalid visual and accessibility state.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Helper text displayed below the input.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Error message displayed when invalid is true.' },
            { name: 'showToggle', type: 'boolean', defaultValue: 'true', description: 'Controls the password visibility toggle.' },
            { name: 'showStrength', type: 'boolean', defaultValue: 'false', description: 'Displays the password strength indicator when a value exists.' },
            { name: 'showRequirements', type: 'boolean', defaultValue: 'false', description: 'Displays the enabled password requirement checklist.' },
            { name: 'minLength', type: 'number', defaultValue: '8', description: 'Minimum length used by the requirement checklist and strength calculation.' },
            { name: 'requireUppercase', type: 'boolean', defaultValue: 'true', description: 'Includes an uppercase character requirement.' },
            { name: 'requireLowercase', type: 'boolean', defaultValue: 'true', description: 'Includes a lowercase character requirement.' },
            { name: 'requireNumber', type: 'boolean', defaultValue: 'true', description: 'Includes a numeric character requirement.' },
            { name: 'requireSpecial', type: 'boolean', defaultValue: 'false', description: 'Includes a special character requirement.' },
            { name: 'strengthLabel', type: 'string', defaultValue: "'Password strength'", description: 'Label displayed alongside the strength indicator.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "''", description: 'Accessible label used when a visible label is not provided.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'string', description: 'Emits the password value when it changes.' },
            { name: 'visibilityChange', type: 'boolean', description: 'Emits the visibility state when the toggle is used.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomPasswordSize', type: "'sm' | 'md' | 'lg'", description: 'Supported password input sizes.' },
            { name: 'SuvyomPasswordStrength', type: "'weak' | 'fair' | 'good' | 'strong'", description: 'Password strength states.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: '(value: string | null) => void', description: 'Writes a value from the Angular forms API.' },
            { name: 'registerOnChange', type: '(fn: (value: string) => void) => void', description: 'Registers the Angular forms value-change callback.' },
            { name: 'registerOnTouched', type: '(fn: () => void) => void', description: 'Registers the Angular forms touched callback.' },
            { name: 'setDisabledState', type: '(disabled: boolean) => void', description: 'Updates the disabled state through Angular forms.' },
            { name: 'onInput', type: '(event: Event) => void', description: 'Handles native input changes.' },
            { name: 'toggleVisibility', type: '() => void', description: 'Toggles password visibility.' },
            { name: 'onBlur', type: '() => void', description: 'Updates focus state and marks the control touched.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- A visible label is associated with the native input using \`for\` and \`id\`.
- The input exposes its invalid state through \`aria-invalid\`.
- Helper and error messages are associated with the input through \`aria-describedby\`.
- The visibility toggle has an accessible label that changes between "Show password" and "Hide password".
- The visibility toggle exposes its state through \`aria-pressed\`.
- The password requirements list has an accessible label.
- Use \`ariaLabel\` when a visible label is not provided.
      `,
    },
  ],
};
