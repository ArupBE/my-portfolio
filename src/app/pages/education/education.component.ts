
import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {

  education = [
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science and Engineering',
      institution: 'Haldia Institute of Technology',
      duration: 'July 2019 - July 2023',
      result: 'CGPA: 8.93',
      icon: '🎓'
    },
    {
      degree: 'Higher Secondary',
      field: 'Class XII',
      institution: 'West Bengal Council of Higher Secondary Education',
      duration: '',
      result: 'Percentage: 70%',
      icon: '📚'
    },
    {
      degree: 'Secondary',
      field: 'Class X',
      institution: 'West Bengal Board of Secondary Education',
      duration: '',
      result: 'Percentage: 80%',
      icon: '🏫'
    }
  ];

}
