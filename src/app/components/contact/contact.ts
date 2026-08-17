import { Component, signal } from '@angular/core';

@Component({ selector: 'app-contact', standalone: true, templateUrl: './contact.html' })
export class ContactComponent {
  readonly copyLabel = signal('Copy email');

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText('ritik.shriv@gmail.com');
      this.copyLabel.set('Copied ✓');
      window.setTimeout(() => this.copyLabel.set('Copy email'), 1700);
    } catch {
      window.location.href = 'mailto:ritik.shriv@gmail.com';
    }
  }
}
