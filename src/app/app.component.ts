// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from './service/users.service';
import { User } from './interfaces/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  userList: User[] = [];
  selectedUser?: User;
  // local form model to avoid invalid two-way binding expressions
  userData: User = { name: '', email: '', age: 0, city: '' };

  constructor(private usersService: UsersService) {}

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.usersService.getUsersList().subscribe({
      next: data => this.userList = data,
      error: err => console.error('getUsers error', err)
    });
  }

  addUser() {
    if (!this.selectedUser) {
      this.usersService.saveUser(this.userData).subscribe({
        next: () => {
          this.getUsers();
          this.resetForm();
        },
        error: err => console.error('saveUser error', err)
      });
    } else {
      const userData = { ...this.userData, id: this.selectedUser.id };
      this.usersService.updateUser(userData).subscribe({
        next: () => {
          this.getUsers();
          this.resetForm();
          this.selectedUser = undefined;
        },
        error: err => console.error('updateUser error', err)
      });
    }
  }

  deleteUser(id: string) {
    this.usersService.deleteUser(id).subscribe({
      next: () => this.getUsers(),
      error: err => console.error('deleteUser error', err)
    });
  }

  selectUser(id: string) {
    this.usersService.selectUser(id).subscribe({
      next: data => {
        this.selectedUser = data;
        this.userData = { ...data }; // preload form
      },
      error: err => console.error('selectUser error', err)
    });
  }

  resetForm() {
    this.userData = { name: '', email: '', age: 0, city: '' };
  }

  cancelEdit() {
    this.selectedUser = undefined;
    this.resetForm();
  }
}
