import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AudioService } from 'src/services/services/audio.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class LandingComponent {
  constructor(private router: Router, private audioService: AudioService) {}
  private countdownInterval: any;
  timeLeft = { hours: '00', minutes: '00', seconds: '00' };
  canOpenGift = false;
  countdownFinished = false;
  ngOnInit() {
    // 🎯 THỜI GIAN MỤC TIÊU: 00:00 ngày sinh nhật
    const targetTime = new Date('2025-08-05T00:00:00'); // Cập nhật ngày sinh
    this.countdownInterval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime.getTime() - now;

      if (distance <= 0) {
        clearInterval(this.countdownInterval);
        this.timeLeft = { hours: '00', minutes: '00', seconds: '00' };
        this.canOpenGift = true;
        this.countdownFinished = true; // ✅ hiện nút mở quà
      } else {
        const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
        const m = Math.floor((distance / (1000 * 60)) % 60);
        const s = Math.floor((distance / 1000) % 60);
        this.timeLeft = {
          hours: this.pad(h),
          minutes: this.pad(m),
          seconds: this.pad(s),
        };
      }
    }, 1000);
  }
  pad(num: number): string {
    return num < 10 ? '0' + num : '' + num;
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) clearInterval(this.countdownInterval);
  }

  @ViewChild('bgMusic', { static: true })
  bgMusic!: ElementRef<HTMLAudioElement>;
  goToGift() {
    this.audioService.pauseMusic();

    this.router.navigate(['/gift']);
  }

  hearts = Array.from({ length: 100 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
  }));
}
