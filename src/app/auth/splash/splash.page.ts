import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { MemoryService } from '../../services/memory';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule]
})
export class SplashPage implements OnInit {
  name: string = '';

  constructor(
    private router: Router,
    private memoryService: MemoryService
  ) {}

  async ngOnInit() {
    const savedName = await this.memoryService.getUserName();
    if (savedName) {
      this.router.navigate(['/home'], { replaceUrl: true });
    }
  }

  async continue() {
    if (!this.name.trim()) return;
    await this.memoryService.saveUserName(this.name.trim());
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}