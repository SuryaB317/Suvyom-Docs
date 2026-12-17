import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Open a command menu and search through available commands.',
  preview: {
    type: 'command-menu',
    props: {
      commands: [
        { id: 'new-file', label: 'New File', group: 'File', shortcut: 'Ctrl + N' },
        { id: 'open-file', label: 'Open File', group: 'File', shortcut: 'Ctrl + O' },
        { id: 'save-file', label: 'Save File', group: 'File', shortcut: 'Ctrl + S' },
        { id: 'copy', label: 'Copy', group: 'Edit', shortcut: 'Ctrl + C' },
        { id: 'paste', label: 'Paste', group: 'Edit', shortcut: 'Ctrl + V' },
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
              code: `<suv-command-menu
  [(visible)]="commandMenuVisible"
  [commands]="commands"
  (itemSelect)="onCommandSelect($event)"
/>

<button type="button" (click)="commandMenuVisible = true">
  Open command menu
</button>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import {
  SuvyomCommand,
  SuvyomCommandMenu,
} from 'suvyom';

commandMenuVisible = false;

commands: SuvyomCommand[] = [
  { id: 'new-file', label: 'New File', group: 'File' },
  { id: 'open-file', label: 'Open File', group: 'File' },
  { id: 'save-file', label: 'Save File', group: 'File' },
  { id: 'copy', label: 'Copy', group: 'Edit' },
];

onCommandSelect(command: SuvyomCommand): void {
  console.log('Selected command:', command);
}`,
            },
          ],
        },
      ],
    },
  ],
};

