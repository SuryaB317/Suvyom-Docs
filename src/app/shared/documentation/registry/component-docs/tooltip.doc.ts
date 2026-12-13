import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display helpful information when the user hovers over a trigger.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'basic',
      content: 'This is a helpful tooltip.',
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
              code: `<suv-tooltip content="This is a helpful tooltip.">
  <button type="button">Hover over me</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

const placementExample: DocExample = {
  id: 'placement',
  title: 'Placement',
  description: 'Choose where the tooltip appears relative to its trigger.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'placement',
      placement: 'bottom',
      content: 'This tooltip appears below the trigger.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'placement',
          label: 'Placement options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Tooltip on top"
  placement="top"
>
  <button type="button">Top</button>
</suv-tooltip>

<suv-tooltip
  content="Tooltip on bottom"
  placement="bottom"
>
  <button type="button">Bottom</button>
</suv-tooltip>

<suv-tooltip
  content="Tooltip on left"
  placement="left"
>
  <button type="button">Left</button>
</suv-tooltip>

<suv-tooltip
  content="Tooltip on right"
  placement="right"
>
  <button type="button">Right</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

const autoPlacementExample: DocExample = {
  id: 'auto-placement',
  title: 'Automatic placement',
  description: 'Let the component select a suitable placement based on available viewport space.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'auto-placement',
      placement: 'auto',
      content: 'The component chooses the available placement.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'auto-placement',
          label: 'Automatic placement',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Automatically positioned tooltip"
  placement="auto"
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

const focusExample: DocExample = {
  id: 'focus',
  title: 'Focus trigger',
  description: 'Show the tooltip when the trigger receives keyboard focus.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'focus',
      triggerMode: 'focus',
      content: 'This tooltip appears on focus.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'focus',
          label: 'Focus trigger',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="This tooltip appears on focus."
  triggerMode="focus"
>
  <button type="button">Focus this button</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

const clickExample: DocExample = {
  id: 'click',
  title: 'Click trigger',
  description: 'Toggle tooltip visibility when the trigger is clicked.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'click',
      triggerMode: 'click',
      content: 'Click the trigger again to close this tooltip.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'click',
          label: 'Click trigger',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Click the trigger again to close."
  triggerMode="click"
>
  <button type="button">Click me</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

const delayExample: DocExample = {
  id: 'delay',
  title: 'Show and hide delays',
  description: 'Configure how long the pointer must remain over the trigger before showing or hiding the tooltip.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'delay',
      showDelay: 800,
      hideDelay: 500,
      content: 'This tooltip has custom show and hide delays.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'delay',
          label: 'Delay configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Tooltip with custom delays"
  [showDelay]="800"
  [hideDelay]="500"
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

const noArrowExample: DocExample = {
  id: 'no-arrow',
  title: 'Without arrow',
  description: 'Hide the directional arrow displayed beside the tooltip.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'no-arrow',
      showArrow: false,
      content: 'This tooltip does not have an arrow.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'no-arrow',
          label: 'Hide arrow',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tooltip
  content="Tooltip without an arrow"
  [showArrow]="false"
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

const maxWidthExample: DocExample = {
  id: 'max-width',
  title: 'Maximum width',
  description: 'Control the maximum width of the tooltip content.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'max-width',
      maxWidth: '150px',
      content: 'This tooltip has a smaller maximum width so that longer content wraps onto multiple lines.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'max-width',
          label: 'Maximum width',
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

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled',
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
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled tooltip',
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

const manualExample: DocExample = {
  id: 'manual',
  title: 'Manual visibility',
  description: 'Control tooltip visibility programmatically through its visible model.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'manual',
      triggerMode: 'manual',
      content: 'This tooltip is controlled externally.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'manual',
          label: 'Manual visibility',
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

const customColorsExample: DocExample = {
  id: 'custom-colors',
  title: 'Custom colors',
  description: 'Customize the tooltip background, text, and border colors.',
  preview: {
    type: 'tooltip',
    props: {
      action: 'custom-colors',
      backgroundColor: '#312e81',
      textColor: '#ffffff',
      borderColor: '#6366f1',
      content: 'A tooltip with custom colors.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-colors',
          label: 'Custom colors',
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
  <button type="button">Hover over me</button>
</suv-tooltip>`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Events',
  description: 'Listen for the opened and closed events emitted by the tooltip.',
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
      label: 'Default',
      codeGroups: [
        {
          id: 'events',
          label: 'Tooltip events',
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
        basicExample,
        placementExample,
        autoPlacementExample,
        focusExample,
        clickExample,
        delayExample,
        noArrowExample,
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
