
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  ComponentEntry,
  getComponentBySlug,
} from '../../../core/models/component-registry';
import { DocPage } from '../../../shared/documentation/models/doc-page.model';
import { DocExampleComponent } from '../../../shared/documentation/components/doc-example/doc-example';

import { loadDocPage } from '../../../shared/documentation/registry/doc-page.registry';
import { MarkdownPipe } from '../../../shared/documentation/pipes/markdown-pipe';

@Component({
  selector: 'app-component-doc-page',
  standalone: true,
  imports: [
    RouterLink,
    DocExampleComponent,
    MarkdownPipe,
  ],
  templateUrl: './component-doc-page.html',
  styleUrl: './component-doc-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentDocPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cdr = inject(ChangeDetectorRef);

  component?: ComponentEntry;
  docPage?: DocPage;
  loading = true;
  notFound = false;

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const slug = params.get('name') ?? '';

        this.component = getComponentBySlug(slug);
        this.docPage = undefined;
        this.loading = true;
        this.notFound = false;

        loadDocPage(slug)
          .then((page) => {
            this.docPage = page;
            this.notFound = !page;
            this.loading = false;
            this.cdr.markForCheck();
          })
          .catch((error) => {
            console.error(
              'Failed to load component documentation:',
              error,
            );

            this.notFound = true;
            this.loading = false;
            this.cdr.markForCheck();
          });
      });
  }

  sectionHeading(type: string): string {
    const headings: Record<string, string> = {
      input: 'Inputs',
      output: 'Outputs',
      model: 'Models',
      method: 'Methods',
    };

    return headings[type] ?? type;
  }
}
