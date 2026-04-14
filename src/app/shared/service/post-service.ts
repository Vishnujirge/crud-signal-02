import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Ipost } from '../module/ipost';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  // constructor(private http: HttpClient) {}

  private _http = inject(HttpClient);

  // private readonly BASE_URL: string = 'https://codeblog-database-default-rtdb.firebaseio.com';
  // private readonly POST_API: string = `${this.BASE_URL}/posts.json`;
  private readonly BASE_URL = 'https://codeblog-database-default-rtdb.firebaseio.com';
  private readonly POST_API = `${this.BASE_URL}/posts.json`;
  // private readonly POST_API = `  https://crud-b17-js-default-rtdb.firebaseio.com/posts.json`;
  postSignal = signal<Ipost[]>([]);
  selectedPost = signal<Ipost[]>([])

  fetchPosts(): Observable<Ipost[]> {
    return this._http.get(this.POST_API).pipe(
      map((res: any) => {
        let postArr: Array<Ipost> = [];
        for (const key in res) {
          postArr.push({ ...res[key], id: key });
        }
        return postArr;
      }), // map ne jo return kiya hai wahi tap ke cbFub wahi val lake dega // postArr
      tap((post) => {
        this.postSignal.set(post);
        console.log('DATA FROM API 👉', post);
      }),
    );
  }
}
