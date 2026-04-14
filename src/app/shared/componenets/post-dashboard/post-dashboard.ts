import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../../service/post-service';
import { JsonPipe } from '@angular/common';
import { MATERIAL_IMPORTS } from '../../const/material';
import { PostCard } from '../post-card/post-card';

@Component({
  selector: 'app-post-dashboard',
  imports: [...MATERIAL_IMPORTS, PostCard],
  // imports: JsonPipe,
  templateUrl: './post-dashboard.html',
  styleUrl: './post-dashboard.scss',
})
export class PostDashboard implements OnInit {
  post = signal('hi');

  // constructor(private _postService: PostService) {}
  _postService = inject(PostService);

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this._postService.fetchPosts().subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (err) => {
        console.log(err);
        //snackBar
      },
    });
  }
}
