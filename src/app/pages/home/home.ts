import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  locations = [
    {
      name: 'France',
      desc: 'The largest country in Western Europe, long a gateway between northern and southern regions.',
      img: 'assets/locations/france.jpg'
    },
    {
      name: 'Seoul',
      desc: 'Special City and capital of South Korea; a dynamic hub of technology and culture.',
      img: 'assets/locations/seoul.jpg'
    },
    {
      name: 'San Francisco',
      desc: 'Cultural and financial center of the western United States; one of the most cosmopolitan cities.',
      img: 'assets/locations/sf.jpg'
    },
    {
      name: 'Boston',
      desc: 'Known for baked beans, Fenway Park, the Boston Marathon, and the iconic Cheers bar.',
      img: 'assets/locations/boston.jpg'
    }
  ];
}
