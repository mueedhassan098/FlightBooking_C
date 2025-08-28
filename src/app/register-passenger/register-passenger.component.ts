import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../api/services';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthServiceService } from '../auth/auth-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-register-passenger',
  templateUrl: './register-passenger.component.html',
  styleUrl: './register-passenger.component.css'
})
export class RegisterPassengerComponent implements OnInit {


  constructor(private passengerService: PassengerService,
     private formBuilder: FormBuilder,
     private authService:AuthServiceService,
     private router:Router,
     private activatedRoute: ActivatedRoute
    ) { }

    requestedUrl?:string = undefined;

  form: any;
  
  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params=>{
      this.requestedUrl = params['requestedUrl'];
    })


    this.form = this.formBuilder.group({
      email: ['',Validators.compose([Validators.required, Validators.minLength(3), Validators.maxLength(100)])],
      firstName: ['', Validators.compose([Validators.required, Validators.minLength(2), Validators.maxLength(35)])],
      lastName: ['', Validators.compose([Validators.required, Validators.minLength(2), Validators.maxLength(35)])],
      isFemale: [true, Validators.required]
    });
  }

  checkPassenger():void{
    const params={email:this.form.get('email')?.value}

    this.passengerService.findPassenger$Json(params)
    .subscribe(this.login, e=>{
      if(e.status != 404)
        console.error(e)
    }
      // console.log("Passenger exists logging now:", this.login());
    )
  }

  register(){
    if(this.form.invalid) return;

    console.log("Form Values:", this.form.value);

    this.passengerService.registerPassenger({ body: this.form.value })
    .subscribe(this.login, console.error);
  }

  private login =()=>{
    this.authService.loginUser({ email: this.form.get('email')?.value })
    this.router.navigate([this.requestedUrl ?? '/search-flights'])
  }
}
