
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display a hierarchy of nodes with expandable child nodes.',
  preview: {
    type: 'organization-chart',
    props: {
      value: [
        {
          key: 'ceo',
          label: 'CEO',
          children: [
            {
              key: 'cto',
              label: 'CTO',
              children: [
                { key: 'dev', label: 'Development' },
                { key: 'qa', label: 'Quality Assurance' },
              ],
            },
            {
              key: 'cfo',
              label: 'CFO',
              children: [
                { key: 'finance', label: 'Finance' },
                { key: 'accounts', label: 'Accounting' },
              ],
            },
          ],
        },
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
              code: `<suv-organization-chart
  [value]="organization"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `organization = [
  {
    key: 'ceo',
    label: 'CEO',
    children: [
      {
        key: 'cto',
        label: 'CTO',
        children: [
          { key: 'dev', label: 'Development' },
          { key: 'qa', label: 'Quality Assurance' }
        ]
      },
      {
        key: 'cfo',
        label: 'CFO',
        children: [
          { key: 'finance', label: 'Finance' },
          { key: 'accounts', label: 'Accounting' }
        ]
      }
    ]
  }
];`,
            },
          ],
        },
      ],
    },
  ],
};

const horizontalExample: DocExample = {
  id: 'horizontal',
  title: 'Horizontal Layout',
  description: 'Display parent nodes on the left and their children on the right.',
  preview: {
    type: 'organization-chart',
    props: {
      layout: 'horizontal',
      value: [
        {
          key: 'root',
          label: 'Company',
          children: [
            { key: 'engineering', label: 'Engineering' },
            { key: 'marketing', label: 'Marketing' },
            { key: 'operations', label: 'Operations' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Horizontal',
      codeGroups: [
        {
          id: 'horizontal-layout',
          label: 'Horizontal layout',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  layout="horizontal"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const selectionExample: DocExample = {
  id: 'selection',
  title: 'Multiple Selection',
  description: 'Allow users to select multiple nodes in the hierarchy.',
  preview: {
    type: 'organization-chart',
    props: {
      selectionMode: 'multiple',
      value: [
        {
          key: 'root',
          label: 'Management',
          children: [
            { key: 'sales', label: 'Sales' },
            { key: 'design', label: 'Design' },
            { key: 'engineering', label: 'Engineering' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Multiple',
      codeGroups: [
        {
          id: 'multiple-selection',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  selectionMode="multiple"
  [(selection)]="selectedNodes"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `selectedNodes = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const selectionDisabledExample: DocExample = {
  id: 'selection-disabled',
  title: 'Selection Disabled',
  description: 'Display the hierarchy without allowing node selection.',
  preview: {
    type: 'organization-chart',
    props: {
      selectionMode: 'none',
      value: [
        {
          key: 'root',
          label: 'Organization',
          children: [
            { key: 'team-a', label: 'Team A' },
            { key: 'team-b', label: 'Team B' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'None',
      codeGroups: [
        {
          id: 'selection-none',
          label: 'Disable selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  selectionMode="none"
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
  title: 'Without Connectors',
  description: 'Hide the connecting lines between nodes.',
  preview: {
    type: 'organization-chart',
    props: {
      connector: false,
      value: [
        {
          key: 'root',
          label: 'Director',
          children: [
            { key: 'one', label: 'Department One' },
            { key: 'two', label: 'Department Two' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'No connectors',
      codeGroups: [
        {
          id: 'no-connectors',
          label: 'Connector configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  [connector]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const nonCollapsibleExample: DocExample = {
  id: 'non-collapsible',
  title: 'Non-collapsible',
  description: 'Keep all child nodes visible.',
  preview: {
    type: 'organization-chart',
    props: {
      collapsible: false,
      value: [
        {
          key: 'root',
          label: 'Head Office',
          children: [
            { key: 'north', label: 'North Region' },
            { key: 'south', label: 'South Region' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Non-collapsible',
      codeGroups: [
        {
          id: 'non-collapsible',
          label: 'Disable collapsing',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  [collapsible]="false"
/>`,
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
  description: 'Disable interaction with the organization chart.',
  preview: {
    type: 'organization-chart',
    props: {
      disabled: true,
      value: [
        {
          key: 'root',
          label: 'Organization',
          children: [
            { key: 'one', label: 'Department One' },
            { key: 'two', label: 'Department Two' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const customTemplateExample: DocExample = {
  id: 'custom-template',
  title: 'Custom Node Template',
  description: 'Customize node content using an ng-template.',
  preview: {
    type: 'organization-chart',
    props: {
      customTemplate: true,
      value: [
        {
          key: 'root',
          label: 'CEO',
          data: { role: 'Chief Executive Officer' },
          children: [
            {
              key: 'one',
              label: 'Engineering',
              data: { role: 'Technology' },
            },
            {
              key: 'two',
              label: 'Design',
              data: { role: 'Creative' },
            },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom template',
      codeGroups: [
        {
          id: 'custom-template',
          label: 'Node template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-organization-chart
  [value]="organization"
>
  <ng-template
    #nodeContent
    let-node
    let-index="index"
    let-selected="selected"
    let-expanded="expanded"
  >
    <div class="custom-node">
      <strong>{{ node.label }}</strong>
      <span>{{ node.data?.role }}</span>
    </div>
  </ng-template>
</suv-organization-chart>`,
            },
          ],
        },
      ],
    },
  ],
};

export const ORGANIZATION_CHART_DOCS: DocPage = {
  title: 'Organization Chart',
  description: 'Display hierarchical data using an interactive organization chart.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomOrganizationChart } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        horizontalExample,
        selectionExample,
        selectionDisabledExample,
        connectorExample,
        nonCollapsibleExample,
        disabledExample,
        customTemplateExample,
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
              type: 'SuvyomOrganizationChartNode[]',
              description: 'The hierarchical node data displayed by the chart.',
              defaultValue: '[]',
            },
            {
              name: 'layout',
              type: "'vertical' | 'horizontal'",
              description: 'Controls the chart layout direction.',
              defaultValue: "'vertical'",
            },
            {
              name: 'selectionMode',
              type: "'single' | 'multiple' | 'none'",
              description: 'Controls how nodes can be selected.',
              defaultValue: "'single'",
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables chart interactions.',
              defaultValue: 'false',
            },
            {
              name: 'collapsible',
              type: 'boolean',
              description: 'Enables expanding and collapsing child nodes.',
              defaultValue: 'true',
            },
            {
              name: 'connector',
              type: 'boolean',
              description: 'Displays or hides connector lines.',
              defaultValue: 'true',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              description: 'Accessible label for the organization chart.',
              defaultValue: "'Organization chart'",
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'selection',
              type: 'SuvyomOrganizationChartNode[]',
              description: 'The selected nodes. Supports two-way binding.',
              defaultValue: '[]',
            },
            {
              name: 'collapsedKeys',
              type: 'string[]',
              description: 'Keys identifying nodes that are currently collapsed. Supports two-way binding.',
              defaultValue: '[]',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'onSelectionChange',
              type: 'SuvyomOrganizationChartNode[]',
              description: 'Emits when the selected nodes change.',
            },
            {
              name: 'onNodeSelect',
              type: 'SuvyomOrganizationChartNode',
              description: 'Emits when a node is selected.',
            },
            {
              name: 'onNodeUnselect',
              type: 'SuvyomOrganizationChartNode',
              description: 'Emits when a selected node is unselected.',
            },
            {
              name: 'onNodeExpand',
              type: 'SuvyomOrganizationChartNode',
              description: 'Emits when a node is expanded.',
            },
            {
              name: 'onNodeCollapse',
              type: 'SuvyomOrganizationChartNode',
              description: 'Emits when a node is collapsed.',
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
- Set ariaLabel to provide an accessible name for the chart.
- Node content is rendered using native buttons.
- Nodes expose their selected state through aria-selected.
- Expand and collapse controls expose aria-expanded.
- Expand and collapse buttons have descriptive accessible labels.
- Disabled charts and disabled nodes prevent interaction.
      `,
    },
  ],
};
