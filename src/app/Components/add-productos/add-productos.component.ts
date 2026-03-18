import { Component, OnInit } from '@angular/core';
import { IonItem, IonInput, IonLabel, IonButton } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-productos',
  templateUrl: './add-productos.component.html',
  styleUrls: ['./add-productos.component.scss'],
  imports: [IonItem, IonInput, IonLabel, IonButton, FormsModule],
  standalone: true,
})
export class AddProductosComponent implements OnInit {

  constructor() { }

  nombre: string = "";
  precio: number = 0;
  descripcion: string = "";
  urlImagen: string = "";
  puntuacion: number = 0;
  cantPersonas: number = 0;

  ngOnInit() {

    console.log(this.nombre);
    console.log(this.precio)
    console.log(this.descripcion)
    console.log(this.urlImagen)
    console.log(this.puntuacion)
    console.log(this.cantPersonas)

  }

}
