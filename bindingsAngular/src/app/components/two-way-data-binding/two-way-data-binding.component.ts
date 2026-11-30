import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-data-binding',
  imports: [FormsModule],
  templateUrl: './two-way-data-binding.component.html',
  styleUrl: './two-way-data-binding.component.css'
})
export class TwoWayDataBindingComponent {
  name: string = "";
  nomeSalvo: string = "";
  teste(){
    if(this.name){
      this.nomeSalvo = this.name;
      console.log(this.name);
    }
  }

  limpar(){
    this.nomeSalvo = "";
    this.name = "";
  }
}
