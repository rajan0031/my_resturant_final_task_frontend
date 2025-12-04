import { Component } from '@angular/core';
import axios from 'axios';
import { host } from '../../utils/Backend_apis';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup-login-comp',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup-login-comp.html',
  styleUrls: ['./signup-login-comp.css']
})
export class SignupLoginComp {
  isSignup = true;

  user = {
    name: '',
    email: '',
    password: '',
    role: 1
  };


  constructor(private router: Router) { }

  async signup() {
    const mutation = `
      mutation AddUser($user: UserInput!) {
        usermutation {
          adduser(user: $user) {
            id
            name
            email
          }
        }
      }
    `;

    try {
      const response = await axios.post(host, {
        query: mutation,
        variables: { user: this.user }
      });

      if (response.data.errors) {
        console.error('Signup error:', response.data.errors);
        alert('Signup failed: ' + response.data.errors[0].message);
      } else if (response.data.data?.usermutation?.adduser) {
        console.log('Signup success:', response.data.data.usermutation.adduser);
        this.router.navigate(["/menu"]);
        alert('User signed up successfully!');
      } else {
        alert('Unexpected response from server.');
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Signup failed. Check console for details.');
    }
  }

  async login() {
    const mutation = `
    mutation LoginUser($email: String!, $password: String!) {
      usermutation {
        loginuser(email: $email, password: $password)
      }
    }
  `;

    try {
      const response = await axios.post(host, {
        query: mutation,
        variables: {
          email: this.user.email,
          password: this.user.password
        }
      });

      if (response.data.errors) {
        console.error('Login error:', response.data.errors);
        alert('Login failed: ' + response.data.errors[0].message);
      } else if (response.data.data?.usermutation?.loginuser) {
        const message = response.data.data.usermutation.loginuser;
        console.log('Login success:', message);
        this.router.navigate(["/menu"]);
        alert(message); // will show "Login SuccessFull"
      } else {
        alert('Unexpected response from server.');
      }
    } catch (error) {
      console.error('Network/Server error:', error);
      alert('Login failed. Check console for details.');
    }
  }


}
