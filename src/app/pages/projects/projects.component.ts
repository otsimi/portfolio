import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  CreditCard,
  ArrowLeftRight,
  Landmark,
  Smartphone,
  Shirt,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  Server,
  Database,
  Monitor,
  Building2,
  Code2,
  Layers,
  ShieldCheck,
  FolderOpen
} from 'lucide-angular';

type ProjectCategory =
  | 'all'
  | 'enterprise'
  | 'mobile'
  | 'personal';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  icon: typeof CreditCard;
  organization: string;
  status: string;
  featured: boolean;
  description: string;
  problem: string;
  solution: string;
  role: string;
  contributions: string[];
  technologies: string[];
  engineeringFocus: string[];
  businessValue: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

  readonly ArrowRightIcon = ArrowRight;
  readonly ChevronDownIcon = ChevronDown;
  readonly ChevronUpIcon = ChevronUp;
  readonly CheckIcon = CircleCheck;
  readonly ServerIcon = Server;
  readonly DatabaseIcon = Database;
  readonly MonitorIcon = Monitor;
  readonly CreditCardIcon = CreditCard;
  readonly BuildingIcon = Building2;
  readonly CodeIcon = Code2;
  readonly LayersIcon = Layers;
  readonly ShieldIcon = ShieldCheck;
  readonly FolderIcon = FolderOpen;

  readonly activeCategory =
    signal<ProjectCategory>('all');

  readonly expandedProjects =
    signal<string[]>([]);

  readonly categories: {
    label: string;
    value: ProjectCategory;
  }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Enterprise Banking', value: 'enterprise' },
    { label: 'Mobile Applications', value: 'mobile' },
    { label: 'Personal Projects', value: 'personal' }
  ];

  readonly projects: Project[] = [
    {
      id: 'sacco-switch',

      title: 'SACCO Switch Solution',

      subtitle: 'Enterprise Payment Infrastructure',

      category: 'enterprise',

      icon: ArrowLeftRight,

      organization: 'E&M Technology House Ltd',

      status: 'Professional Project',

      featured: true,

      description:
        'A banking middleware solution connecting SACCO core banking systems with ATM, POS and Agency Banking channels.',

      problem:
        'SACCO financial institutions require integrated payment channels and centralized administrative capabilities to manage terminals, merchants, agents and transaction-related operations.',

      solution:
        'A middleware application providing integration between core banking systems and payment channels, supported by administrative interfaces for onboarding, management and operational reporting.',

      role:
        'Software Developer — Frontend Engineering and Systems Integration',

      contributions: [

        'Developed Angular and Vue.js interfaces for ATM, POS and Agency Banking onboarding.',

        'Implemented terminal, merchant and agency management workflows.',

        'Integrated frontend applications with banking middleware REST APIs.',

        'Implemented maker-checker administrative interfaces supporting controlled banking operations.',

        'Developed transaction, reversal, settlement and rejected transaction reporting interfaces.',

        'Implemented input validation, data filtering, pagination and lookup functionality.',

        'Supported software testing, defect resolution and rollout readiness.'

      ],

      technologies: [
        'Angular',
        'TypeScript',
        'Angular Material',
        'RxJS',
        'REST APIs',
        'Git',
        'Agile'
      ],

      engineeringFocus: [
        'Payment Channel Integration',
        'Enterprise Frontend Architecture',
        'Maker-Checker Workflows',
        'Transaction Reporting',
        'API Integration',
        'Data Validation'
      ],

      businessValue:
        'Designed to simplify payment channel administration, improve operational visibility and support integrated financial service delivery across SACCO institutions.'
    },

    {
      id: 'bodaboda-sacco',

      title: 'Bodaboda Multi-Entity SACCO System',

      subtitle: 'Enterprise Banking Application',

      category: 'enterprise',

      icon: Landmark,

      organization: 'E&M Technology House Ltd',

      status: 'Professional Project',

      featured: false,

      description:
        'A multi-entity SACCO banking application supporting financial and administrative workflows across participating entities.',

      problem:
        'Multi-entity financial institutions require structured application workflows for managing operational information and integrating banking services.',

      solution:
        'An enterprise frontend application integrated with Java and Spring-based banking services through REST APIs.',

      role:
        'Software Developer — Frontend Development and Banking API Integration',

      contributions: [

        'Developed Angular frontend application features.',

        'Implemented create, read, update and delete operations.',

        'Integrated frontend workflows with Java and Spring-based banking APIs.',

        'Developed reusable user interface components.',

        'Supported application testing and defect resolution.',

        'Participated in Agile software development activities.'

      ],

      technologies: [
        'Angular',
        'TypeScript',
        'Java/Spring Integration',
        'REST APIs',
        'HTML',
        'SCSS',
        'Git'
      ],

      engineeringFocus: [
        'Enterprise Applications',
        'Multi-Entity Workflows',
        'CRUD Operations',
        'Banking API Integration',
        'Reusable Components'
      ],

      businessValue:
        'Designed to support structured banking operations, centralized application workflows and integration with financial services.'
    },

    {
      id: 'instant-mobile-loan',

      title: 'Instant Mobile Loan Application',

      subtitle: 'Mobile Financial Technology',

      category: 'mobile',

      icon: Smartphone,

      organization: 'E&M Technology House Ltd',

      status: 'Professional Project',

      featured: false,

      description:
        'An Android financial application focused on digital lending workflows, customer experience and mobile financial service delivery.',

      problem:
        'Customers require accessible and intuitive mobile interfaces for interacting with digital financial products and lending services.',

      solution:
        'A Kotlin-based Android application designed around mobile financial workflows, usability and application performance.',

      role:
        'Software Developer — Android Application Development',

      contributions: [

        'Participated in mobile application design and development.',

        'Developed Android application functionality using Kotlin.',

        'Contributed to customer-facing financial workflows.',

        'Supported application testing and debugging.',

        'Participated in application optimization and usability improvements.'

      ],

      technologies: [
        'Kotlin',
        'Android SDK',
        'Android Studio',
        'Git',
        'Software Testing'
      ],

      engineeringFocus: [
        'Mobile Financial Applications',
        'Android Development',
        'Customer Experience',
        'Application Performance',
        'Mobile User Interfaces'
      ],

      businessValue:
        'Designed to improve accessibility and usability of digital lending services through mobile technology.'
    },

    {
      id: 'wardrobe-management',

      title: 'Wardrobe Management Application',

      subtitle: 'Full-Stack Web Development',

      category: 'personal',

      icon: Shirt,

      organization: 'Personal Software Project',

      status: 'Developed Project',

      featured: false,

      description:
        'A web application for organizing, categorizing and managing personal wardrobe items.',

      problem:
        'Users need a simple and organized way to manage clothing items and maintain a searchable wardrobe inventory.',

      solution:
        'A full-stack web application using Vue.js for the frontend, Laravel/PHP for backend services and MySQL for data persistence.',

      role:
        'Full-Stack Application Developer',

      contributions: [

        'Designed and developed the application frontend using Vue.js.',

        'Implemented user registration and authentication.',

        'Developed CRUD functionality for wardrobe items.',

        'Implemented clothing categories, search and filtering.',

        'Integrated frontend components with Laravel REST APIs using Axios.',

        'Implemented token-based authentication using Laravel Sanctum.',

        'Developed responsive interfaces using Bootstrap.',

        'Performed application testing and debugging.'

      ],

      technologies: [
        'Vue.js',
        'JavaScript',
        'Bootstrap',
        'Axios',
        'Node.js Tooling',
        'Laravel',
        'PHP',
        'MySQL',
        'Laravel Sanctum'
      ],

      engineeringFocus: [
        'Full-Stack Development',
        'REST API Design',
        'Authentication',
        'Relational Databases',
        'CRUD Operations',
        'Responsive Design'
      ],

      businessValue:
        'Demonstrates end-to-end application development, authentication, data management and frontend-backend integration.'
    },

    {
      id: 'cardflow',

      title: 'CardFlow',

      subtitle: 'Card Management & Payment Processing Simulator',

      category: 'personal',

      icon: CreditCard,

      organization: 'Personal Engineering Initiative',

      status: 'Proposed Project',

      featured: false,

      description:
        'A proposed educational payment platform simulator designed to explore card management, transaction processing and payment system architecture.',

      problem:
        'Understanding card payment infrastructure requires practical exploration of card lifecycle management, authorization workflows and transaction processing.',

      solution:
        'A planned full-stack simulation platform using synthetic card references and transactions to demonstrate selected payment processing concepts.',

      role:
        'Personal Engineering Project — Planned Development',

      contributions: [

        'Planned card lifecycle management module.',

        'Planned simulated payment authorization engine.',

        'Planned transaction monitoring dashboard.',

        'Planned reversal processing and duplicate transaction controls.',

        'Planned terminal management and audit logging.',

        'Planned REST API documentation and architecture diagrams.'

      ],

      technologies: [
        'Angular (Planned)',
        'Spring Boot (Planned)',
        'Java (Planned)',
        'PostgreSQL (Planned)',
        'REST APIs (Planned)'
      ],

      engineeringFocus: [
        'Card Lifecycle Management',
        'Payment Authorization',
        'Transaction Reversals',
        'Idempotency',
        'Audit Logging',
        'Payment Platform Architecture'
      ],

      businessValue:
        'Intended to demonstrate practical learning in card platform engineering using simulated financial workflows without processing real payments or cardholder data.'
    }

  ];

  readonly filteredProjects = computed(() => {

    const category = this.activeCategory();

    if (category === 'all') {
      return this.projects;
    }

    return this.projects.filter(
      project => project.category === category
    );

  });

  selectCategory(category: ProjectCategory): void {
    this.activeCategory.set(category);
  }

  toggleProject(projectId: string): void {

    this.expandedProjects.update(projects => {

      if (projects.includes(projectId)) {

        return projects.filter(
          id => id !== projectId
        );

      }

      return [...projects, projectId];

    });

  }

  isExpanded(projectId: string): boolean {

    return this.expandedProjects().includes(projectId);

  }

}