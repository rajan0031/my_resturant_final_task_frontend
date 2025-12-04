import { Injectable } from '@angular/core';
import axios from 'axios';
import { host } from '../utils/Backend_apis';

@Injectable({
  providedIn: 'root',
})
export class ReservationsService {
  async getAllReservations() {
    const query = `
      query {
        reservationQuery {
          reservations {
            id
            userId
            customerName
            email
            phoneNumber
            partySize
            specialRequest
            reservationDate
          }
        }
      }
    `;
    try {
      const response = await axios.post(
        host,
        { query },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.reservationQuery?.reservations || [];
    } catch (error) {
      console.error('Error fetching reservations:', error);
      return [];
    }
  }

  async createReservation(reservation: any) {
    const mutation = `
      mutation CreateReservation($reservation: ReservationInput!) {
        reservationMutation {
          createReservation(reservation: $reservation) {
            id
            userId
            customerName
            email
            phoneNumber
            partySize
            specialRequest
            reservationDate
          }
        }
      }
    `;
    try {
      const response = await axios.post(
        host,
        { query: mutation, variables: { reservation } },
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response.data.data?.reservationMutation?.createReservation;
    } catch (error) {
      console.error('Error creating reservation:', error);
      throw error;
    }
  }
}
