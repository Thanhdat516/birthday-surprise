import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService {
  private pauseCallback: (() => void) | null = null;
  private changeMusicCallback: ((src: string) => void) | null = null;

  registerPauseCallback(callback: () => void): void {
    this.pauseCallback = callback;
  }

  // Các component khác (LandingComponent) gọi hàm này để yêu cầu tắt nhạc
  pauseMusic() {
    if (this.pauseCallback) {
      this.pauseCallback();
    }
  }

  registerChangeMusicCallback(callback: (src: string) => void) {
    this.changeMusicCallback = callback;
  }

  changeMusic(newSrc: string) {
    if (this.changeMusicCallback) {
      this.changeMusicCallback(newSrc);
    }
  }
}
