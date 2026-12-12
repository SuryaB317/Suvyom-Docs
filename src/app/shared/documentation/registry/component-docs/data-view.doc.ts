
import { DocExample, DocPage } from '../../models';

const sampleProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    status: 'Available',
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    price: 3499,
    status: 'Available',
  },
  {
    id: 3,
    name: 'USB-C Hub',
    category: 'Accessories',
    price: 1299,
    status: 'Out of stock',
  },
  {
    id: 4,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 4999,
    status: 'Available',
  },
  {
    id: 5,
    name: 'Laptop Stand',
    category: 'Accessories',
    price: 1599,
    status: 'Available',
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 1999,
    status: 'Out of stock',
  },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Display a collection of records using a custom item template.',
  preview: {
    type: 'data-view',
    props: {
      value: sampleProducts,
      layout: 'list',
      showLayoutSwitcher: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    price: 3499
  }
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view [value]="products">
  <ng-template suvDataViewItem let-product>
    <div class="product-item">
      <h3>{{ product.name }}</h3>
      <p>{{ product.category }}</p>
      <strong>{{ product.price | currency:'INR' }}</strong>
    </div>
  </ng-template>
</suv-data-view>`,
            },
          ],
        },
      ],
    },
  ],
};

const gridExample: DocExample = {
  id: 'grid-layout',
  title: 'Grid Layout',
  description:
    'Display items in a responsive grid and configure the number of columns.',
  preview: {
    type: 'data-view',
    props: {
      value: sampleProducts,
      layout: 'grid',
      gridColumns: 3,
      showLayoutSwitcher: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view
  [value]="products"
  layout="grid"
  [gridColumns]="3"
>
  <ng-template suvDataViewItem let-product>
    <div class="product-card">
      <h3>{{ product.name }}</h3>
      <p>{{ product.category }}</p>
      <strong>{{ product.price | currency:'INR' }}</strong>
    </div>
  </ng-template>
</suv-data-view>`,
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
  description:
    'Enable pagination to navigate through large collections of records.',
  preview: {
    type: 'data-view',
    props: {
      value: sampleProducts,
      layout: 'list',
      paginator: true,
      rows: 3,
      rowsPerPageOptions: [3, 5, 10],
      paginatorPosition: 'bottom',
      showCurrentPageReport: true,
      showLayoutSwitcher: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view
  [value]="products"
  [paginator]="true"
  [rows]="3"
  [rowsPerPageOptions]="[3, 5, 10]"
  paginatorPosition="bottom"
  [showCurrentPageReport]="true"
>
  <ng-template suvDataViewItem let-product>
    <div class="product-item">
      <h3>{{ product.name }}</h3>
      <p>{{ product.category }}</p>
    </div>
  </ng-template>
</suv-data-view>`,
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
  description:
    'Allow users to sort records using the configured field options.',
  preview: {
    type: 'data-view',
    props: {
      value: sampleProducts,
      sortOptions: [
        { label: 'Name', field: 'name', order: 1 },
        { label: 'Price: Low to High', field: 'price', order: 1 },
        { label: 'Price: High to Low', field: 'price', order: -1 },
        { label: 'Category', field: 'category', order: 1 },
      ],
      showLayoutSwitcher: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `sortOptions = [
  { label: 'Name', field: 'name', order: 1 },
  { label: 'Price: Low to High', field: 'price', order: 1 },
  { label: 'Price: High to Low', field: 'price', order: -1 },
  { label: 'Category', field: 'category', order: 1 }
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view
  [value]="products"
  [sortOptions]="sortOptions"
>
  <ng-template suvDataViewItem let-product>
    <div class="product-item">
      <h3>{{ product.name }}</h3>
      <p>{{ product.category }}</p>
      <strong>{{ product.price | currency:'INR' }}</strong>
    </div>
  </ng-template>
</suv-data-view>`,
            },
          ],
        },
      ],
    },
  ],
};

const customTemplatesExample: DocExample = {
  id: 'custom-templates',
  title: 'Custom Templates',
  description:
    'Customize the header, item content, empty state, and footer using template directives.',
  preview: {
    type: 'data-view',
    props: {
      value: sampleProducts.slice(0, 3),
      showLayoutSwitcher: false,
      customTemplates: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view [value]="products">
  <ng-template suvDataViewHeader>
    <h3>Product Catalogue</h3>
    <p>Browse available products.</p>
  </ng-template>

  <ng-template suvDataViewItem let-product let-index="index">
    <div class="product-item">
      <span>{{ index + 1 }}</span>
      <h3>{{ product.name }}</h3>
      <p>{{ product.category }}</p>
    </div>
  </ng-template>

  <ng-template suvDataViewEmpty>
    <p>No products are currently available.</p>
  </ng-template>

  <ng-template suvDataViewFooter>
    <p>End of product catalogue.</p>
  </ng-template>
</suv-data-view>`,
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
  description:
    'Display a loading indicator while data is being retrieved.',
  preview: {
    type: 'data-view',
    props: {
      value: [],
      loading: true,
      showLayoutSwitcher: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view
  [value]="products"
  [loading]="loading"
>
  <ng-template suvDataViewItem let-product>
    <div class="product-item">
      <h3>{{ product.name }}</h3>
    </div>
  </ng-template>
</suv-data-view>`,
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
  description:
    'Provide a custom empty-state template or use the default empty message.',
  preview: {
    type: 'data-view',
    props: {
      value: [],
      emptyMessage: 'No products found. Try adding a product.',
      showLayoutSwitcher: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-data-view
  [value]="products"
  emptyMessage="No products found."
>
  <ng-template suvDataViewEmpty>
    <div class="empty-state">
      <h3>No products found</h3>
      <p>Try adding a product to get started.</p>
    </div>
  </ng-template>
</suv-data-view>`,
            },
          ],
        },
      ],
    },
  ],
};

