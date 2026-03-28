import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { DatosIngresoComponent } from '../../Components/datos-ingreso/datos-ingreso.component';
//Importacion 

import { DatosComponent } from '../datos/datos.component';
import { Person } from 'src/app/interface/persona';
@Component({
  selector: 'app-apis',
  templateUrl: './apis-productos.page.html',
  styleUrls: ['./apis-productos.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, DatosIngresoComponent, DatosComponent]
})
export class ApisPage implements OnInit {


  persona:Person={
    id:0,
    name:'',
    apellido:''
  }
  
  constructor() { }

  ngOnInit() {
  }


}
