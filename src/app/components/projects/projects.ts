import { Component, HostListener, signal } from '@angular/core';

type Project = {
  key: string;
  index: string;
  eyebrow: string;
  name: string;
  description: string;
  tags: string[];
  repo: string;
  visual: string;
  visualAlt: string;
  title: string;
  lead: string;
  flow: string[];
  features: string[];
  engineering: string[];
};

@Component({ selector: 'app-projects', standalone: true, templateUrl: './projects.html' })
export class ProjectsComponent {
  readonly selectedProject = signal<Project | null>(null);
  private returnFocus?: HTMLElement;
  readonly projects: Project[] = [
    {
      key: 'parktrack', index: '01', eyebrow: 'Computer Vision · Full Stack', name: 'ParkTrack',
      description: 'Smart parking monitoring that detects and re-identifies vehicles from parking-lot imagery, records sightings, surfaces owner and vehicle context, and raises blacklist alerts through a live dashboard.',
      tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'YOLO', 'OpenCLIP', 'FAISS'], repo: 'https://github.com/Ritik0400/parktrack', visual: 'assets/parktrack-visual.svg', visualAlt: 'Abstract ParkTrack vehicle detection dashboard',
      title: 'Smart Parking & Vehicle Identification', lead: 'A computer-vision-powered parking monitoring system that recognizes vehicles, records sightings, and surfaces high-confidence matches and blacklist alerts.',
      flow: ['React UI', 'FastAPI', 'YOLO detection', 'OpenCLIP embedding', 'FAISS search', 'PostgreSQL'],
      features: ['Upload parking-lot imagery and draw scaled detection boxes on the original image.', 'Re-identify enrolled cars using vector similarity and expose owner/model metadata.', 'Track recent sightings by lot and query vehicle history over time.', 'Raise an immediate UI warning when a matched vehicle is marked blacklisted.'],
      engineering: ['YOLO vehicle detector with fallback behavior.', '512-D normalized OpenCLIP embeddings and FAISS cosine-similarity index.', 'FastAPI routing for enrollment, identification, history, dashboard and plate lookup.', 'SQLAlchemy/PostgreSQL persistence for cars, parking history and ingestion logs.'],
    },
    {
      key: 'finance', index: '02', eyebrow: 'Analytics · Data Application', name: 'PersonalFinanceAnalyzer',
      description: 'Personal finance platform that transforms uploaded bank and card statements into categorized transaction data, interactive analytics, reports, search, and history-driven budget recommendations.',
      tags: ['Python', 'Streamlit', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'Altair', 'Docker'], repo: 'https://github.com/Ritik0400/PersonalFinanceAnalyzer', visual: 'assets/finance-visual.svg', visualAlt: 'Abstract personal finance analytics dashboard',
      title: 'Financial Analytics & Budgeting Platform', lead: 'A data-centric personal finance application that imports statement data, organizes transactions, visualizes patterns, and generates history-driven budget targets.',
      flow: ['Streamlit UI', 'Python services', 'Pandas', 'SQLAlchemy', 'PostgreSQL', 'Altair / Reports'],
      features: ['Secure registration/login with PBKDF2 password hashing.', 'CSV bank/card statement import with normalization, de-duplication and category rules.', 'Search, filters, transaction recategorization, dashboard KPIs and interactive charts.', 'CSV/PDF reporting plus budget recommendations derived from recent spending history.'],
      engineering: ['PostgreSQL relational model for users, categories, uploads, transactions and rules.', 'Finance service layer for statement parsing, search, summaries, reporting and budgeting.', 'SMTP confirmation hook with graceful local fallback.', 'Pytest test structure plus GitHub CI, Dependabot, CodeQL and secret scanning configuration.'],
    },
  ];

  openProject(project: Project): void {
    this.returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => document.querySelector<HTMLElement>('.dialog-close')?.focus());
  }

  closeProject(): void {
    this.selectedProject.set(null);
    document.body.style.overflow = '';
    window.setTimeout(() => this.returnFocus?.focus());
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.selectedProject()) this.closeProject();
  }

  tilt(event: PointerEvent): void {
    if (window.innerWidth < 900) return;
    const card = event.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
    card.style.transform = `perspective(1400px) rotateX(${(0.5 - py) * 1.6}deg) rotateY(${(px - 0.5) * 1.8}deg)`;
  }

  resetTilt(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).style.transform = '';
  }
}
