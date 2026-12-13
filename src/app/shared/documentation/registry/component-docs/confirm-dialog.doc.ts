
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A confirmation dialog with a title, message, and action buttons.',
  preview: {
    type: 'confirm-dialog',
    props: {
      title: 'Delete item?',
      message: 'Are you sure you want to delete this item?',
      confirmLabel: 'Delete',
      cancelLabel: 'Cancel',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'basic',
      label: 'Basic usage',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-button (click)="showConfirmation = true">
  Delete item
</suv-button>

<suv-confirm-dialog
  [(open)]="showConfirmation"
  title="Delete item?"
  message="Are you sure you want to delete this item?"
  confirmLabel="Delete"
  cancelLabel="Cancel"
  (confirmed)="deleteItem()"
/>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `import { SuvyomConfirmDialog } from 'suvyom';

showConfirmation = false;

deleteItem(): void {
  // Perform the deletion.
  this.showConfirmation = false;
}`,
        },
      ],
    }],
  }],
};

const severityExample: DocExample = {
  id: 'severity',
  title: 'Severity',
  description: 'Choose a severity style to communicate the intent of the confirmation.',
  preview: {
    type: 'confirm-dialog',
    props: {
      severity: 'danger',
      title: 'Delete account?',
      message: 'This action cannot be undone.',
      description: 'All associated data will be permanently removed.',
      confirmLabel: 'Delete account',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'severity',
      label: 'Severity variants',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog severity="primary" />

<suv-confirm-dialog severity="success" />

<suv-confirm-dialog severity="warning" />

<suv-confirm-dialog severity="danger" />`,
      }],
    }],
  }],
};

const iconExample: DocExample = {
  id: 'icon',
  title: 'With Icon',
  description: 'Display an optional icon alongside the confirmation message.',
  preview: {
    type: 'confirm-dialog',
    props: {
      severity: 'warning',
      title: 'Unsaved changes',
      message: 'You have unsaved changes.',
      description: 'Do you want to continue without saving?',
      icon: 'alert-triangle',
      confirmLabel: 'Continue',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'icon',
      label: 'Dialog icon',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  [icon]="'alert-triangle'"
  severity="warning"
  title="Unsaved changes"
  message="You have unsaved changes."
/>`,
      }],
    }],
  }],
};

const descriptionExample: DocExample = {
  id: 'description',
  title: 'Description',
  description: 'Add supporting information below the main confirmation message.',
  preview: {
    type: 'confirm-dialog',
    props: {
      title: 'Publish changes?',
      message: 'Your changes are ready to be published.',
      description: 'Once published, these changes will be visible to everyone.',
      confirmLabel: 'Publish',
      cancelLabel: 'Review again',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'description',
      label: 'Description',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  title="Publish changes?"
  message="Your changes are ready to be published."
  description="Once published, these changes will be visible to everyone."
  confirmLabel="Publish"
  cancelLabel="Review again"
/>`,
      }],
    }],
  }],
};

const positionsExample: DocExample = {
  id: 'positions',
  title: 'Positions',
  description: 'Position the dialog in different areas of the viewport.',
  preview: {
    type: 'confirm-dialog',
    props: {
      position: 'top-right',
      title: 'Notification',
      message: 'This dialog is positioned at the top right.',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'positions',
      label: 'Dialog positions',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog position="top-left" />

<suv-confirm-dialog position="top-center" />

<suv-confirm-dialog position="top-right" />

<suv-confirm-dialog position="center-left" />

<suv-confirm-dialog position="center" />

<suv-confirm-dialog position="center-right" />

<suv-confirm-dialog position="bottom-left" />

<suv-confirm-dialog position="bottom-center" />

<suv-confirm-dialog position="bottom-right" />`,
      }],
    }],
  }],
};

const dismissalExample: DocExample = {
  id: 'dismissal',
  title: 'Dismissal Options',
  description: 'Configure whether the dialog can be dismissed through the backdrop or Escape key.',
  preview: {
    type: 'confirm-dialog',
    props: {
      closeOnBackdrop: false,
      closeOnEscape: false,
      showCloseButton: true,
      title: 'Confirmation required',
      message: 'Use the available buttons to close this dialog.',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'dismissal',
      label: 'Dismissal options',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  [closeOnBackdrop]="false"
  [closeOnEscape]="false"
  [showCloseButton]="true"
/>`,
      }],
    }],
  }],
};

const actionButtonsExample: DocExample = {
  id: 'action-buttons',
  title: 'Action Buttons',
  description: 'Customize action labels and optionally hide the cancel button.',
  preview: {
    type: 'confirm-dialog',
    props: {
      title: 'Submit application?',
      message: 'Please confirm that you want to submit this application.',
      confirmLabel: 'Submit',
      cancelLabel: 'Keep editing',
      showCancel: false,
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'actions',
      label: 'Action buttons',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  confirmLabel="Submit"
  cancelLabel="Keep editing"
  [showCancel]="false"
/>`,
      }],
    }],
  }],
};

