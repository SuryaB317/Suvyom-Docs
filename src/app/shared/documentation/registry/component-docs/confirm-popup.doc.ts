
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Click the trigger to open the confirmation popup.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Are you sure you want to delete this item?',
      severity: 'warning',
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
              code: `<suv-confirm-popup
  message="Are you sure you want to delete this item?"
  severity="warning"
  (confirmed)="deleteItem()"
>
  <button type="button">Delete item</button>
</suv-confirm-popup>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `deleteItem(): void {
  console.log('Item deleted');
}`,
            },
          ],
        },
      ],
    },
  ],
};

const severityExample: DocExample = {
  id: 'severity',
  title: 'Severity',
  description: 'Use severity to communicate the nature of the action.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'This action cannot be undone.',
      severity: 'danger',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'severity-usage',
          label: 'Severity options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup
  message="This action cannot be undone."
  severity="danger"
>
  <button type="button">Delete permanently</button>
</suv-confirm-popup>

<suv-confirm-popup
  message="Your changes have been saved."
  severity="success"
>
  <button type="button">Show success popup</button>
</suv-confirm-popup>`,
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
  description: 'Choose where the popup appears relative to its trigger.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Continue with this action?',
      placement: 'top',
      align: 'center',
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
              code: `<suv-confirm-popup placement="top">
  <button type="button">Top</button>
</suv-confirm-popup>

<suv-confirm-popup placement="bottom">
  <button type="button">Bottom</button>
</suv-confirm-popup>

<suv-confirm-popup placement="left">
  <button type="button">Left</button>
</suv-confirm-popup>

<suv-confirm-popup placement="right">
  <button type="button">Right</button>
</suv-confirm-popup>

<suv-confirm-popup placement="auto">
  <button type="button">Automatic</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const alignmentExample: DocExample = {
  id: 'alignment',
  title: 'Alignment',
  description: 'For top and bottom placements, align the popup to the start, center, or end of the trigger.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Confirm this selection?',
      placement: 'bottom',
      align: 'end',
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
              code: `<suv-confirm-popup placement="bottom" align="start">
  <button type="button">Start aligned</button>
</suv-confirm-popup>

<suv-confirm-popup placement="bottom" align="center">
  <button type="button">Center aligned</button>
</suv-confirm-popup>

