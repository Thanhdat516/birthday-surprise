import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-birthday-message',
  templateUrl: './birthday-message.component.html',
  styleUrls: ['./birthday-message.component.scss'],
})
export class BirthdayMessageComponent implements OnInit {
  fullMessage: string[] = [
    'Chúc em tuổi mới luôn tràn đầy hạnh phúc ✨',
    'Nụ cười sẽ luôn nở trên môi em mỗi ngày 😊🌷',
    'Chúc em thi đâu đậu đó – mọi thứ luôn suôn sẻ trên hành trình em chọn 🛤️📚',
    'Chúc em được mọi người xung quanh đối xử thật nhẹ nhàng 💫',
    'Chúc em luôn được yêu thương và trân trọng 🌈',
    'Yêu em nhiều lắm 💖',
  ];

  displayedLines: string[] = [];
  currentLineIndex = 0;
  lineInterval = 1000; // mỗi dòng xuất hiện sau 2s

  ngOnInit(): void {
    this.revealLines();
  }

  constructor(private router: Router) {}
  showContinueButton = false;
  revealLines() {
    const interval = setInterval(() => {
      if (this.currentLineIndex < this.fullMessage.length) {
        this.displayedLines.push(this.fullMessage[this.currentLineIndex]);
        this.currentLineIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.showContinueButton = true;
        }, 1500);
      }
    }, this.lineInterval);
  }
  balloons = new Array(7);

  goToLetter() {
    this.router.navigate(['/doiloi']); // Trang "Đôi lời muốn gửi tới em"
  }
}
