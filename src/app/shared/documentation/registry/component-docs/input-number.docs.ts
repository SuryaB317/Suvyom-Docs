
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A basic numeric input with increment and decrement controls.',
  preview: {
    type: 'input-number',
    props: {
      placeholder: 'Enter quantity',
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
              code: `<suv-input-number placeholder="Enter quantity" />`,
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
  description: 'Choose between small, medium, and large input sizes.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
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
              code: `<suv-input-number size="sm" label="Quantity" />`,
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
              code: `<suv-input-number size="md" label="Quantity" />`,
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
              code: `<suv-input-number size="lg" label="Quantity" />`,
            },
          ],
        },
      ],
    },
  ],
};

const minMaxExample: DocExample = {
  id: 'min-max',
  title: 'Minimum and Maximum',
  description: 'Restrict the numeric value within a defined range.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
      min: 0,
      max: 100,
      helperText: 'Enter a value between 0 and 100.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'min-max-usage',
          label: 'Range limits',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  [min]="0"
  [max]="100"
  helperText="Enter a value between 0 and 100."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const stepExample: DocExample = {
  id: 'step',
  title: 'Step',
  description: 'Configure the amount added or subtracted when using the controls or arrow keys.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
      step: 5,
      min: 0,
      max: 100,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'step-usage',
          label: 'Step value',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  [step]="5"
  [min]="0"
  [max]="100"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const decimalExample: DocExample = {
  id: 'decimal',
  title: 'Decimal Values',
  description: 'Configure the minimum and maximum number of fraction digits.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Amount',
      minFractionDigits: 2,
      maxFractionDigits: 2,
      step: 0.25,
      useGrouping: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'decimal-usage',
          label: 'Decimal values',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Amount"
  [minFractionDigits]="2"
  [maxFractionDigits]="2"
  [step]="0.25"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const currencyExample: DocExample = {
  id: 'currency',
  title: 'Currency',
  description: 'Format values using the selected currency and locale.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Price',
      mode: 'currency',
      currency: 'USD',
      locale: 'en-US',
      minFractionDigits: 2,
      maxFractionDigits: 2,
    },
  },
  variants: [
    {
      id: 'usd',
      label: 'USD',
      codeGroups: [
        {
          id: 'usd-currency',
          label: 'US Dollar',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Price"
  mode="currency"
  currency="USD"
  locale="en-US"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'eur',
      label: 'EUR',
      codeGroups: [
        {
          id: 'eur-currency',
          label: 'Euro',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Price"
  mode="currency"
  currency="EUR"
  locale="de-DE"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const prefixSuffixExample: DocExample = {
  id: 'prefix-suffix',
  title: 'Prefix and Suffix',
  description: 'Display custom text before or after the numeric value.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Measurement',
      prefix: '$',
      suffix: 'USD',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'prefix-suffix-usage',
          label: 'Prefix and suffix',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Measurement"
  prefix="$"
  suffix="USD"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const buttonLayoutExample: DocExample = {
  id: 'button-layout',
  title: 'Button Layout',
  description: 'Choose between stacked and horizontal increment/decrement controls.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
      buttonLayout: 'horizontal',
    },
  },
  variants: [
    {
      id: 'stacked',
      label: 'Stacked',
      codeGroups: [
        {
          id: 'stacked-layout',
          label: 'Stacked buttons',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  buttonLayout="stacked"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'horizontal',
      label: 'Horizontal',
      codeGroups: [
        {
          id: 'horizontal-layout',
          label: 'Horizontal buttons',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  buttonLayout="horizontal"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const buttonsExample: DocExample = {
  id: 'buttons',
  title: 'Without Increment Buttons',
  description: 'Hide the increment and decrement buttons when they are not needed.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Amount',
      showButtons: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'buttons-usage',
          label: 'Hide buttons',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Amount"
  [showButtons]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const clearExample: DocExample = {
  id: 'clear',
  title: 'Clear Button',
  description: 'Display a clear button when a value is present.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
      showClear: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'clear-usage',
          label: 'Clear button',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  [showClear]="true"
/>`,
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
    type: 'input-number',
    props: {
      label: 'Quantity',
      helperText: 'Enter the number of items.',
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
              code: `<suv-input-number
  label="Quantity"
  helperText="Enter the number of items."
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
  description: 'Show an invalid state and validation message.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
      invalid: true,
      errorMessage: 'Please enter a valid quantity.',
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
              code: `<suv-input-number
  label="Quantity"
  [invalid]="true"
  errorMessage="Please enter a valid quantity."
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
  description: 'Prevent interaction with the input.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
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
              code: `<suv-input-number
  label="Quantity"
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
  description: 'Display a value without allowing users to change it.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Account balance',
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
          label: 'Readonly state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Account balance"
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
  description: 'Mark the numeric input as required.',
  preview: {
    type: 'input-number',
    props: {
      label: 'Quantity',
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
          label: 'Required state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-number
  label="Quantity"
  [required]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const INPUT_NUMBER_DOCS: DocPage = {
  title: 'Input Number',
  description:
    'Input Number is a numeric form control with locale-aware formatting, currency support, range limits, configurable steps, and increment/decrement controls.',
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
        sizesExample,
        minMaxExample,
        stepExample,
        decimalExample,
        currencyExample,
        prefixSuffixExample,
        buttonLayoutExample,
        buttonsExample,
        clearExample,
        helperTextExample,
        invalidExample,
        disabledExample,
        readonlyExample,
        requiredExample,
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
            { name: 'label', type: 'string', defaultValue: "''", description: 'Label displayed above the numeric input.' },
            { name: 'placeholder', type: 'string', defaultValue: "'Enter a number'", description: 'Placeholder displayed when the input is empty.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the input size.' },
            { name: 'mode', type: "'decimal' | 'currency'", defaultValue: "'decimal'", description: 'Controls decimal or currency formatting.' },
            { name: 'currency', type: 'string', defaultValue: "'USD'", description: 'Currency code used in currency mode.' },
            { name: 'locale', type: 'string', defaultValue: "'en-US'", description: 'Locale used for number formatting.' },
            { name: 'prefix', type: 'string', defaultValue: "''", description: 'Text displayed before the numeric value.' },
            { name: 'suffix', type: 'string', defaultValue: "''", description: 'Text displayed after the numeric value.' },
            { name: 'min', type: 'number | null', defaultValue: 'null', description: 'Minimum allowed value.' },
            { name: 'max', type: 'number | null', defaultValue: 'null', description: 'Maximum allowed value.' },
            { name: 'step', type: 'number', defaultValue: '1', description: 'Increment and decrement amount.' },
            { name: 'minFractionDigits', type: 'number', defaultValue: '0', description: 'Minimum fraction digits used for formatting.' },
            { name: 'maxFractionDigits', type: 'number', defaultValue: '2', description: 'Maximum fraction digits used for formatting and updates.' },
            { name: 'useGrouping', type: 'boolean', defaultValue: 'true', description: 'Enables grouping separators.' },
            { name: 'showButtons', type: 'boolean', defaultValue: 'true', description: 'Shows increment and decrement buttons.' },
            { name: 'buttonLayout', type: "'stacked' | 'horizontal'", defaultValue: "'stacked'", description: 'Controls the arrangement of increment and decrement buttons.' },
            { name: 'showClear', type: 'boolean', defaultValue: 'false', description: 'Shows a clear button when a value is present.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the numeric input.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents editing and value changes.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the input as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies invalid styling and ARIA invalid state.' },
            { name: 'inputId', type: 'string', defaultValue: "'suvyom-input-number'", description: 'ID assigned to the native input.' },
            { name: 'name', type: 'string', defaultValue: "''", description: 'Native input name.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Helper message displayed below the input.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Validation message displayed when invalid.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "''", description: 'Accessible name for the input when no visible label is provided.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'number | null', description: 'Emits when the numeric value changes.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'value', type: 'number | null', description: 'Current numeric value managed by the component and ControlValueAccessor.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: 'void', description: 'Writes a value from Angular Forms into the component.' },
            { name: 'registerOnChange', type: 'void', description: 'Registers the callback for value changes.' },
            { name: 'registerOnTouched', type: 'void', description: 'Registers the callback for touched state.' },
            { name: 'setDisabledState', type: 'void', description: 'Updates the disabled state from Angular Forms.' },
            { name: 'increment', type: 'void', description: 'Increases the current value by the configured step.' },
            { name: 'decrement', type: 'void', description: 'Decreases the current value by the configured step.' },
            { name: 'clear', type: 'void', description: 'Clears the current value.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The component uses a native text input with decimal input mode.
- The input has the spinbutton role.
- The current value is exposed through aria-valuenow.
- Minimum and maximum values are exposed through aria-valuemin and aria-valuemax.
- The accessible name can come from the visible label or ariaLabel.
- Invalid state is exposed through aria-invalid.
- Helper and error messages are associated through aria-describedby.
- Increment, decrement, and clear buttons have accessible labels.
- ArrowUp increases the value and ArrowDown decreases it.
- Use a meaningful label for every numeric input.
      `,
    },
  ],
};
