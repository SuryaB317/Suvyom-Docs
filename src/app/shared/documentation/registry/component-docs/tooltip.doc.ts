
import { DocExample, DocPage } from '../../models';

// 1. Tooltip Placements
const placementExample: DocExample = {
  id: 'placements',
  title: 'Tooltip Placements',
  description: 'Choose where the tooltip appears relative to its trigger.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'placements',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Placements',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip content="Tooltip on top" placement="top">
  <button type="button">Top</button>
</suv-tooltip>

<suv-tooltip content="Tooltip on bottom" placement="bottom">
  <button type="button">Bottom</button>
</suv-tooltip>

<suv-tooltip content="Tooltip on left" placement="left">
  <button type="button">Left</button>
</suv-tooltip>

<suv-tooltip content="Tooltip on right" placement="right">
  <button type="button">Right</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 2. Automatic Placement
const autoPlacementExample: DocExample = {
  id: 'auto-placement',
  title: 'Automatic Placement',
  description: 'Let the component choose a suitable placement based on available viewport space.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'auto-placement',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Automatic',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Automatically positioned tooltip"
  placement="auto"
>
  <button type="button">Automatic placement</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 3. Trigger Options
const triggerExample: DocExample = {
  id: 'triggers',
  title: 'Trigger Options',
  description: 'Choose how users interact with the tooltip trigger.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'triggers',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Triggers',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip content="Appears on hover" triggerMode="hover">
  <button type="button">Hover</button>
</suv-tooltip>

<suv-tooltip content="Appears on focus" triggerMode="focus">
  <button type="button">Focus</button>
</suv-tooltip>

<suv-tooltip content="Appears on click" triggerMode="click">
  <button type="button">Click</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 4. Arrow and Delay
const arrowDelayExample: DocExample = {
  id: 'arrow-delay',
  title: 'Arrow and Delay Options',
  description: 'Control arrow visibility and configure tooltip display delays.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'arrow-delay',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Arrow and Delay',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Tooltip without an arrow"
  [showArrow]="false"
>
  <button type="button">No arrow</button>
</suv-tooltip>

<suv-tooltip
  content="Tooltip with custom delays"
  [showDelay]="800"
  [hideDelay]="500"
>
  <button type="button">Delayed tooltip</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 5. Maximum Width
const maxWidthExample: DocExample = {
  id: 'max-width',
  title: 'Maximum Width',
  description: 'Control the maximum width of tooltip content.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'max-width',
      maxWidth: '150px',
      content:
        'This is a longer tooltip message that wraps onto multiple lines.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Maximum Width',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="This is a longer tooltip message that wraps onto multiple lines."
  maxWidth="150px"
>
  <button type="button">Hover over me</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 6. Disabled
const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Tooltip',
  description: 'Prevent the tooltip from becoming visible.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'disabled',
      disabled: true,
      content: 'This tooltip is disabled.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="This tooltip is disabled."
  [disabled]="true"
>
  <button type="button">Hover over me</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 7. Manual Visibility
const manualExample: DocExample = {
  id: 'manual',
  title: 'Manual Visibility',
  description: 'Control tooltip visibility programmatically.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'manual',
      content: 'This tooltip is controlled externally.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Manual',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="This tooltip is controlled externally."
  triggerMode="manual"
  [(visible)]="tooltipVisible"
>
  <button type="button">Tooltip trigger</button>
</suv-tooltip>

<button type="button" (click)="tooltipVisible = true">
  Show
</button>

<button type="button" (click)="tooltipVisible = false">
  Hide
</button>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `tooltipVisible = false;`,
            },
          ],
        },
      ],
    },
  ],
};

