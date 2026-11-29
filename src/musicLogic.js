export const MUSIC_MODES = [
  { id: 'rotate-all', label: 'Xoay vòng 4 bài' },
  { id: 'repeat-one', label: 'Lặp 1 bài' },
  { id: 'shuffle', label: 'Phát ngẫu nhiên' },
];

export function getNextTrackIndex(currentIndex, totalTracks, mode = 'rotate-all', randomFn = Math.random) {
  if (totalTracks <= 0) return 0;
  const safeIndex = ((currentIndex % totalTracks) + totalTracks) % totalTracks;
  if (totalTracks === 1) return 0;

  if (mode === 'repeat-one') {
    return safeIndex;
  }

  if (mode === 'shuffle') {
    const offset = 1 + Math.floor(randomFn() * (totalTracks - 1));
    return (safeIndex + offset) % totalTracks;
  }

  return (safeIndex + 1) % totalTracks;
}

export function getPrevTrackIndex(currentIndex, totalTracks) {
  if (totalTracks <= 0) return 0;
  const safeIndex = ((currentIndex % totalTracks) + totalTracks) % totalTracks;
  return (safeIndex - 1 + totalTracks) % totalTracks;
}

export function formatAudioTime(seconds = 0) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
