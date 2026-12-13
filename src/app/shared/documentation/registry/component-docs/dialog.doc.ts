
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Dialog',
  description: 'Open a dialog with a title, subtitle, and projected content.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Profile Details',
      subtitle: 'Manage your personal information.',
      content: 'Update your profile information here.',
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
              code: `<suv-dialog
  [(open)]="dialogOpen"
  title="Profile Details"
  subtitle="Manage your personal information."
>
  <p>Update your profile information here.</p>
</suv-dialog>

<button type="button" (click)="dialogOpen = true">
  Open Dialog
</button>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `dialogOpen = false;`,
            },
          ],
        },
      ],
    },
  ],
};

const positionsExample: DocExample = {
  id: 'positions',
  title: 'Dialog Positions',
  description: 'Position the dialog at any of nine viewport locations.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Positioned Dialog',
      position: 'top-right',
      content: 'This dialog is positioned at the top right.',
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
              code: `<suv-dialog position="top-left" [(open)]="open">
  <p>Top left dialog</p>
</suv-dialog>

<suv-dialog position="top-center" [(open)]="open">
  <p>Top center dialog</p>
</suv-dialog>

<suv-dialog position="top-right" [(open)]="open">
  <p>Top right dialog</p>
</suv-dialog>

<suv-dialog position="center-left" [(open)]="open">
  <p>Center left dialog</p>
</suv-dialog>

<suv-dialog position="center" [(open)]="open">
  <p>Centered dialog</p>
</suv-dialog>

<suv-dialog position="center-right" [(open)]="open">
  <p>Center right dialog</p>
</suv-dialog>

<suv-dialog position="bottom-left" [(open)]="open">
  <p>Bottom left dialog</p>
</suv-dialog>

<suv-dialog position="bottom-center" [(open)]="open">
  <p>Bottom center dialog</p>
</suv-dialog>

