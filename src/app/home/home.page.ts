import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { MemoryService, Memory } from '../services/memory';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {
  userName: string = '';
  memories: Memory[] = [];
  throwbackMemories: Memory[] = [];

  constructor(
    private router: Router,
    private memoryService: MemoryService
  ) {}

  async ngOnInit() {
    this.userName = await this.memoryService.getUserName();
    await this.loadData();
  }

  async ionViewWillEnter() {
    await this.loadData();
  }

  async loadData() {
    this.memories = await this.memoryService.getMemories();
    this.checkThrowback();
  }

  checkThrowback() {
    const today = new Date();
    const todayMonth = today.getMonth();
    const todayDay = today.getDate();
    const todayYear = today.getFullYear();

    this.throwbackMemories = this.memories.filter(m => {
      const d = new Date(m.date);
      return d.getMonth() === todayMonth &&
             d.getDate() === todayDay &&
             d.getFullYear() !== todayYear;
    });
  }

  goToAdd() {
    this.router.navigate(['/add-memory']);
  }

  goToTimeline() {
    this.router.navigate(['/timeline']);
  }

  async logout() {
    await this.memoryService.clearAll();
    this.router.navigate(['/splash'], { replaceUrl: true });
  }

  getYearsAgo(date: string): number {
  return new Date().getFullYear() - new Date(date).getFullYear();
}
}