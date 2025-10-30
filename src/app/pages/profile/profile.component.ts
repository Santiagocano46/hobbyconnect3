import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  currentUser: any = JSON.parse(localStorage.getItem('currentUser') || '{}');
  userPosts: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    // Cargar publicaciones del usuario actual
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    this.userPosts = posts.filter((p: any) => p.username === this.currentUser.username);
  }

  onProfilePhotoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.currentUser.profilePhoto = reader.result as string;
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      };
      reader.readAsDataURL(file);
    }
  }

  saveProfile() {
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    alert('Perfil actualizado correctamente ✅');
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}









