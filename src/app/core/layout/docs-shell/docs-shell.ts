
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  COMPONENT_CATEGORIES,
  getComponentBySlug,
} from '../../models/component-registry';
import { ThemeService } from '../../services/theme.service';
import { ThemeCustomizer } from '../../../components/theme-customizer/theme-customizer';

@Component({
  selector: 'app-docs-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeCustomizer],
  templateUrl: './docs-shell.html',
  styleUrl: './docs-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocsShell {
  private readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  protected readonly theme = this.themeService.theme;
  protected readonly mobileNavOpen = signal(false);

  protected readonly categories = COMPONENT_CATEGORIES;

  protected readonly expandedCategories = signal<string[]>([]);

  constructor() {
    this.expandActiveCategory(this.router.url);

    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd =>
            event instanceof NavigationEnd,
        ),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.expandActiveCategory(event.urlAfterRedirects);
      });
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected closeMobileNav(): void {
    this.mobileNavOpen.set(false);
  }

  protected toggleCategory(categorySlug: string): void {
    this.expandedCategories.update((current) =>
      current.includes(categorySlug)
        ? current.filter((slug) => slug !== categorySlug)
        : [...current, categorySlug],
    );
  }

  protected isCategoryExpanded(categorySlug: string): boolean {
    return this.expandedCategories().includes(categorySlug);
  }

  private expandActiveCategory(url: string): void {
    const pathname = url.split('?')[0].split('#')[0];
    const slug = pathname.split('/').filter(Boolean).at(-1);

    if (!slug) {
      return;
    }

    const component = getComponentBySlug(slug);

    if (!component) {
      return;
    }

    const category = this.categories.find(
      (item) => item.name === component.category,
    );

    if (category) {
      this.expandedCategories.update((current) =>
        current.includes(category.slug)
          ? current
          : [...current, category.slug],
      );
    }
  }
}
