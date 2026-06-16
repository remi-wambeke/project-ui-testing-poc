import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // 1. L'import HTTP

import { AppComponent } from './app';
import { BetCardComponent } from './components/bet-card/bet-card.component';
import { BetFormComponent } from './components/bet-form/bet-form.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule, // 2. Ajout au tableau des imports
    BetCardComponent,
    BetFormComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }