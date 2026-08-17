import { Component, signal } from '@angular/core';

@Component({ selector: 'app-hero', standalone: true, templateUrl: './hero.html' })
export class HeroComponent {
  readonly orbitX = signal(0);
  readonly orbitY = signal(0);

  moveOrbit(event: PointerEvent): void {
    if (window.innerWidth <= 820) return;
    this.orbitX.set((event.clientX / window.innerWidth - 0.5) * 18);
    this.orbitY.set((event.clientY / window.innerHeight - 0.5) * 14);
  }
}
