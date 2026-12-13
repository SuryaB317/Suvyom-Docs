
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Allow users to select a file using the file browser or drag and drop it into the upload area.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload document',
      helperText: 'Choose a file or drag it here.',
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
              fileName: 'file-upload-basic.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload document"
  [(ngModel)]="selectedFile"
  helperText="Choose a file or drag it here."
/>`,
            },
            {
              fileName: 'file-upload-basic.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomFileUpload } from 'suvyom';

@Component({
  selector: 'app-file-upload-basic',
  standalone: true,
  imports: [SuvyomFileUpload, FormsModule],
  templateUrl: './file-upload-basic.html',
})
export class FileUploadBasic {
  selectedFile: File | null = null;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const multipleFilesExample: DocExample = {
  id: 'multiple-files',
  title: 'Multiple Files',
  description:
    'Enable multiple selection to allow users to upload more than one file.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload multiple files',
      multiple: true,
      maxFiles: 5,
      helperText: 'You can upload up to 5 files.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'multiple-files',
          label: 'Multiple file selection',
          files: [
            {
              fileName: 'file-upload-multiple.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload multiple files"
  [(ngModel)]="selectedFiles"
  [multiple]="true"
  [maxFiles]="5"
  helperText="You can upload up to 5 files."
/>`,
            },
            {
              fileName: 'file-upload-multiple.ts',
              language: 'typescript',
              code: `selectedFiles: File[] = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const acceptedTypesExample: DocExample = {
  id: 'accepted-types',
  title: 'Accepted File Types',
  description:
    'Use the accept property to restrict the file types users can select.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload images',
      accept: 'image/*',
      helperText: 'Accepted file types: PNG, JPG, GIF and other images.',
    },
  },
  variants: [
    {
      id: 'images',
      label: 'Images',
      codeGroups: [
        {
          id: 'image-types',
          label: 'Image file types',
          files: [
            {
              fileName: 'file-upload-images.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload images"
  [(ngModel)]="images"
  accept="image/*"
/>`,
            },
            {
              fileName: 'file-upload-images.ts',
              language: 'typescript',
              code: `images: File | null = null;`,
            },
          ],
        },
      ],
    },
    {
      id: 'documents',
      label: 'Documents',
      codeGroups: [
        {
          id: 'document-types',
          label: 'Document file types',
          files: [
            {
              fileName: 'file-upload-documents.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload documents"
  [(ngModel)]="document"
  accept=".pdf,.doc,.docx"
/>`,
            },
            {
              fileName: 'file-upload-documents.ts',
              language: 'typescript',
              code: `document: File | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const fileSizeExample: DocExample = {
  id: 'file-size',
  title: 'Maximum File Size',
  description:
    'Set maxFileSize to restrict the maximum size of an individual uploaded file. The value is specified in bytes.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload a document',
      accept: '.pdf',
      maxFileSize: 2 * 1024 * 1024,
      helperText: 'PDF files up to 2 MB are accepted.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'file-size',
          label: 'File size restriction',
          files: [
            {
              fileName: 'file-upload-size.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload a document"
  [(ngModel)]="document"
  accept=".pdf"
  [maxFileSize]="2 * 1024 * 1024"
  helperText="PDF files up to 2 MB are accepted."
/>`,
            },
            {
              fileName: 'file-upload-size.ts',
              language: 'typescript',
              code: `document: File | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const maxFilesExample: DocExample = {
  id: 'max-files',
  title: 'Maximum Number of Files',
  description:
    'Use maxFiles to limit the number of files users can add.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload attachments',
      multiple: true,
      maxFiles: 3,
      helperText: 'A maximum of 3 files can be uploaded.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'max-files',
          label: 'File count restriction',
          files: [
            {
              fileName: 'file-upload-max-files.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload attachments"
  [(ngModel)]="attachments"
  [multiple]="true"
  [maxFiles]="3"
/>`,
            },
            {
              fileName: 'file-upload-max-files.ts',
              language: 'typescript',
              code: `attachments: File[] = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled State',
  description:
    'Disable the upload component to prevent users from selecting or removing files.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload document',
      disabled: true,
      helperText: 'File uploads are currently unavailable.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'file-upload-disabled.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload document"
  [disabled]="true"
  helperText="File uploads are currently unavailable."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredExample: DocExample = {
  id: 'required',
  title: 'Required State',
  description:
    'Mark the upload field as required to communicate that a file is expected.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload identity document',
      required: true,
      helperText: 'An identity document is required.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required',
          label: 'Required state',
          files: [
            {
              fileName: 'file-upload-required.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload identity document"
  [(ngModel)]="identityDocument"
  [required]="true"
/>`,
            },
            {
              fileName: 'file-upload-required.ts',
              language: 'typescript',
              code: `identityDocument: File | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const helperTextExample: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description:
    'Provide instructions and additional information using helperText.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload profile picture',
      accept: 'image/*',
      helperText: 'Upload a PNG or JPG image for your profile.',
      browseLabel: 'Choose image',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-text',
          label: 'Helper text',
          files: [
            {
              fileName: 'file-upload-helper.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload profile picture"
  accept="image/*"
  helperText="Upload a PNG or JPG image for your profile."
  browseLabel="Choose image"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const errorMessageExample: DocExample = {
  id: 'error-message',
  title: 'Error Message',
  description:
    'Display a validation message using errorMessage.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload document',
      errorMessage: 'Please upload a valid document.',
      helperText: 'Select a document to continue.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'error-message',
          label: 'Error message',
          files: [
            {
              fileName: 'file-upload-error.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload document"
  [(ngModel)]="document"
  [errorMessage]="uploadError"
/>`,
            },
            {
              fileName: 'file-upload-error.ts',
              language: 'typescript',
              code: `document: File | null = null;
uploadError = 'Please upload a valid document.';`,
            },
          ],
        },
      ],
    },
  ],
};

const browseLabelExample: DocExample = {
  id: 'browse-label',
  title: 'Custom Browse Label',
  description:
    'Customize the text displayed on the file browser button.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload attachments',
      browseLabel: 'Select attachments',
      helperText: 'Choose files from your device.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'browse-label',
          label: 'Browse button label',
          files: [
            {
              fileName: 'file-upload-browse-label.html',
              language: 'html',
              code: `<suv-file-upload
  label="Upload attachments"
  browseLabel="Select attachments"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const reactiveFormsExample: DocExample = {
  id: 'reactive-forms',
  title: 'Reactive Forms',
  description:
    'Integrate File Upload with Angular Reactive Forms through ControlValueAccessor.',
  preview: {
    type: 'file-upload',
    props: {
      label: 'Upload supporting documents',
      multiple: true,
      helperText: 'Select your supporting documents.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'reactive-forms',
          label: 'Reactive forms integration',
          files: [
            {
              fileName: 'file-upload-reactive.html',
              language: 'html',
              code: `<form [formGroup]="form">
  <suv-file-upload
    label="Upload supporting documents"
    formControlName="documents"
    [multiple]="true"
  />
</form>`,
            },
            {
              fileName: 'file-upload-reactive.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { SuvyomFileUpload } from 'suvyom';

@Component({
  selector: 'app-file-upload-reactive',
  standalone: true,
  imports: [SuvyomFileUpload, ReactiveFormsModule],
  templateUrl: './file-upload-reactive.html',
})
export class FileUploadReactive {
  form = new FormGroup({
    documents: new FormControl<File[]>([]),
  });
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const FILE_UPLOAD_DOCS: DocPage = {
  title: 'File Upload',
  description:
    'A file upload component that supports file browsing, drag and drop, multiple file selection and file validation.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomFileUpload } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        multipleFilesExample,
        acceptedTypesExample,
        fileSizeExample,
        maxFilesExample,
        disabledExample,
        requiredExample,
        helperTextExample,
        errorMessageExample,
        browseLabelExample,
        reactiveFormsExample,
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
              name: 'label',
              type: 'string',
              description: 'Visible label displayed above the upload area.',
              defaultValue: "'Upload files'",
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'ID assigned to the native file input.',
              defaultValue: 'Generated ID',
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name assigned to the native file input.',
              defaultValue: "''",
            },
            {
              name: 'accept',
              type: 'string',
              description: 'Accepted file extensions or MIME types.',
              defaultValue: "''",
            },
            {
              name: 'multiple',
              type: 'boolean',
              description: 'Allows selecting multiple files.',
              defaultValue: 'false',
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables file selection and removal.',
              defaultValue: 'false',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the native file input as required.',
              defaultValue: 'false',
            },
            {
              name: 'maxFiles',
              type: 'number',
              description: 'Maximum number of files accepted.',
              defaultValue: '10',
            },
            {
              name: 'maxFileSize',
              type: 'number',
              description: 'Maximum size allowed for an individual file, in bytes.',
              defaultValue: '10485760',
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Instructional text displayed below the upload controls.',
              defaultValue: "'Choose files or drag them here.'",
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'External validation message displayed by the component.',
              defaultValue: "''",
            },
            {
              name: 'browseLabel',
              type: 'string',
              description: 'Text displayed on the file browser button.',
              defaultValue: "'Browse files'",
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'OutputEmitterRef<SuvyomFileValue>',
              description: 'Emits when the selected file value changes.',
            },
            {
              name: 'filesRejected',
              type: 'OutputEmitterRef<{ file: File; reason: string }>',
              description: 'Emits for each file rejected by the validation rules.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomFileValue',
              type: 'type',
              description: 'Supported values: File, File[] or null.',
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
### Screen Reader

File Upload provides native file input functionality and additional upload controls.

- **Visible label:** The label is associated with the native file input through its ID.
- **Native input:** The component uses an input with \`type="file"\`.
- **Dropzone:** The dropzone uses the group role and is included in the tab order.
- **Selected files:** Selected files are displayed in a list with an accessible label.
- **Remove button:** Each remove button has an accessible name containing the associated file name.
- **Error message:** Validation errors use the alert role.
- **Helper text:** The dropzone references its helper text or error message through \`aria-describedby\`.

Example:

\`\`\`html
<suv-file-upload
  label="Upload supporting document"
  inputId="supporting-document"
  helperText="Select a PDF document."
  accept=".pdf"
/>
\`\`\`

### Keyboard Support

| Key | Function |
| --- | --- |
| **Tab** | Moves focus through the upload controls. |
| **Enter / Space** | Activates the focused browse or remove button. |

The native file browser provides its own keyboard interaction.

### Accessibility Recommendations

- Provide a meaningful visible label.
- Use descriptive helper text to explain accepted file types and size limits.
- Use meaningful labels for browse and remove actions.
- Provide clear validation messages when files are rejected.
- Do not rely exclusively on color to communicate errors.
- Ensure the upload area has sufficient visual contrast.
`,
    },
  ],
};
