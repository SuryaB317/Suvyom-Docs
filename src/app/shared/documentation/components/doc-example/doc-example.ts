
import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';

import { DocExample } from '../../models/doc-example.model';
import { DocCodeVariant } from '../../models/doc-code.model';
import { DocPreviewComponent } from '../doc-preview/doc-preview';

@Component({
  selector: 'app-doc-example',
  standalone: true,
  imports: [DocPreviewComponent],
  templateUrl: './doc-example.html',
  styleUrl: './doc-example.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocExampleComponent {
  @Input({ required: true }) example!: DocExample;

  @Input() codeOnly = false;

  activeView: 'preview' | 'code' = 'preview';
  selectedVariantId?: string;
  selectedFiles: Record<string, string> = {};
  copiedFileName = '';

  ngOnInit(): void {
    if (this.codeOnly) {
      this.activeView = 'code';
    }
  }

  get activeVariant(): DocCodeVariant | undefined {
    const variants = this.example?.variants ?? [];

    return (
      variants.find((variant) => variant.id === this.selectedVariantId) ??
      variants.find((variant) => variant.id === this.example.defaultVariant) ??
      variants[0]
    );
  }

  selectVariant(id: string): void {
    this.selectedVariantId = id;
    this.selectedFiles = {};
    this.copiedFileName = '';
  }

  selectFile(groupId: string, fileName: string): void {
    this.selectedFiles = {
      ...this.selectedFiles,
      [groupId]: fileName,
    };
    this.copiedFileName = '';
  }

  selectedFile(groupId: string, defaultFile?: string): string {
    return this.selectedFiles[groupId] ?? defaultFile ?? '';
  }

  async copyCode(code: string, fileName: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedFileName = fileName;
    } catch (error) {
      console.error('Unable to copy code:', error);
      this.copiedFileName = '';
    }
  }
}
