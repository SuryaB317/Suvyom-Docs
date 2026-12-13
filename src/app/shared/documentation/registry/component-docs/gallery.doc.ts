import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Gallery',
  description: 'Display a collection of images in a thumbnail grid. Select an image to open the viewer.',
  preview: {
    type: 'gallery',
    props: {
      columns: 3,
      showThumbnails: true,
      items: [
        {
          id: 'mountain',
          src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
          alt: 'Mountain landscape',
          title: 'Mountain Landscape',
        },
        {
          id: 'forest',
          src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900',
          alt: 'Forest',
          title: 'Forest',
        },
        {
          id: 'ocean',
          src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900',
          alt: 'Ocean',
          title: 'Ocean',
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
          id: 'component',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-gallery
  [items]="images"
  [columns]="3"
  [showThumbnails]="true"
/>`,
            },
          ],
        },
        {
          id: 'data',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomGalleryItem } from 'suvyom';

images: SuvyomGalleryItem[] = [
  {
    id: 'mountain',
    src: '/assets/images/mountain.jpg',
    alt: 'Mountain landscape',
    title: 'Mountain Landscape',
  },
  {
    id: 'forest',
    src: '/assets/images/forest.jpg',
    alt: 'Forest',
    title: 'Forest',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const columnsExample: DocExample = {
  id: 'columns',
  title: 'Grid Columns',
  description: 'Configure how many columns are displayed in the image grid.',
  preview: {
    type: 'gallery',
    props: {
      columns: 2,
      items: [
        {
          id: 'architecture',
          src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900',
          alt: 'Modern architecture',
          title: 'Architecture',
        },
        {
          id: 'city',
          src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900',
          alt: 'City skyline',
          title: 'City',
        },
        {
          id: 'desert',
          src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900',
          alt: 'Desert landscape',
          title: 'Desert',
        },
        {
          id: 'lake',
          src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900',
          alt: 'Lake and mountains',
          title: 'Lake',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Two Columns',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-gallery
  [items]="images"
  [columns]="2"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutThumbnailsExample: DocExample = {
  id: 'without-thumbnails',
  title: 'Hide Viewer Thumbnails',
  description: 'Set showThumbnails to false to hide the thumbnail strip inside the image viewer.',
  preview: {
    type: 'gallery',
    props: {
      columns: 3,
      showThumbnails: false,
      items: [
        {
          id: 'coast',
          src: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900',
          alt: 'Coastal landscape',
          title: 'Coast',
        },
        {
          id: 'flowers',
          src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900',
          alt: 'Flowers',
          title: 'Flowers',
        },
        {
          id: 'waterfall',
          src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900',
          alt: 'Waterfall',
          title: 'Waterfall',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Hidden Thumbnails',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-gallery
  [items]="images"
  [showThumbnails]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const imageDetailsExample: DocExample = {
  id: 'image-details',
  title: 'Image Titles and Alt Text',
  description: 'Provide title and alt values for each image. Titles appear below thumbnails and as the viewer caption.',
  preview: {
    type: 'gallery',
    props: {
      columns: 3,
      items: [
        {
          id: 'sunrise',
          src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
          alt: 'Sunrise over a green landscape',
          title: 'Sunrise',
        },
        {
          id: 'snow',
          src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900',
          alt: 'Building',
          title: 'Building',
        },
        {
          id: 'field',
          src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900',
          alt: 'Green field under a blue sky',
          title: 'Countryside',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Image Metadata',
      codeGroups: [
        {
          id: 'data',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `images = [
  {
    id: 'sunrise',
    src: '/assets/images/sunrise.jpg',
    alt: 'Sunrise over a green landscape',
    title: 'Sunrise',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const imageSelectExample: DocExample = {
  id: 'image-select',
  title: 'Image Selection Event',
  description: 'Listen to imageSelect when an image is opened or when the active image changes in the viewer.',
  preview: {
    type: 'gallery',
    props: {
      columns: 3,
      items: [
        {
          id: 'one',
          src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
          alt: 'Mountain landscape',
          title: 'Mountain',
        },
        {
          id: 'two',
          src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900',
          alt: 'Woodland',
          title: 'Woodland',
        },
        {
          id: 'three',
          src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900',
          alt: 'Lake landscape',
          title: 'Lake',
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Event',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-gallery
  [items]="images"
  (imageSelect)="onImageSelect($event)"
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
              code: `import { SuvyomGalleryItem } from 'suvyom';

onImageSelect(image: SuvyomGalleryItem): void {
  console.log('Selected image:', image);
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const GALLERY_DOCS: DocPage = {
  title: 'Gallery',
  description:
    'A responsive image gallery with an interactive viewer, image navigation, thumbnail selection, and zoom controls.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomGallery } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        columnsExample,
        withoutThumbnailsExample,
        imageDetailsExample,
        imageSelectExample,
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
              type: 'SuvyomGalleryItem[]',
              defaultValue: '[]',
              description: 'The images displayed in the gallery.',
            },
            {
              name: 'columns',
              type: 'number',
              defaultValue: '4',
              description: 'The number of columns in the thumbnail grid.',
            },
            {
              name: 'showThumbnails',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Whether to show the thumbnail strip inside the image viewer.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'imageSelect',
              type: 'SuvyomGalleryItem',
              description:
                'Emits the selected image when the viewer is opened or the active image changes.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomGalleryItem',
              type: 'interface',
              description:
                'Image data interface with id and src properties, and optional alt and title properties.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'open(index)',
              type: '(index: number) => void',
              description: 'Opens the viewer at the specified image index.',
            },
            {
              name: 'close()',
              type: '() => void',
              description: 'Closes the image viewer and resets zoom.',
            },
            {
              name: 'previous()',
              type: '() => void',
              description: 'Navigates to the previous image.',
            },
            {
              name: 'next()',
              type: '() => void',
              description: 'Navigates to the next image.',
            },
            {
              name: 'select(index)',
              type: '(index: number) => void',
              description: 'Selects an image by its index.',
            },
            {
              name: 'zoomIn()',
              type: '() => void',
              description: 'Increases image zoom up to 3x.',
            },
            {
              name: 'zoomOut()',
              type: '() => void',
              description: 'Decreases image zoom down to 1x.',
            },
            {
              name: 'resetZoom()',
              type: '() => void',
              description: 'Resets the image zoom to 1x.',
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
- Each thumbnail is a button with an accessible label.
- Provide meaningful \`alt\` text for images.
- The image viewer uses dialog semantics and an accessible label.
- Viewer controls have accessible labels for zooming, closing, and navigation.
- While the viewer is open, Escape closes it and the left/right arrow keys navigate between images.
      `,
    },
  ],
};
