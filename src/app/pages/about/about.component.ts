import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  ShieldCheck,
  Activity,
  Layers,
  BookOpen,
  ArrowRight,
  UserRound,
  Code2,
  CreditCard,
  Server
} from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  readonly MapPinIcon = MapPin;
  readonly BriefcaseIcon = BriefcaseBusiness;
  readonly GraduationIcon = GraduationCap;
  readonly ArrowRightIcon = ArrowRight;
  readonly UserIcon = UserRound;

  profileImage = 'images/profile.jpg.jpeg';
  imageFailed = false;

  professionalFocus = [
    {
      icon: CreditCard,
      title: 'Payment Infrastructure',
      description:
        'Card payment platforms, ATM and POS channels, payment switching and transaction processing.'
    },
    {
      icon: Code2,
      title: 'Enterprise Engineering',
      description:
        'Developing maintainable software solutions, enterprise applications and REST API integrations.'
    },
    {
      icon: Server,
      title: 'Platform Operations',
      description:
        'System troubleshooting, transaction monitoring, incident investigation and operational support.'
    }
  ];

  engineeringPrinciples = [
    {
      icon: ShieldCheck,
      title: 'Security by Design',
      description:
        'Prioritizing secure development, access control, data protection and transaction integrity throughout the software lifecycle.'
    },
    {
      icon: Activity,
      title: 'Operational Reliability',
      description:
        'Building dependable systems with effective error handling, monitoring, maintainability and operational resilience.'
    },
    {
      icon: Layers,
      title: 'Scalable Architecture',
      description:
        'Designing modular, reusable and maintainable solutions that adapt to changing business and technical requirements.'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description:
        'Continuously improving my technical capabilities and understanding of emerging technologies, payment standards and engineering practices.'
    }
  ];

 
education = [
  {
    institution: 'WorldQuant University',
    qualification: 'Master of Science in Financial Engineering',
    period: 'Currently Pursuing',
    description:
      'Advancing my understanding of quantitative finance, financial modelling, mathematical methods, computational techniques and financial risk.'
  },
  {
    institution: 'University of Nairobi',
    qualification: 'Bachelor of Science in Biochemistry',
    period: 'Graduated September 2023',
    description:
      'Developed strong analytical thinking, scientific reasoning, research capabilities and structured problem-solving skills.'
  }
];


  onImageError(): void {
    this.imageFailed = true;
  }

}
