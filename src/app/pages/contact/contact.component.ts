import { Component } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  LucideAngularModule,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Download,
  FileText,
  Send,
  ExternalLink,
  CheckCircle,
  BriefcaseBusiness,
  CreditCard,
  Landmark,
  Code2,
  Layers,
  Server
} from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

  readonly MailIcon = Mail;
  readonly LinkedinIcon = Linkedin;
  readonly GithubIcon = Github;
  readonly MapPinIcon = MapPin;
  readonly DownloadIcon = Download;
  readonly FileIcon = FileText;
  readonly SendIcon = Send;
  readonly ExternalLinkIcon = ExternalLink;
  readonly CheckIcon = CheckCircle;
  readonly BriefcaseIcon = BriefcaseBusiness;

  // Replace with your actual professional details

  readonly email = 'brightonobadia058@gmail.com';
  readonly linkedinUrl = 'https://www.linkedin.com/in/brighton-obadia-69b6301a3/';
  readonly githubUrl = 'https://github.com/otsimi';

  readonly location = 'Nairobi, Kenya';

  readonly cvUrl = 'documents/brighton.obadia-cv.pdf';

  readonly contactForm;

  submitted = false;
  formFeedback = '';

  readonly professionalInterests = [

    {
      icon: CreditCard,
      title: 'Card Platform Engineering',
      description:
        'Card management, payment processing and card platform infrastructure.'
    },

    {
      icon: Landmark,
      title: 'Digital Banking',
      description:
        'Digital banking products, payment channels and financial service delivery.'
    },

    {
      icon: Server,
      title: 'Payment Infrastructure',
      description:
        'Payment middleware, transaction processing and platform reliability.'
    },

    {
      icon: Code2,
      title: 'Software Engineering',
      description:
        'Enterprise applications, frontend engineering and mobile development.'
    },

    {
      icon: Layers,
      title: 'Systems Integration',
      description:
        'REST APIs, banking integrations and interconnected financial systems.'
    },

    {
      icon: BriefcaseBusiness,
      title: 'Financial Technology',
      description:
        'Technology-driven financial solutions and financial engineering.'
    }

  ];

  constructor(private fb: FormBuilder) {

    this.contactForm = this.fb.nonNullable.group({

      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(100)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(150)
        ]
      ],

      subject: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(150)
        ]
      ],

      message: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(2000)
        ]
      ]

    });

  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {

    this.submitted = true;
    this.formFeedback = '';

    if (this.contactForm.invalid) {

      this.contactForm.markAllAsTouched();

      return;

    }

    if (!this.email) {

      this.formFeedback =
        'The contact email has not been configured yet.';

      return;

    }

    const { name, email, subject, message } =
      this.contactForm.getRawValue();

    const emailBody = [
      'Hello Brighton,',
      '',
      message,
      '',
      'Kind regards,',
      name,
      email
    ].join('\n');

    const mailtoLink =
      `mailto:${this.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;

    this.formFeedback =
      'Your email draft is ready. Please complete sending it in your email application.';

  }

  resetForm(): void {

    this.contactForm.reset();

    this.submitted = false;
    this.formFeedback = '';

  }

}
