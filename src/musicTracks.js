import track1Url from './assets/music/track-1.mp3';
import track2Url from './assets/music/track-2.mp3';
import track3Url from './assets/music/track-3.mp3';
import track4Url from './assets/music/track-4.mp3';
import fitWorldTrack1Url from './assets/music/fitworld-1.mp3';
import fitWorldTrack2Url from './assets/music/fitworld-2.mp3';
import fitWorldTrack3Url from './assets/music/fitworld-3.mp3';
import fitWorldTrack4Url from './assets/music/fitworld-4.mp3';

export const BACKGROUND_TRACKS = [
  {
    id: 'track-1',
    index: 0,
    title: 'Khởi động bùng nổ',
    subtitle: 'Track 01 · Nhịp khởi đầu',
    durationLabel: '2:07',
    src: track1Url,
  },
  {
    id: 'track-2',
    index: 1,
    title: 'Nhịp tim tăng tốc',
    subtitle: 'Track 02 · Cardio Drive',
    durationLabel: '2:29',
    src: track2Url,
  },
  {
    id: 'track-3',
    index: 2,
    title: 'Bứt phá giới hạn',
    subtitle: 'Track 03 · Peak Energy',
    durationLabel: '2:39',
    src: track3Url,
  },
  {
    id: 'track-4',
    index: 3,
    title: 'Giữ nhịp bền bỉ',
    subtitle: 'Track 04 · Endurance Flow',
    durationLabel: '2:31',
    src: track4Url,
  },
];

export const FITWORLD_TRACKS = [
  { id: 'fitworld-track-1', title: 'Nhạc dễ thương catchy', subtitle: 'FitWorld · Bài 01', durationLabel: '—', src: fitWorldTrack1Url },
  { id: 'fitworld-track-2', title: 'Nhạc dễ thương catchy #2', subtitle: 'FitWorld · Bài 02', durationLabel: '—', src: fitWorldTrack2Url },
  { id: 'fitworld-track-3', title: 'Nhạc dễ thương catchy (bản 2)', subtitle: 'FitWorld · Bài 03', durationLabel: '—', src: fitWorldTrack3Url },
  { id: 'fitworld-track-4', title: 'Nhạc dễ thương catchy #2 (bản 2)', subtitle: 'FitWorld · Bài 04', durationLabel: '—', src: fitWorldTrack4Url },
];
