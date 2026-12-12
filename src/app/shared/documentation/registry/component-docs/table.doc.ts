
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display tabular data by defining columns and providing row data.',
  preview: {
    type: 'table',
    props: {
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'email', header: 'Email' },
        { field: 'role', header: 'Role' },
      ],
      value: [
        { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
        { name: 'Jane Smith', email: 'jane@example.com', role: 'Editor' },
        { name: 'Robert Brown', email: 'robert@example.com', role: 'Viewer' },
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
              code: `columns = [
  { field: 'name', header: 'Name' },
  { field: 'email', header: 'Email' },
  { field: 'role', header: 'Role' },
];

users = [
  { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'Editor' },
  { name: 'Robert Brown', email: 'robert@example.com', role: 'Viewer' },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const stripedExample: DocExample = {
  id: 'striped',
  title: 'Striped Rows',
  description: 'Use alternating row backgrounds to improve readability.',
  preview: {
    type: 'table',
    props: {
      stripedRows: true,
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'department', header: 'Department' },
        { field: 'status', header: 'Status' },
      ],
      value: [
        { name: 'Alice', department: 'Engineering', status: 'Active' },
        { name: 'Bob', department: 'Design', status: 'Active' },
        { name: 'Charlie', department: 'Marketing', status: 'Inactive' },
        { name: 'Diana', department: 'Engineering', status: 'Active' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'striped-rows',
          label: 'Striped rows',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  [stripedRows]="true"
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
  description: 'Enable sorting and configure individual columns to be sortable or not.',
  preview: {
    type: 'table',
    props: {
      sortable: true,
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'age', header: 'Age' },
        { field: 'city', header: 'City', sortable: false },
      ],
      value: [
        { name: 'Alice', age: 28, city: 'Chennai' },
        { name: 'Bob', age: 35, city: 'Bengaluru' },
        { name: 'Charlie', age: 23, city: 'Mumbai' },
        { name: 'Diana', age: 31, city: 'Hyderabad' },
      ],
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
              fileName: 'example.ts',
              language: 'typescript',
              code: `columns = [
  { field: 'name', header: 'Name' },
  { field: 'age', header: 'Age' },
  { field: 'city', header: 'City', sortable: false },
];

onSort(event: SuvyomTableSortEvent): void {
  console.log('Sort field:', event.field);
  console.log('Sort order:', event.order);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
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

const filteringExample: DocExample = {
  id: 'filtering',
  title: 'Filtering',
  description: 'Enable global and individual column filters.',
  preview: {
    type: 'table',
    props: {
      filterable: true,
      globalFilterFields: ['name', 'email', 'department'],
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'email', header: 'Email' },
        { field: 'department', header: 'Department' },
      ],
      value: [
        { name: 'Alice', email: 'alice@example.com', department: 'Engineering' },
        { name: 'Bob', email: 'bob@example.com', department: 'Design' },
        { name: 'Charlie', email: 'charlie@example.com', department: 'Marketing' },
        { name: 'Diana', email: 'diana@example.com', department: 'Engineering' },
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
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  [filterable]="true"
  [globalFilterFields]="['name', 'email', 'department']"
  (onFilter)="onFilter()"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const paginationExample: DocExample = {
  id: 'pagination',
  title: 'Pagination',
  description: 'Enable pagination and configure the available page sizes.',
  preview: {
    type: 'table',
    props: {
      paginator: true,
      rows: 3,
      rowsPerPageOptions: [3, 5, 10],
      columns: [
        { field: 'id', header: 'ID' },
        { field: 'name', header: 'Name' },
        { field: 'role', header: 'Role' },
      ],
      value: [
        { id: 1, name: 'Alice', role: 'Admin' },
        { id: 2, name: 'Bob', role: 'Editor' },
        { id: 3, name: 'Charlie', role: 'Viewer' },
        { id: 4, name: 'Diana', role: 'Admin' },
        { id: 5, name: 'Edward', role: 'Editor' },
        { id: 6, name: 'Fiona', role: 'Viewer' },
        { id: 7, name: 'George', role: 'Admin' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'pagination',
          label: 'Pagination',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `first = 0;
rows = 10;

onPage(event: SuvyomTablePageEvent): void {
  console.log('First record:', event.first);
  console.log('Rows per page:', event.rows);
  console.log('Current page:', event.page);
  console.log('Total pages:', event.pageCount);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  [paginator]="true"
  [(first)]="first"
  [(rows)]="rows"
  [rowsPerPageOptions]="[5, 10, 20]"
  (onPage)="onPage($event)"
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
  description: 'Allow users to select one row at a time.',
  preview: {
    type: 'table',
    props: {
      selectionMode: 'single',
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'role', header: 'Role' },
      ],
      value: [
        { name: 'Alice', role: 'Admin' },
        { name: 'Bob', role: 'Editor' },
        { name: 'Charlie', role: 'Viewer' },
      ],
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
              fileName: 'example.ts',
              language: 'typescript',
              code: `selectedRows: unknown[] = [];

onSelectionChange(rows: unknown[]): void {
  this.selectedRows = rows;
  console.log('Selected rows:', rows);
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  selectionMode="single"
  [(selection)]="selectedRows"
  (onSelectionChange)="onSelectionChange($event)"
/>`,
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
  description: 'Allow users to select multiple rows using checkboxes.',
  preview: {
    type: 'table',
    props: {
      selectionMode: 'multiple',
      dataKey: 'id',
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'department', header: 'Department' },
      ],
      value: [
        { id: 1, name: 'Alice', department: 'Engineering' },
        { id: 2, name: 'Bob', department: 'Design' },
        { id: 3, name: 'Charlie', department: 'Marketing' },
        { id: 4, name: 'Diana', department: 'Engineering' },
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
              code: `selectedRows: unknown[] = [];

onSelectAll(rows: unknown[]): void {
  console.log('Selected current page:', rows);
}

onUnselectAll(): void {
  console.log('Cleared current page selection');
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  selectionMode="multiple"
  dataKey="id"
  [(selection)]="selectedRows"
  (onSelectAll)="onSelectAll($event)"
  (onUnselectAll)="onUnselectAll()"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const columnConfigurationExample: DocExample = {
  id: 'column-configuration',
  title: 'Column Configuration',
  description: 'Configure column widths, alignment, visibility and filtering individually.',
  preview: {
    type: 'table',
    props: {
      columns: [
        { field: 'id', header: 'ID', width: '70px', align: 'center' },
        { field: 'name', header: 'Name', minWidth: '140px' },
        { field: 'department', header: 'Department', hidden: true },
        { field: 'status', header: 'Status', sortable: false, filterable: false },
      ],
      value: [
        { id: 1, name: 'Alice', department: 'Engineering', status: 'Active' },
        { id: 2, name: 'Bob', department: 'Design', status: 'Inactive' },
        { id: 3, name: 'Charlie', department: 'Marketing', status: 'Active' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'column-configuration',
          label: 'Column configuration',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `columns = [
  { field: 'id', header: 'ID', width: '70px', align: 'center' },
  { field: 'name', header: 'Name', minWidth: '140px' },
  { field: 'department', header: 'Department', hidden: true },
  {
    field: 'status',
    header: 'Status',
    sortable: false,
    filterable: false,
  },
];`,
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
  description: 'Display a loading state while table data is being prepared.',
  preview: {
    type: 'table',
    props: {
      loading: true,
      loadingMessage: 'Loading records...',
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'role', header: 'Role' },
      ],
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
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  [loading]="loading"
  loadingMessage="Loading records..."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const emptyExample: DocExample = {
  id: 'empty',
  title: 'Empty State',
  description: 'Customize the message displayed when no records are available.',
  preview: {
    type: 'table',
    props: {
      emptyMessage: 'No users available',
      columns: [
        { field: 'name', header: 'Name' },
        { field: 'role', header: 'Role' },
      ],
      value: [],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'empty',
          label: 'Empty state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-table
  [columns]="columns"
  [value]="users"
  emptyMessage="No users available"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TABLE_DOCS: DocPage = {
  title: 'Table',
  description:
    'A flexible data table component with sorting, filtering, pagination, row selection and responsive layouts.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTable } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        stripedExample,
        sortingExample,
        filteringExample,
        paginationExample,
        singleSelectionExample,
        multipleSelectionExample,
        columnConfigurationExample,
        loadingExample,
        emptyExample,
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
            { name: 'value', type: 'unknown[]', defaultValue: '[]', description: 'The data records displayed in the table.' },
            { name: 'columns', type: 'SuvyomTableColumn[]', defaultValue: '[]', description: 'Column definitions used to render table headers and cell values.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables table interactions.' },
            { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Displays the loading state instead of the table.' },
            { name: 'stripedRows', type: 'boolean', defaultValue: 'false', description: 'Displays alternating row backgrounds.' },
            { name: 'showGridlines', type: 'boolean', defaultValue: 'true', description: 'Displays borders between table cells.' },
            { name: 'responsive', type: 'boolean', defaultValue: 'true', description: 'Applies the responsive table styling class.' },
            { name: 'emptyMessage', type: 'string', defaultValue: "'No records found'", description: 'Message displayed when there are no matching records.' },
            { name: 'loadingMessage', type: 'string', defaultValue: "'Loading...'", description: 'Message displayed during loading.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Data table'", description: 'Accessible label for the table.' },
            { name: 'sortable', type: 'boolean', defaultValue: 'true', description: 'Enables sorting for sortable columns.' },
            { name: 'filterable', type: 'boolean', defaultValue: 'false', description: 'Displays global and column filter controls.' },
            { name: 'globalFilterFields', type: 'string[]', defaultValue: '[]', description: 'Fields searched by the global filter. When empty, visible column fields are used.' },
            { name: 'paginator', type: 'boolean', defaultValue: 'false', description: 'Enables pagination.' },
            { name: 'rowsPerPageOptions', type: 'number[]', defaultValue: '[5, 10, 20, 50]', description: 'Available page-size options.' },
            { name: 'selectionMode', type: "'single' | 'multiple' | 'none'", defaultValue: "'none'", description: 'Controls row selection behavior.' },
            { name: 'dataKey', type: 'string | undefined', defaultValue: 'undefined', description: 'Property used to identify rows when comparing selection and tracking rows.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'first', type: 'number', defaultValue: '0', description: 'Zero-based index of the first record on the current page.' },
            { name: 'rows', type: 'number', defaultValue: '10', description: 'Number of records displayed per page.' },
            { name: 'selection', type: 'unknown[]', defaultValue: '[]', description: 'Currently selected rows.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'onSort', type: 'SuvyomTableSortEvent', description: 'Emits when a column is sorted.' },
            { name: 'onFilter', type: 'void', description: 'Emits when a filter is changed or cleared.' },
            { name: 'onPage', type: 'SuvyomTablePageEvent', description: 'Emits when the current page changes.' },
            { name: 'onRowSelect', type: 'SuvyomTableRowEvent', description: 'Emits when a row is selected.' },
            { name: 'onRowUnselect', type: 'SuvyomTableRowEvent', description: 'Emits when a row is unselected.' },
            { name: 'onSelectionChange', type: 'unknown[]', description: 'Emits the updated selection.' },
            { name: 'onSelectAll', type: 'unknown[]', description: 'Emits the rows selected by the select-all control on the current page.' },
            { name: 'onUnselectAll', type: 'void', description: 'Emits when the current page selection is cleared using the select-all control.' },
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
- Use descriptive column headers so users can understand each field.
- The global search and individual column filters expose accessible labels.
- The multiple-selection checkbox controls expose labels for selecting rows and the current page.
- Sorting state is communicated through the column header's \`aria-sort\` attribute.
- Use \`disabled\` when table interactions should not be available.
- Provide clear loading and empty-state messages to communicate table status.
`,
    },
  ],
};
