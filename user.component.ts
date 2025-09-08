import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../models/user';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class UserComponent {
  @Input() user!: any;
}

