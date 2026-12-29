---
title: Two clocks in a browser audio editor
pubDate: 2026-12-04
description: Why my playhead drifted out of sync, and where I put the source of truth.
tags: [Web Audio, JavaScript]
draft: false
---

The first time I played a long clip in Soundline, I watched the playhead run straight past the final beat. The audio ended on time. My animation was late.

## Start with the sound

I had been adding a fixed amount to the playhead on every animation frame. Drop a few frames while zooming and that little error stays on screen for the rest of the track.

The audio engine already had a clock. I could ask it how far playback had progressed on every frame.

```js
function playClip(context, buffer, draw) {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);

  const start = context.currentTime + 0.05;
  source.start(start);

  function paint() {
    const elapsed = Math.max(0, context.currentTime - start);
    draw(Math.min(1, elapsed / buffer.duration));
    if (elapsed < buffer.duration) requestAnimationFrame(paint);
  }

  paint();
}
```

Here, `draw` takes a fraction between zero and one. For the editor I multiply that number by the width of the clip in pixels. I start the audio context from the play button so the browser has a user gesture.

## Lose a frame on purpose

I zoomed the timeline in and out while playing a snare loop. The cursor still skipped a little on slower machines, but it landed in the right place after each jump.

> A dropped frame should cost me one frame.

The next bug was more interesting. If I stopped a clip and started it again, two animation loops fought over the same playhead. I now keep the frame ID next to the source node and cancel both on stop.
