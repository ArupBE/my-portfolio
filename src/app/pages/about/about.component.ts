
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

  professionalSummary = `
    I am a Computer Science graduate and Software Developer
    currently working with the National Informatics Centre (NIC).
    I have experience developing enterprise-level web applications
    using Angular, Java, and Spring Boot.
  `;

  highlights = [
    {
      title: 'Enterprise Application Development',
      description: 'Experience developing business applications for Finance, Railways, Shipping, Land & Estate, and Electricity domains.'
    },
    {
      title: 'Frontend Development',
      description: 'Building responsive and user-friendly interfaces using Angular, TypeScript, HTML, CSS, and Tailwind CSS.'
    },
    {
      title: 'Backend Development',
      description: 'Developing REST APIs and backend services using Java, Spring Boot, Hibernate, and SQL.'
    },
    {
      title: 'Problem Solving',
      description: 'Interested in writing clean code, debugging applications, improving performance, and learning new technologies.'
    }
  ];

}
