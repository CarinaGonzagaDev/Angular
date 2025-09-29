import { Component, EnvironmentInjector, OnInit } from '@angular/core';
import { HeaderComponent } from "../../../../../Angular/src/app/components/base/header/header.component";
import { Router } from "@angular/router";
import { DashboardServiceService } from '../../../../../Angular/src/app/services/dashboard-service.service'
import { Veiculo, Veiculos } from '../../../../../Angular/src/app/models/veiculo.model';

@Component({
  selector: 'app-dashboard',
  imports: [HeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  constructor(private dashboard: DashboardServiceService, router: Router) { }

  vehicle: Veiculo = {} as Veiculo;
  vehicles: Veiculos = [];


  ngOnInit(): void {
    this.getVehicles();
  }

  getVehicles() {
    this.dashboard.getVehicles().subscribe((vehicle: Veiculos) => {
      this.vehicles = vehicle;
    })
  }

  getSelectVehicle(event: Event): void {
    const select = event.target as HTMLSelectElement;
      for (let car in this.vehicles) {
        console.log(this.vehicles[car])
        if (this.vehicles[car].id === Number(select.value)) {
          this.vehicle = this.vehicles[car]
        }
      }
  }
}
