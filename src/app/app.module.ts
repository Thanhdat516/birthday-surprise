import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingComponent } from './pages/landing/landing.component';
import { GiftBoxComponent } from './pages/gift-box/gift-box.component';
import { BirthdayMessageComponent } from './pages/birthday-message/birthday-message.component';
import { PhotoGalleryComponent } from './pages/photo-gallery/photo-gallery.component';
import { VideoComponent } from './pages/video/video.component';
import { LoveQuizComponent } from './pages/love-quiz/love-quiz.component';
import { VoucherComponent } from './pages/voucher/voucher.component';

import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
import { DoiloiComponent } from './pages/doiloi/doiloi.component';
@NgModule({
  declarations: [
    AppComponent,
    LandingComponent,
    GiftBoxComponent,
    BirthdayMessageComponent,
    PhotoGalleryComponent,
    VideoComponent,
    LoveQuizComponent,
    VoucherComponent,
    DoiloiComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LottieModule.forRoot({ player: playerFactory }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
export function playerFactory() {
  return player;
}
