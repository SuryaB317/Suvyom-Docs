import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Popover',
  description: 'Click the trigger to display a popover with content.',
  preview: {
    type: 'popover',
    props: {
      trigger: 'click',
      content: 'This is the popover content.',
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
              code: `<suv-popover>
  <button type="button" suv-popover-trigger>
    Open Popover
  </button>

  <p>This is the popover content.</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const placementsExample: DocExample = {
  id: 'placements',
  title: 'Popover Placement',
  description: 'Choose the preferred position relative to the trigger.',
  preview: {
    type: 'popover',
    props: {
      placement: 'top',
      content: 'This popover appears above the trigger.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'placement-usage',
          label: 'Placement options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover placement="top">
  <button type="button" suv-popover-trigger>Top</button>
  <p>Popover content</p>
</suv-popover>

<suv-popover placement="bottom">
  <button type="button" suv-popover-trigger>Bottom</button>
  <p>Popover content</p>
</suv-popover>

<suv-popover placement="left">
  <button type="button" suv-popover-trigger>Left</button>
  <p>Popover content</p>
</suv-popover>

<suv-popover placement="right">
  <button type="button" suv-popover-trigger>Right</button>
  <p>Popover content</p>
</suv-popover>

<suv-popover placement="auto">
  <button type="button" suv-popover-trigger>Automatic</button>
  <p>Popover content</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const alignmentExample: DocExample = {
  id: 'alignment',
  title: 'Popover Alignment',
  description: 'Align top and bottom popovers to the start, center, or end of the trigger.',
  preview: {
    type: 'popover',
    props: {
      placement: 'bottom',
      align: 'center',
      content: 'This popover is center aligned.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'alignment-usage',
          label: 'Alignment options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover placement="bottom" align="start">
  <button type="button" suv-popover-trigger>Start</button>
  <p>Start aligned content</p>
</suv-popover>

<suv-popover placement="bottom" align="center">
  <button type="button" suv-popover-trigger>Center</button>
  <p>Center aligned content</p>
</suv-popover>

<suv-popover placement="bottom" align="end">
  <button type="button" suv-popover-trigger>End</button>
  <p>End aligned content</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const triggerExample: DocExample = {
  id: 'trigger',
  title: 'Trigger Modes',
  description: 'Open the popover through click, hover, or programmatic control.',
  preview: {
    type: 'popover',
    props: {
      trigger: 'hover',
      content: 'Move your pointer away from the trigger and panel to close it.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'trigger-usage',
          label: 'Trigger modes',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover trigger="click">
  <button type="button" suv-popover-trigger>Click me</button>
  <p>Opens on click.</p>
</suv-popover>

<suv-popover trigger="hover">
  <button type="button" suv-popover-trigger>Hover me</button>
  <p>Opens on pointer hover.</p>
</suv-popover>

<suv-popover trigger="manual" [(open)]="popoverOpen">
  <button type="button" suv-popover-trigger>Manual trigger</button>
  <p>Visibility is controlled programmatically.</p>
</suv-popover>

<button type="button" (click)="popoverOpen = !popoverOpen">
  Toggle manual popover
</button>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `popoverOpen = false;`,
            },
          ],
        },
      ],
    },
  ],
};

const arrowExample: DocExample = {
  id: 'arrow',
  title: 'Arrow Visibility',
  description: 'Show or hide the arrow connecting the popover to its trigger.',
  preview: {
    type: 'popover',
    props: {
      showArrow: false,
      content: 'This popover does not display an arrow.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'arrow-usage',
          label: 'Arrow options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover [showArrow]="true">
  <button type="button" suv-popover-trigger>With arrow</button>
  <p>Popover with an arrow.</p>
</suv-popover>

<suv-popover [showArrow]="false">
  <button type="button" suv-popover-trigger>Without arrow</button>
  <p>Popover without an arrow.</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const dimensionsExample: DocExample = {
  id: 'dimensions',
  title: 'Popover Dimensions',
  description: 'Configure the width, maximum width, and maximum height.',
  preview: {
    type: 'popover',
    props: {
      width: '360px',
      maxWidth: '90vw',
      maxHeight: '300px',
      content: 'The popover uses a custom width and maximum dimensions.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'dimensions-usage',
          label: 'Dimension options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover
  width="360px"
  maxWidth="90vw"
  maxHeight="300px"
>
  <button type="button" suv-popover-trigger>
    Custom dimensions
  </button>
  <p>Popover content</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const dismissalExample: DocExample = {
  id: 'dismissal',
  title: 'Dismissal Options',
  description: 'Configure outside-click and Escape dismissal.',
  preview: {
    type: 'popover',
    props: {
      dismissOnOutsideClick: false,
      dismissOnEscape: false,
      content: 'Outside clicks and Escape will not close this popover.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'dismissal-usage',
          label: 'Dismissal options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover
  [dismissOnOutsideClick]="false"
  [dismissOnEscape]="false"
>
  <button type="button" suv-popover-trigger>
    Open Popover
  </button>
  <p>Dismissal through outside clicks and Escape is disabled.</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const triggerClickExample: DocExample = {
  id: 'trigger-click',
  title: 'Trigger Click Behavior',
  description: 'Control whether clicking an already-open trigger closes the popover.',
  preview: {
    type: 'popover',
    props: {
      closeOnTriggerClick: false,
      content: 'Clicking the trigger again will leave this popover open.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'trigger-click-usage',
          label: 'Trigger click behavior',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover [closeOnTriggerClick]="false">
  <button type="button" suv-popover-trigger>
    Open Popover
  </button>
  <p>Clicking the trigger again does not close the popover.</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectionExample: DocExample = {
  id: 'projection',
  title: 'Header and Footer Content',
  description: 'Project custom content into the popover header and footer.',
  preview: {
    type: 'popover',
    props: {
      header: 'Account information',
      content: 'Manage your account preferences.',
      footer: 'Additional actions can go here.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'projection-usage',
          label: 'Content projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover>
  <button type="button" suv-popover-trigger>
    Account
  </button>

  <div suv-popover-header>
    <strong>Account information</strong>
  </div>

  <p>Manage your account preferences.</p>

  <div suv-popover-footer>
    <button type="button">View account</button>
  </div>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

const autoPlacementExample: DocExample = {
  id: 'auto-placement',
  title: 'Automatic Placement',
  description: 'Let the component choose a suitable position based on available space.',
  preview: {
    type: 'popover',
    props: {
      placement: 'auto',
      trigger: 'click',
      triggerLabel: 'Auto Placement',
      content: 'The component automatically chooses a suitable placement.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Automatic Placement',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-popover placement="auto">
  <button type="button" suv-popover-trigger>
    Auto Placement
  </button>

  <p>The component automatically chooses a suitable placement.</p>
</suv-popover>`,
            },
          ],
        },
      ],
    },
  ],
};

