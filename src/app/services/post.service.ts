import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private posts: any[] = [];

  addPost(username: string, image: string) {
    const post = { username, image };
    this.posts.push(post);
    localStorage.setItem('posts', JSON.stringify(this.posts));
  }

  getPostsByUser(username: string) {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    return posts.filter((p: any) => p.username === username);
  }

  getAllPosts() {
    return JSON.parse(localStorage.getItem('posts') || '[]');
  }
}
