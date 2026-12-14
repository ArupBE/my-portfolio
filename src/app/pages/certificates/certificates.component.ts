
import { Component } from '@angular/core';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [],
  templateUrl: './certificates.component.html',
  styleUrl: './certificates.component.css'
})
export class CertificatesComponent {

  
certificates = [
  {
    title: 'Python Programming for Everybody',
    provider: 'Coursera',
    icon: '🐍',
    link: 'https://coursera.org/verify/5L2J9T3MJ6BD'
  },
  {
  title: 'Industrial Training Program',
  provider: 'MyWBUT',
  icon: '💻',
  link: '/assets/certificates/mywbut-certificate.pdf'
  },
  {
    title: 'The Web Developer Bootcamp 2023',
    provider: 'Udemy',
    icon: '🌐',
    link: 'https://www.udemy.com/certificate/UC-21818a97-55aa-4ec5-bf7d-0222fd63d008/'
  }
];
}