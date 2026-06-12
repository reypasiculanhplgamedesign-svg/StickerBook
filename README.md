# StickerBook Playable Ads

This folder contains three StickerBook playable ad variants. Each variant shares the same core sticker placement gameplay, responsive layout work, cursor behavior, and mobile-safe audio handling, but ends the experience under a different rule.

## Variants

### 10 Clicks

Path: `10clicks/`

The player places stickers until 10 successful placements are completed. After the 10th placement, the gameplay pauses, the finished sound plays, and the end card is shown.

### 60 Seconds

Path: `60seconds/`

The player can continue placing stickers for 60 seconds. The timer starts on the first user interaction. When 60 seconds pass, the gameplay pauses, the finished sound plays, and the end card is shown.

### Full Gameplay

Path: `full/`

The player can continue until all available sticker batches are completed. Once no stickers remain, the finished sound plays and the end card is shown.

## Shared Behavior

- Responsive portrait and landscape layouts for mobile, tablet, and larger screens.
- Custom hand cursor using `imagesHandIconWEBP`.
- Mobile-safe audio fallback for:
  - `audioBGMMP3`
  - `audioCorrectAnswerMP3`
  - `audioWrongAnswerMP3`
  - `audioFinishedMP3`
- BGM pauses when the playable is minimized or backgrounded on iOS/Android.
- End card uses the shared logo and CTA layout.

## Build

Run the build from inside the target variant folder:

```powershell
npm run build:inline
```

The AppLovin inline output is generated at:

```text
dist-inline-applovin/index.html
```
