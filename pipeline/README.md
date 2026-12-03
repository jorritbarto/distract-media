# Video pipeline

`python3 pipeline/make_video.py spec.json` renders a 15-25 s vertical promo (1080x1920, 30 fps, H.264 crf 14,
Kokoro voice am_michael, own techpop music 8 LU under the voice, -14 LUFS) to `public/videos/<slug>.mp4`.
Needs: ffmpeg, python3 with numpy scipy soundfile pillow kokoro-onnx (pip install --break-system-packages kokoro-onnx soundfile).
The Kokoro model downloads itself from GitHub on first use. QC montage + report land in $DM_OUT (default /tmp/dm_out).

Scene types: hook (bg accent or night; top / pop1 / pop2), brand ("Meet Distract!"), feature (title, subtitle, screen), end (fixed:
"Get Distract now! Download it free, on the App Store!"). Opening rule (3 Dec 2026, from TikTok data: viewers swiped after ~1.3 s on videos with a silent opening): NO silent or empty start. The first scene must be a hook with a `top` line: that text is on screen from frame 0 and the voice starts at 0.05 s. Put the most gripping words in `top`.

Voice tips: write numbers and times as words ("eleven forty-seven", "thirty words"); "iPhone" is converted automatically.

## Screens (assets/screens)
- 1-schedules.png: list of schedules (Social blocking now 21:00-07:00, Focus, Work), days and app counts
- 2-editor.png: schedule editor, days and times, different times per day
- 3-insights.png: insights, time per day and week
- 4-schedule-insights.png: insights per app group, this week vs week before, pickups, unlocks
- 5-unlock.png: type a text (30 words) to unlock early
- 6-blocknow.png: block now / start blocking immediately
- 7-privacy.png: privacy, nothing leaves the phone
- final-unlock.png: unlock screen variant

## Formats to rotate (never the same as the previous 2 days)
1. night-hook: night background, time on screen, "one more video..." guilt hook
2. screen-time-vs-distract: Screen Time's "ignore limit" vs typing 30 words
3. feature-demo: a short hook first, then "Meet Distract!" (brand) and 2 features
4. pov: "POV: ..." text hook in pop1/pop2, relatable moment
5. question: hook asks the viewer a question ("How many hours did you scroll today?"), answer with insights
6. your-own-reason (strongest angle, Jorrit 3 Dec): the urge hits -> before the app opens you have to type a sentence you wrote yourself, e.g. the real reason you blocked it ("I'm taking a break because it ruins my mood"). Screen: 5-unlock.png

`state/history.json` lists every video made (date, slug, format, hook, hashtags, platforms).
