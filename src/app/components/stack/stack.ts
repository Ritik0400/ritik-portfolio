import { Component, computed, signal } from '@angular/core';

type StackKey = 'frontend' | 'backend' | 'data' | 'cloud';

type StackGroup = { label: string; purpose: string; chips: string[] };

@Component({ selector: 'app-stack', standalone: true, templateUrl: './stack.html' })
export class StackComponent {
  readonly selected = signal<StackKey>('frontend');
  readonly stackData: Record<StackKey, StackGroup> = {
    frontend: { label: 'Frontend', purpose: 'Interaction & state', chips: ['Angular 7–18', 'TypeScript', 'JavaScript', 'RxJS', 'NgRx', 'Signals', 'Angular Material', 'Angular CDK', 'Reactive Forms', 'Module Federation', 'AG Grid', 'Highcharts', 'Chart.js', 'WCAG'] },
    backend: { label: 'Backend', purpose: 'Services & contracts', chips: ['Java 8 / 11 / 17', 'Spring Boot 2 / 3', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'WebSockets', 'JWT', 'OAuth 2.0 / OIDC'] },
    data: { label: 'Data & Events', purpose: 'Persistence & flow', chips: ['PostgreSQL', 'MongoDB', 'Mongoose', 'Redis', 'Kafka', 'OpenSearch', 'JPA', 'SQLAlchemy', 'Event-driven processing', 'Caching', 'Auditability'] },
    cloud: { label: 'Cloud & Delivery', purpose: 'Runtime & operations', chips: ['AWS EKS', 'Amazon ECS', 'AWS Lambda', 'RDS', 'S3', 'CloudWatch', 'Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'Terraform', 'Splunk', 'Prometheus', 'Grafana'] },
  };
  readonly current = computed(() => this.stackData[this.selected()]);
  select(key: StackKey): void { this.selected.set(key); }
}
