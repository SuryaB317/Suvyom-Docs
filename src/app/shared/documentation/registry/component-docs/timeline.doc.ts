import { DocExample, DocPage } from '../../models';

const sampleItems = [
  {
    id: '1',
    title: 'Order Placed',
    date: '10:00 AM',
    content: 'Your order has been received.',
  },
  {
    id: '2',
    title: 'Processing',
    date: '11:30 AM',
    content: 'Your order is being prepared.',
  },
  {
    id: '3',
    title: 'Shipped',
    date: '02:00 PM',
    content: 'Your order is on its way.',
  },
  {
    id: '4',
    title: 'Delivered',
    date: 'Tomorrow',
    content: 'Your order will be delivered.',
  },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Timeline',
  description: 'Display a sequence of events in a vertical timeline.',
  preview: {
    type: 'timeline',
    props: {
      value: sampleItems,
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
              code: `<suv-timeline [value]="events" />`,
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
              code: `import {
  SuvyomTimeline,
  SuvyomTimelineItem,
} from 'suvyom';

events: SuvyomTimelineItem[] = [
  {
    id: '1',
    title: 'Order Placed',
    date: '10:00 AM',
    content: 'Your order has been received.',
  },
  {
    id: '2',
    title: 'Processing',
    date: '11:30 AM',
    content: 'Your order is being prepared.',
  },
  {
    id: '3',
    title: 'Shipped',
    date: '02:00 PM',
    content: 'Your order is on its way.',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const alignmentExample: DocExample = {
  id: 'alignment',
  title: 'Timeline Alignment',
  description: 'Position the timeline on the left, right, or alternate the event content on both sides.',
  preview: {
    type: 'timeline',
    props: {
      align: 'alternate',
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Alternate',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  align="alternate"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const horizontalExample: DocExample = {
  id: 'horizontal',
  title: 'Horizontal Timeline',
  description: 'Arrange timeline events from left to right. The timeline can scroll horizontally when needed.',
  preview: {
    type: 'timeline',
    props: {
      orientation: 'horizontal',
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Horizontal',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  orientation="horizontal"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const oppositeExample: DocExample = {
  id: 'opposite',
  title: 'Opposite Content',
  description: 'Display each event date on the opposite side of its timeline marker.',
  preview: {
    type: 'timeline',
    props: {
      opposite: true,
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Opposite Dates',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  [opposite]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const connectorExample: DocExample = {
  id: 'connector',
  title: 'Connector Styles',
  description: 'Choose solid, dashed, dotted, or hidden connectors between timeline markers.',
  preview: {
    type: 'timeline',
    props: {
      connector: 'dashed',
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Dashed Connector',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  connector="dashed"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const markerExample: DocExample = {
  id: 'markers',
  title: 'Marker Sizes',
  description: 'Configure the size of timeline markers.',
  preview: {
    type: 'timeline',
    props: {
      markerSize: 'lg',
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Large Markers',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  markerSize="lg"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const markerVisibilityExample: DocExample = {
  id: 'marker-visibility',
  title: 'Hide Markers',
  description: 'Set showMarkers to false to hide the circular markers.',
  preview: {
    type: 'timeline',
    props: {
      showMarkers: false,
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Without Markers',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  [showMarkers]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const connectorVisibilityExample: DocExample = {
  id: 'connector-visibility',
  title: 'Hide Connectors',
  description: 'Set showConnector to false to remove the lines between events.',
  preview: {
    type: 'timeline',
    props: {
      showConnector: false,
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Without Connectors',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline
  [value]="events"
  [showConnector]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const customMarkerExample: DocExample = {
  id: 'custom-marker',
  title: 'Custom Marker Template',
  description: 'Provide marker content using the markerTemplate reference.',
  preview: {
    type: 'timeline',
    props: {
      customMarker: true,
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Marker',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline [value]="events">
  <ng-template #markerTemplate let-item let-index="index">
    <span class="custom-marker">
      {{ index + 1 }}
    </span>
  </ng-template>
</suv-timeline>`,
            },
          ],
        },
      ],
    },
  ],
};

