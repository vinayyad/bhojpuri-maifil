import { Injectable } from '@angular/core';
import { Song } from './song.model';

@Injectable({ providedIn: 'root' })
export class MusicService {
  readonly songs: Song[] = [
    { id: 1, title: 'Bani Laika', artist: 'Pawan Singh, Shilpi Raj', duration: '03:04', audio: 'assets/songs/01-bani-laika.mp3' },
    { id: 2, title: 'Raja Rangbaaz', artist: 'Pawan Singh, Khushi Kakkar', duration: '03:29', audio: 'assets/songs/02-raja-rangbaaz.mp3' },
    { id: 3, title: 'Kamar Me Dagi', artist: 'Khesari Lal Yadav, Shilpi Raj', duration: '03:17', audio: 'assets/songs/03-kamar-me-dagi.mp3' },
    { id: 4, title: 'Sadiya Sarkawa Raja Ji', artist: 'Neelkamal Singh, Adr Anand', duration: '03:02', audio: 'assets/songs/04-sadiya-sarkawa-raja-ji.mp3' },
    { id: 5, title: 'Palang Sagwan Ke', artist: 'Khesari Lal Yadav, Indu Sonali', duration: '03:44', audio: 'assets/songs/05-palang-sagwan-ke.mp3' },
    { id: 6, title: 'Saiya Sewa Kare', artist: 'Pawan Singh, Shilpi Raj', duration: '02:56', audio: 'assets/songs/06-saiya-sewa-kare.mp3' },
    { id: 7, title: 'Laal Ghaghra', artist: 'Pawan Singh, Shilpi Raj', duration: '03:56', audio: 'assets/songs/07-laal-ghaghra.mp3' },
    { id: 8, title: 'Rajaji Ke Dilwa', artist: 'Pawan Singh, Shivani Singh', duration: '03:04', audio: 'assets/songs/08-rajaji-ke-dilwa.mp3' },
    { id: 9, title: 'Raja Ji', artist: 'Pawan Singh, Shivani Singh', duration: '03:01', audio: 'assets/songs/09-raja-ji.mp3' },
    { id: 10, title: 'Aaho Raja', artist: 'Pawan Singh', duration: '02:46', audio: 'assets/songs/10-aaho-raja.mp3' },
    { id: 11, title: 'Devra Nihare', artist: 'Pawan Singh, Priyanshu Singh', duration: '02:40', audio: 'assets/songs/11-devra-nihare.mp3' },
    { id: 12, title: 'Nach Nagin Jaisan', artist: 'Raushan Rohi, Khushi Kakkar', duration: '02:46', audio: 'assets/songs/12-nach-nagin-jaisan.mp3' },
    { id: 13, title: 'Aara Ke Babuaan', artist: 'Pawan Singh, Srishti Bharti', duration: '03:21', audio: 'assets/songs/13-aara-ke-babuaan.mp3' },
    { id: 14, title: 'Kamar Dhake', artist: 'Vicky Raja Veera, Shilpi Raj', duration: '03:38', audio: 'assets/songs/14-kamar-dhake.mp3' },
    { id: 15, title: 'Sadiya Kariya', artist: 'Ankush Raja, Karishma Kakkar', duration: '02:53', audio: 'assets/songs/15-sadiya-kariya.mp3' },
    { id: 16, title: 'Santosh Pagal', artist: 'Ankush Raja, Shivani Singh', duration: '03:30', audio: 'assets/songs/16-santosh-pagal.mp3' },
    { id: 17, title: 'Kamar Kare Lach Lach Lach', artist: 'Neelkamal Singh', duration: '04:15', audio: 'assets/songs/17-kamar-kare-lach-lach.mp3' },
    { id: 18, title: 'Maroon Color Sadiya', artist: 'Neelkamal Singh, Kalpana Patowary', duration: '03:26', audio: 'assets/songs/18-maroon-color-sadiya.mp3' },
    { id: 19, title: 'Raate Diya Buta Ke', artist: 'Pawan Singh, Indu Sonali', duration: '03:34', audio: 'assets/songs/19-raate-diya-buta-ke.mp3' },
    { id: 20, title: 'Lollypop Lagelu', artist: 'Pawan Singh', duration: '04:00', audio: 'assets/songs/20-lollypop-lagelu.mp3' }
  ];
}