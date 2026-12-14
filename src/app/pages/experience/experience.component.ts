
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {

  responsibilities = [
    'Developing and maintaining enterprise-level web applications using Angular, Java, and Spring Boot.',
    'Working on business modules covering Finance, Railways, Shipping, Land & Estate, and Electricity.',
    'Developing responsive user interfaces using Angular, TypeScript, HTML, CSS, and Tailwind CSS.',
    'Integrating frontend applications with REST APIs developed using Spring Boot.',
    'Debugging issues, performing testing, and improving application reliability and code quality.',
    'Collaborating with team members through code reviews and development activities.'
  ];

  technologies = [
    'Angular',
    'TypeScript',
    'Java',
    'Spring Boot',
    'REST APIs',
    'Hibernate / JPA',
    'SQL',
    'Tailwind CSS',
    'Git',
    'Postman'
  ];

  domains = [
    'Finance',
    'Railways',
    'Shipping',
    'Land & Estate',
    'Electricity'
  ];

}
