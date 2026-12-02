import { Component } from '@angular/core';

@Component({
  selector: 'app-loop',
  imports: [],
  templateUrl: './loop.component.html',
  styleUrl: './loop.component.css'
})
export class LoopComponent {
  produtos = [
    { id: 101, nome: 'Teclado Mecânico', preco: 350.00, disponivel: true },
    { id: 102, nome: 'Mouse Sem Fio', preco: 180.50, disponivel: true },
    { id: 103, nome: 'Monitor 27"', preco: 1450.00, disponivel: false }
  ]

}
