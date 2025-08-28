import { Component, OnInit } from '@angular/core';
import { FlightService } from '../api/services/flight.service';
import { FlightRm } from '../api/models/flight-rm';
import { FormBuilder } from '@angular/forms';


@Component({
  selector: 'app-search-flights',
  templateUrl: './search-flights.component.html',
  styleUrl: './search-flights.component.css'
})
export class SearchFlightsComponent implements OnInit {
    searchResult: FlightRm[] = []

  constructor(private flightService: FlightService, private fb: FormBuilder) { }

  searchForm:any
  ngOnInit():void {
    //this.searchFlight();
    this.searchForm=this.fb.group({
      from:[''],
      destination:[''],
      fromDate:[''],
      toDate:[''],
      numberOfPassengers:[1] 
    })
  }


  searchFlight(){
    // this.flightService.flightGet$Plain({})
    //   .subscribe(response => this.searchResult = response); 
    this.flightService.searchFlight$Json(this.searchForm.value)
    .subscribe(response => {
    this.searchResult = response,this.handleError(response);
  });
  }

  private handleError(err:any){
    // console.log("Response error. status:", err.status);
    // console.log("Response error. status Text:", err.statusText);
    // console.log(err);
  }
}