import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DbStorageService } from '../services/db-storage.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: false
})
export class DetallePage implements OnInit {

  datos: any;

  constructor(private route: ActivatedRoute, private db:DbStorageService) {

    this.route.queryParams.subscribe(params => {
      if (params['datos']) {
        this.datos = JSON.parse(params['datos']);
      }
    });
  }
  async cambiarEstado() {
    try {
      
      const docActual = await this.db.getDataById(this.datos._id);
  
      
      this.datos.estado = this.datos.estado === "Pendiente" ? "Finalizado" : "Pendiente";
      this.datos._rev = docActual._rev;
  
      let res = await this.db.updateData(this.datos);
      if (res.ok) {
        console.log(`Tarea marcada como ${this.datos.estado}.`);
      } else {
        console.log("Error al actualizar el estado.");
      }
    } catch (error) {
      console.error("Error al cambiar estado:", error);
    }
  }
  
  

  ngOnInit() {
  }

}
