import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowRight,
  MapPin,
  CreditCard,
  Code2,
  Activity,
  Server,
  ShieldCheck,
  Database
} from 'lucide-angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  readonly ArrowRightIcon = ArrowRight;
  readonly MapPinIcon = MapPin;

  expertise = [
    {
      icon: CreditCard,
      title: 'Card & Payment Systems',
      description:
        'Payment switch solutions, ATM and POS onboarding, terminal management and transaction workflows.'
    },
    {
      icon: Code2,
      title: 'Software Engineering',
      description:
        'Enterprise application development using Angular, TypeScript, Java, Kotlin and REST APIs.'
    },
    {
      icon: Activity,
      title: 'Digital Banking Operations',
      description:
        'Transaction monitoring, incident investigation, operational reporting and platform support.'
    },
    {
      icon: Server,
      title: 'Systems Integration',
      description:
        'Integration of enterprise applications, financial platforms and backend services.'
    },
    {
      icon: ShieldCheck,
      title: 'Security & Access Control',
      description:
        'Role-based workflows, maker-checker processes, input validation and secure application design.'
    },
    {
      icon: Database,
      title: 'Data & Reporting',
      description:
        'Transaction reporting, data analysis, database integration and operational insights.'
    }
  ];
}
