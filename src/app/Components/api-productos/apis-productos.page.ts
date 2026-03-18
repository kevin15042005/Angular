import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

//Importacion 

import { DatosComponent } from '../datos/datos.component';
@Component({
  selector: 'app-apis',
  templateUrl: './apis-productos.page.html',
  styleUrls: ['./apis-productos.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, DatosComponent]
})
export class ApisPage implements OnInit {



  
  constructor() { }

  ngOnInit() {
  }

}
