
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Button',
  description: 'A button with the default primary appearance.',
  preview: {
    type: 'button',
    props: {
      label: 'Click me',
      variant: 'primary',
      size: 'md',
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
              code: `<suv-button>Click me</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const variantsExample: DocExample = {
  id: 'variants',
  title: 'Button Variants',
  description: 'Choose from different visual styles for different actions.',
  preview: {
    type: 'button',
    props: {
      label: 'Primary',
      variant: 'primary',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'variants-usage',
          label: 'Available variants',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button variant="primary">Primary</suv-button>
<suv-button variant="secondary">Secondary</suv-button>
<suv-button variant="tertiary">Tertiary</suv-button>
<suv-button variant="outline">Outline</suv-button>
<suv-button variant="ghost">Ghost</suv-button>
<suv-button variant="link">Link</suv-button>
<suv-button variant="destructive">Delete</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Button Sizes',
  description: 'Buttons are available in five sizes.',
  preview: {
    type: 'button',
    props: {
      label: 'Medium Button',
      size: 'md',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sizes-usage',
          label: 'Available sizes',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button size="xs">Extra Small</suv-button>
<suv-button size="sm">Small</suv-button>
<suv-button size="md">Medium</suv-button>
<suv-button size="lg">Large</suv-button>
<suv-button size="xl">Extra Large</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const statesExample: DocExample = {
  id: 'states',
  title: 'Button States',
  description: 'Display disabled and loading states.',
  preview: {
    type: 'button',
    props: {
      label: 'Loading',
      loading: true,
      loadingText: 'Please wait',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'states-usage',
          label: 'Button states',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button [disabled]="true">
  Disabled
</suv-button>

<suv-button [loading]="true">
  Loading
</suv-button>

<suv-button
  [loading]="true"
  loadingText="Saving your changes"
>
  Save
</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const fullWidthExample: DocExample = {
  id: 'full-width',
  title: 'Full Width Button',
  description: 'Make a button occupy the available width of its container.',
  preview: {
    type: 'button',
    props: {
      label: 'Continue',
      fullWidth: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'full-width-usage',
          label: 'Full width',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button [fullWidth]="true">
  Continue
</suv-button>`,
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
  description: 'Project additional content before or after the button label.',
  preview: {
    type: 'button',
    props: {
      label: 'Continue',
      leadingText: '←',
      trailingText: '→',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'projected-content-usage',
          label: 'Content projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button>
  <span suvyomButtonLeading>←</span>
  Continue
  <span suvyomButtonTrailing>→</span>
</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const buttonTypeExample: DocExample = {
  id: 'button-type',
  title: 'Button Types',
  description: 'Configure the native HTML button type.',
  preview: {
    type: 'button',
    props: {
      label: 'Submit Form',
      type: 'submit',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'button-type-usage',
          label: 'Button types',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button type="button">Button</suv-button>
<suv-button type="submit">Submit</suv-button>
<suv-button type="reset">Reset</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

const clickExample: DocExample = {
  id: 'click-event',
  title: 'Click Event',
  description: 'Listen for button click events.',
  preview: {
    type: 'button',
    props: {
      label: 'Click to trigger event',
      variant: 'primary',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'click-event-usage',
          label: 'Event handling',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `handleClick(event: MouseEvent): void {
  console.log('Button clicked', event);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-button (clicked)="handleClick($event)">
  Click to trigger event
</suv-button>`,
            },
          ],
        },
      ],
    },
  ],
};

export const BUTTON_DOCS: DocPage = {
  title: 'Button',
  description:
    'A versatile action component with multiple visual variants, sizes, loading and disabled states, and content projection support.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomButton } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        variantsExample,
        sizesExample,
        statesExample,
        fullWidthExample,
        projectedContentExample,
        buttonTypeExample,
        clickExample,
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
              name: 'variant',
              type: 'ButtonVariant',
              defaultValue: "'primary'",
              description: 'Visual style: primary, secondary, tertiary, outline, ghost, link or destructive.',
            },
            {
              name: 'size',
              type: 'ComponentSize',
              defaultValue: "'md'",
              description: 'Button size: xs, sm, md, lg or xl.',
            },
            {
              name: 'type',
              type: 'ButtonType',
              defaultValue: "'button'",
              description: 'Native HTML button type: button, submit or reset.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables the button when enabled.',
            },
            {
              name: 'loading',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays a loading spinner and disables interaction.',
            },
            {
              name: 'fullWidth',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Makes the button occupy the available container width.',
            },
            {
              name: 'color',
              type: 'unknown',
              defaultValue: 'undefined',
              description: 'Declared input. The current button template and styles do not consume this value.',
            },
            {
              name: 'ariaLabel',
              type: 'string | undefined',
              defaultValue: 'undefined',
              description: 'Accessible name, particularly useful for icon-only buttons.',
            },
            {
              name: 'loadingText',
              type: 'string',
              defaultValue: "'Loading'",
              description: 'Screen-reader announcement displayed while loading.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'clicked',
              type: 'MouseEvent',
              description: 'Emits the native click event when the button is neither disabled nor loading.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'ButtonVariant',
              type: 'ComponentVariant | "destructive"',
              description: 'Button visual variant type.',
            },
            {
              name: 'ButtonType',
              type: "'button' | 'submit' | 'reset'",
              description: 'Supported native button types.',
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
- Uses a native HTML \`button\` element.
- Supports keyboard interaction through native button behavior.
- Use \`ariaLabel\` to provide an accessible name for icon-only buttons.
- Loading state exposes \`aria-busy="true"\`.
- Loading announcements are provided through a screen-reader status region.
- Disabled and loading states prevent click events from being emitted.
- A visible focus indicator is provided through \`:focus-visible\`.
- Respects the user's reduced-motion preference for the loading spinner.
`,
    },
  ],
};
