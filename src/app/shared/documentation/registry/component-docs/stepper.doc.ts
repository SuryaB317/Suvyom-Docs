import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Stepper',
  description: 'A horizontal stepper with three steps.',
  preview: {
    type: 'stepper',
    props: {
      steps: [
        { id: 'account', label: 'Account', description: 'Create account' },
        { id: 'profile', label: 'Profile', description: 'Personal details' },
        { id: 'complete', label: 'Complete', description: 'Review details' },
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
              code: `
<suv-stepper [(activeIndex)]="activeIndex">
  <suv-step label="Account" description="Create account">
    <h3>Account Details</h3>
    <p>Enter your account information.</p>
  </suv-step>

  <suv-step label="Profile" description="Personal details">
    <h3>Profile Details</h3>
    <p>Enter your personal information.</p>
  </suv-step>

  <suv-step label="Complete" description="Review details">
    <h3>Review</h3>
    <p>Review your information before completing.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `
activeIndex = 0;
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const verticalExample: DocExample = {
  id: 'vertical',
  title: 'Vertical Orientation',
  description: 'Display the step headers vertically.',
  preview: {
    type: 'stepper',
    props: {
      orientation: 'vertical',
      steps: [
        { id: 'one', label: 'Order Placed', description: 'Order received' },
        { id: 'two', label: 'Processing', description: 'Preparing order' },
        { id: 'three', label: 'Shipped', description: 'On the way' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'vertical',
          label: 'Vertical stepper',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper orientation="vertical" [(activeIndex)]="activeIndex">
  <suv-step label="Order Placed">
    <p>Your order has been received.</p>
  </suv-step>

  <suv-step label="Processing">
    <p>Your order is being prepared.</p>
  </suv-step>

  <suv-step label="Shipped">
    <p>Your order is on the way.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const linearExample: DocExample = {
  id: 'linear',
  title: 'Linear Navigation',
  description: 'Prevent users from skipping ahead beyond the next available step.',
  preview: {
    type: 'stepper',
    props: {
      linear: true,
      showNavigation: true,
      steps: [
        { id: 'one', label: 'Step 1' },
        { id: 'two', label: 'Step 2' },
        { id: 'three', label: 'Step 3' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'linear',
          label: 'Linear stepper',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper
  [(activeIndex)]="activeIndex"
  [linear]="true"
  [showNavigation]="true"
>
  <suv-step label="Step 1">
    <p>Complete the first step.</p>
  </suv-step>

  <suv-step label="Step 2">
    <p>Complete the second step.</p>
  </suv-step>

  <suv-step label="Step 3">
    <p>Complete the final step.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const nonLinearExample: DocExample = {
  id: 'non-linear',
  title: 'Non-linear Navigation',
  description: 'Allow navigation to any enabled step.',
  preview: {
    type: 'stepper',
    props: {
      linear: false,
      showNavigation: true,
      steps: [
        { id: 'one', label: 'Account' },
        { id: 'two', label: 'Preferences' },
        { id: 'three', label: 'Review' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'non-linear',
          label: 'Non-linear stepper',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper
  [(activeIndex)]="activeIndex"
  [linear]="false"
>
  <suv-step label="Account">
    <p>Account information.</p>
  </suv-step>

  <suv-step label="Preferences">
    <p>Choose your preferences.</p>
  </suv-step>

  <suv-step label="Review">
    <p>Review your choices.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const optionalExample: DocExample = {
  id: 'optional',
  title: 'Optional Step',
  description: 'Mark a step as optional.',
  preview: {
    type: 'stepper',
    props: {
      steps: [
        { id: 'one', label: 'Account' },
        { id: 'two', label: 'Additional Details', optional: true },
        { id: 'three', label: 'Confirmation' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'optional',
          label: 'Optional step',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper [(activeIndex)]="activeIndex">
  <suv-step label="Account">
    <p>Account details.</p>
  </suv-step>

  <suv-step label="Additional Details" [optional]="true">
    <p>This step is optional.</p>
  </suv-step>

  <suv-step label="Confirmation">
    <p>Confirm your details.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Step',
  description: 'Prevent users from entering a specific step.',
  preview: {
    type: 'stepper',
    props: {
      linear: false,
      steps: [
        { id: 'one', label: 'Available' },
        { id: 'two', label: 'Disabled', disabled: true },
        { id: 'three', label: 'Available' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled step',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper [linear]="false">
  <suv-step label="Available">
    <p>First step content.</p>
  </suv-step>

  <suv-step label="Disabled" [disabled]="true">
    <p>This step cannot be selected.</p>
  </suv-step>

  <suv-step label="Available">
    <p>Final step content.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const nonClickableExample: DocExample = {
  id: 'non-clickable',
  title: 'Non-clickable Steps',
  description: 'Disable direct selection of step headers while retaining navigation controls.',
  preview: {
    type: 'stepper',
    props: {
      clickable: false,
      showNavigation: true,
      steps: [
        { id: 'one', label: 'Account' },
        { id: 'two', label: 'Details' },
        { id: 'three', label: 'Finish' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'non-clickable',
          label: 'Non-clickable stepper',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-stepper
  [clickable]="false"
  [showNavigation]="true"
  [(activeIndex)]="activeIndex"
>
  <suv-step label="Account">
    <p>Account information.</p>
  </suv-step>

  <suv-step label="Details">
    <p>Additional details.</p>
  </suv-step>

  <suv-step label="Finish">
    <p>Complete the process.</p>
  </suv-step>
</suv-stepper>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

export const STEPPER_DOCS: DocPage = {
  title: 'Stepper',
  description:
    'A step-by-step navigation component for guiding users through multi-stage workflows.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomStepper, SuvyomStep } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        verticalExample,
        linearExample,
        nonLinearExample,
        optionalExample,
        disabledExample,
        nonClickableExample,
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
              name: 'orientation',
              type: "'horizontal' | 'vertical'",
              defaultValue: "'horizontal'",
              description: 'Controls the orientation of the step headers.',
            },
            {
              name: 'linear',
              type: 'boolean',
              defaultValue: 'true',
              description:
                'When true, prevents skipping forward beyond the next step.',
            },
            {
              name: 'clickable',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls whether users can select step headers.',
            },
            {
              name: 'showNavigation',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays the Previous and Next navigation buttons.',
            },
            {
              name: 'nextLabel',
              type: 'string',
              defaultValue: "'Next'",
              description: 'Text displayed on the Next button.',
            },
            {
              name: 'previousLabel',
              type: 'string',
              defaultValue: "'Previous'",
              description: 'Text displayed on the Previous button.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Progress steps'",
              description: 'Accessible label for the step headers.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'activeIndex',
              type: 'number',
              defaultValue: '0',
              description:
                'Index of the currently active step. Supports two-way binding.',
            },
          ],
        },
        {
          type: 'input',
          items: [
            {
              name: 'label',
              type: 'string',
              defaultValue: "'Step'",
              description: 'Label displayed for an individual step.',
            },
            {
              name: 'description',
              type: 'string',
              defaultValue: "''",
              description: 'Optional descriptive text displayed below the label.',
            },
            {
              name: 'icon',
              type: 'SuvyomIconName | null',
              defaultValue: 'null',
              description: 'Optional icon displayed in the step indicator.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents the step from being selected.',
            },
            {
              name: 'optional',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Marks the step as optional.',
            },
            {
              name: 'id',
              type: 'string',
              defaultValue: "''",
              description:
                'Optional identifier used to associate the step header and its panel.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'goToStep(index)',
              type: 'void',
              description: 'Attempts to activate the step at the specified index.',
            },
            {
              name: 'next()',
              type: 'void',
              description: 'Moves to the next enabled step.',
            },
            {
              name: 'previous()',
              type: 'void',
              description: 'Moves to the previous enabled step.',
            },
            {
              name: 'isActive(index)',
              type: 'boolean',
              description: 'Returns whether the specified step is active.',
            },
            {
              name: 'isCompleted(index)',
              type: 'boolean',
              description: 'Returns whether the specified step is completed.',
            },
            {
              name: 'isStepDisabled(index)',
              type: 'boolean',
              description: 'Returns whether the step header is disabled.',
            },
            {
              name: 'onStepKeydown(event, currentIndex)',
              type: 'void',
              description: 'Handles orientation-aware arrow-key navigation.',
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
- Step headers are exposed as a list of interactive buttons.
- The active step header uses \`aria-current="step"\`.
- Provide a meaningful \`ariaLabel\` to describe the step navigation.
- Use the optional \`id\` input to associate a step header with its content panel.
- Horizontal steppers support Left and Right Arrow navigation.
- Vertical steppers support Up and Down Arrow navigation.
- Disabled steps cannot be selected.
- Keep each step's content meaningful and ensure the workflow remains understandable when a step is optional.
      `,
    },
  ],
};
