import { NgModule } from "@angular/core";
import {MatButtonModule } from '@angular/material/button' 
import {MatSnackBarModule} from '@angular/material/snack-bar' 
import {MatCardModule} from '@angular/material/card' 
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner' 
import { MatDividerModule} from '@angular/material/divider'
import { MatDialogModule } from '@angular/material/dialog'



let matArr = [MatButtonModule, MatSnackBarModule, MatCardModule, MatProgressSpinnerModule, MatDividerModule, MatDialogModule]


@NgModule({
    imports : [...matArr],
    exports : [...matArr]
})
export class MaterialModules{

}