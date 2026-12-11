import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  COMPONENT_CATEGORIES,
  searchComponents,
} from '../../../core/models/component-registry';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-component-gallery-page',
  imports: [RouterLink],
  templateUrl: './component-gallery-page.html',
  styleUrl: './component-gallery-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComponentGalleryPage {
  private readonly themeService = inject(ThemeService);

  protected readonly theme = this.themeService.theme;
  protected readonly categories = COMPONENT_CATEGORIES;

  protected readonly searchQuery = signal('');
  protected readonly selectedCategory = signal('all');

  protected readonly filteredCategories = computed(() => {
    const query = this.searchQuery().trim();
    const selectedCategory = this.selectedCategory();

    const matchingComponents = new Set(
      searchComponents(query).map((component) => component.slug),
    );

    return this.categories
      .filter(
        (category) =>
          selectedCategory === 'all' ||
          category.slug === selectedCategory,
      )
      .map((category) => ({
        ...category,
        components: category.components.filter((component) =>
          matchingComponents.has(component.slug),
        ),
      }))
      .filter((category) => category.components.length > 0);
  });

  protected readonly visibleComponentCount = computed(() =>
    this.filteredCategories().reduce(
      (total, category) => total + category.components.length,
      0,
    ),
  );

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected selectCategory(categorySlug: string): void {
    this.selectedCategory.set(categorySlug);
  }

  protected updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  protected clearSearch(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
  }
}
