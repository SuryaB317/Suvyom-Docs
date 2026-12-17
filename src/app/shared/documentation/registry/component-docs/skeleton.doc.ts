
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

const avatarExample: DocExample = {
  id: 'avatar',
  title: 'Avatar Loading',
  description: 'Combine circular and rectangular placeholders for profile loading states.',
  preview: {
    type: 'skeleton',
    props: {
      layout: 'avatar',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Avatar',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<div class="profile-skeleton">
  <suv-skeleton
    width="64px"
    height="64px"
    shape="circle"
  />

  <div class="profile-skeleton__content">
    <suv-skeleton width="140px" height="14px" />
    <suv-skeleton width="200px" height="12px" />
  </div>
</div>`,
            },
          ],
        },
        {
          id: 'styles',
          label: 'Styles',
          files: [
            {
              fileName: 'example.scss',
              language: 'scss',
              code: `.profile-skeleton {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.profile-skeleton__content {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const cardExample: DocExample = {
  id: 'card',
  title: 'Card Skeleton',
  description: 'Create a loading placeholder for cards containing images and text.',
  preview: {
    type: 'skeleton',
    props: {
      layout: 'card',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Card',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<div class="card-skeleton">
  <suv-skeleton
    width="100%"
    height="140px"
    borderRadius="10px"
  />

  <suv-skeleton width="65%" height="16px" />
  <suv-skeleton width="90%" height="12px" />
  <suv-skeleton width="75%" height="12px" />
</div>`,
            },
          ],
        },
        {
          id: 'styles',
          label: 'Styles',
          files: [
            {
              fileName: 'example.scss',
              language: 'scss',
              code: `.card-skeleton {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 360px;
  gap: 0.875rem;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const listExample: DocExample = {
  id: 'list',
  title: 'List Skeleton',
  description: 'Display multiple loading rows with avatar and text placeholders.',
  preview: {
    type: 'skeleton',
    props: {
      layout: 'list',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'List',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<div class="list-skeleton">
  @for (item of [1, 2, 3]; track item) {
    <div class="list-skeleton__item">
      <suv-skeleton
        width="42px"
        height="42px"
        shape="circle"
      />

      <div class="list-skeleton__content">
        <suv-skeleton width="140px" height="13px" />
        <suv-skeleton width="200px" height="11px" />
      </div>
    </div>
  }
</div>`,
            },
          ],
        },
        {
          id: 'styles',
          label: 'Styles',
          files: [
            {
              fileName: 'example.scss',
              language: 'scss',
              code: `.list-skeleton {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.list-skeleton__item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.list-skeleton__content {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const animationExample: DocExample = {
  id: 'animations',
  title: 'Animation Variants',
  description: 'Compare pulse, wave and static skeleton animations.',
  preview: {
    type: 'skeleton',
    props: {
      layout: 'animations',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Animations',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<div class="animation-examples">
  <div>
    <span>Pulse</span>
    <suv-skeleton animation="pulse" />
  </div>

  <div>
    <span>Wave</span>
    <suv-skeleton animation="wave" />
  </div>

  <div>
    <span>No Animation</span>
    <suv-skeleton animation="none" />
  </div>
</div>`,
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
        avatarExample,
        cardExample,
        listExample,
        animationExample,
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
