
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  name = 'Arup Bera';

  designation = 'Software Developer';

  // Your joining date: July 2024
  joiningDate = new Date(2024, 6, 1);

  // Automatically calculate professional experience
  get experienceDuration(): string {

    const today = new Date();

    let totalMonths =
      (today.getFullYear() - this.joiningDate.getFullYear()) * 12 +
      (today.getMonth() - this.joiningDate.getMonth());

    // Check whether the current month's joining day has passed
    if (today.getDate() < this.joiningDate.getDate()) {
      totalMonths--;
    }

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years === 0) {
      return `${months} months`;
    }

    if (months === 0) {
      return `${years} ${years === 1 ? 'year' : 'years'}`;
    }

    return `${years} ${years === 1 ? 'year' : 'years'} and ${months} ${months === 1 ? 'month' : 'months'}`;
  }

  get description(): string {
    return `Hi, I’m a Software Developer with ${this.experienceDuration} of professional experience, crafting robust enterprise web applications. Working primarily with Angular, Java, and Spring Boot, I am passionate about turning complex requirements into clean, scalable, and user-friendly digital experiences.`;
  }
}
