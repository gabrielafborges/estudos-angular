import { Component } from '@angular/core';
import { NgForOf } from '../../../../node_modules/@angular/common/common_module.d-NEF7UaHr';

@Component({
  selector: 'app-loop',
  imports: [],
  templateUrl: './loop.component.html',
  styleUrl: './loop.component.css'
})
export class LoopComponent {
  filmes = [
  {
    id: 1,
    title: 'Interestelar',
    originalTitle: 'Interstellar',
    overview: 'Exploradores viajam por um buraco de minhoca para garantir a sobrevivência da humanidade.',
    posterPath: 'https://picsum.photos/300/450?random=1',
    releaseDate: '2014-11-06',
    rating: 8.4,
    genres: ['Ficção Científica', 'Drama'],
    duration: 169,
  },
  {
    id: 2,
    title: 'Cidade de Deus',
    originalTitle: 'Cidade de Deus',
    overview: 'Dois garotos crescem na favela carioca e seguem caminhos opostos.',
    posterPath: 'https://picsum.photos/300/450?random=2',
    releaseDate: '2002-08-30',
    rating: 8.6,
    genres: ['Crime', 'Drama'],
    duration: 130,
  },
  {
    id: 3,
    title: 'A Origem',
    originalTitle: 'Inception',
    overview: 'Um ladrão especializado em invadir sonhos recebe a missão de plantar uma ideia.',
    posterPath: 'https://picsum.photos/300/450?random=3',
    releaseDate: '2010-07-16',
    rating: 8.4,
    genres: ['Ação', 'Ficção Científica'],
    duration: 148,
  },
  {
    id: 4,
    title: 'O Poderoso Chefão',
    originalTitle: 'The Godfather',
    overview: 'A saga da família Corleone e a transição de poder do patriarca para o filho.',
    posterPath: 'https://picsum.photos/300/450?random=4',
    releaseDate: '1972-03-24',
    rating: 8.7,
    genres: ['Crime', 'Drama'],
    duration: 175,
  },
  {
    id: 5,
    title: 'Parasita',
    originalTitle: 'Gisaengchung',
    overview: 'Uma família pobre se infiltra aos poucos na vida de uma família rica.',
    posterPath: 'https://picsum.photos/300/450?random=5',
    releaseDate: '2019-05-30',
    rating: 8.5,
    genres: ['Suspense', 'Drama'],
    duration: 132,
  },
];
}
