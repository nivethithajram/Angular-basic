import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Post, PostService} from '../services/user.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-httpclient',
  standalone: true,
  imports: [CommonModule,HttpClientModule,FormsModule],
  templateUrl: './httpclient.component.html',
  styleUrl: './httpclient.component.css'
})
export class HttpclientComponent {
   posts: Post[] = [];
  post: Post = { title: '', body: '' };

  constructor(private postService: PostService) {
    this.loadPosts();
  }

  loadPosts() {
    this.postService.getPosts().subscribe(data => this.posts = data.slice(0, 5)); // only show top 5
  }

  onSubmit() {
if (this.post.id) {
  this.postService.updatePost(this.post).subscribe(() => {
    const index = this.posts.findIndex(p => p.id === this.post.id);
    this.posts[index] = { ...this.post };
    this.post = { title: '', body: '' };
  });
} else {
  this.postService.addPost(this.post).subscribe((newPost) => {
    this.posts.unshift({ ...newPost, id: Date.now() }); // fake id
    this.post = { title: '', body: '' };
  });
}
  }

  editPost(p: Post) {
    this.post = { ...p };
  }

deletePost(id: number) {
  this.postService.deletePost(id).subscribe(() => {
    this.posts = this.posts.filter(p => p.id !== id);
  });
}
}
