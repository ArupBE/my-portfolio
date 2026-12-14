
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {

  skillCategories = [
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL']
    },
    {
      title: 'Frontend Development',
      icon: '🎨',
      skills: ['Angular', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design']
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['Java', 'Spring Framework', 'Spring Boot', 'REST APIs', 'Hibernate / JPA']
    },
    {
      title: 'Database',
      icon: '🗄️',
      skills: ['Oracle', 'PostgreSQL', 'MySQL']
    },
    {
      title: 'Tools & Technologies',
      icon: '🛠️',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'IntelliJ IDEA', 'Eclipse','inet Clear Reports']
    },
    {
      title: 'Core Concepts',
      icon: '🧠',
      skills: ['Object-Oriented Programming', 'Data Structures', 'Algorithms', 'Problem Solving']
    }
  ];

}
