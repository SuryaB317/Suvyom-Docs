
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A basic textarea with a label and placeholder.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Message',
      placeholder: 'Enter your message...',
      rows: 4,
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
              code: `<suv-textarea
  label="Message"
  placeholder="Enter your message..."
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const floatingLabelExample: DocExample = {
  id: 'floating-label',
  title: 'Floating Label',
  description: 'Use the in float-label mode to display the label inside the textarea.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Description',
      floatLabel: 'in',
      rows: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'floating-label',
          label: 'Floating label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Description"
  floatLabel="in"
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const variantsExample: DocExample = {
  id: 'variants',
  title: 'Variants',
  description: 'Choose between outlined, filled and underlined textarea styles.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Filled textarea',
      placeholder: 'Enter your text...',
      variant: 'filled',
      rows: 3,
    },
  },
  variants: [
    {
      id: 'outlined',
      label: 'Outlined',
      codeGroups: [
        {
          id: 'outlined',
          label: 'Outlined',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  variant="outlined"
  placeholder="Enter your text..."
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'filled',
      label: 'Filled',
      codeGroups: [
        {
          id: 'filled',
          label: 'Filled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  variant="filled"
  placeholder="Enter your text..."
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'underlined',
      label: 'Underlined',
      codeGroups: [
        {
          id: 'underlined',
          label: 'Underlined',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  variant="underlined"
  placeholder="Enter your text..."
/>`,
            },
          ],
        },
      ],
    },
  ],
  defaultVariant: 'outlined',
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Textarea supports small, medium and large sizes.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Large textarea',
      placeholder: 'Enter your text...',
      size: 'lg',
      rows: 4,
    },
  },
  variants: [
    {
      id: 'sm',
      label: 'Small',
      codeGroups: [
        {
          id: 'small',
          label: 'Small',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  size="sm"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'md',
      label: 'Medium',
      codeGroups: [
        {
          id: 'medium',
          label: 'Medium',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  size="md"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'lg',
      label: 'Large',
      codeGroups: [
        {
          id: 'large',
          label: 'Large',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  size="lg"
/>`,
            },
          ],
        },
      ],
    },
  ],
  defaultVariant: 'md',
};

const helperTextExample: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description: 'Display supporting information below the textarea.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Bio',
      placeholder: 'Tell us about yourself...',
      helperText: 'Write a short description about yourself.',
      rows: 4,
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
              code: `<suv-textarea
  label="Bio"
  placeholder="Tell us about yourself..."
  helperText="Write a short description about yourself."
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const characterCountExample: DocExample = {
  id: 'character-count',
  title: 'Character Count',
  description: 'Display the current character count and optional maximum length.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Description',
      placeholder: 'Enter a description...',
      maxlength: 150,
      showCount: true,
      rows: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'character-count',
          label: 'Character count',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Description"
  placeholder="Enter a description..."
  [maxlength]="150"
  [showCount]="true"
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const autoResizeExample: DocExample = {
  id: 'auto-resize',
  title: 'Auto Resize',
  description: 'Automatically adjust the textarea height as the content changes.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Expandable message',
      placeholder: 'Start typing to expand...',
      autoResize: true,
      minRows: 2,
      maxRows: 6,
      rows: 2,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'auto-resize',
          label: 'Auto resize',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Expandable message"
  placeholder="Start typing to expand..."
  [autoResize]="true"
  [minRows]="2"
  [maxRows]="6"
  [rows]="2"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const clearableExample: DocExample = {
  id: 'clearable',
  title: 'Clearable',
  description: 'Show a clear button when the textarea contains text. Type something to see the clear action.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Message',
      placeholder: 'Type something to enable clear...',
      clearable: true,
      rows: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'clearable',
          label: 'Clearable',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  placeholder="Type something to enable clear..."
  [clearable]="true"
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const validationExample: DocExample = {
  id: 'validation',
  title: 'Validation',
  description: 'Display an invalid state and an error message.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Feedback',
      placeholder: 'Enter your feedback...',
      invalid: true,
      required: true,
      errorMessage: 'Feedback is required.',
      rows: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'validation',
          label: 'Validation',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Feedback"
  placeholder="Enter your feedback..."
  [invalid]="true"
  [required]="true"
  errorMessage="Feedback is required."
  [rows]="4"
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
  description: 'Prevent user interaction with the textarea.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Message',
      placeholder: 'This textarea is disabled.',
      disabled: true,
      rows: 3,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Message"
  placeholder="This textarea is disabled."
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
  description: 'Allow users to read the content without editing it.',
  preview: {
    type: 'textarea',
    props: {
      label: 'Terms',
      readonly: true,
      rows: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-textarea
  label="Terms"
  [readonly]="true"
  [rows]="4"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TEXTAREA_DOCS: DocPage = {
  title: 'Textarea',
  description:
    'A flexible multiline text input component with floating labels, validation, character counting and automatic resizing.',

  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { FormsModule } from '@angular/forms';
import { SuvyomTextarea } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        floatingLabelExample,
        variantsExample,
        sizesExample,
        helperTextExample,
        characterCountExample,
        autoResizeExample,
        clearableExample,
        validationExample,
        disabledExample,
        readonlyExample,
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
            { name: 'label', type: 'string', defaultValue: "''", description: 'Label displayed above or inside the textarea.' },
            { name: 'placeholder', type: 'string', defaultValue: "''", description: 'Placeholder text displayed when the textarea is empty.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Supporting text displayed below the textarea.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Error message displayed when invalid is true.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the textarea size.' },
            { name: 'variant', type: "'outlined' | 'filled' | 'underlined'", defaultValue: "'outlined'", description: 'Controls the visual style.' },
            { name: 'floatLabel', type: "'none' | 'over' | 'in'", defaultValue: "'none'", description: 'Controls label placement. The in mode places the label inside the textarea.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables user interaction.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents editing while keeping the content readable.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the textarea as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies the invalid visual state.' },
            { name: 'autoResize', type: 'boolean', defaultValue: 'false', description: 'Automatically adjusts height as content changes.' },
            { name: 'rows', type: 'number', defaultValue: '3', description: 'Initial number of visible text rows.' },
            { name: 'minRows', type: 'number', defaultValue: '3', description: 'Minimum row boundary when autoResize is enabled.' },
            { name: 'maxRows', type: 'number', defaultValue: '8', description: 'Maximum row boundary when autoResize is enabled.' },
            { name: 'resize', type: "'none' | 'both' | 'horizontal' | 'vertical'", defaultValue: "'vertical'", description: 'Native resize behavior when autoResize is disabled.' },
            { name: 'maxlength', type: 'number | null', defaultValue: 'null', description: 'Maximum permitted character length.' },
            { name: 'minlength', type: 'number | null', defaultValue: 'null', description: 'Minimum character length attribute.' },
            { name: 'showCount', type: 'boolean', defaultValue: 'false', description: 'Displays the current character count.' },
            { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Displays a clear button when the textarea has content.' },
            { name: 'name', type: 'string', defaultValue: "''", description: 'Native textarea name attribute.' },
            { name: 'inputId', type: 'string', defaultValue: 'Generated ID', description: 'ID assigned to the textarea and associated label.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "''", description: 'Explicit accessible name. Falls back to label, placeholder or Text area.' },
            { name: 'autocomplete', type: 'string', defaultValue: "'off'", description: 'Native autocomplete attribute.' },
            { name: 'spellcheck', type: 'boolean', defaultValue: 'true', description: 'Controls browser spellchecking.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'output<string>', description: 'Emits whenever the textarea value changes.' },
            { name: 'cleared', type: 'output<void>', description: 'Emits when the clear button is activated.' },
            { name: 'focusedChange', type: 'output<boolean>', description: 'Emits true on focus and false on blur.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'ControlValueAccessor', type: 'Angular Forms', description: 'Supports reactive forms and template-driven forms through Angular form directives.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- **Labels:** Use the \`label\` input to provide a visible label. The component associates it with the textarea using the generated or supplied \`inputId\`.
- **Accessible name:** When no visible label is provided, set \`ariaLabel\` or an appropriate placeholder.
- **Required state:** The \`required\` input sets the native required attribute and exposes the required state.
- **Validation:** Set \`invalid\` and provide an \`errorMessage\` to display an error. The error is associated through \`aria-describedby\`.
- **Helper text:** The \`helperText\` input provides additional instructions and is associated with the textarea.
- **Character count:** When enabled, the counter uses \`aria-live="polite"\` to announce updates.
- **Clear action:** The clear button has the accessible name "Clear text" and can receive keyboard focus.
- **Keyboard:** The native textarea supports standard keyboard navigation and text editing.
- **Disabled and readonly:** Use \`disabled\` when the control should not be interactive, and \`readonly\` when users should still be able to read and focus its content.
      `,
    },
  ],
};