export const POPOVER_DOCS: DocPage = {
  title: 'Popover',
  description:
    'A contextual floating panel anchored to a trigger element, with configurable placement, alignment, trigger modes, dimensions, and dismissal behavior.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomPopover } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        placementsExample,
        alignmentExample,
        triggerExample,
        arrowExample,
        dimensionsExample,
        dismissalExample,
        triggerClickExample,
        projectionExample,
        autoPlacementExample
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
              name: 'placement',
              type: 'SuvyomPopoverPlacement',
              defaultValue: "'bottom'",
              description: 'Preferred position relative to the trigger. Supports top, bottom, left, right, and auto.',
            },
            {
              name: 'align',
              type: 'SuvyomPopoverAlign',
              defaultValue: "'start'",
              description: 'Alignment for top and bottom placements: start, center, or end.',
            },
            {
              name: 'trigger',
              type: 'SuvyomPopoverTrigger',
              defaultValue: "'click'",
              description: 'Controls how the popover opens: click, hover, or manual.',
            },
            {
              name: 'width',
              type: 'string',
              defaultValue: "'280px'",
              description: 'Popover panel width.',
            },
            {
              name: 'maxWidth',
              type: 'string',
              defaultValue: "'calc(100vw - 2rem)'",
              description: 'Maximum popover panel width.',
            },
            {
              name: 'maxHeight',
              type: 'string',
              defaultValue: "'calc(100vh - 2rem)'",
              description: 'Maximum popover panel height.',
            },
            {
              name: 'showArrow',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays the arrow pointing toward the trigger.',
            },
            {
              name: 'dismissOnOutsideClick',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Closes the popover when clicking outside the component.',
            },
            {
              name: 'dismissOnEscape',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Closes the popover when Escape is pressed.',
            },
            {
              name: 'closeOnTriggerClick',
              type: 'boolean',
              defaultValue: 'true',
              description: 'When already open, controls whether clicking the trigger closes the popover.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'open',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Controls popover visibility and supports two-way binding.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'opened',
              type: 'void',
              description: 'Emitted when the popover opens.',
            },
            {
              name: 'closed',
              type: 'void',
              description: 'Emitted when the popover closes.',
            },
            {
              name: 'visibleChange',
              type: 'boolean',
              description: 'Emitted with true when opened and false when closed.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomPopoverPlacement',
              type: "'top' | 'bottom' | 'left' | 'right' | 'auto'",
              description: 'Popover placement options.',
            },
            {
              name: 'SuvyomPopoverAlign',
              type: "'start' | 'center' | 'end'",
              description: 'Alignment options for top and bottom placements.',
            },
            {
              name: 'SuvyomPopoverTrigger',
              type: "'click' | 'hover' | 'manual'",
              description: 'Supported trigger modes.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'toggle()',
              type: 'void',
              description: 'Toggles the popover visibility.',
            },
            {
              name: 'show()',
              type: 'void',
              description: 'Opens the popover and calculates its position.',
            },
            {
              name: 'close()',
              type: 'void',
              description: 'Closes the popover.',
            },
            {
              name: 'onTriggerClick()',
              type: 'void',
              description: 'Handles click-trigger behavior.',
            },
            {
              name: 'onTriggerEnter()',
              type: 'void',
              description: 'Opens the popover when entering a hover trigger.',
            },
            {
              name: 'onTriggerLeave()',
              type: 'void',
              description: 'Schedules closing when leaving a hover trigger.',
            },
            {
              name: 'onPanelEnter()',
              type: 'void',
              description: 'Cancels the pending hover-close timer when entering the panel.',
            },
            {
              name: 'onPanelLeave()',
              type: 'void',
              description: 'Schedules closing when leaving a hover panel.',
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
- Use a semantic, keyboard-accessible element such as a button for the \`suv-popover-trigger\` projection.
- Click, hover, and manual trigger modes provide different ways to control visibility.
- Escape closes the popover when \`dismissOnEscape\` is enabled.
- Outside clicks close the popover when \`dismissOnOutsideClick\` is enabled.
- The arrow is decorative and does not receive keyboard focus.
- The popover recalculates its position when the viewport is resized or scrolled.
- The panel animation is disabled when the user prefers reduced motion.
`,
    },
  ],
};
