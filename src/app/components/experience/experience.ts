import { Component, signal } from '@angular/core';

type ExperienceProject = {
  name: string;
  date?: string;
  summary: string;
  stack: string[];
  highlights: string[];
};

type Experience = {
  company: string;
  role: string;
  date: string;
  location: string;
  projects: ExperienceProject[];
};

@Component({ selector: 'app-experience', standalone: true, templateUrl: './experience.html' })
export class ExperienceComponent {
  readonly openIndex = signal(0);

  readonly experiences: Experience[] = [
    {
      company: 'Northwestern Medicine',
      role: 'Senior Full Stack Java Developer',
      date: 'Aug 2025 — Present',
      location: 'Chicago, Illinois',
      projects: [
        {
          name: 'MyNM Patient Access & Appointment Orchestration Platform',
          summary: 'Patient-facing platform for provider discovery, appointment scheduling, waitlists, secure messaging, patient summaries, and billing workflows across responsive web experiences and secured backend integrations.',
          stack: ['Angular 18', 'TypeScript', 'RxJS', 'NgRx', 'Signals', 'Java 17', 'Spring Boot 3', 'PostgreSQL', 'Redis', 'Kafka', 'AWS EKS / ECS / Lambda'],
          highlights: [
            'Built end-to-end provider search, booking, rescheduling, cancellation, and waitlist workflows with resilient loading, error, retry, and partial-data states.',
            'Designed Spring Boot APIs and transactional booking safeguards using validation, optimistic locking, idempotency keys, PostgreSQL, and Redis.',
            'Supported event-driven notifications and production releases with Kafka, Jenkins, Docker, AWS, CloudWatch, and Splunk.',
          ],
        },
      ],
    },
    {
      company: 'Old National Bank',
      role: 'Full Stack Java Developer',
      date: 'Jan 2024 — Jul 2025',
      location: 'Chicago, Illinois',
      projects: [
        {
          name: 'Transaction Monitoring, Fraud Alerts & Case Management',
          date: 'Oct 2024 — Jul 2025',
          summary: 'Investigation platform consolidating suspicious-transaction alerts, account context, evidence, analyst notes, customer communications, and case decisions into an auditable workflow.',
          stack: ['Angular 16', 'Module Federation', 'NgRx', 'AG Grid', 'Spring Boot 3', 'Kafka', 'OpenSearch', 'PostgreSQL', 'OAuth 2.0 / OIDC', 'OpenShift'],
          highlights: [
            'Delivered the fraud domain as an independently deployable Angular microfrontend integrated through a shared banking shell.',
            'Built Spring Boot services for alert ingestion, case creation, prioritization, assignment, evidence, and state transitions.',
            'Implemented indexed search, role-aware data masking, audit history, security controls, and production monitoring.',
          ],
        },
        {
          name: 'Consumer Digital Payments & Funds Transfer Platform',
          date: 'Jan 2024 — Sep 2024',
          summary: 'Secure payments platform covering beneficiary setup, internal and external transfers, bill payments, recurring schedules, limits, review, confirmation, and transaction status.',
          stack: ['Angular 16', 'Reactive Forms', 'RxJS', 'NgRx', 'Spring Boot 3', 'Redis', 'Kafka', 'PostgreSQL', 'MFA', 'Jenkins'],
          highlights: [
            'Coordinated balance, eligibility, limit, and fee APIs while preventing stale state and duplicate submissions.',
            'Implemented idempotent payment processing, optimistic locking, retries, and compensating workflows in backend services.',
            'Published events to notification, reconciliation, reporting, and risk services and supported secure CI/CD delivery.',
          ],
        },
      ],
    },
    {
      company: 'Hewlett Packard Enterprise',
      role: 'Full Stack Java Developer / DevOps Engineer',
      date: 'Jan 2021 — Oct 2023',
      location: 'Bengaluru, India / Global',
      projects: [
        {
          name: 'Support Case & Device Lifecycle Management Platform',
          date: 'Nov 2022 — Oct 2023',
          summary: 'Support portal for product registration, entitlement lookup, case creation, attachments, routing, notifications, device history, and searchable support activity.',
          stack: ['Angular 10–12', 'Java 11', 'Spring Boot 2.7', 'AG Grid', 'PostgreSQL', 'OpenSearch', 'Docker', 'Kubernetes', 'Jenkins'],
          highlights: [
            'Built device-registration, entitlement, case-management, attachment, status-history, and agent work-queue workflows.',
            'Created backend APIs for devices, warranties, case lifecycle, routing, comments, and searchable history.',
            'Added role-based access, validation, audit trails, automated tests, release pipelines, and production diagnostics.',
          ],
        },
        {
          name: 'HPE GreenLake Workspace, Subscription & Hybrid Operations Portal',
          date: 'Jan 2021 — Mar 2022',
          summary: 'Hybrid-cloud administration platform for onboarding, service subscriptions, entitlement visibility, usage dashboards, alerts, and operational management.',
          stack: ['Angular 8–12', 'Spring Boot', 'Highcharts', 'PostgreSQL', 'Docker', 'Kubernetes', 'Terraform', 'Prometheus', 'Grafana'],
          highlights: [
            'Built workspace, catalog, subscription, entitlement, usage, and alert dashboards with reusable frontend workflows.',
            'Developed versioned APIs for workspaces, subscriptions, metering summaries, RBAC, and audit history.',
            'Automated deployment and observability with Jenkins, Maven, Docker, Kubernetes, Terraform, Prometheus, and Grafana.',
          ],
        },
      ],
    },
    {
      company: 'FDS Infotech',
      role: 'Full Stack Developer',
      date: 'Feb 2019 — Nov 2020',
      location: 'Pune, India',
      projects: [
        {
          name: 'Production Planning, Manufacturing Execution & Business Analytics ERP',
          date: 'Dec 2019 — Nov 2020',
          summary: 'Manufacturing ERP modules covering material planning, production orders, work-in-progress, capacity, consumption, costing, and KPI dashboards.',
          stack: ['Angular 8–9', 'TypeScript', 'RxJS', 'Chart.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Jenkins'],
          highlights: [
            'Built operational dashboards and production workflows with reusable forms, filters, tables, and analytics views.',
            'Developed REST APIs and MongoDB models for production orders, routing steps, material issues, and planning summaries.',
            'Optimized slow queries, fixed browser and form defects, added tests, and supported production delivery.',
          ],
        },
        {
          name: 'Inventory, Procurement & Warehouse Management ERP',
          date: 'Feb 2019 — Nov 2019',
          summary: 'ERP workflows for item masters, purchase orders, receiving, inspection, lot tracking, stock transfers, and warehouse balances.',
          stack: ['Angular 7', 'Bootstrap', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'Jasmine / Karma', 'Git'],
          highlights: [
            'Created procurement and warehouse forms with client-side validation and responsive layouts.',
            'Implemented backend endpoints and schemas for items, suppliers, receipts, locations, orders, and stock transactions.',
            'Resolved CRUD, pagination, validation, and cross-browser defects while supporting code reviews and deployments.',
          ],
        },
      ],
    },
  ];

  toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? -1 : index);
  }
}
