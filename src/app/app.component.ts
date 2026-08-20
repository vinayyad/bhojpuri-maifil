import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicService } from './music.service';
import { Song } from './song.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  songs: Song[] = [];
  currentSongIndex = 0;
  isPlaying = false;
  isShuffle = false;
  isRepeat = false;
  currentTime = 0;
  duration = 0;
  volume = 0.8;
  searchText = '';

  constructor(private readonly musicService: MusicService) {
    this.songs = musicService.songs;
  }

  get currentSong(): Song {
    return this.songs[this.currentSongIndex];
  }

  get filteredSongs(): Song[] {
    const q = this.searchText.trim().toLowerCase();
    if (!q) return this.songs;
    return this.songs.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q)
    );
  }

  ngAfterViewInit(): void {
    const audio = this.audioPlayer.nativeElement;
    audio.volume = this.volume;
    audio.addEventListener('timeupdate', () => this.currentTime = audio.currentTime);
    audio.addEventListener('loadedmetadata', () => this.duration = audio.duration || 0);
    audio.addEventListener('ended', () => this.onSongEnded());
  }

  ngOnDestroy(): void {
    this.audioPlayer?.nativeElement.pause();
  }

  playSong(filteredIndex: number): void {
    const selected = this.filteredSongs[filteredIndex];
    const realIndex = this.songs.findIndex(s => s.id === selected.id);
    if (realIndex < 0) return;
    this.currentSongIndex = realIndex;
    this.loadAndPlay();
  }

  togglePlay(): void {
    const audio = this.audioPlayer.nativeElement;
    if (!audio.src || audio.src === window.location.href) {
      this.loadAndPlay();
      return;
    }
    if (audio.paused) {
      audio.play().then(() => this.isPlaying = true).catch(() => this.isPlaying = false);
    } else {
      audio.pause();
      this.isPlaying = false;
    }
  }

  previousSong(): void {
    this.currentSongIndex = this.currentSongIndex > 0 ? this.currentSongIndex - 1 : this.songs.length - 1;
    this.loadAndPlay();
  }

  nextSong(): void {
    if (this.isShuffle) {
      let next = Math.floor(Math.random() * this.songs.length);
      while (this.songs.length > 1 && next === this.currentSongIndex) {
        next = Math.floor(Math.random() * this.songs.length);
      }
      this.currentSongIndex = next;
    } else {
      this.currentSongIndex = this.currentSongIndex < this.songs.length - 1 ? this.currentSongIndex + 1 : 0;
    }
    this.loadAndPlay();
  }

  private loadAndPlay(): void {
    const audio = this.audioPlayer.nativeElement;
    audio.src = this.currentSong.audio;
    audio.load();
    audio.play().then(() => this.isPlaying = true).catch(() => this.isPlaying = false);
  }

  onSongEnded(): void {
    if (this.isRepeat) {
      const audio = this.audioPlayer.nativeElement;
      audio.currentTime = 0;
      audio.play();
      return;
    }
    this.nextSong();
  }

  seek(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.audioPlayer.nativeElement.currentTime = value;
    this.currentTime = value;
  }

  changeVolume(event: Event): void {
    this.volume = Number((event.target as HTMLInputElement).value);
    this.audioPlayer.nativeElement.volume = this.volume;
  }

  formatTime(seconds: number): string {
    if (!seconds || Number.isNaN(seconds)) return '0:00';
    return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`;
  }
}