<suv-confirm-popup placement="bottom" align="end">
  <button type="button">End aligned</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const descriptionExample: DocExample = {
  id: 'description',
  title: 'Message and Description',
  description: 'Provide a short message and additional explanatory text.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Delete this project?',
      description: 'All associated files and settings will also be removed.',
      severity: 'danger',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'description-usage',
          label: 'Message and description',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup
  message="Delete this project?"
  description="All associated files and settings will also be removed."
  severity="danger"
>
  <button type="button">Delete project</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const actionsExample: DocExample = {
  id: 'actions',
  title: 'Action Buttons',
  description: 'Customize the confirm and cancel labels or hide the cancel action.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Submit your changes?',
      confirmLabel: 'Submit',
      cancelLabel: 'Keep editing',
      showCancel: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'actions-usage',
          label: 'Action button options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup
  message="Submit your changes?"
  confirmLabel="Submit"
  cancelLabel="Keep editing"
>
  <button type="button">Submit changes</button>
</suv-confirm-popup>

<suv-confirm-popup
  message="Continue?"
  confirmLabel="Continue"
  [showCancel]="false"
>
  <button type="button">Continue</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const behaviorExample: DocExample = {
  id: 'behavior',
  title: 'Popup Behavior',
  description: 'Configure dismissal behavior and whether confirmation closes the popup.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Confirm this action?',
      closeOnEscape: false,
      closeOnOutsideClick: false,
      closeOnConfirm: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'behavior-usage',
          label: 'Behavior options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup
  message="Confirm this action?"
  [closeOnEscape]="false"
  [closeOnOutsideClick]="false"
  [closeOnConfirm]="false"
>
  <button type="button">Open confirmation</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const statesExample: DocExample = {
  id: 'states',
  title: 'Loading and Disabled',
  description: 'Prevent confirmation while disabled or show a loading state during processing.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Processing your request...',
      loading: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'states-usage',
          label: 'Loading and disabled states',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup
  message="Processing your request..."
  [loading]="isSaving"
>
  <button type="button">Save changes</button>
</suv-confirm-popup>

<suv-confirm-popup
  message="This action is unavailable."
  [disabled]="isDisabled"
>
  <button type="button">Disabled trigger</button>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectedContentExample: DocExample = {
  id: 'projected-content',
  title: 'Projected Content',
  description: 'Add custom content inside the popup using the content projection selector.',
  preview: {
    type: 'confirm-popup',
    props: {
      message: 'Delete this account?',
      description: 'This action is permanent.',
      content: 'Please make sure you have backed up your data.',
      severity: 'danger',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'projected-content-usage',
          label: 'Custom popup content',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-confirm-popup message="Delete this account?">
  <button type="button">Delete account</button>

  <div suv-confirm-popup-content>
    <p>Please make sure you have backed up your data.</p>
  </div>
</suv-confirm-popup>`,
            },
          ],
        },
      ],
    },
  ],
};

export const CONFIRM_POPUP_DOCS: DocPage = {
  title: 'Confirm Popup',
  description:
    'A contextual confirmation popup anchored to a trigger element, with configurable placement, severity, actions, and dismissal behavior.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomConfirmPopup } from 'suvyom';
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
        placementExample,
        alignmentExample,
        descriptionExample,
        actionsExample,
        behaviorExample,
        statesExample,
        projectedContentExample,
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
            { name: 'message', type: 'string', defaultValue: 'Are you sure you want to proceed?', description: 'Main confirmation message.' },
            { name: 'description', type: 'string', defaultValue: "''", description: 'Optional supporting description displayed below the message.' },
            { name: 'severity', type: 'SuvyomConfirmPopupSeverity', defaultValue: "'warning'", description: 'Visual severity: primary, success, warning, or danger.' },
            { name: 'placement', type: 'SuvyomConfirmPopupPlacement', defaultValue: "'bottom'", description: 'Requested popup placement: top, bottom, left, right, or auto.' },
            { name: 'align', type: 'SuvyomConfirmPopupAlign', defaultValue: "'start'", description: 'Horizontal alignment for top and bottom placements: start, center, or end.' },
            { name: 'confirmLabel', type: 'string', defaultValue: "'Confirm'", description: 'Text displayed on the confirm button.' },
            { name: 'cancelLabel', type: 'string', defaultValue: "'Cancel'", description: 'Text displayed on the cancel button.' },
            { name: 'showIcon', type: 'boolean', defaultValue: 'true', description: 'Whether to display the severity icon.' },
            { name: 'showCancel', type: 'boolean', defaultValue: 'true', description: 'Whether to display the cancel button.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Prevents opening the popup and confirming an action.' },
            { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Displays a loading indicator and disables the action buttons.' },
            { name: 'closeOnEscape', type: 'boolean', defaultValue: 'true', description: 'Whether Escape closes the popup through the cancel behavior.' },
            { name: 'closeOnOutsideClick', type: 'boolean', defaultValue: 'true', description: 'Whether clicking outside the component closes the popup.' },
            { name: 'closeOnConfirm', type: 'boolean', defaultValue: 'true', description: 'Whether confirmation automatically closes the popup.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'open', type: 'boolean', defaultValue: 'false', description: 'Controls whether the confirmation popup is open. Supports two-way binding.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'confirmed', type: 'void', description: 'Emitted when the confirm action is activated.' },
            { name: 'cancelled', type: 'void', description: 'Emitted when the cancel action is activated or Escape invokes cancellation.' },
            { name: 'opened', type: 'void', description: 'Emitted when the popup opens.' },
            { name: 'closed', type: 'void', description: 'Emitted when the popup closes.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomConfirmPopupSeverity', type: "'primary' | 'success' | 'warning' | 'danger'", description: 'Severity styles supported by the popup.' },
            { name: 'SuvyomConfirmPopupPlacement', type: "'top' | 'bottom' | 'left' | 'right' | 'auto'", description: 'Popup placement options.' },
            { name: 'SuvyomConfirmPopupAlign', type: "'start' | 'center' | 'end'", description: 'Alignment options for top and bottom placements.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'toggle()', type: 'void', description: 'Toggles the popup open or closed.' },
            { name: 'show()', type: 'void', description: 'Opens the popup unless it is already open or disabled.' },
            { name: 'close()', type: 'void', description: 'Closes the popup.' },
            { name: 'confirm()', type: 'void', description: 'Emits confirmed and closes when closeOnConfirm is enabled.' },
            { name: 'cancel()', type: 'void', description: 'Emits cancelled and closes the popup.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The popup panel uses the \`alertdialog\` role to identify the confirmation interaction.
- The panel sets \`aria-modal="false"\` because it is a non-modal popup.
- The confirm and cancel actions are native buttons and support keyboard activation.
- Escape can invoke the cancel behavior when \`closeOnEscape\` is enabled.
- The popup can be dismissed by an outside click when \`closeOnOutsideClick\` is enabled.
- The severity icon is hidden from assistive technology because it is decorative.
- Respect the user's reduced-motion preference; the popup animation and loading spinner are disabled when reduced motion is requested.
`,
    },
  ],
};
