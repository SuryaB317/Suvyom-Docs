
import {
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type AppTheme = 'light' | 'dark';
export type ColorScheme = 'light' | 'dark' | 'system';

export interface ThemeCustomization {
  primary: string;
  surface: string;
  colorScheme: ColorScheme;
  ripple: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly storageKey = 'suvyom-theme';
  private readonly customizationStorageKey = 'suvyom-customization';

  private readonly defaultCustomization: ThemeCustomization = {
 primary: '#6366f1',
    surface: '#475569',
    colorScheme: 'system',
    ripple: true,
  };

  readonly theme = signal<AppTheme>(this.getInitialTheme());

  readonly customization = signal<ThemeCustomization>(
    this.getInitialCustomization(),
  );

  constructor() {
    this.applyTheme(this.theme());
    this.applyCustomization(this.customization());
  }

  toggleTheme(): void {
    this.setTheme(this.theme() === 'light' ? 'dark' : 'light');
  }

setTheme(theme: AppTheme): void {
  this.customization.update((current) => ({
    ...current,
    colorScheme: theme,
  }));

  this.applyCustomization(this.customization());
  this.saveCustomization();
}

setColorScheme(scheme: ColorScheme): void {
  this.customization.update((current) => ({
    ...current,
    colorScheme: scheme,
  }));

  this.applyCustomization(this.customization());
  this.saveCustomization();
}

  setPrimaryColor(color: string): void {
    this.customization.update((current) => ({
      ...current,
      primary: color,
    }));

    this.applyCustomization(this.customization());
    this.saveCustomization();
  }

  setSurfaceColor(color: string): void {
    this.customization.update((current) => ({
      ...current,
      surface: color,
    }));

    this.applyCustomization(this.customization());
    this.saveCustomization();
  }

  setRipple(enabled: boolean): void {
    this.customization.update((current) => ({
      ...current,
      ripple: enabled,
    }));

    this.document.documentElement.setAttribute(
      'data-ripple',
      String(enabled),
    );

    this.saveCustomization();
  }

  resetCustomization(): void {
    this.customization.set({ ...this.defaultCustomization });
    this.applyCustomization(this.customization());
    this.saveCustomization();
  }

  private getInitialTheme(): AppTheme {
    if (!this.isBrowser) {
      return 'light';
    }

    try {
      const savedTheme = localStorage.getItem(this.storageKey);

      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // Fall back to document theme.
    }

    return this.document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
  }

  private getInitialCustomization(): ThemeCustomization {
    if (!this.isBrowser) {
      return { ...this.defaultCustomization };
    }

    try {
      const saved = localStorage.getItem(this.customizationStorageKey);

      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ThemeCustomization>;

        return {
          ...this.defaultCustomization,
          ...parsed,
        };
      }
    } catch {
      // Use default customization.
    }

    return { ...this.defaultCustomization };
  }

  private applyTheme(theme: AppTheme): void {
    this.document.documentElement.setAttribute('data-theme', theme);
  }

  private applyColorScheme(scheme: ColorScheme): void {
    if (scheme === 'system') {
      if (this.isBrowser) {
        const prefersDark = window.matchMedia(
          '(prefers-color-scheme: dark)',
        ).matches;

        this.theme.set(prefersDark ? 'dark' : 'light');
      } else {
        this.theme.set('light');
      }
    } else {
      this.theme.set(scheme);
    }

    this.applyTheme(this.theme());
  }


  private applyCustomization(
  customization: ThemeCustomization,
): void {
  const root = this.document.documentElement;

  root.setAttribute('data-primary', customization.primary);
  root.setAttribute('data-surface', customization.surface);
  root.setAttribute('data-ripple', String(customization.ripple));

  this.applyColorScheme(customization.colorScheme);
  this.applyPrimaryColor(customization.primary);
  this.applySurfaceColor(customization.surface);
}

private applyPrimaryColor(color: string): void {
  const root = this.document.documentElement;

  root.style.setProperty('--color-primary', color);

  root.style.setProperty(
    '--color-primary-hover',
    `color-mix(in srgb, ${color} 85%, black)`,
  );

  root.style.setProperty(
    '--color-primary-active',
    `color-mix(in srgb, ${color} 70%, black)`,
  );

  root.style.setProperty(
    '--color-primary-subtle',
    `color-mix(in srgb, ${color} 12%, transparent)`,
  );

  root.style.setProperty('--color-focus', color);

  root.style.setProperty(
    '--color-on-primary',
    this.getContrastColor(color),
  );
}

private getContrastColor(color: string): string {
  const hex = color.replace('#', '');

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return '#ffffff';
  }

  const channels = [0, 2, 4].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;

    return value <= 0.04045
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  });

  const luminance =
    0.2126 * channels[0] +
    0.7152 * channels[1] +
    0.0722 * channels[2];

  return luminance > 0.45 ? '#121622' : '#ffffff';
}

  private saveCustomization(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(
        this.customizationStorageKey,
        JSON.stringify(this.customization()),
      );

      localStorage.setItem(this.storageKey, this.theme());
    } catch {
      // Customization remains active for the current session.
    }
  }

  private applySurfaceColor(color: string): void {
  const root = this.document.documentElement;

  if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
    return;
  }

  const isDark = this.theme() === 'dark';

  if (isDark) {
    root.style.setProperty(
      '--color-background',
      `color-mix(in srgb, ${color} 35%, #121622)`,
    );

    root.style.setProperty(
      '--color-surface',
      `color-mix(in srgb, ${color} 25%, #202638)`,
    );

    root.style.setProperty(
      '--color-surface-secondary',
      `color-mix(in srgb, ${color} 40%, #2e3545)`,
    );

    root.style.setProperty(
      '--color-surface-tertiary',
      `color-mix(in srgb, ${color} 55%, #454d5e)`,
    );

    root.style.setProperty(
      '--color-border',
      `color-mix(in srgb, ${color} 55%, #454d5e)`,
    );

    root.style.setProperty(
      '--color-border-strong',
      `color-mix(in srgb, ${color} 65%, #626b7d)`,
    );
  } else {
    root.style.setProperty(
      '--color-background',
      `color-mix(in srgb, ${color} 8%, #ffffff)`,
    );

    root.style.setProperty(
      '--color-surface',
      `color-mix(in srgb, ${color} 3%, #ffffff)`,
    );

    root.style.setProperty(
      '--color-surface-secondary',
      `color-mix(in srgb, ${color} 14%, #ffffff)`,
    );

    root.style.setProperty(
      '--color-surface-tertiary',
      `color-mix(in srgb, ${color} 24%, #ffffff)`,
    );

    root.style.setProperty(
      '--color-border',
      `color-mix(in srgb, ${color} 30%, #ffffff)`,
    );

    root.style.setProperty(
      '--color-border-strong',
      `color-mix(in srgb, ${color} 45%, #ffffff)`,
    );
  }
}
}
