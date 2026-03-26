import { Component } from '@angular/core';
import { Pokemon } from '../pokemon';

@Component({
  selector: 'app-my-input',
  standalone: false,
  templateUrl: './my-input.html',
  styleUrl: './my-input.css',
})
export class MyInput {
    id: string = '';

    pokemons = [
        new Pokemon(1, 'Bulbasaur'),
        new Pokemon(2, 'Ivysaur'),
        new Pokemon(3, 'Venusaur'),
        new Pokemon(4, 'Charmander'),
        new Pokemon(5, 'Charmeleon')
    ];
}
