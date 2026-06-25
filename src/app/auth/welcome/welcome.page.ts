import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { MemoryService } from '../../services/memory';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class WelcomePage implements OnInit {
  userName: string = '';

  constructor(
    private router: Router,
    private memoryService: MemoryService
  ) {}

  async ngOnInit() {
    this.userName = await this.memoryService.getUserName();
  }

  goToHome() {
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}