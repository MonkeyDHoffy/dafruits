import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';  
import { Singlefruit } from './singlefruit/singlefruit';
import { Fruitlistdata } from '../fruitlistdata';


@Component({
  selector: 'app-fruitlist',
  imports: [CommonModule, Singlefruit],
  templateUrl: './fruitlist.html',
  styleUrl: './fruitlist.scss',
})
export class Fruitlist {

  fruitlistdata = inject(Fruitlistdata);

  fontColorGood: string = '#4CAF50'; // Grün für gute Bewertungen
  fontColorBad: string = '#F44336'; // Rot für schlechte Bewertungen

  fruitlist = this.fruitlistdata.fruitlist;

  numLog(index: number){
    console.log("Index im Array:", index);
  }

  addComment(comment: string, index: number) {
    this.fruitlistdata.addComment(comment, index);
  }

}
