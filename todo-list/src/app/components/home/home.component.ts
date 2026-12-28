import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';

interface ITarefa {
  id: number;
  nome: string;
  concluida: boolean;
}
@Component({
  selector: 'app-home',
  imports: [FormsModule, NgStyle],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})

export class HomeComponent {
  nomeDaTarefa = ''; //binding para capturar  o value do input
  listaDeTarefas: ITarefa[] = [];
  idDaTarefa = 0;


  adicionarTarefa(){
    if(this.nomeDaTarefa === ""){
      alert("Digite alguma tarefa")
    }else{

      this.listaDeTarefas.push(
        {id: this.idDaTarefa += 1, nome: this.nomeDaTarefa, concluida: false}
      )
      this.nomeDaTarefa = "";
    }
  }

  marcarTarefaComoConcluida(tarefaConcluida: ITarefa){//tarefaConcluida é o obj
    tarefaConcluida.concluida = !tarefaConcluida.concluida;
  }

  excluirTarefa(tarefaConcluida: ITarefa){
    let indiceDaTarefa = this.listaDeTarefas.indexOf(tarefaConcluida)
    this.listaDeTarefas.splice(indiceDaTarefa, 1)
  }

}
