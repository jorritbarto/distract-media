# Animated stories (since 30 Dec 2026)
A small cartoon thumb with a face lives in and around a phone. Jorrit approved the look on 30 Dec 2026: keep the character, colours and
type exactly as they are, and tell a new little story each time. 10-13 s, one idea, ends on the end card.

Write `stories/<slug>.js`, copying the shape of `stories/2026-12-30-thumb-door.js` (read it completely first):
`window.STORY = {dur, end, beat, vo:[{at,text}], captions:[{from,to,lines:[..2],size?}], sfx:[{at,name}], scene(t)}`.
`scene(t)` returns the SVG for second t (canvas 1080x1920); captions and the end card (from second `end`, last ~2.4 s) are added for you.
- lib.js helpers: `P(t,a,b)` progress 0-1, `L(a,b,p)` mix, easings `io out inn back`, `hop(p,h)`, `phone(inside)`, `tile(i,x,y,s)` generic
  app icons 0-8, `thumb(x,y,{r,eye,look,sq,step,z,mouth,book,s,wow})`: x,y = feet, eye 0 asleep to 1 open, z = snoring, book 0-1, wow = shocked.
- Sounds: hop tap swipe slam fall key pop. Beats: 01-late-night-lofi 08-boom-bap 09-bright-pop.
- Voice: about 3 words a second, 4 short lines plus "Distract. Free on the App Store." Captions are the same words as the voice, max 2 lines.
- The first caption is complete on frame 0, and the thumb is already doing something on frame 0.
- Every second something must move. Move the thumb with hops, squash (sq .8-1.1) and looks, not slides.
- Keep everything important inside x 120..900, y 260..1570. No real app logos or names in the drawing, only `tile` icons.
- Never use the same main gag twice. Used: a door slams in front of the feed (thumb-door).
- Story ideas: the thumb hops in and out of the phone while a pickup counter climbs; a jar with 15 minutes runs empty and the feed goes dark;
  a bouncer checks the clock at 09:00; the thumb tries to sneak past at night with a torch; two thumbs, one types its reason, one gives up;
  Block now as a big red button that makes all tiles drop off the screen; the thumb writes a letter to its future self.
Commands: `--stills` first and look at the sheet, fix, then the full render, then look at the sheet again.

## Four a day (Jorrit, 30 Dec 2026)
All daily videos use this format, so they must not feel like the same video. Change the setting and the situation every time, not only the words:
inside the phone, on a desk at work, in bed at night, on the sofa, on a train, at the dinner table, in a lecture. Draw simple props in the
same flat style and colours. The phone may be small, lying down or half in view. The character, caption style and end card stay the same.
