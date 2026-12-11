import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page/home-page').then(
        (m) => m.HomePage,
      ),
    pathMatch: 'full',
  },
  {
    path: 'components',
    loadComponent: () =>
      import(
        './features/component-gallery/component-gallery-page/component-gallery-page'
      ).then((m) => m.ComponentGalleryPage),
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () =>
      import('./core/layout/docs-shell/docs-shell').then(
        (m) => m.DocsShell,
      ),
    children: [
      {
        path: 'getting-started',
        loadComponent: () =>
          import(
            './features/documentation/getting-started-page/getting-started-page'
          ).then((m) => m.GettingStartedPage),
      },
      {
        path: 'components/:name',
        loadComponent: () =>
          import(
            './features/components/component-doc-page/component-doc-page'
          ).then((m) => m.ComponentDocPage),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
