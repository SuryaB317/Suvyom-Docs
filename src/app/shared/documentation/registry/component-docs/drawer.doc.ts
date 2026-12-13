import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Drawer',
  description: 'Open a drawer with a title, subtitle, and content.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Profile',
      subtitle: 'Manage your profile information.',
      content: 'Update your personal details and preferences.',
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
              code: `<suv-drawer
  [(open)]="drawerOpen"
  title="Profile"
  subtitle="Manage your profile information."
>
  <p>Update your personal details and preferences.</p>
</suv-drawer>

<button type="button" (click)="drawerOpen = true">
  Open Drawer
</button>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `drawerOpen = false;`,
            },
          ],
        },
      ],
    },
  ],
};

const positionsExample: DocExample = {
  id: 'positions',
  title: 'Drawer Positions',
  description: 'Display the drawer from the left, right, top, or bottom.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Navigation',
      position: 'left',
      content: 'Drawer content appears from the left side.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'positions-usage',
          label: 'Position options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-drawer position="left" [(open)]="leftOpen">
  <p>Left drawer</p>
</suv-drawer>

<suv-drawer position="right" [(open)]="rightOpen">
  <p>Right drawer</p>
</suv-drawer>

<suv-drawer position="top" [(open)]="topOpen">
  <p>Top drawer</p>
</suv-drawer>

<suv-drawer position="bottom" [(open)]="bottomOpen">
  <p>Bottom drawer</p>
</suv-drawer>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizingExample: DocExample = {
  id: 'sizing',
  title: 'Drawer Size',
  description: 'Configure the drawer width for side positions or height for top and bottom positions.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Custom Size',
      position: 'right',
      size: '520px',
      content: 'This drawer uses a custom size of 520px.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sizing-usage',
          label: 'Size configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-drawer
  position="right"
  size="520px"
  [(open)]="drawerOpen"
>
  <p>Wide side drawer</p>
</suv-drawer>

<suv-drawer
  position="bottom"
  size="320px"
  [(open)]="drawerOpen"
>
  <p>Tall bottom drawer</p>
</suv-drawer>`,
            },
          ],
        },
      ],
    },
  ],
};

const modalExample: DocExample = {
  id: 'modal',
  title: 'Modal and Non-modal',
  description: 'Choose whether the drawer displays a blocking backdrop.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Non-modal Drawer',
      modal: false,
      content: 'This drawer does not display a backdrop.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'modal-usage',
          label: 'Modal options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-drawer
  [(open)]="modalOpen"
  [modal]="true"
>
  <p>Modal drawer with backdrop.</p>
</suv-drawer>

<suv-drawer
  [(open)]="nonModalOpen"
  [modal]="false"
>
  <p>Non-modal drawer without backdrop.</p>
</suv-drawer>`,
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
  description: 'Configure Escape, backdrop, close button, and dismissible behavior.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Controlled Drawer',
      dismissible: false,
      closeOnEscape: false,
      closeOnBackdrop: false,
      content: 'This drawer cannot be dismissed through the standard close actions.',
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
              code: `<suv-drawer
  [(open)]="drawerOpen"
  [dismissible]="false"
  [closeOnEscape]="false"
  [closeOnBackdrop]="false"
  [showCloseButton]="true"
>
  <p>Dismissal is disabled.</p>
</suv-drawer>`,
            },
          ],
        },
      ],
    },
  ],
};

const headerFooterExample: DocExample = {
  id: 'header-footer',
  title: 'Custom Header and Footer',
  description: 'Project custom header and footer content into the drawer.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Account Settings',
      header: 'Custom header content',
      content: 'Configure your account preferences.',
      footer: 'Custom footer actions',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'header-footer-usage',
          label: 'Content projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-drawer
  [(open)]="drawerOpen"
  title="Account Settings"
>
  <div suv-drawer-header>
    <p>Additional header content</p>
  </div>

  <p>Configure your account preferences.</p>

  <div suv-drawer-footer>
    <button type="button">Cancel</button>
    <button type="button">Save</button>
  </div>
</suv-drawer>`,
            },
          ],
        },
      ],
    },
  ],
};

