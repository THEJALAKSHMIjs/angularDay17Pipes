import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
   RouterOutlet } from '@angular/router';
import { UserTransformPipe } from './user-transform.pipe';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, UserTransformPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'angularDay19Pipes';

  searchText: string = '';

  users = [
    { name: 'John', displayName: 'john_d', gender: 'Male' },
    { name: 'Anita', displayName: 'anita_s', gender: 'Female' }
  ];
}
