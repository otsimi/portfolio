import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Building2,
  CreditCard,
  Code2,
  Landmark,
  ArrowRight,
  ArrowLeftRight,
  ShieldCheck,
  ChartNoAxesCombined,
  Server,
  Database,
  CircleCheck,
  Activity,
  ShoppingCart
} from 'lucide-angular';

interface WorkExperience {
  company: string;
  position: string;
  period: string;
  location: string;
  employmentType: string;
  current: boolean;
  description: string;
  project?: string;
  projectDescription?: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {

  readonly BriefcaseIcon = BriefcaseBusiness;
  readonly CalendarIcon = CalendarDays;
  readonly MapPinIcon = MapPin;
  readonly BuildingIcon = Building2;
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = CircleCheck;

  highlights = [
    {
      icon: CreditCard,
      title: 'Payment Systems',
      description: 'Card channels and payment infrastructure'
    },
    {
      icon: Landmark,
      title: 'Digital Banking',
      description: 'Channel operations and service delivery'
    },
    {
      icon: Code2,
      title: 'Software Engineering',
      description: 'Enterprise applications and integrations'
    }
  ];

  experiences: WorkExperience[] = [

    // EQUITY BANK KENYA

    {
      company: 'Equity Bank Kenya',
      position: 'Relationship Officer – Channels',
      period: 'May 2025 – Present',
      location: 'Kenya',
      employmentType: 'Professional Experience',
      current: true,

      description:
        'Supporting digital banking products and payment channels across Retail, SME and Corporate banking segments, with a focus on service reliability, transaction investigations, customer experience and continuous product improvement.',

      responsibilities: [
        'Support digital banking products and services across Retail, SME and Corporate customer segments.',

        'Investigate transaction issues and identify opportunities for product and service improvement.',

        'Monitor digital channel performance, product adoption and customer experience.',

        'Support incident management, transaction investigations and resolution activities.',

        'Monitor e-commerce and POS payment channels to support reliable service delivery.',

        'Collaborate with technology, operations and business teams to address digital banking challenges.'
      ],

      contributions: [
        'Support transaction investigations and the resolution of digital channel issues.',

        'Contribute to operational visibility through channel monitoring and service performance analysis.',

        'Identify product improvement opportunities based on customer feedback and operational challenges.',

        'Facilitate collaboration between business, operations and technology stakeholders.',

        'Contribute to continuous improvement of digital banking services and customer experience.'
      ],

      technologies: [
        'Digital Banking',
        'Card Payment Channels',
        'POS Operations',
        'E-commerce',
        'Transaction Monitoring',
        'Incident Management',
        'Transaction Investigation',
        'Product Improvement',
        'Stakeholder Management',
        'Service Performance'
      ]
    },

    // EQUITY GROUP HOLDINGS

    {
      company: 'Equity Group Holdings',
      position: 'Channel Support Officer',
      period: 'January 2025 – May 2025',
      location: 'Kenya',
      employmentType: 'Professional Experience',
      current: false,

      description:
        'Supported digital banking channel operations, transaction investigations, customer issue resolution and operational service improvement initiatives.',

      responsibilities: [
        'Support daily digital banking channel operations and customer issue resolution.',

        'Perform initial incident triage and transaction support activities.',

        'Monitor digital channels and identify operational service issues.',

        'Maintain operational records and incident-related documentation.',

        'Participate in service improvement initiatives and operational support activities.'
      ],

      contributions: [
        'Supported investigation and resolution of digital banking service issues.',

        'Contributed to incident triage and operational escalation activities.',

        'Maintained operational records to support issue tracking and service visibility.',

        'Supported continuous improvement of digital channel operations and customer experience.'
      ],

      technologies: [
        'Digital Channel Operations',
        'Incident Triage',
        'Transaction Support',
        'Channel Monitoring',
        'Operational Reporting',
        'Issue Resolution',
        'Service Improvement'
      ]
    },

    // E&M TECHNOLOGY HOUSE

    {
      company: 'E&M Technology House Ltd',
      position: 'Software Developer Apprentice',
      period: 'January 2024 – December 2024',
      location: 'Tatu City, Kenya',
      employmentType: 'Product Development',
      current: false,

      description:
        'Participated in end-to-end product development within Agile environments, contributing to requirements analysis, software design, development, systems integration, testing and deployment of financial technology applications.',

      project: 'SACCO Switch Solution',

      projectDescription:
        'A middleware solution connecting SACCO core banking systems with ATM, POS and Agency Banking channels. Contributed to frontend onboarding workflows, banking service integrations, testing and rollout readiness.',

      responsibilities: [
        'Participate in requirements analysis, software design, development, testing and deployment activities.',

        'Develop enterprise frontend applications using Angular, Vue.js and TypeScript.',

        'Develop ATM, POS and Agency Banking onboarding workflows for the SACCO Switch Solution.',

        'Implement CRUD operations and banking API integrations for multi-entity SACCO applications.',

        'Integrate frontend applications with Java and Spring-based backend services.',

        'Contribute to mobile financial application development using Kotlin.',

        'Collaborate with cross-functional teams within Agile development environments.'
      ],

      contributions: [
        'Developed onboarding and management interfaces for ATM, POS and Agency Banking channels.',

        'Contributed to enterprise payment switch application development and integration.',

        'Implemented role-based administrative workflows and maker-checker interfaces.',

        'Developed transaction reporting interfaces supporting operational visibility.',

        'Contributed to the Bodaboda Multi-Entity SACCO System through Angular development and banking API integration.',

        'Participated in the design, development, testing and optimization of an instant mobile loan application.',

        'Supported application testing, defect resolution and rollout readiness.'
      ],

      technologies: [
        'Angular',
        'Vue.js',
        'TypeScript',
        'JavaScript',
        'Kotlin',
        'Angular Material',
        'RxJS',
        'REST APIs',
        'Java/Spring Integration',
        'Git',
        'Agile Development',
        'Software Testing'
      ]
    }
  ];

  paymentDomains = [
    {
      icon: CreditCard,
      title: 'Card Payment Channels',
      description:
        'POS and e-commerce channel monitoring, ATM onboarding workflows and payment channel operations.'
    },
    {
      icon: ArrowLeftRight,
      title: 'Payment Switching',
      description:
        'Experience contributing to middleware applications connecting core banking systems and payment channels.'
    },
    {
      icon: Activity,
      title: 'Incident Management',
      description:
        'Incident triage, transaction investigations, operational escalation and digital channel issue resolution.'
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce & POS',
      description:
        'Monitoring merchant payment channels, investigating transaction issues and supporting service performance.'
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Transaction Monitoring',
      description:
        'Transaction investigations, operational reporting, service performance monitoring and transaction visibility.'
    },
    {
      icon: ShieldCheck,
      title: 'Operational Controls',
      description:
        'Maker-checker workflows, role-based administrative interfaces, validation and controlled banking operations.'
    },
    {
      icon: Server,
      title: 'Systems Integration',
      description:
        'REST API integration, banking middleware applications and communication with Java/Spring backend services.'
    },
    {
      icon: Database,
      title: 'Operational Data',
      description:
        'Transaction reporting, operational records, data filtering and service performance analysis.'
    },
    {
      icon: Landmark,
      title: 'Digital Banking Products',
      description:
        'Supporting digital financial products across Retail, SME and Corporate banking segments.'
    }
  ];

}