export const DATA_VIEW_DOCS: DocPage = {
  title: 'Data View',
  description:
    'A flexible data presentation component for displaying collections in list or grid layouts, with sorting, pagination, loading states, and customizable templates.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import {
  SuvyomDataView,
  SuvyomDataViewItem,
  SuvyomDataViewHeader,
  SuvyomDataViewFooter,
  SuvyomDataViewEmpty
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
        gridExample,
        paginationExample,
        sortingExample,
        customTemplatesExample,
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
            {
              name: 'value',
              type: 'readonly unknown[]',
              defaultValue: '[]',
              description: 'Collection of records displayed by the Data View.',
            },
            {
              name: 'showLayoutSwitcher',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of the list and grid layout switcher.',
            },
            {
              name: 'gridColumns',
              type: "number | 'auto'",
              defaultValue: "'auto'",
              description: 'Number of grid columns, or automatic responsive columns.',
            },
            {
              name: 'minItemWidth',
              type: 'string',
              defaultValue: "'16rem'",
              description: 'Minimum item width used when gridColumns is set to auto.',
            },
            {
              name: 'loading',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays the loading indicator when data is being loaded.',
            },
            {
              name: 'emptyMessage',
              type: 'string',
              defaultValue: "'No records found'",
              description: 'Message displayed when the collection is empty and no custom empty template is provided.',
            },
            {
              name: 'paginator',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables pagination controls.',
            },
            {
              name: 'lazy',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables internal slicing of the supplied collection for externally managed pagination.',
            },
            {
              name: 'totalRecords',
              type: 'number | undefined',
              defaultValue: 'undefined',
              description: 'Total number of records, useful when data is loaded externally.',
            },
            {
              name: 'rowsPerPageOptions',
              type: 'readonly number[]',
              defaultValue: '[5, 10, 20, 50]',
              description: 'Available page sizes in the rows selector.',
            },
            {
              name: 'paginatorPosition',
              type: "'top' | 'bottom' | 'both'",
              defaultValue: "'bottom'",
              description: 'Position of the pagination controls.',
            },
            {
              name: 'showCurrentPageReport',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays the current page range and total record count.',
            },
            {
              name: 'sortOptions',
              type: 'readonly DataViewSortOption[]',
              defaultValue: '[]',
              description: 'Available sorting fields and their sort directions.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'layout',
              type: "'list' | 'grid'",
              defaultValue: "'list'",
              description: 'Controls the current display layout and supports two-way binding.',
            },
            {
              name: 'first',
              type: 'number',
              defaultValue: '0',
              description: 'Zero-based index of the first record on the current page.',
            },
            {
              name: 'rows',
              type: 'number',
              defaultValue: '10',
              description: 'Number of records displayed per page.',
            },
            {
              name: 'sort',
              type: 'DataViewSortState | null',
              defaultValue: 'null',
              description: 'Current sorting field and direction.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'pageChange',
              type: 'DataViewPageEvent',
              description: 'Emitted when the page size or current page changes.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'setLayout',
              type: '(layout: DataViewLayout) => void',
              description: 'Changes the current layout.',
            },
            {
              name: 'previousPage',
              type: '() => void',
              description: 'Navigates to the previous page when available.',
            },
            {
              name: 'nextPage',
              type: '() => void',
              description: 'Navigates to the next page when available.',
            },
            {
              name: 'goToPage',
              type: '(page: number) => void',
              description: 'Navigates to the requested one-based page number.',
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
- The component exposes \`aria-busy\` while loading.
- The loading indicator uses \`role="status"\` and \`aria-live="polite"\`.
- The layout switcher uses a labeled group and \`aria-pressed\` to communicate the active layout.
- Pagination buttons have accessible labels and are disabled when navigation is unavailable.
- Items are exposed using list and list-item semantics.
- Provide meaningful headings, labels, and content inside custom templates.
- Ensure custom empty, header, footer, and item templates maintain a logical reading order.
      `,
    },
  ],
};
