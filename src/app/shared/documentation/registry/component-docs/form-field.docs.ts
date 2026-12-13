
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A form field provides a consistent label and content area for form controls.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Username',
      inputId: 'username',
      hint: 'Enter your username.',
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
              code: `<suv-form-field
  label="Username"
  inputId="username"
  hint="Enter your username."
>
  <input id="username" type="text" placeholder="Enter username" />
</suv-form-field>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredExample: DocExample = {
  id: 'required',
  title: 'Required Field',
  description: 'Use required to display a required indicator next to the label.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Email address',
      inputId: 'email',
      required: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required-usage',
          label: 'Required field',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Email address"
  inputId="email"
  [required]="true"
>
  <input id="email" type="email" placeholder="Enter email" />
</suv-form-field>`,
            },
          ],
        },
      ],
    },
  ],
};

const optionalExample: DocExample = {
  id: 'optional',
  title: 'Optional Field',
  description: 'Use optional to display an optional indicator.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Phone number',
      inputId: 'phone',
      optional: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'optional-usage',
          label: 'Optional field',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Phone number"
  inputId="phone"
  [optional]="true"
>
  <input id="phone" type="tel" placeholder="Enter phone number" />
</suv-form-field>`,
            },
          ],
        },
      ],
    },
  ],
};

const hintExample: DocExample = {
  id: 'hint',
  title: 'Hint Text',
  description: 'Provide additional guidance below the projected control.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Password',
      inputId: 'password',
      hint: 'Use at least 8 characters.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'hint-usage',
          label: 'Hint text',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Password"
  inputId="password"
  hint="Use at least 8 characters."
>
  <input id="password" type="password" />
</suv-form-field>`,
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
  description: 'Display a validation message using the error input.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Upload document',
      inputId: 'document',
      error: 'Please upload a valid document.',
      invalid: true,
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
              code: `<suv-form-field
  label="Upload document"
  inputId="document"
  error="Please upload a valid document."
  [invalid]="true"
>
  <input id="document" type="file" />
</suv-form-field>`,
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
  description: 'Use invalid to apply invalid styling to the form field.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Username',
      inputId: 'invalid-username',
      invalid: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid-usage',
          label: 'Invalid state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Username"
  inputId="invalid-username"
  [invalid]="true"
>
  <input id="invalid-username" type="text" />
</suv-form-field>`,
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
  description: 'Use disabled to apply the disabled appearance to the form field.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Username',
      inputId: 'disabled-username',
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Username"
  inputId="disabled-username"
  [disabled]="true"
>
  <input id="disabled-username" type="text" disabled />
</suv-form-field>`,
            },
          ],
        },
      ],
    },
  ],
};

const customContentExample: DocExample = {
  id: 'custom-content',
  title: 'Custom Projected Content',
  description: 'Project any form control or custom content inside the form field.',
  preview: {
    type: 'form-field',
    props: {
      label: 'Choose a role',
      inputId: 'role',
      hint: 'Select the role that best describes you.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-content-usage',
          label: 'Custom content',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-form-field
  label="Choose a role"
  inputId="role"
  hint="Select the role that best describes you."
>
  <select id="role">
    <option value="">Select a role</option>
    <option value="developer">Developer</option>
    <option value="designer">Designer</option>
    <option value="manager">Manager</option>
  </select>
</suv-form-field>`,
            },
          ],
        },
      ],
    },
  ],
};

export const FORM_FIELD_DOCS: DocPage = {
  title: 'Form Field',
  description:
    'Form Field provides a reusable wrapper for form controls with consistent labels, hints, validation messages, and state styling.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomFormField } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        requiredExample,
        optionalExample,
        hintExample,
        errorExample,
        invalidExample,
        disabledExample,
        customContentExample,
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
        { name: 'label', type: 'string', defaultValue: "''", description: 'Label displayed above the projected content.' },
        { name: 'inputId', type: 'string', defaultValue: "''", description: 'ID associated with the label.' },
        { name: 'hint', type: 'string', defaultValue: "''", description: 'Helper text displayed below the control.' },
        { name: 'error', type: 'string', defaultValue: "''", description: 'Validation message displayed below the control.' },
        { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Displays a required indicator.' },
        { name: 'optional', type: 'boolean', defaultValue: 'false', description: 'Displays an optional indicator.' },
        { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Applies disabled styling to the wrapper.' },
        { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies invalid styling to the wrapper.' },
      ],
    },
  ],
},
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- Associate the label with the projected control using the same \`inputId\`.
- Use the native disabled attribute on the projected control when disabling interaction.
- The error message is rendered with \`role="alert"\`.
- Ensure hint and validation messages are programmatically associated with the relevant control when required by your form implementation.
- Required and optional indicators are communicated visually; provide the appropriate native or ARIA semantics on the projected control.
      `,
    },
  ],
};