const customContentExample: DocExample = {
  id: 'custom-content',
  title: 'Custom Content Template',
  description: 'Replace the default title, date, and description layout with your own event content.',
  preview: {
    type: 'timeline',
    props: {
      customContent: true,
      value: sampleItems,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Content',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-timeline [value]="events">
  <ng-template #contentTemplate let-item let-index="index">
    <div class="event-card">
      <strong>{{ item.title }}</strong>
      <p>{{ item.content }}</p>
      <small>Step {{ index + 1 }}</small>
    </div>
  </ng-template>
</suv-timeline>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Timeline',
  description: 'Apply disabled styling and prevent pointer interaction on the timeline.',
  preview: {
    type: 'timeline',
    props: {
      disabled: true,
      value: sampleItems,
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
              code: `<suv-timeline
  [value]="events"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TIMELINE_DOCS: DocPage = {
  title: 'Timeline',
  description:
    'A visual component for presenting chronological events with configurable orientation, alignment, markers, connectors, and custom templates.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTimeline } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        alignmentExample,
        horizontalExample,
        oppositeExample,
        connectorExample,
        markerExample,
        markerVisibilityExample,
        connectorVisibilityExample,
        customMarkerExample,
        customContentExample,
        disabledExample,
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
              name: 'value',
              type: 'SuvyomTimelineItem[]',
              defaultValue: '[]',
              description: 'The chronological events displayed in the timeline.',
            },
            {
              name: 'align',
              type: 'SuvyomTimelineAlign',
              defaultValue: 'left',
              description: 'Timeline alignment: left, right, or alternate.',
            },
            {
              name: 'orientation',
              type: 'SuvyomTimelineOrientation',
              defaultValue: 'vertical',
              description: 'Timeline direction: vertical or horizontal.',
            },
            {
              name: 'connector',
              type: 'SuvyomTimelineConnector',
              defaultValue: 'solid',
              description: 'Connector line style: solid, dashed, dotted, or none.',
            },
            {
              name: 'markerSize',
              type: "'sm' | 'md' | 'lg'",
              defaultValue: 'md',
              description: 'Size of the timeline markers.',
            },
            {
              name: 'opposite',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays event dates in the opposite content area.',
            },
            {
              name: 'showMarkers',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of timeline markers.',
            },
            {
              name: 'showConnector',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of connector lines.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Applies disabled styling and prevents pointer interaction.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: 'Timeline',
              description: 'Accessible label for the timeline list.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomTimelineItem',
              type: 'interface',
              description:
                'Event data containing optional id, title, date, content, icon, color, markerColor, styleClass, and data properties.',
            },
            {
              name: 'SuvyomTimelineAlign',
              type: 'type',
              description: 'Supported alignments: left, right, alternate.',
            },
            {
              name: 'SuvyomTimelineOrientation',
              type: 'type',
              description: 'Supported orientations: vertical, horizontal.',
            },
            {
              name: 'SuvyomTimelineConnector',
              type: 'type',
              description: 'Supported connectors: solid, dashed, dotted, none.',
            },
            {
              name: 'SuvyomTimelineTemplateContext',
              type: 'interface',
              description:
                'Template context exposing the current item as $implicit and its index.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'getItemKey(item, index)',
              type: '(item: SuvyomTimelineItem, index: number) => string | number',
              description: 'Returns the item id or falls back to its index.',
            },
            {
              name: 'getMarkerStyle(item)',
              type: '(item: SuvyomTimelineItem) => Record<string, string>',
              description: 'Returns marker styling based on markerColor or color.',
            },
            {
              name: 'getItemClass(item)',
              type: '(item: SuvyomTimelineItem) => string',
              description: 'Returns the custom CSS class configured on an item.',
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
- The timeline container uses \`role="list"\` and each event uses \`role="listitem"\`.
- Set \`ariaLabel\` to provide a meaningful accessible name.
- Ensure event titles and descriptions communicate the chronology without relying only on marker colors.
- If custom templates are used, preserve readable text and appropriate semantics in the projected content.
      `,
    },
  ],
};
