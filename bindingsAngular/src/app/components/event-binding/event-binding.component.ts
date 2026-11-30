import { Component } from '@angular/core';

@Component({
  selector: 'app-event-binding',
  imports: [],
  templateUrl: './event-binding.component.html',
  styleUrl: './event-binding.component.css'
})
export class EventBindingComponent {
  contador : number = 0;
  adicionarUm(){
    this.contador++;
  }
  SubtraiUm(){
    this.contador--;
  }
}