// 8. Custom Colors
const customColorsExample: DocExample = {
  id: 'custom-colors',
  title: 'Custom Colors',
  description: 'Customize the tooltip background, text and border colors.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'custom-colors',
      backgroundColor: '#312e81',
      textColor: '#ffffff',
      borderColor: '#6366f1',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Colors',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="A tooltip with custom colors."
  backgroundColor="#312e81"
  textColor="#ffffff"
  borderColor="#6366f1"
>
  <button type="button">Custom colors</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

// 9. Events

const eventsExample: DocExample = {
  id: 'events',
  title: 'Tooltip Events',
  description: 'Listen for events when the tooltip opens and closes.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'events',
      content: 'Interact with this trigger to emit events.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Events',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Interact with this trigger to emit events."
  (opened)="handleOpened()"
  (closed)="handleClosed()"
>
  <button type="button">Hover over me</button>
</suv-tooltip>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `handleOpened(): void {
  console.log('Tooltip opened');
}

handleClosed(): void {
  console.log('Tooltip closed');
}`,
            },
          ],
        },
      ],
    },
  ],
};


export const TOOLTIP_DOCS: DocPage = {
  title: 'Tooltip',
  description:
    'A contextual overlay that displays helpful information when users hover, focus, or click a trigger element.',

  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTooltip } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        placementExample,
        autoPlacementExample,
        triggerExample,
        arrowDelayExample,
        maxWidthExample,
        disabledExample,
        manualExample,
        customColorsExample,
        eventsExample,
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
              name: 'content',
              type: 'string',
              defaultValue: "''",
              description: 'Text displayed inside the tooltip.',
            },
            {
              name: 'placement',
              type: "'top' | 'bottom' | 'left' | 'right' | 'auto'",
              defaultValue: "'top'",
              description: 'Preferred placement relative to the trigger.',
            },
            {
              name: 'triggerMode',
              type: "'hover' | 'focus' | 'click' | 'manual'",
              defaultValue: "'hover'",
              description: 'Interaction used to show and hide the tooltip.',
            },
            {
              name: 'showDelay',
              type: 'number',
              defaultValue: '300',
              description: 'Delay before the tooltip becomes visible, in milliseconds.',
            },
            {
              name: 'hideDelay',
              type: 'number',
              defaultValue: '100',
              description: 'Delay before the tooltip is hidden, in milliseconds.',
            },
            {
              name: 'showArrow',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Whether to display the directional arrow.',
            },
            {
              name: 'maxWidth',
              type: 'string',
              defaultValue: "'240px'",
              description: 'Maximum width of the tooltip panel.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents the tooltip from being displayed.',
            },
            {
              name: 'backgroundColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Optional custom background color.',
            },
            {
              name: 'textColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Optional custom text color.',
            },
            {
              name: 'borderColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Optional custom border color.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'visible',
              type: 'ModelSignal<boolean>',
              description: 'Two-way model controlling tooltip visibility.',
            },
            {
              name: 'SuvyomTooltipPlacement',
              type: 'type',
              description: 'Supported placements: top, bottom, left, right, and auto.',
            },
            {
              name: 'SuvyomTooltipTrigger',
              type: 'type',
              description: 'Supported trigger modes: hover, focus, click, and manual.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'opened',
              type: 'void',
              description: 'Emitted when the tooltip becomes visible.',
            },
            {
              name: 'closed',
              type: 'void',
              description: 'Emitted when the tooltip is closed.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'show()',
              type: '() => void',
              description: 'Requests the tooltip to become visible.',
            },
            {
              name: 'hide()',
              type: '() => void',
              description: 'Requests the tooltip to hide after its configured delay.',
            },
            {
              name: 'toggle()',
              type: '() => void',
              description: 'Toggles the tooltip visibility.',
            },
            {
              name: 'close()',
              type: '() => void',
              description: 'Closes the tooltip immediately.',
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
- Use a keyboard-focusable trigger element, such as a button or link.
- The tooltip panel uses \`role="tooltip"\`.
- The trigger receives \`aria-describedby\` while the tooltip is visible.
- Focus trigger mode supports keyboard users.
- Click-triggered tooltips close when clicking outside the trigger.
- Pressing Escape closes an open tooltip.
- Keep tooltip content concise and supplementary; do not place essential actions inside it.
- The component respects the user's reduced-motion preference.
      `,
    },
  ],
};
