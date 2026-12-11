import { Component } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-ng-style',
  imports: [NgStyle],
  templateUrl: './ng-style.component.html',
  styleUrl: './ng-style.component.css'
})
export class NgStyleComponent {
  fontSize: number = 15;
  textColor: 'red' | 'orange' = 'orange'

  aumentarFonte(){
    this.fontSize += 5;
  }

  diminuirFonte(){
    this.fontSize -= 5;
  }


}
