import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FlightService } from '../api/services';
import { BookDto, FlightRm } from '../api/models';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthServiceService } from '../auth/auth-service.service';

@Component({
  selector: 'app-book-flight',
  templateUrl: './book-flight.component.html',
  styleUrls: ['./book-flight.component.css'] // ✅ fixed 'styleUrl' typo
})
export class BookFlightComponent implements OnInit {
  flightId: string = 'not loaded';
  flight: FlightRm = {};
  form!: FormGroup; // Use definite assignment assertion

  constructor(
    private route: ActivatedRoute,
    private flightService: FlightService,
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthServiceService,
  ) {}

  ngOnInit(): void {
    // Build reactive form after fb is initialized
    this.form = this.fb.group({
      number: [1,Validators.compose([Validators.required,Validators.min(1), Validators.max(254)])]
    });
    if (!this.authService.currentUser) {
      this.router.navigate(['/register-passenger']);
    }

    this.route.paramMap.subscribe(params => {
     this.findFlight(params.get('flightId'));
    });
  }
  private findFlight=(flightId: string | null)=> {
  this.flightId = flightId ?? 'not passed';
  this.flightService.findFlight$Json({ id: this.flightId })
    .subscribe({
      next: flight => this.flight = flight,
      error: err => this.handleError(err)
    });
}

  
    private handleError=(err:any)=>{
      if (err.status === 404) {
        alert('Flight not found!');
        this.router.navigate(['/search-flights']);
      }

           if (err.status === 409) {
        console.log("err:"+err);
        alert(JSON.parse(err.error).message);
      }

    console.log("Response error. status:", err.status);
    console.log("Response error. status Text:", err.statusText);
    console.log(err);
  }

  book() {

    if(this.form.invalid) {
     alert('Please fill in all required fields.');     
     return;
    }
    console.log(`Booking ${this.form.get('number')?.value} passengers for the flight: ${this.flight.id}`);

    const booking: BookDto = {
      flightId: this.flight.id,
      passengerEmail: this.authService.currentUser?.email,
      numberofSeats: this.form.get('number')?.value
    }
    this.flightService.bookFlight({ body: booking })
      .subscribe(_ => this.router.navigate(['/my-booking']),
        this.handleError)

  }

  get number(){
    return this.form.get('number');
  }
}
