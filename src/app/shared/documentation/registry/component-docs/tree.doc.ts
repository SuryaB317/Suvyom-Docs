
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display hierarchical data with expandable parent and child nodes.',
  preview: {
    type: 'tree',
    props: {
      value: [
        {
          key: '1',
          label: 'Documents',
          icon: 'folder',
          expanded: true,
          children: [
            { key: '1-1', label: 'Reports', icon: 'folder' },
            { key: '1-2', label: 'Invoices', icon: 'folder' },
          ],
        },
        {
          key: '2',
          label: 'Images',
          icon: 'folder',
          children: [
            { key: '2-1', label: 'Photos', icon: 'image' },
            { key: '2-2', label: 'Screenshots', icon: 'image' },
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
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomTreeNode } from 'suvyom';

nodes: SuvyomTreeNode[] = [
  {
    key: '1',
    label: 'Documents',
    expanded: true,
    children: [
      { key: '1-1', label: 'Reports' },
      { key: '1-2', label: 'Invoices' },
    ],
  },
  {
    key: '2',
    label: 'Images',
    children: [
      { key: '2-1', label: 'Photos' },
      { key: '2-2', label: 'Screenshots' },
    ],
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree [value]="nodes" />`,
            },
          ],
        },
      ],
    },
  ],
};

const multipleSelectionExample: DocExample = {
  id: 'multiple-selection',
  title: 'Multiple Selection',
  description: 'Allow users to select multiple nodes independently.',
  preview: {
    type: 'tree',
    props: {
      selectionMode: 'multiple',
      value: [
        {
          key: '1',
          label: 'Frontend',
          children: [
            { key: '1-1', label: 'Angular' },
            { key: '1-2', label: 'React' },
            { key: '1-3', label: 'Vue' },
          ],
        },
        {
          key: '2',
          label: 'Backend',
          children: [
            { key: '2-1', label: 'Node.js' },
            { key: '2-2', label: 'Java' },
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
          id: 'multiple-selection',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `selectedNodes: SuvyomTreeNode[] = [];

onSelectionChange(nodes: SuvyomTreeNode[]): void {
  this.selectedNodes = nodes;
  console.log('Selected nodes:', nodes);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  selectionMode="multiple"
  [(selection)]="selectedNodes"
  (onSelectionChange)="onSelectionChange($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const checkboxSelectionExample: DocExample = {
  id: 'checkbox-selection',
  title: 'Checkbox Selection',
  description: 'Select parent and child nodes using checkboxes with indeterminate states.',
  preview: {
    type: 'tree',
    props: {
      selectionMode: 'checkbox',
      value: [
        {
          key: '1',
          label: 'Development',
          children: [
            { key: '1-1', label: 'Frontend' },
            { key: '1-2', label: 'Backend' },
            { key: '1-3', label: 'Testing' },
          ],
        },
        {
          key: '2',
          label: 'Design',
          children: [
            { key: '2-1', label: 'UI Design' },
            { key: '2-2', label: 'UX Design' },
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
          id: 'checkbox-selection',
          label: 'Checkbox selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  selectionMode="checkbox"
  [(selection)]="selectedNodes"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const filteringExample: DocExample = {
  id: 'filtering',
  title: 'Filtering',
  description: 'Enable the built-in filter to search nodes by their labels.',
  preview: {
    type: 'tree',
    props: {
      filterable: true,
      filterPlaceholder: 'Search technologies...',
      value: [
        {
          key: '1',
          label: 'Frontend',
          children: [
            { key: '1-1', label: 'Angular' },
            { key: '1-2', label: 'React' },
            { key: '1-3', label: 'Vue' },
          ],
        },
        {
          key: '2',
          label: 'Backend',
          children: [
            { key: '2-1', label: 'Node.js' },
            { key: '2-2', label: 'Java' },
            { key: '2-3', label: 'Python' },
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
          id: 'filtering',
          label: 'Filtering',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `onFilter(value: string): void {
  console.log('Filter query:', value);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  [filterable]="true"
  filterPlaceholder="Search technologies..."
  (onFilter)="onFilter($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const nodeIconsExample: DocExample = {
  id: 'node-icons',
  title: 'Node Icons',
  description: 'Display icons alongside node labels.',
  preview: {
    type: 'tree',
    props: {
      showNodeIcons: true,
      value: [
        {
          key: '1',
          label: 'Project',
          icon: 'folder',
          expanded: true,
          children: [
            { key: '1-1', label: 'README.md', icon: 'file-text' },
            { key: '1-2', label: 'package.json', icon: 'file-code' },
            { key: '1-3', label: 'src', icon: 'folder' },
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
          id: 'node-icons',
          label: 'Node icons',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `nodes = [
  {
    key: '1',
    label: 'Project',
    icon: 'folder',
    children: [
      { key: '1-1', label: 'README.md', icon: 'file-text' },
      { key: '1-2', label: 'package.json', icon: 'file-code' },
    ],
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  [showNodeIcons]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledNodesExample: DocExample = {
  id: 'disabled-nodes',
  title: 'Disabled Nodes',
  description: 'Prevent interaction with individual nodes using the disabled property.',
  preview: {
    type: 'tree',
    props: {
      selectionMode: 'multiple',
      value: [
        {
          key: '1',
          label: 'Departments',
          expanded: true,
          children: [
            { key: '1-1', label: 'Engineering' },
            { key: '1-2', label: 'Finance', disabled: true },
            { key: '1-3', label: 'Marketing' },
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
          id: 'disabled-nodes',
          label: 'Disabled nodes',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `nodes = [
  {
    key: '1',
    label: 'Departments',
    children: [
      { key: '1-1', label: 'Engineering' },
      { key: '1-2', label: 'Finance', disabled: true },
      { key: '1-3', label: 'Marketing' },
    ],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const noIconsExample: DocExample = {
  id: 'no-icons',
  title: 'Without Node Icons',
  description: 'Hide node icons when a simpler tree presentation is preferred.',
  preview: {
    type: 'tree',
    props: {
      showNodeIcons: false,
      value: [
        {
          key: '1',
          label: 'Categories',
          expanded: true,
          children: [
            { key: '1-1', label: 'Category One' },
            { key: '1-2', label: 'Category Two' },
            { key: '1-3', label: 'Category Three' },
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
          id: 'no-icons',
          label: 'Without node icons',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  [showNodeIcons]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const loadingExample: DocExample = {
  id: 'loading',
  title: 'Loading State',
  description: 'Display a loading indicator while tree data is being loaded.',
  preview: {
    type: 'tree',
    props: {
      loading: true,
      loadingMessage: 'Loading tree nodes...',
      value: [],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'loading',
          label: 'Loading state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree
  [value]="nodes"
  [loading]="loading"
  loadingMessage="Loading tree nodes..."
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
  description: 'Use ng-template to customize how each node is displayed.',
  preview: {
    type: 'tree',
    props: {
      customTemplate: true,
      value: [
        {
          key: '1',
          label: 'Engineering',
          data: { count: 12 },
          expanded: true,
          children: [
            { key: '1-1', label: 'Frontend', data: { count: 5 } },
            { key: '1-2', label: 'Backend', data: { count: 7 } },
          ],
        },
        {
          key: '2',
          label: 'Design',
          data: { count: 4 },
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
          id: 'custom-template',
          label: 'Custom node template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree [value]="nodes">
  <ng-template #nodeTemplate let-node>
    <span>{{ node.label }}</span>
    <span>{{ node.data?.count }} members</span>
  </ng-template>
</suv-tree>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TREE_DOCS: DocPage = {
  title: 'Tree',
  description:
    'A hierarchical tree component for displaying nested data with expansion, selection, filtering and custom node templates.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTree } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        multipleSelectionExample,
        checkboxSelectionExample,
        filteringExample,
        nodeIconsExample,
        disabledNodesExample,
        noIconsExample,
        loadingExample,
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
            { name: 'value', type: 'SuvyomTreeNode[]', defaultValue: '[]', description: 'Hierarchical node data displayed by the tree.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables tree interactions.' },
            { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Displays the loading state.' },
            { name: 'selectionMode', type: "'single' | 'multiple' | 'checkbox' | 'none'", defaultValue: "'single'", description: 'Controls how nodes can be selected.' },
            { name: 'filterable', type: 'boolean', defaultValue: 'false', description: 'Displays the tree filter input.' },
            { name: 'filterPlaceholder', type: 'string', defaultValue: "'Search...'", description: 'Placeholder displayed in the filter input.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Tree'", description: 'Accessible label for the tree.' },
            { name: 'emptyMessage', type: 'string', defaultValue: "'No records found'", description: 'Message displayed when no nodes match.' },
            { name: 'loadingMessage', type: 'string', defaultValue: "'Loading...'", description: 'Message displayed while loading.' },
            { name: 'showNodeIcons', type: 'boolean', defaultValue: 'true', description: 'Controls whether node icons are displayed.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'selection', type: 'SuvyomTreeNode[]', defaultValue: '[]', description: 'Currently selected nodes.' },
            { name: 'expandedKeys', type: 'Record<string, boolean>', defaultValue: '{}', description: 'Expansion state keyed by node key or label.' },
            { name: 'filterValue', type: 'string', defaultValue: "''", description: 'Current filter query.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'onNodeSelect', type: 'SuvyomTreeNode', description: 'Emits when a node is selected.' },
            { name: 'onNodeUnselect', type: 'SuvyomTreeNode', description: 'Emits when a node is unselected.' },
            { name: 'onNodeExpand', type: 'SuvyomTreeNode', description: 'Emits when a node is expanded.' },
            { name: 'onNodeCollapse', type: 'SuvyomTreeNode', description: 'Emits when a node is collapsed.' },
            { name: 'onSelectionChange', type: 'SuvyomTreeNode[]', description: 'Emits the updated node selection.' },
            { name: 'onFilter', type: 'string', description: 'Emits when the filter query changes.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- Provide a meaningful \`ariaLabel\` to identify the tree.
- Tree nodes use tree and treeitem roles, with nested groups represented using the group role.
- Expansion state is exposed through \`aria-expanded\`.
- Selection state is exposed through \`aria-selected\` when selection is enabled.
- Disabled nodes expose \`aria-disabled\`.
- The filter input has an accessible label.
- Use descriptive node labels so users can understand the hierarchy.
- Ensure custom node templates retain meaningful text and accessible content.
`,
    },
  ],
};
