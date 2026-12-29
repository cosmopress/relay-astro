---
title: What fits in an offline map?
pubDate: 2026-11-18
description: A small change to the way I choose which tiles to keep.
tags: [Maps, Design]
draft: false
---

On a wet Sunday in October, I opened Trailbase at the end of a hike and found a crisp green trail surrounded by empty squares. The parking lot was two squares to the east.

## Pack the edges

I had written a neat little test for every tile. Does the trail cross it? If so, keep it. That gave me a small download and a map that only worked when I was standing on the line.

I tried three approaches on the same loop.

| Area saved | Useful for | Weak spot |
| --- | --- | --- |
| Trail only | Following a marked route | Missed turns |
| A rectangle around the route | Short loops | Long diagonal trails |
| A margin around the trail | Side trips | Large detours |

## A better preview

The biggest improvement came from a change to the download screen. I shaded everything outside the saved region gray and let people pan around before leaving home.

Now I can see whether the trailhead, the alternate exit and the diner are all on the map. I usually add the diner.