const groupedCommandsExample: DocExample = {
  id: 'grouped-commands',
  title: 'Grouped Commands',
  description: 'Organize commands into groups using the group property.',
  preview: {
    type: 'command-menu',
    props: {
      commands: [
        { id: 'dashboard', label: 'Dashboard', group: 'Navigation' },
        { id: 'projects', label: 'Projects', group: 'Navigation' },
        { id: 'settings', label: 'Settings', group: 'Navigation' },
        { id: 'new-project', label: 'New Project', group: 'Actions' },
        { id: 'invite', label: 'Invite Member', group: 'Actions' },
      ],
    },
  },
  variants: [
    {
      id: 'groups',
      label: 'Groups',
      codeGroups: [
        {
          id: 'grouped-commands',
          label: 'Grouped commands',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `commands: SuvyomCommand[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'Navigation' },
  { id: 'projects', label: 'Projects', group: 'Navigation' },
  { id: 'settings', label: 'Settings', group: 'Navigation' },
  { id: 'new-project', label: 'New Project', group: 'Actions' },
  { id: 'invite', label: 'Invite Member', group: 'Actions' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const searchableKeywordsExample: DocExample = {
  id: 'searchable-keywords',
  title: 'Searchable Keywords',
  description: 'Add keywords to make commands discoverable through search.',
  preview: {
    type: 'command-menu',
    props: {
      commands: [
        {
          id: 'profile',
          label: 'My Profile',
          group: 'Account',
          keywords: ['user', 'account', 'personal'],
        },
        {
          id: 'security',
          label: 'Security Settings',
          group: 'Account',
          keywords: ['password', 'privacy', 'authentication'],
        },
        {
          id: 'help',
          label: 'Help Center',
          group: 'Support',
          keywords: ['docs', 'support', 'guide'],
        },
      ],
    },
  },
  variants: [
    {
      id: 'keywords',
      label: 'Keywords',
      codeGroups: [
        {
          id: 'searchable-keywords',
          label: 'Searchable keywords',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `commands: SuvyomCommand[] = [
  {
    id: 'profile',
    label: 'My Profile',
    group: 'Account',
    keywords: ['user', 'account', 'personal'],
  },
  {
    id: 'security',
    label: 'Security Settings',
    group: 'Account',
    keywords: ['password', 'privacy', 'authentication'],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const commandIconsExample: DocExample = {
  id: 'command-icons',
  title: 'Command Icons',
  description: 'Display an icon alongside a command label.',
  preview: {
    type: 'command-menu',
    props: {
      commands: [
        { id: 'create', label: 'Create New', icon: 'plus', group: 'Actions' },
        { id: 'search', label: 'Search', icon: 'search', group: 'Actions' },
        { id: 'settings', label: 'Settings', icon: 'settings', group: 'Preferences' },
      ],
    },
  },
  variants: [
    {
      id: 'icons',
      label: 'Icons',
      codeGroups: [
        {
          id: 'command-icons',
          label: 'Command icons',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `commands: SuvyomCommand[] = [
  { id: 'create', label: 'Create New', icon: 'plus' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledCommandsExample: DocExample = {
  id: 'disabled-commands',
  title: 'Disabled Commands',
  description: 'Disable individual commands so they cannot be selected.',
  preview: {
    type: 'command-menu',
    props: {
      commands: [
        { id: 'available', label: 'Available Command', group: 'Commands' },
        { id: 'unavailable', label: 'Unavailable Command', group: 'Commands', disabled: true },
      ],
    },
  },
  variants: [
    {
      id: 'disabled',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled-commands',
          label: 'Disabled commands',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `commands: SuvyomCommand[] = [
  { id: 'available', label: 'Available Command' },
  {
    id: 'unavailable',
    label: 'Unavailable Command',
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

const customShortcutExample: DocExample = {
  id: 'custom-shortcut',
  title: 'Custom Global Shortcut',
  description: 'Configure the keyboard shortcut that opens the command menu.',
  preview: {
    type: 'command-menu',
    props: {
      shortcut: 'k',
      commands: [
        { id: 'search', label: 'Search', group: 'Actions' },
        { id: 'settings', label: 'Settings', group: 'Actions' },
      ],
    },
  },
  variants: [
    {
      id: 'shortcut',
      label: 'Shortcut',
      codeGroups: [
        {
          id: 'custom-shortcut',
          label: 'Custom shortcut',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-command-menu
  [(visible)]="commandMenuVisible"
  [commands]="commands"
  shortcut="k"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const basicContextMenuExample: DocExample = {
  id: 'basic-context-menu',
  title: 'Basic Context Menu',
  description: 'Right-click an element to open its context menu.',
  preview: {
    type: 'context-menu',
    props: {
      ariaLabel: 'Context menu',
      items: [
        {
          label: 'Edit',
          icon: 'pencil',
          command: () => console.log('Edit selected'),
        },
        {
          label: 'Delete',
          icon: 'trash-2',
          command: () => console.log('Delete selected'),
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Basic',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-context-menu [items]="contextMenuItems">
  <div class="context-menu-demo">
    Right-click here to open the context menu
  </div>
</suv-context-menu>`,
            },
          ],
        },
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomContextMenu } from 'suvyom';

contextMenuItems = [
  {
    label: 'Edit',
    icon: 'pencil',
    command: () => console.log('Edit selected'),
  },
  {
    label: 'Delete',
    icon: 'trash',
    command: () => console.log('Delete selected'),
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};


const customPlaceholderExample: DocExample = {
  id: 'custom-placeholder',
  title: 'Custom Search Placeholder',
  description: 'Set a custom placeholder for the command search input.',
  preview: {
    type: 'command-menu',
    props: {
      placeholder: 'Search pages and actions...',
      commands: [
        { id: 'home', label: 'Home', group: 'Pages' },
        { id: 'reports', label: 'Reports', group: 'Pages' },
      ],
    },
  },
  variants: [
    {
      id: 'placeholder',
      label: 'Placeholder',
      codeGroups: [
        {
          id: 'custom-placeholder',
          label: 'Custom placeholder',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-command-menu
  [(visible)]="commandMenuVisible"
  [commands]="commands"
  placeholder="Search pages and actions..."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const COMMAND_MENU_DOCS: DocPage = {
  title: 'Command Menu',
  description:
    'Command Menu provides a searchable, keyboard-accessible interface for discovering and executing application commands.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomCommandMenu } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        groupedCommandsExample,
        searchableKeywordsExample,
        commandIconsExample,
        disabledCommandsExample,
        customShortcutExample,
        customPlaceholderExample,
        basicContextMenuExample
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
              name: 'commands',
              type: 'SuvyomCommand[]',
              defaultValue: '[]',
              description: 'Commands displayed in the menu.',
            },
            {
              name: 'shortcut',
              type: 'string',
              defaultValue: "'l'",
              description:
                'Keyboard key used with Ctrl or Cmd to open the command menu.',
            },
            {
              name: 'placeholder',
              type: 'string',
              defaultValue: "'Search commands...'",
              description: 'Placeholder text shown in the search input.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'visible',
              type: 'boolean',
              defaultValue: 'false',
              description:
                'Controls whether the command menu is open. Supports two-way binding.',
            },
            {
              name: 'SuvyomCommand',
              type: 'interface',
              description:
                'Command model with id, label, optional icon, group, keywords, shortcut, disabled flag, and command callback.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'itemSelect',
              type: 'SuvyomCommand',
              description:
                'Emits the selected command when an enabled command is executed.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'open',
              type: '() => void',
              description: 'Clears the search and opens the command menu.',
            },
            {
              name: 'close',
              type: '() => void',
              description: 'Closes the command menu.',
            },
            {
              name: 'executeCommand',
              type: '(id: string) => void',
              description:
                'Executes the matching enabled command, emits itemSelect, and closes the menu.',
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
- The search input has the accessible name \`Search commands\`.
- Use the Arrow Up and Arrow Down keys to move through filtered commands.
- Press Enter to execute the active enabled command.
- Press Escape to close the dialog.
- Disabled commands cannot be executed.
- The menu uses the dialog component for its open, dismissible and Escape-key behavior.
      `,
    },
  ],
};
