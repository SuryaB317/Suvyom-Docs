
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-customizer',
  standalone: true,
  templateUrl: './theme-customizer.html',
  styleUrl: './theme-customizer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeCustomizer {
  private readonly themeService = inject(ThemeService);
private readonly elementRef = inject(ElementRef<HTMLElement>);
  protected readonly isOpen = signal(false);
  protected readonly customization = this.themeService.customization;

  @HostListener('document:click', ['$event'])
protected onDocumentClick(event: MouseEvent): void {
  if (!this.isOpen()) {
    return;
  }

  const target = event.target;

  if (
    target instanceof Node &&
    !this.elementRef.nativeElement.contains(target)
  ) {
    this.closePanel();
  }
}
  protected readonly primaryColors = [
    '#ffffff',
    '#16a36a',
    '#22a06b',
    '#84cc16',
    '#f97316',
    '#f59e0b',
    '#eab308',
    '#14b8a6',
    '#06b6d4',
    '#0ea5e9',
    '#3b82f6',
    '#6366f1',
    '#8b5cf6',
    '#a855f7',
    '#d946ef',
    '#ec4899',
    '#f43f5e',
  ];

  protected readonly surfaceColors = [
    '#64748b',
    '#475569',
    '#334155',
    '#525252',
    '#737373',
    '#a3a3a3',
    '#d4d4d4',
    '#e5e5e5',
    '#a8a29e',
    '#78716c',
    '#71717a',
    '#94a3b8',
  ];

  protected readonly presets = [
    'Aura',
    'Material',
    'Lara',
    'Nora',
  ] as const;

  protected togglePanel(): void {
    this.isOpen.update((value) => !value);
  }

  protected closePanel(): void {
    this.isOpen.set(false);
  }

  protected selectPrimary(color: string): void {
    this.themeService.setPrimaryColor(color);
  }

  protected selectSurface(color: string): void {
    this.themeService.setSurfaceColor(color);
  }

  protected toggleRipple(enabled: boolean): void {
    this.themeService.setRipple(enabled);
  }

  protected isPrimarySelected(color: string): boolean {
    return this.customization().primary === color;
  }

  protected isSurfaceSelected(color: string): boolean {
    return this.customization().surface === color;
  }
}
