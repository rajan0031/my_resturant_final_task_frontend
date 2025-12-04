import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationsService } from '../reservations-service';

@Component({
  selector: 'app-reservation-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-page.html',
  styleUrls: ['./reservation-page.css'],
})
export class ReservationPage {
  reservations: any[] = [];
  newReservation = {
    userId: 0,
    customerName: '',
    email: '',
    phoneNumber: '',
    partySize: 1,
    specialRequest: '',
    reservationDate: ''
  };

  constructor(private reservationsService: ReservationsService) {}

  async ngOnInit() {
    this.reservations = await this.reservationsService.getAllReservations();
  }

  async createReservation() {
    try {
      const created = await this.reservationsService.createReservation(this.newReservation);
      alert(`Reservation created for ${created.customerName} on ${created.reservationDate}`);
      this.reservations = await this.reservationsService.getAllReservations();
      this.resetForm();
    } catch {
      alert('Failed to create reservation.');
    }
  }

  resetForm() {
    this.newReservation = {
      userId: 0,
      customerName: '',
      email: '',
      phoneNumber: '',
      partySize: 1,
      specialRequest: '',
      reservationDate: ''
    };
  }
}
