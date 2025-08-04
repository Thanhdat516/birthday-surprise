import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationOptions } from 'ngx-lottie';
import { AudioService } from 'src/services/services/audio.service';

@Component({
  selector: 'app-gift-box',
  templateUrl: './gift-box.component.html',
  styleUrls: ['./gift-box.component.scss'],
})
export class GiftBoxComponent implements OnInit {
  lidOpened = false;
  confettiOptions: AnimationOptions = {
    path: 'assets/ban-phao-hoa.json',
    autoplay: true,
    loop: true,
  };

  constructor(private router: Router, private audioService: AudioService) {}

  ngOnInit(): void {
    this.audioService.changeMusic('assets/happy-birthday-music.mp3');
    // Delay mở nắp hộp sau 2s
    setTimeout(() => {
      this.lidOpened = true;
    }, 2000);
  }

  goToMessage() {
    this.router.navigate(['/message']);
  }

  showButton = false;

  onTextAnimationEnd() {
    this.showButton = true;
  }
}
