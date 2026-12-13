import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Toast',
  description: 'Display a notification using the Toast service.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'basic' },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<button type="button" (click)="showToast()">
  Show Toast
</button>

<suv-toast position="top-right" />`,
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
              code: `import { Component, inject } from '@angular/core';
import {
  SuvyomToast,
  SuvyomToastService,
} from 'suvyom';

@Component({
  standalone: true,
  imports: [SuvyomToast],
  templateUrl: './example.html',
})
export class ExampleComponent {
  private readonly toast = inject(SuvyomToastService);

  showToast(): void {
    this.toast.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Your changes have been saved.',
    });
  }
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
  title: 'Toast Severities',
  description: 'Display notifications with different severity levels.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'severity' },
  },
  variants: [
    {
      id: 'default',
      label: 'Severity Options',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `this.toast.addAll([
  {
    severity: 'success',
    summary: 'Success',
    detail: 'Operation completed successfully.',
  },
  {
    severity: 'info',
    summary: 'Information',
    detail: 'Here is some useful information.',
  },
  {
    severity: 'warn',
    summary: 'Warning',
    detail: 'Please review your changes.',
  },
  {
    severity: 'error',
    summary: 'Error',
    detail: 'Something went wrong.',
  },
  {
    severity: 'secondary',
    summary: 'Secondary',
    detail: 'A secondary notification.',
  },
  {
    severity: 'contrast',
    summary: 'Contrast',
    detail: 'A high-contrast notification.',
  },
]);`,
            },
          ],
        },
      ],
    },
  ],
};

const positionsExample: DocExample = {
  id: 'positions',
  title: 'Toast Positions',
  description: 'Choose where notifications appear on the screen.',
  preview: {
    type: 'toast',
    props: { position: 'bottom-right', action: 'position' },
  },
  variants: [
    {
      id: 'default',
      label: 'Position',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toast position="top-right" />

<!-- Supported positions:
  top-left
  top-center
  top-right
  bottom-left
  bottom-center
  bottom-right
  center
-->`,
            },
          ],
        },
      ],
    },
  ],
};

const stickyExample: DocExample = {
  id: 'sticky',
  title: 'Sticky Toast',
  description: 'Keep a notification visible until the user dismisses it.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'sticky' },
  },
  variants: [
    {
      id: 'default',
      label: 'Sticky',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `this.toast.add({
  severity: 'warn',
  summary: 'Attention required',
  detail: 'This notification stays visible until closed.',
  sticky: true,
});`,
            },
          ],
        },
      ],
    },
  ],
};

const lifetimeExample: DocExample = {
  id: 'lifetime',
  title: 'Custom Lifetime',
  description: 'Configure how long a notification remains visible.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'lifetime' },
  },
  variants: [
    {
      id: 'default',
      label: 'Lifetime',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `// Disappears after five seconds.
this.toast.add({
  severity: 'info',
  summary: 'Custom duration',
  detail: 'This notification stays visible for five seconds.',
  life: 5000,
});

// Zero or negative duration disables automatic dismissal.
this.toast.add({
  severity: 'info',
  summary: 'Manual dismissal',
  detail: 'Close this notification manually.',
  life: 0,
});`,
            },
          ],
        },
      ],
    },
  ],
};

const closableExample: DocExample = {
  id: 'closable',
  title: 'Non-closable Toast',
  description: 'Hide the close button while allowing the notification to disappear automatically.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'non-closable' },
  },
  variants: [
    {
      id: 'default',
      label: 'Non-closable',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `this.toast.add({
  severity: 'info',
  summary: 'Notification',
  detail: 'This notification has no close button.',
  closable: false,
  life: 5000,
});`,
            },
          ],
        },
      ],
    },
  ],
};

const customIconExample: DocExample = {
  id: 'custom-icon',
  title: 'Custom Icon',
  description: 'Override the default severity icon with a registered icon name.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'custom-icon' },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Icon',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `this.toast.add({
  severity: 'info',
  summary: 'Profile updated',
  detail: 'Your profile information is up to date.',
  icon: 'user',
});`,
            },
          ],
        },
      ],
    },
  ],
};

const keyedExample: DocExample = {
  id: 'keyed',
  title: 'Keyed Toasts',
  description: 'Use keys to isolate notifications in different toast hosts.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'keyed' },
  },
  variants: [
    {
      id: 'default',
      label: 'Keyed Notifications',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toast key="orders" />
<suv-toast key="profile" />`,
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
              code: `this.toast.add({
  key: 'orders',
  summary: 'Order updated',
  detail: 'Your order status has changed.',
});

this.toast.add({
  key: 'profile',
  summary: 'Profile updated',
  detail: 'Your profile was saved.',
});`,
            },
          ],
        },
      ],
    },
  ],
};

