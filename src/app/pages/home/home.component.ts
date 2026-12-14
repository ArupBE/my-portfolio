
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

  description =
    'I am a Software Developer with experience in building enterprise web applications using Angular, Java, and Spring Boot. I enjoy developing responsive, scalable, and user-friendly applications.';

}
