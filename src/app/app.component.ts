import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { SolutionComponent } from './component/solution/solution.component';
import { SolCreateUpdateComponent } from './component/sol-create-update/sol-create-update.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule,CommonModule, SolutionComponent, SolCreateUpdateComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
    currentComp: string = '';

    changeTab(compname: string){
      this.currentComp = compname;
    }

}
