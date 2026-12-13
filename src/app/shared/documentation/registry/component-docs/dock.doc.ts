import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A simple application dock with icon-based navigation.',
  preview: {
    type: 'dock',
    props: {
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
        { id: 'profile', label: 'Profile', icon: 'user' },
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
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomDock, SuvyomDockItem } from 'suvyom';

export class Example {
  items: SuvyomDockItem[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'profile', label: 'Profile', icon: 'user' },
  ];
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock [items]="items" />`,
            },
          ],
        },
      ],
    },
  ],
};

const labelsExample: DocExample = {
  id: 'labels',
  title: 'With Labels',
  description: 'Display item labels below their icons.',
  preview: {
    type: 'dock',
    props: {
      showLabels: true,
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
        { id: 'profile', label: 'Profile', icon: 'user' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'labels',
          label: 'Show labels',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock
  [items]="items"
  [showLabels]="true"
/>`,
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
  description: 'Arrange dock items vertically.',
  preview: {
    type: 'dock',
    props: {
      orientation: 'vertical',
      position: 'left',
      showLabels: true,
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
        { id: 'profile', label: 'Profile', icon: 'user' },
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
          label: 'Vertical dock',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock
  [items]="items"
  orientation="vertical"
  position="left"
  [showLabels]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const positionsExample: DocExample = {
  id: 'positions',
  title: 'Dock Positions',
  description: 'Choose where the dock is positioned on the screen.',
  preview: {
    type: 'dock',
    props: {
      position: 'top',
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Top position',
      codeGroups: [
        {
          id: 'positions',
          label: 'Position options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock [items]="items" position="top" />

<!-- Other positions: bottom, left, right -->`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledItemsExample: DocExample = {
  id: 'disabled-items',
  title: 'Disabled Items',
  description: 'Disable individual items so they cannot be selected.',
  preview: {
    type: 'dock',
    props: {
      showLabels: true,
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        {
          id: 'settings',
          label: 'Settings',
          icon: 'settings',
          disabled: true,
        },
        { id: 'profile', label: 'Profile', icon: 'user' },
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
          label: 'Disable an item',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { id: 'home', label: 'Home', icon: 'house' },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    disabled: true,
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const activeItemExample: DocExample = {
  id: 'active-item',
  title: 'Active Item',
  description: 'Set the initially active item using the activeId model.',
  preview: {
    type: 'dock',
    props: {
      activeId: 'search',
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
        { id: 'profile', label: 'Profile', icon: 'user' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'active',
          label: 'Active item',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock
  [items]="items"
  [(activeId)]="activeItemId"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Handling Selection',
  description: 'Listen for item selection and run item-specific commands.',
  preview: {
    type: 'dock',
    props: {
      showLabels: true,
      items: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'events',
          label: 'Selection event',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomDockItem } from 'suvyom';

onItemSelect(item: SuvyomDockItem): void {
  console.log('Selected item:', item.id);
}

items = [
  {
    id: 'home',
    label: 'Home',
    icon: 'house',
    command: () => console.log('Home command'),
  },
];`,
            },
          ],
        },
        {
          id: 'event-binding',
          label: 'Listen to selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dock
  [items]="items"
  (itemSelect)="onItemSelect($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const DOCK_DOCS: DocPage = {
  title: 'Dock',
  description:
    'Dock is a compact navigation component that displays a group of icon-based actions in a fixed screen position.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomDock } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        labelsExample,
        verticalExample,
        positionsExample,
        disabledItemsExample,
        activeItemExample,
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
              name: 'items',
              type: 'SuvyomDockItem[]',
              defaultValue: '[]',
              description: 'The items displayed in the dock.',
            },
            {
              name: 'position',
              type: "'top' | 'bottom' | 'left' | 'right'",
              defaultValue: "'bottom'",
              description: 'The fixed screen position of the dock.',
            },
            {
              name: 'orientation',
              type: "'horizontal' | 'vertical'",
              defaultValue: "'horizontal'",
              description: 'The direction in which dock items are arranged.',
            },
            {
              name: 'showLabels',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Whether item labels are displayed.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'activeId',
              type: 'string | null',
              defaultValue: 'null',
              description: 'The ID of the currently active dock item.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'itemSelect',
              type: 'SuvyomDockItem',
              description:
                'Emitted when an enabled dock item is selected.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomDockItem',
              type: 'interface',
              description:
                'An item with id, label, icon, and optional disabled and command properties.',
            },
            {
              name: 'SuvyomDockPosition',
              type: "'top' | 'bottom' | 'left' | 'right'",
              description: 'Supported dock positions.',
            },
            {
              name: 'SuvyomDockOrientation',
              type: "'horizontal' | 'vertical'",
              description: 'Supported dock orientations.',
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
- The dock is rendered as a navigation landmark.
- Each item is a native button and supports keyboard focus and activation.
- Each button receives its accessible name from the item's \`label\`.
- The active item is identified with \`aria-current="page"\`.
- Disabled items use the native disabled button state.
- Keep labels meaningful, especially when \`showLabels\` is disabled.
      `,
    },
  ],
};
