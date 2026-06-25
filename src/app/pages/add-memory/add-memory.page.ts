import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MemoryService, Memory } from '../../services/memory';

@Component({
  selector: 'app-add-memory',
  templateUrl: './add-memory.page.html',
  styleUrls: ['./add-memory.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AddMemoryPage {
  title: string = '';
  note: string = '';
  mood: string = '';
  location: string = '';
  emoji: string = '🌸';
  photoPreview: string = '';

  moods = [
    { label: 'Senang', icon: '😄' },
    { label: 'Romantis', icon: '🥰' },
    { label: 'Nostalgia', icon: '🥺' },
    { label: 'Semangat', icon: '🤩' },
    { label: 'Tenang', icon: '😌' },
  ];


  constructor(
    private router: Router,
    private memoryService: MemoryService
  ) {}

  selectMood(mood: string) {
    this.mood = mood;
  }


  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.photoPreview = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  async save() {
    if (!this.title.trim()) return;
    const memory: Memory = {
      id: Date.now(),
      title: this.title.trim(),
      note: this.note.trim(),
      mood: this.mood || 'Senang',
      location: this.location.trim(),
      emoji: this.emoji,
      photo: this.photoPreview,
      date: new Date().toISOString().split('T')[0]
    };
    await this.memoryService.saveMemory(memory);
    this.router.navigate(['/home'], { replaceUrl: true });
  }
}