import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-getting-started-page',
  styleUrl: './getting-started-page.scss',
  templateUrl: './getting-started-page.html',
})
export class GettingStartedPage {

   private readonly router = inject(Router);

  goToComponent(): void {
    this.router.navigate(['/components']);
  }
}
