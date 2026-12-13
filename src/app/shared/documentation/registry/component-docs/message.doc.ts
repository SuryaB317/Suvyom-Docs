import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Message',
  description: 'Display an informational message using the default severity.',
  preview: {
    type: 'message',
    props: {
      text: 'Your changes have been saved successfully.',
      severity: 'info',
    },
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
              code: `<suv-message
  text="Your changes have been saved successfully."
/>`,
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
              code: `import { SuvyomMessage } from 'suvyom';

@Component({
  standalone: true,
  imports: [SuvyomMessage],
  templateUrl: './example.html',
})
export class ExampleComponent {}`,
            },
          ],
        },
      ],
    },
  ],
};

const severityExample: DocExample = {
  id: 'severity',
  title: 'Message Severities',
  description: 'Choose a severity to communicate different types of feedback.',
  preview: {
    type: 'message',
    props: {
      messages: [
        {
          text: 'Operation completed successfully.',
          severity: 'success',
        },
        {
          text: 'Here is some additional information.',
          severity: 'info',
        },
        {
          text: 'Please review the entered information.',
          severity: 'warn',
        },
        {
          text: 'Something went wrong. Please try again.',
          severity: 'error',
        },
        {
          text: 'This is a secondary message.',
          severity: 'secondary',
        },
        {
          text: 'This is a high-contrast message.',
          severity: 'contrast',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Severity Options',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-message
  text="Operation completed successfully."
  severity="success"
/>

<suv-message
  text="Here is some additional information."
  severity="info"
/>

<suv-message
  text="Please review the entered information."
  severity="warn"
/>

<suv-message
  text="Something went wrong."
  severity="error"
/>

<suv-message
  text="This is a secondary message."
  severity="secondary"
/>

<suv-message
  text="This is a high-contrast message."
  severity="contrast"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const closableExample: DocExample = {
  id: 'closable',
  title: 'Closable Message',
  description: 'Enable the close button to allow users to dismiss a message.',
  preview: {
    type: 'message',
    props: {
      text: 'This message can be dismissed.',
      severity: 'success',
      closable: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Closable',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-message
  text="This message can be dismissed."
  severity="success"
  [closable]="true"
/>`,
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
  description: 'Override the default severity icon with another registered Suvyom icon.',
  preview: {
    type: 'message',
    props: {
      text: 'Your profile information is up to date.',
      severity: 'info',
      icon: 'user',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Icon',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-message
  text="Your profile information is up to date."
  severity="info"
  icon="user"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const closedEventExample: DocExample = {
  id: 'closed-event',
  title: 'Closed Event',
  description: 'Listen for the closed event when the user dismisses the message.',
  preview: {
    type: 'message',
    props: {
      text: 'Dismiss this message to trigger the event.',
      severity: 'warn',
      closable: true,
      showEventHint: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Closed Event',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-message
  text="Dismiss this message to trigger the event."
  severity="warn"
  [closable]="true"
  (closed)="onMessageClosed()"
/>`,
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
              code: `onMessageClosed(): void {
  console.log('Message dismissed');
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const MESSAGE_DOCS: DocPage = {
  title: 'Message',
  description:
    'An inline feedback component for displaying informational, success, warning, error, secondary, and high-contrast messages.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomMessage } from 'suvyom';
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
        closableExample,
        customIconExample,
        closedEventExample,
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
              name: 'text',
              type: 'string',
              defaultValue: "''",
              description: 'The message text displayed to the user.',
            },
            {
              name: 'severity',
              type: 'SuvyomMessageSeverity',
              defaultValue: 'info',
              description:
                'Visual and semantic message severity: success, info, warn, error, secondary, or contrast.',
            },
            {
              name: 'closable',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Whether to display the close button.',
            },
            {
              name: 'icon',
              type: 'SuvyomIconName | null',
              defaultValue: 'null',
              description:
                'Optional custom registered icon name. When provided, it overrides the default severity icon.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'closed',
              type: 'void',
              description: 'Emitted when the message is dismissed using its close button.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomMessageSeverity',
              type: 'type',
              description:
                'Supported values: success, info, warn, error, secondary, and contrast.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'close()',
              type: '() => void',
              description:
                'Hides the message and emits the closed event.',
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
- Error and warning messages use \`role="alert"\` so assistive technology can announce them assertively.
- Other severities use \`role="status"\` for status announcements.
- The close button has the accessible name \`Close message\`.
- The severity icon is supplementary to the message text.
- Keep the message text clear and descriptive so its meaning does not rely on color or icon alone.
      `,
    },
  ],
};
