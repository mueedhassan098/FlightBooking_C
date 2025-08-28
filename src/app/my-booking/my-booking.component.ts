import { Component, OnInit } from '@angular/core';
import { BookDto, BookingRm } from '../api/models';
import { BookingService } from '../api/services';
import { AuthServiceService } from '../auth/auth-service.service';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-my-booking',
  templateUrl: './my-booking.component.html',
  styleUrls: ['./my-booking.component.css']
})
export class MyBookingComponent implements OnInit {
  
  bookings!:BookingRm[];

  constructor(private bookingService:BookingService,
              private authService:AuthServiceService,
              ){}
  
  ngOnInit(): void {
     

    this.bookingService.listBooking$Json({email: this.authService.currentUser?.email?? '' })
    .subscribe(booking => {
      this.bookings = booking, this.handleError;
    });
  }

  private handleError(error: any){
    console.log('Response Error, Status:', error.status);
    console.log('Response Error, Status Text:', error.statusText);
    console.log( error);
  } 

cancelBooking(booking: BookingRm) {
  const dto: BookDto = {
    flightId: booking.flightId,
    numberofSeats: booking.numberOfBookSeats,
    passengerEmail: booking.passengerEmail
  };

  this.bookingService.cancelBooking({ body: dto })
    .subscribe({
      next: () => {
        // booking list update
        this.bookings = this.bookings.filter(b => b !== booking);
      },
      error: err => this.handleError(err)
    });
}
}