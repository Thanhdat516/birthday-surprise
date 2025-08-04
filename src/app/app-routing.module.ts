import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { GiftBoxComponent } from './pages/gift-box/gift-box.component';
import { BirthdayMessageComponent } from './pages/birthday-message/birthday-message.component';
import { PhotoGalleryComponent } from './pages/photo-gallery/photo-gallery.component';
import { VideoComponent } from './pages/video/video.component';
import { LoveQuizComponent } from './pages/love-quiz/love-quiz.component';
import { VoucherComponent } from './pages/voucher/voucher.component';
import { DoiloiComponent } from './pages/doiloi/doiloi.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'gift', component: GiftBoxComponent },
  { path: 'message', component: BirthdayMessageComponent },
  { path: 'photos', component: PhotoGalleryComponent },
  { path: 'video', component: VideoComponent },
  { path: 'quiz', component: LoveQuizComponent },
  { path: 'voucher', component: VoucherComponent },
  { path: 'doiloi', component: DoiloiComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
