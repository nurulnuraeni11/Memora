import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { MemoryService, Memory } from '../../services/memory';

@Component({
  selector: 'app-timeline',
  templateUrl: './timeline.page.html',
  styleUrls: ['./timeline.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class TimelinePage implements OnInit {
  memories: Memory[] = [];

  constructor(
    private router: Router,
    private memoryService: MemoryService
  ) {}

  async ngOnInit() {
    await this.loadMemories();
  }

  async ionViewWillEnter() {
    await this.loadMemories();
  }

  async loadMemories() {
    const data = await this.memoryService.getMemories();
    this.memories = data.sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}