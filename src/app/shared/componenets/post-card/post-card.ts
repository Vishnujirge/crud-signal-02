import { Component, Input } from '@angular/core';
import { Ipost } from '../../module/ipost';
import { MatCard } from "@angular/material/card";
import { MATERIAL_IMPORTS } from '../../const/material';

@Component({
  selector: 'app-post-card',
  imports: [...MATERIAL_IMPORTS],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
})
export class PostCard {
@Input()postObj !:Ipost
}
