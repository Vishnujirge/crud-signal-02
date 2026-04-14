import { Routes } from '@angular/router';
import { Home } from './shared/componenets/home/home';
import { PostDashboard } from './shared/componenets/post-dashboard/post-dashboard';
import { PostForm } from './shared/componenets/post-form/post-form';
import { PostDetails } from './shared/componenets/post-details/post-details';

export const routes: Routes = [
  { path: '', component: PostDashboard },
  { path: 'posts', component: PostDashboard },
  { path: 'pots/add', component: PostForm },
  { path: 'posts/:id', component: PostDetails },
  { path: 'posts/:id/edit', component: PostForm },
];

// export const router : Routes=[                       
//     {path: '', component : PostDashboard},
//     {path :  ' posts', component: PostDashboard},
//     {path: 'posts/add ', component : PostForm},
//     {path : 'posts/:id' , component: PostDetails},
//     {path : 'post/:id/edit', component: PostForm}
// ]
