import { Component, NgModule, signal } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 public title = 'Practice Calc';
 calcDisplay = 'Display here';
 appendNumber(operands:string){
  this.calcDisplay = `${this.calcDisplay} ${operands}`;
 }
 appendOperator(operator:string){
  this.calcDisplay = `${this.calcDisplay} ${operator}`;
 }
 
 calculate(){
  this.calcDisplay = `${this.calcDisplay}=${eval(this.calcDisplay)}`;
 }

 clearDisplay(){
  this.calcDisplay = '';
 }

 backspace(){
  this.calcDisplay = this.calcDisplay.substring(0, (this.calcDisplay.length - 1))
 }
}
