
import { DocExample, DocPage } from '../../models';

const basicRadio: DocExample = {
  id: 'basic-radio',
  title: 'Basic Radio',
  description: 'A standalone radio option.',
  preview: {
    type: 'radio',
    props: {
      name: 'basic-radio',
      value: 'option-1',
      label: 'Option 1',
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
              code: `<suv-radio
  name="basic"
  value="option-1"
  label="Option 1"
></suv-radio>`,
            },
          ],
        },
      ],
    },
  ],
};

const radioGroup: DocExample = {
  id: 'radio-group',
  title: 'Radio Group',
  description: 'Use a radio group to manage a set of mutually exclusive options.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose an option',
      name: 'radio-group',
      layout: 'vertical',
      options: [
        { label: 'Option 1', value: 'option-1' },
        { label: 'Option 2', value: 'option-2' },
        { label: 'Option 3', value: 'option-3' },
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
              code: `<suv-radio-group
  label="Choose an option"
  name="options"
  [options]="options"
></suv-radio-group>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `options = [
  { label: 'Option 1', value: 'option-1' },
  { label: 'Option 2', value: 'option-2' },
  { label: 'Option 3', value: 'option-3' },
];`,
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
  description: 'Radio options and groups support small, medium, and large sizes.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Select a size',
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
          id: 'size',
          label: 'Size',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  label="Select a size"
  size="lg"
  [options]="options"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

const cardVariant: DocExample = {
  id: 'card-variant',
  title: 'Card Variant',
  description: 'Display radio options with a card-style appearance.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose a plan',
      variant: 'card',
      options: [
        { label: 'Basic', description: 'For individuals', value: 'basic' },
        { label: 'Pro', description: 'For professionals', value: 'pro' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Card',
      codeGroups: [
        {
          id: 'card-variant',
          label: 'Card variant',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  label="Choose a plan"
  variant="card"
  [options]="plans"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

const horizontalLayout: DocExample = {
  id: 'horizontal-layout',
  title: 'Horizontal Layout',
  description: 'Arrange radio options horizontally.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose a payment method',
      layout: 'horizontal',
      options: [
        { label: 'Card', value: 'card' },
        { label: 'UPI', value: 'upi' },
        { label: 'Cash', value: 'cash' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Horizontal',
      codeGroups: [
        {
          id: 'layout',
          label: 'Layout',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  label="Choose a payment method"
  layout="horizontal"
  [options]="paymentMethods"
></suv-radio-group>`,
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
  description: 'Provide additional information for individual options.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose a delivery option',
      options: [
        {
          label: 'Standard delivery',
          description: 'Delivered in 3–5 business days.',
          value: 'standard',
        },
        {
          label: 'Express delivery',
          description: 'Delivered in 1–2 business days.',
          value: 'express',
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
              code: `<suv-radio-group
  label="Choose a delivery option"
  [options]="deliveryOptions"
></suv-radio-group>`,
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
  description: 'Disable individual options without disabling the entire group.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose an option',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Unavailable', value: 'unavailable', disabled: true },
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
              code: `<suv-radio-group
  label="Choose an option"
  [options]="options"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledGroup: DocExample = {
  id: 'disabled-group',
  title: 'Disabled Group',
  description: 'Disable the entire radio group.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Disabled choices',
      disabled: true,
      options: [
        { label: 'Option 1', value: 'one' },
        { label: 'Option 2', value: 'two' },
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
          label: 'Disabled group',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  label="Disabled choices"
  [disabled]="true"
  [options]="options"
></suv-radio-group>`,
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
  description: 'Show additional guidance below the radio group.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose a notification preference',
      helperText: 'You can change this preference later.',
      options: [
        { label: 'Email', value: 'email' },
        { label: 'SMS', value: 'sms' },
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
              code: `<suv-radio-group
  label="Choose a notification preference"
  helperText="You can change this preference later."
  [options]="options"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

const invalidState: DocExample = {
  id: 'invalid-state',
  title: 'Invalid State',
  description: 'Display a validation error when the selection is invalid.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Select an option',
      invalid: true,
      errorMessage: 'Please select an option.',
      options: [
        { label: 'Option 1', value: 'one' },
        { label: 'Option 2', value: 'two' },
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
              code: `<suv-radio-group
  label="Select an option"
  [invalid]="true"
  errorMessage="Please select an option."
  [options]="options"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredState: DocExample = {
  id: 'required-state',
  title: 'Required State',
  description: 'Indicate that the radio group requires a selection.',
  preview: {
    type: 'radio-group',
    props: {
      label: 'Choose an account type',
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
          label: 'Required state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-radio-group
  label="Choose an account type"
  [required]="true"
  [options]="accountTypes"
></suv-radio-group>`,
            },
          ],
        },
      ],
    },
  ],
};

export const RADIO_DOCS: DocPage = {
  title: 'Radio',
  description:
    'Radio buttons allow users to select one option from a set of mutually exclusive choices. Use a standalone radio for an individual option or a radio group to manage a complete selection.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomRadio, SuvyomRadioGroup } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicRadio,
        radioGroup,
        sizes,
        cardVariant,
        horizontalLayout,
        descriptions,
        disabledOption,
        disabledGroup,
        helperText,
        requiredState,
        invalidState,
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
              name: 'id',
              type: 'string',
              description: 'Unique identifier for an individual radio option.',
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name used to associate radio options.',
            },
            {
              name: 'value',
              type: 'any',
              description: 'Value represented by an individual radio option.',
            },
            {
              name: 'label',
              type: 'string',
              description: 'Label displayed beside the radio option.',
            },
            {
              name: 'description',
              type: 'string',
              description: 'Supporting description for an individual option.',
            },
            {
              name: 'checked',
              type: 'boolean',
              description: 'Controls whether an individual radio is selected.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables the radio option or group.',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the radio option or group as required.',
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              description: 'Controls the size of the radio control.',
            },
            {
              name: 'variant',
              type: "'standard' | 'card'",
              description: 'Controls the visual style of the radio option or group.',
            },
            {
              name: 'options',
              type: 'SuvyomRadioOption[]',
              description: 'Options displayed by the radio group.',
            },
            {
              name: 'layout',
              type: "'horizontal' | 'vertical'",
              description: 'Controls the arrangement of radio group options.',
            },
            {
              name: 'groupId',
              type: 'string',
              description: 'Identifier for the radio group.',
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Supporting text displayed below the radio group.',
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'Validation message displayed by the radio group.',
            },
            {
              name: 'invalid',
              type: 'boolean',
              description: 'Marks the radio group as invalid.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'selected',
              type: 'any',
              description: 'Emitted when an individual radio option is selected.',
            },
            {
              name: 'blurred',
              type: 'void',
              description: 'Emitted when an individual radio option loses focus.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomRadioOption',
              type: 'interface',
              description: 'Option configuration containing label, value, and optional description and disabled state.',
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
- Use a meaningful label for every radio option.
- Group related choices with a radio group and descriptive group label.
- Use the disabled state to communicate unavailable choices.
- Use required and invalid states to communicate form requirements and validation.
- Keep option descriptions concise and relevant.
- Ensure keyboard users can reach and select radio options.
      `,
    },
  ],
};
