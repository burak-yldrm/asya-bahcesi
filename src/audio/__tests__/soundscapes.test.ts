import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SOUNDSCAPES } from '../ambientMusicEngine';

const PUBLIC_DIR = resolve(process.cwd(), 'public');

function expectValidLocalMp3(publicUrl: string) {
  const filePath = resolve(PUBLIC_DIR, publicUrl.replace(/^\.?\//, ''));
  expect(existsSync(filePath), `Missing audio file: ${filePath}`).toBe(true);
  const bytes = readFileSync(filePath);
  expect(bytes.length).toBeGreaterThan(100_000);
  // ID3 tag ("ID3") or MPEG frame sync (0xFF 0xFB / 0xF3 / 0xF2)
  const isId3 = bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33;
  const isMpegSync = bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0;
  expect(isId3 || isMpegSync, `Invalid MP3 header for ${publicUrl}`).toBe(true);
}

describe('real studio audio assets', () => {
  it('ships valid local MP3 recordings for every built-in soundscape', () => {
    expect(SOUNDSCAPES.length).toBeGreaterThanOrEqual(4);
    for (const track of SOUNDSCAPES) {
      expectValidLocalMp3(track.musicUrl);
    }
  });

  it('ships valid local MP3 recordings for real birdsong and garden rainfall layers', () => {
    expectValidLocalMp3('/audio/garden-birds.mp3');
    expectValidLocalMp3('/audio/garden-rain.mp3');
  });
});
