import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-doiloi',
  templateUrl: './doiloi.component.html',
  styleUrls: ['./doiloi.component.scss'],
})
export class DoiloiComponent {
  @ViewChild('book', { static: true }) bookRef!: ElementRef;
  showIntro = true;
  introHidden = false;
  fullMessage: string[] = [
    'Em à,',
    'lời đầu tiên, anh muốn cảm ơn em đã ở bên anh trong khoảng thời gian mà anh chưa có gì trong tay. Cảm ơn em đã không rời đi, dù anh chưa thể mang đến cho em những cảm xúc trọn vẹn như bao cặp đôi khác.',
    'Anh muốn xin lỗi vì đã từng khiến em buồn, khiến em phải khóc vì những điều chưa đúng từ anh. Có lúc anh chưa đủ lắng nghe, chưa đủ tinh tế để làm em cảm thấy an toàn, chưa đủ trưởng thành để trở thành một bờ vai vững chắc, để em yên tâm tựa vào... Vì những điều sai anh lặp lại – dù em đã góp ý bằng cả sự chân thành 😔💧',
    'Anh biết tính cách anh khó hiểu, đôi khi còn khó chiều. Có thể điều đó làm em nghi ngờ tình cảm anh dành cho em. Nhưng trong tim anh – tình cảm này là thật lòng, là cả trái tim này.',
    'Anh chỉ mong rằng sau này, tụi mình hiểu nhau hơn một chút, vượt qua những thử thách mà tình yêu nào cũng có.',
    'Giống như cách tụi mình vẫn còn bên nhau đến tận hôm nay. Dù có lúc chẳng hiểu nổi nhau, tình cảm này vẫn chưa từng phai.',
    'Anh yêu em rất nhiều – Dương Thị Tâm Như 💖',
    '– Người vô tâm mà em đã chọn 💌',
  ];

  displayedLines: string[] = [];
  currentLine = '';
  lineIndex = 0;
  charIndex = 0;

  ngOnInit(): void {
    // chưa chạy gõ chữ vội
  }

  startMessage() {
    this.introHidden = true;

    setTimeout(() => {
      this.showIntro = false;
      this.typeNextChar();
    }, 1000); // bắt đầu hiệu ứng gõ chữ
  }

  typeNextChar() {
    if (this.lineIndex >= this.fullMessage.length) return;

    const line = this.fullMessage[this.lineIndex];

    if (this.charIndex < line.length) {
      this.currentLine += line[this.charIndex];
      this.charIndex++;
      setTimeout(() => this.typeNextChar(), 40);
    } else {
      this.displayedLines.push(this.currentLine);
      this.currentLine = '';
      this.charIndex = 0;
      this.lineIndex++;
      setTimeout(() => this.typeNextChar(), 600);
    }
  }
}
