
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })  
export class Api {
checkStatus(ticketId: string) {
  return this.http.get(this.base + 'tickets/checkstatus/' + ticketId);
}
cancelTicket(ticketId: string) {
  return this.http.delete(this.base + 'tickets/cancel/' + ticketId);
}
  private base = 'https://railway.stepprojects.ge/api/';

  constructor(private http: HttpClient) {}


  getTrains() {
    throw new Error('Method not implemented.');
  }
  getAvailableSeats(id: number) {
    throw new Error('Method not implemented.');
  }
bookTicket(payload: any) {
  return this.http.post(
    'https://railway.stepprojects.ge/api/tickets/register',
    payload,
    {
      responseType: 'text' as const
    }
  );
}

  getAll(endpoint: string) {
    return this.http.get(this.base + endpoint);
  }
login(obj: any) {
  return this.http.post(
    "https://restaurantapi.stepacademy.ge/api/auth/login",
    obj,
    {
      headers: {
        "X-API-KEY": "14c34c99-91b6-41a8-ad96-f4d3dc43e35b",
        "Content-Type": "application/json"
      }
    }
  );
}
  register(obj: any) {
    return this.http.post(
      "https://restaurantapi.stepacademy.ge/api/auth/register",
    obj,
      {
        headers: {
          "X-API-KEY": "14c34c99-91b6-41a8-ad96-f4d3dc43e35b"
        }
      }
    );
  }

verify(obj: any) {
  return this.http.put(
    "https://restaurantapi.stepacademy.ge/api/auth/verify-email?X-API-KEY=14c34c99-91b6-41a8-ad96-f4d3dc43e35b",
    {
      verify: obj.verify,
      Email: obj.Email,
      Code: obj.Code
    },
    {
      headers: {
        "X-API-KEY": "14c34c99-91b6-41a8-ad96-f4d3dc43e35b",
        "Content-Type": "application/json"
      }
    }
  );
}
}