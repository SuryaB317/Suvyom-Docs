
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A six-digit one-time password input.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
      type: 'number',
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
              code: `<suv-input-otp [length]="6" />`,
            },
          ],
        },
      ],
    },
  ],
};

const lengthsExample: DocExample = {
  id: 'lengths',
  title: 'Custom Length',
  description: 'Configure the number of OTP characters. Supported lengths range from 1 to 12.',
  preview: {
    type: 'input-otp',
    props: {
      length: 4,
    },
  },
  variants: [
    {
      id: 'four',
      label: '4 Digits',
      codeGroups: [
        {
          id: 'four-length',
          label: 'Four digits',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp [length]="4" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'six',
      label: '6 Digits',
      codeGroups: [
        {
          id: 'six-length',
          label: 'Six digits',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp [length]="6" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'eight',
      label: '8 Digits',
      codeGroups: [
        {
          id: 'eight-length',
          label: 'Eight digits',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp [length]="8" />`,
            },
          ],
        },
      ],
    },
  ],
};

const alphanumericExample: DocExample = {
  id: 'alphanumeric',
  title: 'Alphanumeric',
  description: 'Allow letters and numbers in the verification code.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
      type: 'alphanumeric',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'alphanumeric-usage',
          label: 'Alphanumeric',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
  type="alphanumeric"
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
  description: 'Choose between small, medium, and large OTP fields.',
  preview: {
    type: 'input-otp',
    props: {
      length: 4,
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
              code: `<suv-input-otp [length]="4" size="sm" />`,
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
              code: `<suv-input-otp [length]="4" size="md" />`,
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
              code: `<suv-input-otp [length]="4" size="lg" />`,
            },
          ],
        },
      ],
    },
  ],
};

const maskedExample: DocExample = {
  id: 'masked',
  title: 'Masked Input',
  description: 'Hide entered characters using password-style fields.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
      mask: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'masked-usage',
          label: 'Masked OTP',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
  [mask]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const separatorExample: DocExample = {
  id: 'separator',
  title: 'Separator',
  description: 'Configure a separator position between OTP slots.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
      separatorAfter: 3,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'separator-usage',
          label: 'Separator',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
  [separatorAfter]="3"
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
  description: 'Prevent interaction with all OTP fields.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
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
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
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
  title: 'Readonly State',
  description: 'Prevent users from editing the OTP fields.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
      readonly: true,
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
              code: `<suv-input-otp
  [length]="6"
  [readonly]="true"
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
  description: 'Mark the OTP input as required.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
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
          label: 'Required',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
  [required]="true"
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
  description: 'Apply invalid styling to the OTP group.',
  preview: {
    type: 'input-otp',
    props: {
      length: 6,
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
          label: 'Invalid',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-otp
  [length]="6"
  [invalid]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const INPUT_OTP_DOCS: DocPage = {
  title: 'Input OTP',
  description:
    'Input OTP provides a segmented input for entering one-time passwords and verification codes, with support for numeric and alphanumeric values, masking, keyboard navigation, and paste handling.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomInputNumber } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        lengthsExample,
        alphanumericExample,
        sizesExample,
        maskedExample,
        separatorExample,
        disabledExample,
        readonlyExample,
        requiredExample,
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
            { name: 'length', type: 'number', defaultValue: '6', description: 'Number of OTP character slots. Values are limited to a range of 1 to 12.' },
            { name: 'type', type: "'number' | 'alphanumeric'", defaultValue: "'number'", description: 'Controls whether numeric or alphanumeric characters are accepted.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the OTP field size.' },
            { name: 'mask', type: 'boolean', defaultValue: 'false', description: 'Displays entered characters as password fields.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables all OTP fields.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents editing of OTP fields.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the OTP group as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies invalid styling and ARIA invalid state.' },
            { name: 'inputId', type: 'string', defaultValue: "'suvyom-otp'", description: 'Base ID used to generate individual input IDs.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'One-time password'", description: 'Accessible label for the OTP group.' },
            { name: 'autoFocus', type: 'boolean', defaultValue: 'false', description: 'Configures automatic focus behavior.' },
            { name: 'separatorAfter', type: 'number', defaultValue: '0', description: 'Configures the separator position.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'string', description: 'Emits whenever the OTP value changes.' },
            { name: 'completed', type: 'string', description: 'Emits when the entered value reaches the configured length.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'value', type: 'string', description: 'Current OTP value, managed through ControlValueAccessor.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: 'void', description: 'Writes a value from Angular Forms into the component.' },
            { name: 'registerOnChange', type: 'void', description: 'Registers the value change callback.' },
            { name: 'registerOnTouched', type: 'void', description: 'Registers the touched callback.' },
            { name: 'setDisabledState', type: 'void', description: 'Updates the disabled state through Angular Forms.' },
            { name: 'focus', type: 'void', description: 'Focuses and selects a specific OTP slot.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The OTP fields are grouped using role="group".
- The group exposes its accessible name through aria-label.
- Each individual field has an accessible name indicating its character position.
- Numeric mode uses numeric input mode.
- The first field uses autocomplete="one-time-code".
- Disabled, required, and invalid states are exposed through ARIA attributes.
- Arrow Left and Arrow Right move between fields.
- Home and End move to the first and last fields.
- Backspace can move focus to the previous empty field.
- Paste distributes the entered characters across the available slots.
- Use a meaningful ariaLabel to describe the purpose of the OTP group.
      `,
    },
  ],
};
