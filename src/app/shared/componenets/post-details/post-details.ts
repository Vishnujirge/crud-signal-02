import { Component } from '@angular/core';
import { Ipost } from '../../module/ipost';
import { MATERIAL_IMPORTS } from '../../const/material';

@Component({
  selector: 'app-post-details',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './post-details.html',
  styleUrl: './post-details.scss',
})
export class PostDetails {
  //old way ang@14-> 
  // get id >> API call >> get object from next method >> store in TS prop
  // post !: Ipost

  // insted of this we use signal - from service



}
