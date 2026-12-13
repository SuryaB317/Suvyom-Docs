import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Skeleton',
  description: 'Display a rectangular placeholder while content is loading.',
  preview: {
    type: 'skeleton',
    props: {
      width: '100%',
      height: '1rem',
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
              code: `<suv-skeleton />`,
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
              code: `import { SuvyomSkeleton } from 'suvyom';

@Component({
  standalone: true,
  imports: [SuvyomSkeleton],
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

const circleExample: DocExample = {
  id: 'circle',
  title: 'Circle Skeleton',
  description: 'Use the circle shape for avatar and profile image placeholders.',
  preview: {
    type: 'skeleton',
    props: {
      width: '64px',
      height: '64px',
      shape: 'circle',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Circle',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-skeleton
  width="64px"
  height="64px"
  shape="circle"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const dimensionsExample: DocExample = {
  id: 'dimensions',
  title: 'Custom Dimensions',
  description: 'Set width and height to match the shape and size of the content being loaded.',
  preview: {
    type: 'skeleton',
    props: {
      width: '240px',
      height: '120px',
      borderRadius: '12px',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom Dimensions',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-skeleton
  width="240px"
  height="120px"
  borderRadius="12px"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const pulseExample: DocExample = {
  id: 'pulse',
  title: 'Pulse Animation',
  description: 'The default animation gently changes the placeholder opacity.',
  preview: {
    type: 'skeleton',
    props: {
      width: '100%',
      height: '1.25rem',
      animation: 'pulse',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Pulse',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-skeleton animation="pulse" />`,
            },
          ],
        },
      ],
    },
  ],
};

const waveExample: DocExample = {
  id: 'wave',
  title: 'Wave Animation',
  description: 'Use the wave animation to display a moving highlight across the placeholder.',
  preview: {
    type: 'skeleton',
    props: {
      width: '100%',
      height: '1.25rem',
      animation: 'wave',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Wave',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-skeleton animation="wave" />`,
            },
          ],
        },
      ],
    },
  ],
};

const noAnimationExample: DocExample = {
  id: 'no-animation',
  title: 'No Animation',
  description: 'Disable animation when a static loading placeholder is preferred.',
  preview: {
    type: 'skeleton',
    props: {
      width: '100%',
      height: '1.25rem',
      animation: 'none',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Static',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-skeleton animation="none" />`,
            },
          ],
        },
      ],
    },
  ],
};

export const SKELETON_DOCS: DocPage = {
  title: 'Skeleton',
  description:
    'A loading placeholder that represents content before it becomes available, with configurable dimensions, shape, and animation.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomSkeleton } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        circleExample,
        dimensionsExample,
        pulseExample,
        waveExample,
        noAnimationExample,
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
              name: 'width',
              type: 'string',
              defaultValue: '100%',
              description: 'Sets the width of the skeleton placeholder.',
            },
            {
              name: 'height',
              type: 'string',
              defaultValue: '1rem',
              description: 'Sets the height of the skeleton placeholder.',
            },
            {
              name: 'shape',
              type: 'SuvyomSkeletonShape',
              defaultValue: 'rectangle',
              description: 'Sets the placeholder shape: rectangle or circle.',
            },
            {
              name: 'animation',
              type: 'SuvyomSkeletonAnimation',
              defaultValue: 'pulse',
              description: 'Sets the animation: pulse, wave, or none.',
            },
            {
              name: 'borderRadius',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Overrides the default border radius.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomSkeletonShape',
              type: 'type',
              description: 'Supported shapes: rectangle and circle.',
            },
            {
              name: 'SuvyomSkeletonAnimation',
              type: 'type',
              description: 'Supported animations: pulse, wave, and none.',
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
- The skeleton is marked with \`aria-hidden="true"\` because it is a decorative loading placeholder.
- Use meaningful loading text or status information elsewhere when users need to know that content is loading.
- The component disables its animations when the user's system requests reduced motion.
      `,
    },
  ],
};
