import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
})
export class HeaderComponent implements OnInit, OnDestroy {
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal('');
  private sectionObserver?: IntersectionObserver;
  private scrollHandler = () => this.scrolled.set(window.scrollY > 30);

  ngOnInit(): void {
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    setTimeout(() => this.observeSections());
  }

  toggleMenu(): void {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  @HostListener('window:resize')
  closeOnDesktopResize(): void {
    if (window.innerWidth > 820 && this.menuOpen()) this.closeMenu();
  }

  private observeSections(): void {
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) this.activeSection.set(entry.target.id);
        });
      },
      { threshold: 0.28, rootMargin: '-10% 0px -55% 0px' },
    );
    document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => this.sectionObserver?.observe(section));
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.scrollHandler);
    this.sectionObserver?.disconnect();
    document.body.style.overflow = '';
  }
}
