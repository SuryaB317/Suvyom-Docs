
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'A paginator with page navigation, rows-per-page selection, and a typed page-change event handler.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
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
              code: `<suv-paginator
  [totalRecords]="100"
  [(first)]="first"
  [(rows)]="rows"
  (onPageChange)="onPageChange($event)"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomPageEvent } from 'suvyom';

first = 0;
rows = 10;

onPageChange(event: SuvyomPageEvent): void {
  console.log('First record:', event.first);
  console.log('Rows per page:', event.rows);
  console.log('Current page:', event.page);
  console.log('Total pages:', event.pageCount);
}`,
            },
          ],
        },
      ],
    },
  ],
};

const customReportExample: DocExample = {
  id: 'custom-report',
  title: 'Custom Page Report',
  description:
    'Customize the current-page report using supported placeholders.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
      currentPageReportTemplate: 'Page {currentPage} of {totalPages}',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-report-usage',
          label: 'Custom report',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="100"
  currentPageReportTemplate="Page {currentPage} of {totalPages}"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const rowsOptionsExample: DocExample = {
  id: 'rows-options',
  title: 'Rows Per Page Options',
  description:
    'Provide custom options for the number of records displayed per page.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 120,
      rows: 20,
      rowsPerPageOptions: [10, 20, 30, 50],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'rows-options-usage',
          label: 'Rows options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="120"
  [rowsPerPageOptions]="[10, 20, 30, 50]"
  [(rows)]="rows"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `rows = 20;`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutPageLinksExample: DocExample = {
  id: 'without-page-links',
  title: 'Without Page Links',
  description:
    'Hide individual page-number buttons while retaining previous and next navigation.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
      showPageLinks: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'without-page-links-usage',
          label: 'Hide page links',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="100"
  [showPageLinks]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutFirstLastExample: DocExample = {
  id: 'without-first-last',
  title: 'Without First and Last Buttons',
  description:
    'Show only previous, next, and page-number navigation.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
      showFirstLastIcon: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'without-first-last-usage',
          label: 'Hide first and last',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="100"
  [showFirstLastIcon]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const minimalExample: DocExample = {
  id: 'minimal',
  title: 'Minimal Paginator',
  description:
    'Hide the rows-per-page selector and current-page report for a compact layout.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
      showRowsPerPage: false,
      showCurrentPageReport: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'minimal-usage',
          label: 'Minimal configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="100"
  [showRowsPerPage]="false"
  [showCurrentPageReport]="false"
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
  description: 'Disable all pagination interactions.',
  preview: {
    type: 'paginator',
    props: {
      totalRecords: 100,
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-paginator
  [totalRecords]="100"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const PAGINATOR_DOCS: DocPage = {
  title: 'Paginator',
  description:
    'A pagination component for navigating through large collections of records.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomPaginator } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        customReportExample,
        rowsOptionsExample,
        withoutPageLinksExample,
        withoutFirstLastExample,
        minimalExample,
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
              name: 'totalRecords',
              type: 'number',
              defaultValue: '0',
              description: 'Total number of records to paginate.',
            },
            {
              name: 'rowsPerPageOptions',
              type: 'number[]',
              defaultValue: '[5, 10, 20, 50]',
              description: 'Available rows-per-page options.',
            },
            {
              name: 'pageLinkCount',
              type: 'number',
              defaultValue: '4',
              description:
                'Number of page links displayed in the page navigation.',
            },
            {
              name: 'showPageLinks',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of page-number links.',
            },
            {
              name: 'showFirstLastIcon',
              type: 'boolean',
              defaultValue: 'true',
              description:
                'Controls the visibility of first-page and last-page buttons.',
            },
            {
              name: 'showRowsPerPage',
              type: 'boolean',
              defaultValue: 'true',
              description:
                'Controls the visibility of the rows-per-page selector.',
            },
            {
              name: 'showCurrentPageReport',
              type: 'boolean',
              defaultValue: 'true',
              description:
                'Controls the visibility of the current-page report.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables pagination interactions.',
            },
            {
              name: 'currentPageReportTemplate',
              type: 'string',
              defaultValue:
                'Showing {first} to {last} of {totalRecords} entries',
              description:
                'Template for the current-page report. Supports {first}, {last}, {totalRecords}, {currentPage}, and {totalPages}.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: 'Pagination',
              description: 'Accessible label for the paginator.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'first',
              type: 'number',
              defaultValue: '0',
              description:
                'Zero-based index of the first record displayed.',
            },
            {
              name: 'rows',
              type: 'number',
              defaultValue: '10',
              description:
                'Number of records displayed per page.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'onPageChange',
              type: 'SuvyomPageEvent',
              description:
                'Emits when the current page changes or the rows-per-page value changes. Import SuvyomPageEvent from suvyom to strongly type the event handler. The event provides first (zero-based starting record index), rows (records per page), page (current one-based page number), and pageCount (total number of pages).',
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
- The paginator provides an accessible label through \`ariaLabel\`.
- Navigation buttons include descriptive accessible labels.
- The active page is identified using \`aria-current="page"\`.
- Disabled navigation buttons use the native disabled attribute.
- Keyboard users can navigate the buttons and the rows-per-page selector.
      `,
    },
  ],
};