<suv-dialog position="bottom-right" [(open)]="open">
  <p>Bottom right dialog</p>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizingExample: DocExample = {
  id: 'sizing',
  title: 'Dialog Sizing',
  description: 'Configure width, height, and minimum and maximum dimensions.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Custom Dimensions',
      width: '520px',
      height: '320px',
      minWidth: '280px',
      maxWidth: '90vw',
      content: 'This dialog uses custom dimensions.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sizing-usage',
          label: 'Sizing options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dialog
  [(open)]="open"
  width="520px"
  height="320px"
  minWidth="280px"
  maxWidth="90vw"
  minHeight="200px"
  maxHeight="80vh"
>
  <p>Dialog content</p>
</suv-dialog>`,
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
  description: 'Choose whether the dialog backdrop blocks interaction outside the panel.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Non-modal Dialog',
      modal: false,
      content: 'The backdrop is transparent and does not block outside interaction.',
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
              code: `<suv-dialog [(open)]="modalOpen" [modal]="true">
  <p>Modal dialog</p>
</suv-dialog>

<suv-dialog [(open)]="nonModalOpen" [modal]="false">
  <p>Non-modal dialog</p>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

const draggableExample: DocExample = {
  id: 'draggable',
  title: 'Draggable Dialog',
  description: 'Enable dragging through the dialog header.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Draggable Dialog',
      draggable: true,
      content: 'Drag this dialog using its header.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'draggable-usage',
          label: 'Draggable option',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dialog
  [(open)]="open"
  title="Draggable Dialog"
  [draggable]="true"
>
  <p>Drag this dialog using its header.</p>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

const resizableExample: DocExample = {
  id: 'resizable',
  title: 'Resizable Dialog',
  description: 'Allow the user to resize the dialog panel.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Resizable Dialog',
      resizable: true,
      width: '420px',
      height: '260px',
      content: 'Resize this panel using its resize handle.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'resizable-usage',
          label: 'Resizable option',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dialog
  [(open)]="open"
  title="Resizable Dialog"
  [resizable]="true"
  width="420px"
  height="260px"
>
  <p>Resize this panel using its resize handle.</p>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

const headlessExample: DocExample = {
  id: 'headless',
  title: 'Headless Dialog',
  description: 'Use headless mode to provide the complete dialog content yourself.',
  preview: {
    type: 'dialog',
    props: {
      headless: true,
      headlessContent: 'Custom dialog layout with your own markup.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'headless-usage',
          label: 'Headless content',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-dialog [(open)]="open" [headless]="true">
  <div class="custom-dialog">
    <h2>Custom Dialog</h2>
    <p>Build your own header, content, and actions.</p>
    <button type="button" (click)="open = false">
      Close
    </button>
  </div>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectionExample: DocExample = {
  id: 'projection',
  title: 'Header and Footer Projection',
  description: 'Project custom header and footer content while retaining the default dialog structure.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Account Settings',
      subtitle: 'Customize your account.',
      header: 'Account settings',
      content: 'Manage your preferences and account details.',
      footer: 'Save your changes or cancel.',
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
              code: `<suv-dialog
  [(open)]="open"
  title="Account Settings"
  subtitle="Customize your account."
>
  <div suv-dialog-header>
    <span>Account settings</span>
  </div>

  <p>Manage your preferences and account details.</p>

  <div suv-dialog-footer>
    <button type="button">Cancel</button>
    <button type="button">Save</button>
  </div>
</suv-dialog>`,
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
  description: 'Control whether users can dismiss the dialog using Escape, the backdrop, or the close button.',
  preview: {
    type: 'dialog',
    props: {
      title: 'Dismissal Controlled',
      dismissible: false,
      closeOnEscape: false,
      closeOnBackdrop: false,
      showCloseButton: true,
      content: 'The close button is disabled and dismissal is prevented.',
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
              code: `<suv-dialog
  [(open)]="open"
  [dismissible]="false"
  [closeOnEscape]="false"
  [closeOnBackdrop]="false"
  [showCloseButton]="true"
>
  <p>This dialog cannot be dismissed by the user.</p>
</suv-dialog>`,
            },
          ],
        },
      ],
    },
  ],
};

export const DIALOG_DOCS: DocPage = {
  title: 'Dialog',
  description:
    'A flexible dialog component with modal and non-modal modes, configurable positioning and sizing, draggable and resizable panels, and custom content projection.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomDialog } from 'suvyom';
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
        draggableExample,
        resizableExample,
        headlessExample,
        projectionExample,
        dismissalExample,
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
            { name: 'title', type: 'string', defaultValue: "''", description: 'Dialog title displayed in the header.' },
            { name: 'subtitle', type: 'string', defaultValue: "''", description: 'Optional subtitle displayed below the title.' },
            { name: 'ariaLabel', type: 'string | null', defaultValue: 'null', description: 'Accessible label for the dialog panel. When provided, it takes precedence over aria-labelledby.' },
            { name: 'position', type: 'SuvyomDialogPosition', defaultValue: "'center'", description: 'Position of the dialog within the viewport.' },
            { name: 'width', type: 'string', defaultValue: "'600px'", description: 'Panel width.' },
            { name: 'height', type: 'string | null', defaultValue: 'null', description: 'Panel height.' },
            { name: 'minWidth', type: 'string', defaultValue: "'320px'", description: 'Minimum panel width.' },
            { name: 'maxWidth', type: 'string', defaultValue: "'calc(100vw - 2rem)'", description: 'Maximum panel width.' },
            { name: 'minHeight', type: 'string | null', defaultValue: 'null', description: 'Minimum panel height.' },
            { name: 'maxHeight', type: 'string', defaultValue: "'calc(100vh - 2rem)'", description: 'Maximum panel height.' },
            { name: 'modal', type: 'boolean', defaultValue: 'true', description: 'Enables the modal backdrop behavior.' },
            { name: 'headless', type: 'boolean', defaultValue: 'false', description: 'Projects all content directly without the default header, content, and footer layout.' },
            { name: 'draggable', type: 'boolean', defaultValue: 'false', description: 'Enables dragging the panel by its header.' },
            { name: 'resizable', type: 'boolean', defaultValue: 'false', description: 'Enables native panel resizing.' },
            { name: 'scrollable', type: 'boolean', defaultValue: 'true', description: 'Enables vertical scrolling for the content area.' },
            { name: 'dismissible', type: 'boolean', defaultValue: 'true', description: 'Allows the dialog to close through supported dismissal actions.' },
            { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Closes the dialog on Escape when dismissible.' },
            { name: 'closeOnBackdrop', type: 'boolean', defaultValue: 'true', description: 'Closes the dialog when the backdrop itself is clicked and dismissible is enabled.' },
            { name: 'showCloseButton', type: 'boolean', defaultValue: 'true', description: 'Displays the close button in the default header.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'open', type: 'boolean', defaultValue: 'false', description: 'Controls dialog visibility and supports two-way binding.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'opened', type: 'void', description: 'Emitted when the dialog opens.' },
            { name: 'closed', type: 'void', description: 'Emitted when the dialog closes.' },
            { name: 'visibleChange', type: 'boolean', description: 'Emitted with true when opened and false when closed.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomDialogPosition', type: "'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", description: 'Supported viewport positions.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'show()', type: 'void', description: 'Opens the dialog and resets its drag offset.' },
            { name: 'close()', type: 'void', description: 'Closes the dialog when dismissible is enabled.' },
            { name: 'onBackdropClick(event)', type: 'void', description: 'Handles clicks on the backdrop.' },
            { name: 'onHeaderPointerDown(event)', type: 'void', description: 'Starts dragging when draggable is enabled.' },
            { name: 'onPointerMove(event)', type: 'void', description: 'Updates the panel position while dragging.' },
            { name: 'onPointerUp()', type: 'void', description: 'Stops the drag interaction.' },
            { name: 'onDocumentKeydown(event)', type: 'void', description: 'Handles Escape dismissal.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The dialog panel uses the \`dialog\` role.
- Modal dialogs expose \`aria-modal="true"\`; non-modal dialogs omit the attribute.
- Use \`ariaLabel\` to provide an accessible name, or provide a \`title\` so the panel can reference its heading with \`aria-labelledby\`.
- The close button has the accessible name "Close dialog".
- Escape and backdrop dismissal can be configured and are only effective when \`dismissible\` is enabled.
- The close button is disabled when dismissal is not allowed.
- The component disables its opening animations when the user prefers reduced motion.
`,
    },
  ],
};
