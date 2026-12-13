import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Carousel',
  description: 'Display a collection of items with previous and next navigation.',
  preview: {
    type: 'carousel',
    props: {
      items: [
        { id: '1', title: 'First Slide', description: 'Content for the first slide.' },
        { id: '2', title: 'Second Slide', description: 'Content for the second slide.' },
        { id: '3', title: 'Third Slide', description: 'Content for the third slide.' },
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
              code: `<suv-carousel [items]="carouselItems" />`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomCarouselItem } from 'suvyom';

carouselItems: SuvyomCarouselItem[] = [
  {
    id: '1',
    title: 'First Slide',
    description: 'Content for the first slide.',
  },
  {
    id: '2',
    title: 'Second Slide',
    description: 'Content for the second slide.',
  },
  {
    id: '3',
    title: 'Third Slide',
    description: 'Content for the third slide.',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const multipleVisibleExample: DocExample = {
  id: 'multiple-visible',
  title: 'Multiple Visible Items',
  description: 'Show more than one carousel item at a time.',
  preview: {
    type: 'carousel',
    props: {
      numVisible: 2,
      items: [
        { id: '1', title: 'Card One', description: 'First card description.' },
        { id: '2', title: 'Card Two', description: 'Second card description.' },
        { id: '3', title: 'Card Three', description: 'Third card description.' },
        { id: '4', title: 'Card Four', description: 'Fourth card description.' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'multiple-visible-usage',
          label: 'Visible item count',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [numVisible]="2"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const scrollExample: DocExample = {
  id: 'scroll',
  title: 'Scroll Step',
  description: 'Configure how many items advance when navigating.',
  preview: {
    type: 'carousel',
    props: {
      numVisible: 2,
      numScroll: 2,
      items: [
        { id: '1', title: 'Item One' },
        { id: '2', title: 'Item Two' },
        { id: '3', title: 'Item Three' },
        { id: '4', title: 'Item Four' },
        { id: '5', title: 'Item Five' },
        { id: '6', title: 'Item Six' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'scroll-usage',
          label: 'Scroll configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [numVisible]="2"
  [numScroll]="2"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const circularExample: DocExample = {
  id: 'circular',
  title: 'Circular Navigation',
  description: 'Return to the beginning after the last page and wrap to the end when navigating backwards.',
  preview: {
    type: 'carousel',
    props: {
      circular: true,
      items: [
        { id: '1', title: 'First Slide' },
        { id: '2', title: 'Second Slide' },
        { id: '3', title: 'Third Slide' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'circular-usage',
          label: 'Circular option',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [circular]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const autoplayExample: DocExample = {
  id: 'autoplay',
  title: 'Autoplay',
  description: 'Automatically advance the carousel at a configured interval.',
  preview: {
    type: 'carousel',
    props: {
      autoplayInterval: 3000,
      circular: true,
      items: [
        { id: '1', title: 'First Slide', description: 'Automatically advances every three seconds.' },
        { id: '2', title: 'Second Slide', description: 'The carousel continues to the next slide.' },
        { id: '3', title: 'Third Slide', description: 'Circular navigation returns to the beginning.' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'autoplay-usage',
          label: 'Autoplay configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [autoplayInterval]="3000"
  [circular]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const indicatorsExample: DocExample = {
  id: 'indicators',
  title: 'Indicators',
  description: 'Show or hide the page indicator buttons.',
  preview: {
    type: 'carousel',
    props: {
      showIndicators: true,
      showNavigators: false,
      items: [
        { id: '1', title: 'First Slide' },
        { id: '2', title: 'Second Slide' },
        { id: '3', title: 'Third Slide' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'indicators-usage',
          label: 'Indicator configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [showIndicators]="true"
  [showNavigators]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const navigatorsExample: DocExample = {
  id: 'navigators',
  title: 'Navigators',
  description: 'Show or hide the previous and next navigation buttons.',
  preview: {
    type: 'carousel',
    props: {
      showNavigators: false,
      showIndicators: true,
      items: [
        { id: '1', title: 'First Slide' },
        { id: '2', title: 'Second Slide' },
        { id: '3', title: 'Third Slide' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'navigators-usage',
          label: 'Navigator configuration',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  [showNavigators]="false"
  [showIndicators]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const imagesExample: DocExample = {
  id: 'images',
  title: 'Carousel Images',
  description: 'Display images with alternative text alongside slide titles and descriptions.',
  preview: {
    type: 'carousel',
    props: {
      items: [
        {
          id: '1',
          title: 'Mountain View',
          description: 'A scenic mountain landscape.',
          image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
          alt: 'Mountain landscape',
        },
        {
          id: '2',
          title: 'Forest View',
          description: 'A peaceful forest landscape.',
          image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
          alt: 'Forest landscape',
        },
        {
          id: '3',
          title: 'Ocean View',
          description: 'A view of the ocean.',
          image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800',
          alt: 'Ocean landscape',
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
          id: 'images-usage',
          label: 'Image items',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel [items]="carouselItems" />`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `carouselItems: SuvyomCarouselItem[] = [
  {
    id: '1',
    title: 'Mountain View',
    description: 'A scenic mountain landscape.',
    image: '/assets/mountain.jpg',
    alt: 'Mountain landscape',
  },
  {
    id: '2',
    title: 'Forest View',
    description: 'A peaceful forest landscape.',
    image: '/assets/forest.jpg',
    alt: 'Forest landscape',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const pageChangeExample: DocExample = {
  id: 'page-change',
  title: 'Page Change Event',
  description: 'Listen for page changes caused by navigation or indicator selection.',
  preview: {
    type: 'carousel',
    props: {
      items: [
        { id: '1', title: 'First Slide' },
        { id: '2', title: 'Second Slide' },
        { id: '3', title: 'Third Slide' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'page-change-usage',
          label: 'Page change event',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-carousel
  [items]="carouselItems"
  (pageChange)="onPageChange($event)"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `onPageChange(index: number): void {
  console.log('Current carousel index:', index);
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const CAROUSEL_DOCS: DocPage = {
  title: 'Carousel',
  description:
    'A content slider for presenting items with configurable visible counts, scroll steps, circular navigation, autoplay, indicators, and image support.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomCarousel } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        multipleVisibleExample,
        scrollExample,
        circularExample,
        autoplayExample,
        indicatorsExample,
        navigatorsExample,
        imagesExample,
        pageChangeExample,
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
              name: 'items',
              type: 'SuvyomCarouselItem[]',
              defaultValue: '[]',
              description: 'Items displayed in the carousel. Each item requires a unique id and can include a title, description, image, and alternative text.',
            },
            {
              name: 'numVisible',
              type: 'number',
              defaultValue: '1',
              description: 'Number of items visible at a time. Values below one are treated as one.',
            },
            {
              name: 'numScroll',
              type: 'number',
              defaultValue: '1',
              description: 'Number of items advanced when navigating. Values below one are treated as one.',
            },
            {
              name: 'circular',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables wrapping from the last page to the first and vice versa.',
            },
            {
              name: 'autoplayInterval',
              type: 'number',
              defaultValue: '0',
              description: 'Autoplay interval in milliseconds. A value less than or equal to zero disables autoplay.',
            },
            {
              name: 'showIndicators',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays page indicator buttons when more than one page is available.',
            },
            {
              name: 'showNavigators',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays previous and next navigation buttons when there are more items than the visible count.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'pageChange',
              type: 'number',
              description: 'Emits the new current index when the carousel page changes.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomCarouselItem',
              type: 'interface',
              description: 'Item structure with id, optional title, description, image URL, and alt text.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'previous()',
              type: 'void',
              description: 'Moves to the previous page, respecting circular navigation and the configured scroll count.',
            },
            {
              name: 'next()',
              type: 'void',
              description: 'Moves to the next page, respecting circular navigation and the configured scroll count.',
            },
            {
              name: 'goToPage(index)',
              type: 'void',
              description: 'Navigates directly to the specified page index.',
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
- Previous and next buttons have accessible labels.
- Each page indicator has an accessible label identifying its destination page.
- The active indicator exposes \`aria-current="true"\`.
- Images use the item's \`alt\` value, falling back to its title or an empty string.
- Provide meaningful alternative text for informative images.
- Consider disabling autoplay or providing a suitable pause mechanism when carousel content changes automatically.
`,
    },
  ],
};
