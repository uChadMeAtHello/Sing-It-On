# 🎤 Sing It On

A beautiful, beginner-friendly web app for learning how to sing — built around
**bite-sized 5–10 minute lessons**, **real-time pitch training using your
microphone**, and **videos from real vocal coaches**.

Made for people who love karaoke and want to sound great even when the original
vocals drop out.

![Built with React + TypeScript + Tailwind](https://img.shields.io/badge/React-TS-7c3aed)

## ✨ What's inside

- **Pitch Studio** — the core training lab, powered by the Web Audio API:
  - **Live Tuner** — detects the note you're singing in real time and shows a
    needle for sharp / flat / in-tune (with sub-cent accuracy via autocorrelation).
  - **Pitch Match Game** — hear a note, sing it back, and get scored on how
    closely and steadily you match it (octave-tolerant so you can match in
    your own range).
  - **Vocal Range Finder** — captures your lowest and highest notes and measures
    your range in octaves.
- **Lessons** — four learning paths (Foundations, Daily Warm-Ups, Pitch & Ear
  Training, Range & Performance), each a short, step-by-step session.
- **Guided exercises** — reference tones generated in-browser for warm-ups
  (lip trills, sirens) and an animated breath pacer for breath-support practice.
- **Coach Library** — curated lessons embedded from real vocal coaches on
  YouTube, woven directly into the guided lessons.
- **Progress tracking** — daily streaks, minutes trained, lessons completed,
  best pitch score, and your saved vocal range. Everything is stored locally on
  your device (no account needed).

## 🚀 Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

> **Microphone:** the pitch features need mic access. Browsers only allow this
> over `https://` or `http://localhost`, so use the local dev URL (or deploy
> behind HTTPS) and allow the mic permission when prompted.

### Other commands

```bash
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally
npm run lint      # type-check only
```

## 🧱 Tech & how it works

- **Vite + React 18 + TypeScript** with **Tailwind CSS** for the UI and
  **Framer Motion** for animation.
- **Pitch detection** (`src/lib/pitchDetector.ts`) uses a normalized
  autocorrelation on the time-domain signal from an `AnalyserNode`, with a
  median filter to steady the reading.
- **Tone generation** (`src/lib/audioEngine.ts`) uses `OscillatorNode`s with a
  soft envelope and gentle vibrato so reference notes sound vocal, not robotic.
- **Music theory helpers** (`src/lib/music.ts`) convert between frequency, MIDI,
  note names, and cents.
- **Progress** is persisted to `localStorage` (`src/lib/storage.ts`).

## 🙏 Credits

The embedded videos are the work of their respective vocal coaches on YouTube
and remain their property — all credit goes to them. This app links to and
embeds their public videos to help learners train alongside great teaching.

## 📂 Project structure

```
src/
  components/   # PitchTuner, PitchMatchGame, RangeFinder, WarmupPlayer,
                # BreathPacer, VideoEmbed, LessonCard, Layout
  pages/        # Dashboard, Lessons, LessonDetail, PitchStudio, Coaches, Progress
  lib/          # music theory, pitch detection, audio engine, storage, progress
  hooks/        # usePitch (microphone + live detection)
  data/         # lessons.ts (the curriculum + coach videos)
```
