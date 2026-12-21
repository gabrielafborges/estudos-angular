import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [FormsModule, NgStyle],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  nomeDaTarefa = "" //binding para capturar oq o value do input
  tasksList: string[] = []; //array para guardar a lista de tarefas
  tarefaConcluida: boolean = false;

  adicionar(){
    if(this.nomeDaTarefa.length > 0){
     this.tasksList.push(//adicionando a tarefa no array
      this.nomeDaTarefa
     )
    }
    this.nomeDaTarefa = "" //zerando o input
  }

  marcarComoConcluida(task: string){
    this.tarefaConcluida = !this.tarefaConcluida;
  }


  deletTask(taskToDelet: string){
   const updatedList = this.tasksList.filter(tarefaAtual => tarefaAtual !== taskToDelet)
   this.tasksList = updatedList;
  }
}
