import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: any[] = [];
  private loggedUser: any = null;

  constructor() {}

  register(username: string, password: string) {
    const exists = this.users.find(u => u.username === username);
    if (exists) return false;

    const newUser = {
      username,
      password,
      profilePhoto: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' // foto por defecto
    };
    this.users.push(newUser);
    localStorage.setItem('users', JSON.stringify(this.users));
    return true;
  }

  login(username: string, password: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === username && u.password === password);
    if (user) {
      this.loggedUser = user;
      localStorage.setItem('currentUser', username);
      return true;
    }
    return false;
  }

  getCurrentUser() {
    const username = localStorage.getItem('currentUser');
    if (!username) return null;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find((u: any) => u.username === username);
  }

  updateProfilePhoto(username: string, newPhoto: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === username);
    if (user) {
      user.profilePhoto = newPhoto;
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  searchUsers(term: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.filter((u: any) =>
      u.username.toLowerCase().includes(term.toLowerCase())
    );
  }
}


