
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  contactDetails = [
    {
      title: 'Email',
      value: 'arupb0527@gmail.com',
      link: 'mailto:arupb0527@gmail.com',
      icon: '✉️'
    },
    {
      title: 'Phone',
      value: '7797009070',
      link: 'tel:7797009070',
      icon: '📞'
    },
    {
      title: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://linkedin.com/in/arup-bera-7b660425a',
      icon: '💼'
    }
  ];

}
