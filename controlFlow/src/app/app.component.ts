import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CondicionaisComponent } from './components/condicionais/condicionais.component';
import { LoopComponent } from './components/loop/loop.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CondicionaisComponent,
    LoopComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'controlFlow';
}
