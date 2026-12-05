import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  CreditCard,
  Landmark,
  Code2,
  Server,
  Smartphone,
  ShieldCheck,
  Database,
  Terminal,
  Activity,
  Award,
  GraduationCap,
  ArrowRight,
  GitBranch,
  BookOpen,
  CheckCircle,
  ChartNoAxesCombined
} from 'lucide-angular';

type SkillCategory =
  | 'all'
  | 'banking'
  | 'engineering'
  | 'security'
  | 'operations';

interface SkillGroup {
  title: string;
  icon: typeof CreditCard;
  category: SkillCategory;
  level: string;
  description: string;
  skills: string[];
}

interface Certification {
  title: string;
  description: string;
  icon: typeof CreditCard;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {

  readonly ArrowRightIcon = ArrowRight;
  readonly GraduationIcon = GraduationCap;
  readonly AwardIcon = Award;
  readonly CheckIcon = CheckCircle;
  readonly BookIcon = BookOpen;

  readonly activeCategory = signal<SkillCategory>('all');

  readonly categories: {
    label: string;
    value: SkillCategory;
  }[] = [
    { label: 'All Skills', value: 'all' },
    { label: 'Banking & Payments', value: 'banking' },
    { label: 'Software Engineering', value: 'engineering' },
    { label: 'Security & Governance', value: 'security' },
    { label: 'Platform Operations', value: 'operations' }
  ];

  readonly skillGroups: SkillGroup[] = [

    // PAYMENT SYSTEMS

    {
      title: 'Card & Payment Systems',
      icon: CreditCard,
      category: 'banking',
      level: 'Professional Experience',

      description:
        'Practical experience supporting payment channels, transaction investigations and enterprise payment applications.',

      skills: [
        'ATM Channels',
        'POS Channels',
        'E-commerce Payments',
        'Payment Switch Applications',
        'Agency Banking',
        'Merchant Management',
        'Terminal Onboarding',
        'Transaction Investigations',
        'Reversal Reporting',
        'Settlement Reporting'
      ]
    },

    // DIGITAL BANKING

    {
      title: 'Digital Banking',
      icon: Landmark,
      category: 'banking',
      level: 'Professional Experience',

      description:
        'Supporting digital banking products and financial services across multiple customer segments.',

      skills: [
        'Digital Banking Products',
        'Retail Banking',
        'SME Banking',
        'Corporate Banking',
        'Channel Support',
        'Product Adoption',
        'Customer Experience',
        'Product Improvement',
        'Stakeholder Management'
      ]
    },

    // FRONTEND DEVELOPMENT

    {
      title: 'Frontend Engineering',
      icon: Code2,
      category: 'engineering',
      level: 'Hands-on Development',

      description:
        'Developing responsive, maintainable and reusable enterprise web applications.',

      skills: [
        'Angular',
        'Vue.js',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS',
        'Angular Material',
        'Bootstrap',
        'RxJS',
        'Responsive Design'
      ]
    },

    // BACKEND AND SYSTEMS INTEGRATION

    {
      title: 'Backend & Systems Integration',
      icon: Server,
      category: 'engineering',
      level: 'Hands-on Development',

      description:
        'Integrating frontend applications with backend services and developing web application functionality.',

      skills: [
        'REST APIs',
        'Java/Spring Integration',
        'Laravel',
        'PHP',
        'Node.js Tooling',
        'Axios',
        'JSON',
        'API Authentication',
        'CRUD Operations',
        'Error Handling',
        'Systems Integration'
      ]
    },

    // MOBILE DEVELOPMENT

    {
      title: 'Mobile Application Development',
      icon: Smartphone,
      category: 'engineering',
      level: 'Hands-on Development',

      description:
        'Developing Android applications with a focus on usability, application performance and data integration.',

      skills: [
        'Kotlin',
        'Java',
        'Android SDK',
        'Android Studio',
        'Firebase',
        'Room Database',
        'RecyclerView',
        'REST API Integration',
        'Application Lifecycle',
        'Mobile UI Development'
      ]
    },

    // DATABASES

    {
      title: 'Databases & Data Management',
      icon: Database,
      category: 'engineering',
      level: 'Hands-on Development',

      description:
        'Working with application data, relational databases, local persistence and operational reporting.',

      skills: [
        'SQL',
        'MySQL',
        'Firebase Firestore',
        'Room Database',
        'Data Filtering',
        'Data Validation',
        'CRUD Operations',
        'PDF Reporting',
        'Excel Reporting'
      ]
    },

    // SECURITY

    {
      title: 'Cybersecurity & Access Control',
      icon: ShieldCheck,
      category: 'security',
      level: 'Experience & Training',

      description:
        'Applying secure development principles and operational controls while expanding cybersecurity knowledge.',

      skills: [
        'OWASP Security',
        'Cybersecurity Frameworks',
        'Role-Based Access Control',
        'Maker-Checker Workflows',
        'Input Validation',
        'Authentication',
        'Authorization',
        'Secure Development',
        'AWS Security & Governance'
      ]
    },

    // PLATFORM OPERATIONS

    {
      title: 'Platform & Service Operations',
      icon: Activity,
      category: 'operations',
      level: 'Professional Experience',

      description:
        'Supporting reliable digital banking services through monitoring, investigations and incident management.',

      skills: [
        'Incident Management',
        'Incident Triage',
        'Transaction Monitoring',
        'Transaction Investigation',
        'Service Performance',
        'Issue Resolution',
        'Operational Reporting',
        'Channel Monitoring',
        'Problem Analysis',
        'Continuous Improvement'
      ]
    },

    // INFRASTRUCTURE

    {
      title: 'Infrastructure & Administration',
      icon: Terminal,
      category: 'operations',
      level: 'Professional Training',

      description:
        'Developing infrastructure knowledge relevant to enterprise application support and platform engineering.',

      skills: [
        'Linux Administration',
        'Command Line',
        'Cloud Security Fundamentals',
        'AWS Governance',
        'ICT Infrastructure Fundamentals',
        'System Troubleshooting'
      ]
    },

    // SOFTWARE DEVELOPMENT PRACTICES

    {
      title: 'Software Engineering Practices',
      icon: GitBranch,
      category: 'engineering',
      level: 'Hands-on Development',

      description:
        'Participating in structured software development throughout the product development lifecycle.',

      skills: [
        'Git',
        'GitHub',
        'Agile Development',
        'Requirements Analysis',
        'Software Design',
        'Software Testing',
        'Debugging',
        'Version Control',
        'Technical Documentation',
        'Deployment Readiness'
      ]
    }

  ];

  readonly filteredSkills = computed(() => {

    const category = this.activeCategory();

    if (category === 'all') {
      return this.skillGroups;
    }

    return this.skillGroups.filter(
      group => group.category === category
    );

  });

  readonly certifications: Certification[] = [

    {
      title: 'Cybersecurity Framework',
      icon: ShieldCheck,
      description:
        'Cybersecurity principles, risk management and security governance.'
    },

    {
      title: 'Linux Administration',
      icon: Terminal,
      description:
        'Operating system administration, command-line tools and infrastructure fundamentals.'
    },

    {
      title: 'OWASP Security',
      icon: Code2,
      description:
        'Application security principles and awareness of common software vulnerabilities.'
    },

    {
      title: 'AWS Security & Governance',
      icon: Server,
      description:
        'Cloud security fundamentals, governance and access management concepts.'
    },

    {
      title: 'Huawei ICT Academy',
      icon: Award,
      description:
        'Professional development in information and communication technology.'
    },

    {
      title: 'Equity Academy Programs',
      icon: Landmark,
      description:
        'Banking knowledge, professional development and financial services competencies.'
    }

  ];

  readonly financialEngineeringTopics = [
    'Quantitative Finance',
    'Financial Modelling',
    'Probability & Statistics',
    'Computational Finance',
    'Financial Risk',
    'Mathematical Methods'
  ];

  readonly developingKnowledge = [

    {
      icon: CreditCard,
      title: 'Card Platform Architecture',
      description:
        'Card lifecycle management, issuer and acquirer systems, authorization and payment processing concepts.'
    },

    {
      icon: Server,
      title: 'Payment Messaging',
      description:
        'ISO 8583 message structures, transaction routing, response codes and payment switch architecture.'
    },

    {
      icon: ShieldCheck,
      title: 'Payment Security',
      description:
        'PCI DSS, EMV, HSM fundamentals, PIN security, tokenization and cryptographic key management concepts.'
    },

    {
      icon: ChartNoAxesCombined,
      title: 'Transaction Lifecycle',
      description:
        'Authorization, clearing, settlement, reconciliation, reversals and transaction exception handling.'
    },

    {
      icon: Activity,
      title: 'Platform Reliability',
      description:
        'High availability, disaster recovery, observability, monitoring and resilient system design.'
    },

    {
      icon: BookOpen,
      title: 'Financial Engineering',
      description:
        'Developing quantitative and computational approaches to financial problems through postgraduate studies.'
    }

  ];

  selectCategory(category: SkillCategory): void {
    this.activeCategory.set(category);
  }

}