import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SolCreateUpdateComponent } from "../sol-create-update/sol-create-update.component";


@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [FormsModule, CommonModule, SolCreateUpdateComponent],
  templateUrl: './solution.component.html',
  styleUrl: './solution.component.css'
})
export class SolutionComponent {
  title = 'mytest';
  //string, Number, boolean, date
  Name: string = "Abcdefgh";
  Version: number = 10;
  IsEligible: boolean = true;
  ChangedDate: Date = new Date();

  inputType: string = "checkbox";
  selectedvalue: string = '';

  Showsomemessage(){
    alert("Hi there...!");
  }

  Showsomemessageonclick(message: string){
    alert(message);
  }
}
