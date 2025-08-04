import { Component, ElementRef, ViewChild } from '@angular/core';
import { AudioService } from 'src/services/services/audio.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild('bgMusic', { static: true })
  bgMusic!: ElementRef<HTMLAudioElement>;
  constructor(private audioService: AudioService) {}
  ngOnInit() {
    this.audioService.registerPauseCallback(() => {
      this.fadeOutAndPauseMusic();
    });

    this.audioService.registerChangeMusicCallback((src: string) => {
      this.changeMusic(src);
    });
    const playMusicOnce = () => {
      const audio = this.bgMusic.nativeElement;
      audio.volume = 0.5;
      audio.play().catch((err) => console.warn('Autoplay bị chặn', err));
      // Gỡ listener sau lần đầu
      window.removeEventListener('click', playMusicOnce);
      window.removeEventListener('keydown', playMusicOnce);
      window.removeEventListener('touchstart', playMusicOnce);
    };

    // Lắng nghe sự kiện đầu tiên
    window.addEventListener('click', playMusicOnce);
    window.addEventListener('keydown', playMusicOnce);
    window.addEventListener('touchstart', playMusicOnce);
  }
  pauseMusic() {
    this.bgMusic.nativeElement.pause(); // Đây là hành động thật
  }

  fadeOutAndPauseMusic() {
    const audio = this.bgMusic.nativeElement;
    let currentVolume = audio.volume;

    const fadeInterval = setInterval(() => {
      if (currentVolume > 0.05) {
        currentVolume -= 0.05;
        audio.volume = parseFloat(currentVolume.toFixed(2));
      } else {
        audio.volume = 0;
        audio.pause();
        clearInterval(fadeInterval);
      }
    }, 100); // mỗi 100ms giảm 0.05 volume
  }

  changeMusic(src: string) {
    const audio = this.bgMusic.nativeElement;
    let currentVolume = audio.volume;

    const fadeInterval = setInterval(() => {
      if (currentVolume > 0.05) {
        currentVolume -= 0.05;
        audio.volume = parseFloat(currentVolume.toFixed(2));
      } else {
        clearInterval(fadeInterval);
        audio.pause();
        audio.src = src;
        audio.load();
        audio.volume = 0; // bắt đầu lại từ nhỏ
        audio
          .play()
          .then(() => {
            // fade-in nếu muốn
            this.fadeInMusic();
          })
          .catch((err) => console.warn('Không thể phát nhạc mới:', err));
      }
    }, 100);
  }
  fadeInMusic() {
    const audio = this.bgMusic.nativeElement;
    let volume = 0;
    const fadeInInterval = setInterval(() => {
      if (volume < 0.5) {
        volume += 0.05;
        audio.volume = parseFloat(volume.toFixed(2));
      } else {
        clearInterval(fadeInInterval);
        audio.volume = 0.5;
      }
    }, 100);
  }
}
