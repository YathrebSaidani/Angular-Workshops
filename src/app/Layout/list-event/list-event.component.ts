import { Component } from '@angular/core';
import { Event } from '../../models/event';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrls: ['./list-event.component.css']
})
export class ListEventComponent {
events: Event[] = [
  { 
    id: 1, 
    title: 'Conférence Angular', 
    location: 'Tunis', 
    date: new Date('2025-10-01'), 
    likes: 0, 
    imageUrl: '/images/angular.jpg'
  },
  { 
    id: 2, 
    title: 'Hackathon AI', 
    location: 'Sfax', 
    date: new Date('2025-10-12'), 
    likes: 0, 
    imageUrl: 'images/ai.jpg'
  },
  { 
    id: 3, 
    title: 'Salon IT', 
    location: 'Sousse', 
    date: new Date('2025-07-15'), 
    likes: 0, 
    imageUrl: 'images/salon.jpg'
  }
];


  searchText: string = '';

  like(event: Event) {
    if (new Date(event.date) >= new Date()) {
      event.likes++;
    }
  }

  isExpired(event: Event): boolean {
    return new Date(event.date) < new Date();
  }
}