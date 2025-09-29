import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { VeiculoData, VeiculosAPI } from '../models/veiculo.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  private apiUrl = "http://localhost:3001"

  constructor(private http:HttpClient) { }

  getVehicles():Observable<VeiculosAPI>{
    return this.http.get<VeiculosAPI>(`${this.apiUrl}/vehicles`);
  }

  getVeihiclesByVin(vin:string):Observable<VeiculoData>{
    return this.http.post<VeiculoData>(`${this.apiUrl}/vehicleData`,{vin})
  }
}