const serviceMethodsExample: DocExample = {
  id: 'service-methods',
  title: 'Toast Service Methods',
  description: 'Add, remove, and clear notifications through the service.',
  preview: {
    type: 'toast',
    props: { position: 'top-right', action: 'service-methods' },
  },
  variants: [
    {
      id: 'default',
      label: 'Service Methods',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `// Add one notification.
this.toast.add({
  summary: 'First notification',
  detail: 'Added through the service.',
});

// Add multiple notifications.
this.toast.addAll([
  { summary: 'Second notification' },
  { summary: 'Third notification' },
]);

// Remove a specific notification by its generated ID.
const message = this.toast.messages()[0];
if (message) {
  this.toast.remove(message.id);
}

// Clear all notifications.
this.toast.clear();

// Clear notifications belonging to a key.
this.toast.clear('orders');`,
            },
          ],
        },
      ],
    },
  ],
};

export const TOAST_DOCS: DocPage = {
  title: 'Toast',
  description:
    'A service-driven notification component for displaying temporary, sticky, and keyed messages in configurable screen positions.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import {
  SuvyomToast,
  SuvyomToastService,
} from 'suvyom';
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
        positionsExample,
        stickyExample,
        lifetimeExample,
        closableExample,
        customIconExample,
        keyedExample,
        serviceMethodsExample,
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
              type: 'SuvyomToastPosition',
              defaultValue: 'top-right',
              description: 'Screen position of the toast container.',
            },
            {
              name: 'life',
              type: 'number',
              defaultValue: '3000',
              description:
                'Default notification lifetime in milliseconds. A message-level life value overrides it.',
            },
            {
              name: 'key',
              type: 'string | null',
              defaultValue: 'null',
              description:
                'Filters messages displayed by this toast host. A keyed host displays messages matching its key; an unkeyed host displays messages without a key.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomToastPosition',
              type: 'type',
              description:
                'Supported positions: top-right, top-left, top-center, bottom-right, bottom-left, bottom-center, and center.',
            },
            {
              name: 'SuvyomToastOptions',
              type: 'interface',
              description:
                'Message options: severity, summary, detail, icon, life, sticky, closable, and key.',
            },
            {
              name: 'SuvyomToastMessage',
              type: 'interface',
              description: 'Toast options extended with a generated numeric id.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'add(message)',
              type: '(message: SuvyomToastOptions) => void',
              description: 'Adds one notification to the shared toast service.',
            },
            {
              name: 'addAll(messages)',
              type: '(messages: SuvyomToastOptions[]) => void',
              description: 'Adds multiple notifications.',
            },
            {
              name: 'remove(id)',
              type: '(id: number) => void',
              description: 'Removes a notification by its generated id.',
            },
            {
              name: 'clear(key?)',
              type: '(key?: string) => void',
              description:
                'Clears all notifications or only those belonging to the specified key.',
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
- The toast container uses \`aria-live="polite"\` and \`aria-relevant="additions"\`.
- Error and warning messages use \`role="alert"\`; other severities use \`role="status"\`.
- The close button has the accessible name \`Close notification\`.
- Avoid relying on severity color alone; provide a clear summary or detail.
- The component respects the user's reduced-motion preference.
      `,
    },
  ],
};
