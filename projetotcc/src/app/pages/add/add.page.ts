import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import * as $ from 'jquery';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-add',
  templateUrl: './add.page.html',
  styleUrls: ['./add.page.scss'],
})

export class AddPage implements OnInit {
	checkprivado: boolean;
	channel_id: number;
	api_key: string;
  check = 0;
	//channel_id = 910963;
	//api_key = 'P4HUM1A2ZY39KJA7';


  constructor(public alertController: AlertController) {

}

  ngOnInit() {

  }


  async presentAlert() {
    const alert = await this.alertController.create({
      cssClass: 'my-custom-class',
      header: 'Erro',
      message: 'Não foi possivel encontrar o canal, cheque os parametros novamente',
      buttons: ['OK']
    });
	await alert.present();
  }





  loadData() {
    // variable for the data point

    var name;
    // get the data from thingspeak
    $.getJSON('https://api.thingspeak.com/channels/' + this.channel_id + '/status.json?api_key=' + this.api_key, (data) => {

      //localStorage.setItem('channelId', this.channel_id.toString());
      //localStorage.setItem('apiKey', this.api_key);
      name = data.channel.name;
      let uid = 'channel_' + +new Date()
      localStorage.setItem(uid, JSON.stringify({uid: uid, channelid: this.channel_id, apikey: this.api_key, nome: name}));

      // get the data point
      window.location.href = "/home"

    }).fail((err)=>{
    	console.log("erro");
    	this.presentAlert();
    });
  }



  updatePrivado() {

  	var text = document.getElementById("text");
  	if (this.checkprivado == true){
  		text.style.display = "block";
  	} else {
  		text.style.display = "none";
  	}

    
  }
}

