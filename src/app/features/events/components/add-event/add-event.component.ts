import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { futurDateValidator } from '../../../../shared/validators/futur-date.validator';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent {

  eventForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.eventForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(5), Validators.pattern("[a-zA-Z ]*")]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      date: ['', [Validators.required, futurDateValidator(7)]],
      price: ['', [Validators.required, Validators.pattern("^[0-9]+(\\.[0-9]+)?$")]],
      nbrPlaces: ['', [Validators.required, Validators.pattern("^[1-9][0-9]?$|^100$")]],
      image: ['']
    });
  }

  onSubmit() {
    if (this.eventForm.valid) {
      console.log('✅ New event:', this.eventForm.value);
    }
  }
}
