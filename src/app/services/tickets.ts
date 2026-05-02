import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  registerTicket(payload: { trainId: number; date: string; email: string; phoneNumber: string; people: { seatId: string; name: string; surname: string; idNumber: string; status: string; payoutCompleted: boolean; }[]; }) {
    throw new Error('Method not implemented.');
  }
  getAvailableSeats(id: number) {
    throw new Error('Method not implemented.');
  }

  private base = 'https://railway.stepprojects.ge/api';
 
  constructor(private http: HttpClient) {}
 
getVagonSeats(vagonId: number): Observable<any> {
  return this.http.get(`${this.base}/getvagon/${vagonId}`);
}

bookTicket(data: any): Observable<string> {
  return this.http.post(`${this.base}/tickets/register`, data, {
    responseType: 'text'
  });
}
cancelTicket(ticketId: string): Observable<string> {
  return this.http.delete(`${this.base}/tickets/cancel/${ticketId}`, {
    responseType: 'text'
  });
}
}