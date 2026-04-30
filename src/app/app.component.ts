import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  display = '0';
  firstOperand: any = null;
  operator: string | null = null;
  waitingForSecond = false;

  pressDigit(digit: string): void {
    if (this.waitingForSecond) {
      this.display = digit;
      this.waitingForSecond = false;
    } else {
      this.display = this.display === '0' ? digit : this.display + digit;
    }
  }

  pressDecimal(): void {
    if (this.waitingForSecond) {
      this.display = '0.';
      this.waitingForSecond = false;
      return;
    }
    if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  pressOperator(op: string): void {
    const current = parseFloat(this.display);

    if (this.firstOperand !== null && !this.waitingForSecond) {
      this.calculate();
    } else {
      this.firstOperand = current;
    }

    this.operator = op;
    this.waitingForSecond = true;
  }

  calculate(): void {
    if (this.operator === null || this.firstOperand === null) return;

    const second = parseFloat(this.display);
    let result: number;

    switch (this.operator) {
      case '+': result = this.firstOperand + second; break;
      case '-': result = this.firstOperand - second; break;
      case '*': result = this.firstOperand * second; break;
      case '/':
        result = this.firstOperand / second;
        break;
      default:
        return;
    }

    this.display = String(result);
    this.firstOperand = result;
    this.operator = null;
    this.waitingForSecond = false;
  }

  clear(): void {
    this.display = '0';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecond = false;
  }
}
