import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent implements OnInit {
  currentUser: any = null;
  description: string = '';
  selectedImage: string | null = null;
  posts: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('currentUser');
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    this.currentUser = JSON.parse(user);
    this.posts = JSON.parse(localStorage.getItem('posts') || '[]');
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedImage = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  publish() {
    if (!this.description && !this.selectedImage) {
      alert('Escribe algo o selecciona una imagen para publicar.');
      return;
    }

    const newPost = {
      id: Date.now(),
      username: this.currentUser.username,
      description: this.description,
      image: this.selectedImage,
      date: new Date().toLocaleString(),
      likes: 0,
      likedBy: [] // guardamos quién dio like
    };

    this.posts.unshift(newPost);
    localStorage.setItem('posts', JSON.stringify(this.posts));

    this.description = '';
    this.selectedImage = null;

    alert('✅ Publicación creada con éxito');
  }

  toggleLike(post: any) {
    const user = this.currentUser.username;
    const index = post.likedBy.indexOf(user);

    if (index === -1) {
      post.likedBy.push(user);
      post.likes++;
    } else {
      post.likedBy.splice(index, 1);
      post.likes--;
    }

    localStorage.setItem('posts', JSON.stringify(this.posts));
  }

  deletePost(postId: number) {
    if (confirm('¿Seguro que quieres eliminar esta publicación?')) {
      this.posts = this.posts.filter(p => p.id !== postId);
      localStorage.setItem('posts', JSON.stringify(this.posts));
    }
  }

  hasLiked(post: any): boolean {
    return post.likedBy.includes(this.currentUser.username);
  }
}




