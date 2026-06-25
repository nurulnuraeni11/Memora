import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Memory {
  id: number;
  title: string;
  note: string;
  mood: string;
  location: string;
  emoji: string;
  photo?: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class MemoryService {

  async getMemories(): Promise<Memory[]> {
    const { value } = await Preferences.get({ key: 'memories' });
    return value ? JSON.parse(value) : [];
  }

  async saveMemory(memory: Memory): Promise<void> {
    const memories = await this.getMemories();
    memories.unshift(memory);
    await Preferences.set({ key: 'memories', value: JSON.stringify(memories) });
  }

  async getUserName(): Promise<string> {
    const { value } = await Preferences.get({ key: 'userName' });
    return value || '';
  }

  async saveUserName(name: string): Promise<void> {
    await Preferences.set({ key: 'userName', value: name });
  }
 
async clearAll(): Promise<void> {
  await Preferences.remove({ key: 'memories' });
  await Preferences.remove({ key: 'userName' });
}

}