const loadingExample: DocExample = {
  id: 'loading',
  title: 'Loading and Disabled',
  description: 'Represent a pending confirmation operation or disable dialog interactions.',
  preview: {
    type: 'confirm-dialog',
    props: {
      loading: true,
      title: 'Saving changes',
      message: 'Please wait while your changes are being saved.',
      confirmLabel: 'Saving',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'loading',
      label: 'Loading and disabled',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  [loading]="isSaving"
  [disabled]="isDisabled"
/>`,
      }],
    }],
  }],
};

const headlessExample: DocExample = {
  id: 'headless',
  title: 'Headless Content',
  description: 'Replace the default dialog content with your own projected markup.',
  preview: {
    type: 'confirm-dialog',
    props: {
      headless: true,
      headlessTitle: 'Custom confirmation',
      headlessMessage: 'This content is supplied by the parent template.',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'headless',
      label: 'Custom content',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-confirm-dialog
  [(open)]="showConfirmation"
  [headless]="true"
  ariaLabel="Custom confirmation"
>
  <div class="custom-confirmation">
    <h2>Custom confirmation</h2>
    <p>Use your own layout and content here.</p>

    <button type="button" (click)="showConfirmation = false">
      Close
    </button>
  </div>
</suv-confirm-dialog>`,
      }],
    }],
  }],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Dialog Events',
  description: 'Listen for confirmation, cancellation, and close events.',
  preview: {
    type: 'confirm-dialog',
    props: {
      title: 'Continue?',
      message: 'Choose an action to see the dialog event behavior.',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'events',
      label: 'Event handling',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-confirm-dialog
  [(open)]="showConfirmation"
  (confirmed)="onConfirmed()"
  (cancelled)="onCancelled()"
  (closed)="onClosed()"
/>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `onConfirmed(): void {
  console.log('Confirmed');
  this.showConfirmation = false;
}

onCancelled(): void {
  console.log('Cancelled');
}

onClosed(): void {
  console.log('Dialog closed');
}`,
        },
      ],
    }],
  }],
};

export const CONFIRM_DIALOG_DOCS: DocPage = {
  title: 'Confirm Dialog',
  description:
    'A modal confirmation dialog for important user decisions, with configurable severity, positioning, dismissal behavior, and custom content.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomConfirmDialog } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        severityExample,
        iconExample,
        descriptionExample,
        positionsExample,
        dismissalExample,
        actionButtonsExample,
        loadingExample,
        headlessExample,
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
            { name: 'title', type: 'string', defaultValue: "'Confirm Action'", description: 'Title displayed in the dialog.' },
            { name: 'message', type: 'string', defaultValue: "'Are you sure you want to continue?'", description: 'Main confirmation message.' },
            { name: 'description', type: 'string', defaultValue: "''", description: 'Optional supporting description below the message.' },
            { name: 'headless', type: 'boolean', defaultValue: 'false', description: 'Replaces the default dialog content with projected content.' },
            { name: 'position', type: 'SuvyomConfirmDialogPosition', defaultValue: "'center'", description: 'Position of the dialog within the viewport.' },
            { name: 'severity', type: 'SuvyomConfirmDialogSeverity', defaultValue: "'primary'", description: 'Visual severity style: primary, success, warning, or danger.' },
            { name: 'icon', type: 'SuvyomIconName | null', defaultValue: 'null', description: 'Optional icon displayed beside the message.' },
            { name: 'confirmLabel', type: 'string', defaultValue: "'Confirm'", description: 'Label of the confirmation button.' },
            { name: 'cancelLabel', type: 'string', defaultValue: "'Cancel'", description: 'Label of the cancel button.' },
            { name: 'showCancel', type: 'boolean', defaultValue: 'true', description: 'Controls visibility of the cancel button.' },
            { name: 'showCloseButton', type: 'boolean', defaultValue: 'false', description: 'Controls visibility of the close button.' },
            { name: 'closeOnBackdrop', type: 'boolean', defaultValue: 'true', description: 'Allows cancellation when the backdrop is clicked.' },
            { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Allows cancellation when Escape is pressed.' },
            { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Indicates a pending operation and blocks confirmation and cancellation.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables dialog actions.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Confirmation dialog'", description: 'Accessible label for the alert dialog.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'open', type: 'boolean', defaultValue: 'false', description: 'Controls whether the dialog is visible.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'confirmed', type: 'void', description: 'Emits when the confirm action is activated. Does not automatically close the dialog.' },
            { name: 'cancelled', type: 'void', description: 'Emits when the dialog is cancelled.' },
            { name: 'closed', type: 'void', description: 'Emits when the dialog is closed through cancel or close actions.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomConfirmDialogSeverity', type: "'primary' | 'success' | 'warning' | 'danger'", description: 'Supported severity styles.' },
            { name: 'SuvyomConfirmDialogPosition', type: "'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", description: 'Supported dialog positions.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'confirm()', type: 'void', description: 'Emits the confirmed event unless disabled or loading.' },
            { name: 'cancel()', type: 'void', description: 'Closes the dialog and emits cancelled and closed.' },
            { name: 'close()', type: 'void', description: 'Closes the dialog and emits closed.' },
            { name: 'onBackdropClick(event)', type: 'void', description: 'Handles backdrop dismissal when enabled.' },
            { name: 'onEscape(event)', type: 'void', description: 'Handles Escape-key cancellation when enabled.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The dialog panel uses the \`alertdialog\` role.
- The dialog exposes \`aria-modal="true"\`.
- The accessible name is provided through \`ariaLabel\`.
- The default content associates the title and message using \`aria-labelledby\` and \`aria-describedby\`.
- The close button has an accessible label.
- Escape-key dismissal can be configured through \`closeOnEscape\`.
- Reduced-motion preferences are supported by the component styles.
      `,
    },
  ],
};
