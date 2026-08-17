import { Component } from '@angular/core';

@Component({
  selector: 'app-skill-banner',
  standalone: true,
  templateUrl: './skill-banner.html',
})
export class SkillBannerComponent {
  readonly skills = [
    'Angular',
    'TypeScript',
    'RxJS',
    'NgRx',
    'Java',
    'Spring Boot',
    'Node.js',
    'REST',
    'GraphQL',
    'WebSockets',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Kafka',
    'OpenSearch',
    'AWS',
    'Docker',
    'Kubernetes',
    'Jenkins',
    'Terraform',
    'Playwright',
  ];
}