const closeButtonExample: DocExample = {
  id: 'close-button',
  title: 'Close Button',
  description: 'Show or hide the built-in close button.',
  preview: {
    type: 'drawer',
    props: {
      title: 'Drawer Without Close Button',
      showCloseButton: false,
      content: 'Close this drawer using Escape or the backdrop.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'close-button-usage',
          label: 'Close button option',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-drawer
  [(open)]="drawerOpen"
  title="Drawer"
  [showCloseButton]="false"
>
  <p>Drawer content</p>
</suv-drawer>`,
            },
          ],
        },
      ],
    },
  ],
};

export const DRAWER_DOCS: DocPage = {
  title: 'Drawer',
  description:
    'A flexible side or edge panel for navigation, forms, and contextual content, with modal and non-modal modes, configurable sizing, and focus management.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomDrawer } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        positionsExample,
        sizingExample,
        modalExample,
        dismissalExample,
        headerFooterExample,
        closeButtonExample,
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
              name: 'position',
              type: 'SuvyomDrawerPosition',
              defaultValue: "'right'",
              description: 'Edge from which the drawer appears: left, right, top, or bottom.',
            },
            {
              name: 'size',
              type: 'string',
              defaultValue: "'400px'",
              description: 'Drawer width for left/right positions or height for top/bottom positions.',
            },
            {
              name: 'title',
              type: 'string',
              defaultValue: "''",
              description: 'Drawer heading.',
            },
            {
              name: 'subtitle',
              type: 'string',
              defaultValue: "''",
              description: 'Optional text displayed below the title.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Drawer'",
              description: 'Accessible label used when no title is provided.',
            },
            {
              name: 'modal',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays a backdrop and enables modal behavior.',
            },
            {
              name: 'dismissible',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Allows the drawer to be closed through supported dismissal actions.',
            },
            {
              name: 'closeOnEscape',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Closes the drawer when Escape is pressed, if dismissible.',
            },
            {
              name: 'closeOnBackdrop',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Closes the drawer when the backdrop area is clicked, if dismissible.',
            },
            {
              name: 'showCloseButton',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays the built-in close button in the header.',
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
              description: 'Controls drawer visibility and supports two-way binding.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'close',
              type: 'void',
              description: 'Emitted when the drawer is closed through closeDrawer().',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomDrawerPosition',
              type: "'left' | 'right' | 'top' | 'bottom'",
              description: 'Supported drawer positions.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'closeDrawer()',
              type: 'void',
              description: 'Closes the drawer if dismissible and emits the close output.',
            },
            {
              name: 'onBackdropClick(event)',
              type: 'void',
              description: 'Handles clicks on the backdrop area.',
            },
            {
              name: 'onPanelKeydown(event)',
              type: 'void',
              description: 'Keeps keyboard focus inside the drawer when tabbing.',
            },
            {
              name: 'onEscapeKey(event)',
              type: 'void',
              description: 'Handles Escape key dismissal.',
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
- The drawer panel uses the \`dialog\` role.
- Modal drawers expose \`aria-modal="true"\`; non-modal drawers omit the attribute.
- The panel receives an accessible name from \`title\` or \`ariaLabel\`.
- When opened, the drawer moves focus to its first visible focusable element, or to the panel if none is available.
- Tab and Shift+Tab are handled to keep focus within the panel.
- When the drawer closes, focus is returned to the element that was active before it opened.
- The close button has the accessible name "Close drawer".
- Escape and backdrop dismissal respect \`closeOnEscape\`, \`closeOnBackdrop\`, and \`dismissible\`.
- Reduced-motion preferences are respected by shortening drawer and backdrop animations.
`,
    },
  ],
};
