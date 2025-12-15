import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi College Of Engineering"
  person={
    name:'Ashmy',
    email:'ashmy123@gmail.com',
    phone:'85xxxxxxxx'
    
  }
  protected readonly title = signal('project2');
}
