import { Component, OnInit } from '@angular/core';
import { IonItem,IonLabel,IonInput,IonButton } from '@ionic/angular';


@Component({
  selector: 'app-entrega',
  templateUrl: './entrega.component.html',
  styleUrls: ['./entrega.component.scss'],
  standalone:true,
  imports:[IonItem,IonLabel,IonInput,IonButton]
})
export class EntregaComponent  implements OnInit {

  constructor() { }
    bloqueado: boolean = false;
  nombre:string = "Kevin Reyes"
  direccion:string = "calle 23 sur # 23 E - 23"
  telefono:string = "312132312312"
  ciudad:string = "Bogotá"


  ngOnInit()
   {
        this.bloqueado = !this.bloqueado;

  }

}
