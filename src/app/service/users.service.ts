// src/app/services/users.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  // Direct JSON server URL (no proxy)
  private url = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  // Fetch all users
  getUsersList(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  // Add a new user
  saveUser(user: User): Observable<User> {
    return this.http.post<User>(this.url, user);
  }

  // Delete a user by ID
  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  // Get a specific user by ID
  selectUser(id: string): Observable<User> {
    return this.http.get<User>(`${this.url}/${id}`);
  }

  // Update user details
  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.url}/${user.id}`, user);
  }
}
