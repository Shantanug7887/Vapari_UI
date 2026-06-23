import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BusinessProfileService } from '../../services/business-profile.service';

@Component({
  selector: 'app-business-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './business-profile.html',
  styleUrls: ['./business-profile.css']
})
export class BusinessProfile {

  profile = {
    businessName: '',
    phoneNumber: '',
    gstNumber: '',
    email: '',
    address: '',
    businessType: '',
    state: '',
    pincode: ''
  };

  constructor(
    private businessProfileService: BusinessProfileService
  ) { }

  saveProfile() {
    this.businessProfileService
      .saveProfile(this.profile)
      .subscribe({
        next: (res: any) => {
          alert('Profile Saved Successfully');
          console.log(res);
        },
        error: (err: any) => {
          console.log(err);
        }
      });
  }
}
