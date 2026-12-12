
import { DocExample, DocPage } from '../../models';

const treeData = [
  {
    key: '1',
    data: { name: 'Engineering', size: '12 members', type: 'Department' },
    expanded: true,
    children: [
      {
        key: '1-1',
        data: { name: 'Frontend', size: '5 members', type: 'Team' },
        children: [
          {
            key: '1-1-1',
            data: { name: 'Angular Team', size: '3 members', type: 'Squad' },
          },
          {
            key: '1-1-2',
            data: { name: 'React Team', size: '2 members', type: 'Squad' },
          },
        ],
      },
      {
        key: '1-2',
        data: { name: 'Backend', size: '7 members', type: 'Team' },
      },
    ],
  },
  {
    key: '2',
    data: { name: 'Design', size: '4 members', type: 'Department' },
    children: [
      {
        key: '2-1',
        data: { name: 'Product Design', size: '4 members', type: 'Team' },
      },
    ],
  },
];

const columns = [
  { field: 'name', header: 'Name', sortable: true, minWidth: '220px' },
  { field: 'size', header: 'Members', sortable: true },
  { field: 'type', header: 'Type', sortable: true },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display hierarchical data in a table with expandable rows.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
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
              code: `import {
  SuvyomTreeTable,
  SuvyomTreeTableNode,
  SuvyomTreeTableColumn,
} from 'suvyom';

columns: SuvyomTreeTableColumn[] = [
  { field: 'name', header: 'Name', sortable: true },
  { field: 'size', header: 'Members', sortable: true },
  { field: 'type', header: 'Type', sortable: true },
];

nodes: SuvyomTreeTableNode[] = [
  {
    key: '1',
    data: {
      name: 'Engineering',
      size: '12 members',
      type: 'Department',
    },
    children: [
      {
        key: '1-1',
        data: {
          name: 'Frontend',
          size: '5 members',
          type: 'Team',
        },
      },
    ],
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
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
  description: 'Enable row checkboxes to select individual or all visible rows.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      selectionMode: 'multiple',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'selection',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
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

const singleSelectionExample: DocExample = {
  id: 'single-selection',
  title: 'Single Selection',
  description: 'Allow only one row to be selected at a time.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      selectionMode: 'single',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'single-selection',
          label: 'Single selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  selectionMode="single"
  [(selection)]="selectedNodes"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const sortingExample: DocExample = {
  id: 'sorting',
  title: 'Sorting',
  description: 'Sort root nodes and their children using sortable columns.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      sortable: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sorting',
          label: 'Sorting',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  [sortable]="true"
  (onSort)="onSort($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const appearanceExample: DocExample = {
  id: 'appearance',
  title: 'Table Appearance',
  description: 'Use striped rows and gridlines to distinguish table records.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      stripedRows: true,
      showGridlines: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'appearance',
          label: 'Appearance',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  [stripedRows]="true"
  [showGridlines]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const rootTogglerExample: DocExample = {
  id: 'root-toggler',
  title: 'Root Toggler',
  description: 'Control whether root-level nodes display an expand and collapse control.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      showRootToggler: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'root-toggler',
          label: 'Root toggler',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  [showRootToggler]="false"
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
  description: 'Display a loading indicator while tree table data is being prepared.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      loading: true,
      loadingMessage: 'Loading organizational data...',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'loading',
          label: 'Loading',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  [loading]="loading"
  loadingMessage="Loading organizational data..."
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
  description: 'Disable sorting, expansion, and row selection interactions.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      disabled: true,
      selectionMode: 'multiple',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  [disabled]="true"
  selectionMode="multiple"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Handling Events',
  description: 'Listen for sorting, selection, expansion, and collapse events.',
  preview: {
    type: 'tree-table',
    props: {
      value: treeData,
      columns,
      selectionMode: 'multiple',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'events',
          label: 'Event handling',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import {
  SuvyomTreeTableSortEvent,
  SuvyomTreeTableRowEvent,
  SuvyomTreeTableNode,
} from 'suvyom';

selectedNodes: SuvyomTreeTableNode[] = [];

onSort(event: SuvyomTreeTableSortEvent): void {
  console.log('Sorted field:', event.field);
  console.log('Sort order:', event.order);
}

onNodeExpand(event: SuvyomTreeTableRowEvent): void {
  console.log('Expanded node:', event.node);
  console.log('Visible row index:', event.index);
}

onNodeCollapse(event: SuvyomTreeTableRowEvent): void {
  console.log('Collapsed node:', event.node);
}

onSelectionChange(nodes: SuvyomTreeTableNode[]): void {
  this.selectedNodes = nodes;
  console.log('Selected nodes:', nodes);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-tree-table
  [value]="nodes"
  [columns]="columns"
  selectionMode="multiple"
  [(selection)]="selectedNodes"
  (onSort)="onSort($event)"
  (onNodeExpand)="onNodeExpand($event)"
  (onNodeCollapse)="onNodeCollapse($event)"
  (onSelectionChange)="onSelectionChange($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TREE_TABLE_DOCS: DocPage = {
  title: 'Tree Table',
  description:
    'A hierarchical data table for displaying nested records with expandable rows, sorting, and selection.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTreeTable } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        selectionExample,
        singleSelectionExample,
        sortingExample,
        appearanceExample,
        rootTogglerExample,
        loadingExample,
        disabledExample,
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
            { name: 'value', type: 'SuvyomTreeTableNode[]', defaultValue: '[]', description: 'Hierarchical row data.' },
            { name: 'columns', type: 'SuvyomTreeTableColumn[]', defaultValue: '[]', description: 'Column definitions for the table.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables table interactions.' },
            { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Displays the loading indicator.' },
            { name: 'stripedRows', type: 'boolean', defaultValue: 'false', description: 'Applies alternating row backgrounds.' },
            { name: 'showGridlines', type: 'boolean', defaultValue: 'true', description: 'Displays borders between table cells.' },
            { name: 'showRootToggler', type: 'boolean', defaultValue: 'true', description: 'Displays expand/collapse controls for root nodes.' },
            { name: 'selectionMode', type: "'single' | 'multiple' | 'none'", defaultValue: "'none'", description: 'Controls row selection behavior.' },
            { name: 'dataKey', type: 'string', defaultValue: "'key'", description: 'Property in node data used to identify nodes, falling back to node.key.' },
            { name: 'sortable', type: 'boolean', defaultValue: 'true', description: 'Enables column sorting.' },
            { name: 'emptyMessage', type: 'string', defaultValue: "'No records found'", description: 'Message displayed when there are no visible rows.' },
            { name: 'loadingMessage', type: 'string', defaultValue: "'Loading...'", description: 'Message displayed alongside the loading indicator.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Tree table'", description: 'Accessible label for the table.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'selection', type: 'SuvyomTreeTableNode[]', defaultValue: '[]', description: 'Currently selected nodes.' },
            { name: 'expandedKeys', type: 'Record<string, boolean>', defaultValue: '{}', description: 'Expanded state keyed by node identifier.' },
            { name: 'sortField', type: 'string | null', defaultValue: 'null', description: 'Currently sorted column field.' },
            { name: 'sortOrder', type: '1 | -1', defaultValue: '1', description: 'Sort direction: ascending (1) or descending (-1).' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'onSort', type: 'SuvyomTreeTableSortEvent', description: 'Emitted when a column is sorted.' },
            { name: 'onNodeExpand', type: 'SuvyomTreeTableRowEvent', description: 'Emitted when a node is expanded.' },
            { name: 'onNodeCollapse', type: 'SuvyomTreeTableRowEvent', description: 'Emitted when a node is collapsed.' },
            { name: 'onNodeSelect', type: 'SuvyomTreeTableRowEvent', description: 'Emitted when a node is selected.' },
            { name: 'onNodeUnselect', type: 'SuvyomTreeTableRowEvent', description: 'Emitted when a node is unselected.' },
            { name: 'onSelectionChange', type: 'SuvyomTreeTableNode[]', description: 'Emitted when the selection changes.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- Provide a meaningful \`ariaLabel\` to identify the table.
- Column headers use buttons for sorting and support keyboard activation.
- Expand and collapse controls expose their state through \`aria-expanded\`.
- Selection checkboxes have accessible labels.
- Disabled nodes cannot be selected, and disabled table state prevents interaction.
- Ensure text and focus indicators maintain sufficient contrast.
`,
    },
  ],
};
