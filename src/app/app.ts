import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { SkillBannerComponent } from './components/skill-banner/skill-banner';
import { ExperienceComponent } from './components/experience/experience';
import { ProjectsComponent } from './components/projects/projects';
import { StackComponent } from './components/stack/stack';
import { AboutComponent } from './components/about/about';
import { ContactComponent } from './components/contact/contact';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    SkillBannerComponent,
    ExperienceComponent,
    ProjectsComponent,
    StackComponent,
    AboutComponent,
    ContactComponent,
  ],
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  private context?: gsap.Context;
  private pointerHandler?: (event: PointerEvent) => void;
  private progressHandler?: () => void;
  private magneticHandlers: Array<{ element: HTMLElement; move: (event: PointerEvent) => void; leave: () => void }> = [];

  ngAfterViewInit(): void {
    this.context = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        gsap.set('.reveal', { opacity: 1, y: 0 });
        return;
      }

      // Hero reveal containers start hidden in CSS. Make the containers visible
      // before animating their children; otherwise the parent keeps the entire
      // left side of the hero at opacity: 0.
      gsap.set('.hero .reveal', { opacity: 1, y: 0 });

      gsap.from('.hero-content .eyebrow', { opacity: 0, y: 18, duration: 0.6, ease: 'power3.out' });
      gsap.from('.hero-content h1 span', { opacity: 0, y: 44, duration: 0.9, stagger: 0.08, ease: 'power4.out', delay: 0.08 });
      gsap.from('.hero-copy, .hero-cta-row, .hero-meta', { opacity: 0, y: 24, duration: 0.75, stagger: 0.08, ease: 'power3.out', delay: 0.25 });
      gsap.from('.hero-orbit', { opacity: 0, scale: 0.94, duration: 1.1, ease: 'power3.out', delay: 0.25 });

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        if (element.closest('.hero')) return;
        gsap.to(element, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.to('.contact-orb', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    const glow = document.querySelector<HTMLElement>('.cursor-glow');
    this.pointerHandler = (event: PointerEvent) => {
      if (!glow) return;
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', this.pointerHandler, { passive: true });

    const progress = document.querySelector<HTMLElement>('.scroll-progress span');
    this.progressHandler = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    };
    this.progressHandler();
    window.addEventListener('scroll', this.progressHandler, { passive: true });

    document.querySelectorAll<HTMLElement>('.magnetic').forEach((element) => {
      const move = (event: PointerEvent) => {
        if (window.innerWidth < 820) return;
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
        element.style.transform = `translate(${x}px, ${y}px)`;
      };
      const leave = () => { element.style.transform = ''; };
      element.addEventListener('pointermove', move);
      element.addEventListener('pointerleave', leave);
      this.magneticHandlers.push({ element, move, leave });
    });
  }

  ngOnDestroy(): void {
    this.context?.revert();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    if (this.pointerHandler) window.removeEventListener('pointermove', this.pointerHandler);
    if (this.progressHandler) window.removeEventListener('scroll', this.progressHandler);
    this.magneticHandlers.forEach(({ element, move, leave }) => {
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', leave);
    });
  }
}
