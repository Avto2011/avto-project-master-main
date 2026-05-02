import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../services/tickets';
import { RouterLink } from '@angular/router';

interface Train {
  id: number;
  number: string;
  name: string;
  from: string;
  to: string;
  departure: string;
  arrive: string;
  price: number;
  vagons: { id: number; name: string; seats: any[] | null }[];
}

interface Passenger {
  seatId: string;
  firstName: string;
  lastName: string;
  idNumber: string;
}

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tickets.html',
  styleUrl: './tickets.scss',
})
export class Tickets implements OnInit {

  train: Train | null = null;
  loading = false;
  error = '';

  email = '';
  phone = '';
  agreeToTerms = false;
  selectedVagonId: number | null = null;

  ticketCode: string = '';

  passengers: Passenger[] = [
    { seatId: '', firstName: '', lastName: '', idNumber: '' },
    { seatId: '', firstName: '', lastName: '', idNumber: '' },
  ];

  constructor(
    private api: TicketService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTrain();
  }

  loadTrain(): void {
    const data = localStorage.getItem('selectedTrain');
    if (data) {
      this.train = JSON.parse(data);
    }
  }


  chooseSeat(index: number): void {
  if (!this.selectedVagonId) {
    alert('გთხოვთ აირჩიოთ ვაგონი');
    return;
  }

  this.api.getVagonSeats(Number(this.selectedVagonId)).subscribe({
    next: (res: any) => {

      console.log('VAGON RESPONSE:', res);

      const vagon = res?.[0]; 

      if (!vagon || !vagon.seats) {
        this.error = 'ვაგონი არ მოიძებნა';
        return;
      }

      const freeSeat = vagon.seats.find((s: any) => s.isOccupied === false);

      console.log('FREE SEAT:', freeSeat);

      if (!freeSeat) {
        this.error = 'თავისუფალი ადგილი არ არის';
        return;
      }

      this.passengers = this.passengers.map((p, i) =>
        i === index
          ? { ...p, seatId: freeSeat.seatId }
          : p
      );

      console.log('UPDATED PASSENGERS:', this.passengers);

      this.cdr.detectChanges();
    },
    error: (err) => {
      console.log(err);
      this.error = 'ადგილების ჩატვირთვა ვერ მოხერხდა';
    }
  });
}

 
get total(): number {
  if (!this.train) return 0;

  const price = Number(this.train.price) || 0;

  const count = this.passengers.filter(
    p => p.seatId && p.seatId.trim() !== ''
  ).length;

  return count * price;
}


  register(): void {

  this.cdr.detectChanges();

  if (!this.train) {
    alert('Train არ არის ჩატვირთული');
    return;
  }

  const validPassengers = this.passengers.filter(
    p => p.seatId && p.seatId.trim() !== ''
  );

  console.log('PASSENGERS:', this.passengers);
  console.log('VALID:', validPassengers);

  if (validPassengers.length === 0) {
    alert('გთხოვთ აირჩიოთ მინიმუმ 1 ადგილი');
    return;
  }

  const payload = {
    trainId: this.train.id,
    date: new Date().toISOString(),
    email: this.email,
    phoneNumber: this.phone,
    people: validPassengers.map(p => ({
      seatId: p.seatId,
      name: p.firstName,
      surname: p.lastName,
      idNumber: p.idNumber,
      status: 'active',
      payoutCompleted: false,
    })),
  };

  console.log('PAYLOAD:', payload);
  console.log('SEATS:', this.passengers.map(p => p.seatId));
this.api.bookTicket(payload).subscribe({
  next: (res: string) => {

    console.log('RAW RESPONSE:', res);

    const ticketId = res.split(':').pop()?.trim();

    this.ticketCode = ticketId || '';

    alert(res);
  },
  error: (err) => {
    console.log('ERROR:', err);
    alert('რეგისტრაცია ვერ მოხერხდა');
  }
});
  }
}