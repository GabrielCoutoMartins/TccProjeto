import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})

export class HomePage implements OnInit {
	channelid: number;
	apikey: string;
	channels: Array<any>; 
  constructor() { }



  ngOnInit() {
  	let keys = Object.keys(localStorage).filter(k => k.startsWith('channel_'));
	this.channels = keys.map(k => JSON.parse(localStorage.getItem(k)));
	console.log(this.channels);
  }

  

}
