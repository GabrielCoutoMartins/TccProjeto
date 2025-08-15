import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {DomSanitizer} from '@angular/platform-browser';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
})
export class DetailsPage implements OnInit {
	uid: string;
	channel: string;

  constructor(private route: ActivatedRoute, private sanitizer:DomSanitizer) { }

  sanitize(url) {
  	return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  ngOnInit() {
  	this.uid = this.route.snapshot.paramMap.get('uid');
    this.channel = JSON.parse(localStorage.getItem(this.uid));
    console.log(this.channel);
  }

}
