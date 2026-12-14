
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

  projects = [
    {
      title: 'Enterprise Business Application',
      type: 'Professional Experience',
      description: 'Contributed to the development and maintenance of enterprise business applications for a major port, covering Finance, Railways, Shipping, Land & Estate, and Electricity domains.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'REST APIs', 'SQL'],
      icon: '🏢'
    },
    {
      title: 'Resume Builder',
      type: 'Personal Project',
      description: 'Developed a web application that allows users to enter personal details, education, work experience, and skills to create and export professional PDF resumes.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'REST APIs'],
      icon: '📄'
    }
  ];

}

