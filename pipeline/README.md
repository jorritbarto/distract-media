# Video pipeline

`python3 pipeline/make_video.py spec.json` renders a 15-25 s vertical promo (1080x1920, 30 fps, H.264 crf 14,
Kokoro voice am_michael, own techpop music 8 LU under the voice, -14 LUFS) to `public/videos/<slug>.mp4`.
Needs: ffmpeg, python3 with numpy scipy soundfile pillow kokoro-onnx (pip install --break-system-packages kokoro-onnx soundfile).
The Kokoro model downloads itself from GitHub on first use. QC montage + report land in $DM_OUT (default /tmp/dm_out).

Scene types: hook (bg accent or night; top / pop1 / pop2), brand ("Meet Distract!"), feature (title, subtitle, screen), end (fixed:
"Get Distract now! Download it free, on the App Store!"). Video hosting (4 Dec 2026): do NOT rely on Netlify (free plan credits; builds are skipped). After pushing, use the jsDelivr URL pinned to the commit: https://cdn.jsdelivr.net/gh/jorritbarto/distract-media@<commit-sha>/public/videos/<slug>.mp4 (get the sha with `git rev-parse HEAD` after the push).

Opening rule (3 Dec 2026, from TikTok data: viewers swiped after ~1.3 s on videos with a silent opening): NO silent or empty start. The first scene must be a hook with a `top` line: that text is on screen from frame 0 and the voice starts at 0.05 s. Put the most gripping words in `top`.

Voice tips: write numbers and times as words ("eleven forty-seven", "thirty words"); "iPhone" is converted automatically.

## Screens (assets/screens, Distract 1.4 App Store screens, 17 Dec 2026)
1320 x 2868, no frame. Light as `<name>.png`, dark as `<name>-dark.png`. Keep light/dark consistent within a video. The 1.3 screens are in `assets/screens/old-1.3/`.
- 1-schedules: the Schedules tab at 09:41: Social under Active now (Blocked until 18:00, then daily limit of 15 min), Work under Scheduled; legend Hard block, Daily limit, Now
- 2-insights: Insights on Week: 8h 15m, 2h 15m less than last week, the week chart, 49 pickups and 2h 4m a day, top apps
- 3-unlock: unlocking Social with your own reason, three quarters typed ("I block these apps because evenings are for reading and for the people I live with")
- 4-hardblock: Work's hard block per day: Mon to Thu 18:00 to 24:00, Fri 12:00 to 24:00, Sat and Sun all day
- 5-blocknow: Block now on Work, 30 min selected, "Block now until 10:11"
- 6-privacy: onboarding's Connect Screen Time: block the apps you pick, see your real usage, private by design (no account, nothing leaves your iPhone)

## Formats to rotate (never the same as the previous 2 days)
1. night-hook: night background, time on screen, "one more video..." guilt hook
2. screen-time-vs-distract: Screen Time's "ignore limit" vs typing 30 words
3. feature-demo: a short hook first, then "Meet Distract!" (brand) and 2 features
4. pov: "POV: ..." text hook in pop1/pop2, relatable moment
5. question: hook asks the viewer a question ("How many hours did you scroll today?"), answer with insights
6. your-own-reason (strongest angle, Jorrit 3 Dec): the urge hits -> before the app opens you have to type a sentence you wrote yourself, e.g. the real reason you blocked it ("I'm taking a break because it ruins my mood"). Screen: 3-unlock.png

`state/history.json` lists every video made (date, slug, format, hook, hashtags, platforms).

7. evening-work-block (Jorrit's own setup): 8pm, you open Teams/Slack/work mail on autopilot... "App blocked." So no message from a colleague in another time zone ruins your evening. Distract part: a "Work" schedule that blocks work apps on weekday evenings and weekends (clips: per_day_times, schedules_overview, block_now; screen 4-hardblock).
8. work-hours-group (Jorrit's own setup): one group with all your distracting apps, blocked during working hours; the only way in is typing your own reason (e.g. why you don't want Instagram during work), so you usually just don't (clips: create_schedule, custom_reason, unlock_reason_focus, unlock_give_up).
9. still-exploring (tone): Jorrit sharing how he currently tackles his phone, as someone still learning what works best, not a pitch. Allowed message: free time is fine, some "free brain rot" to relax, as long as it has a limit.

## Real app clips (assets/clips, Distract 1.4 simulator recordings, 17 Dec 2026)
Use them in a `clip` scene: the recording plays inside the phone frame. Each flow exists as `<flow>-light` and `<flow>-dark`
(760 x 1652, H.264, 30 fps, no sound, 09:41 status bar, demo data Social and Work, plus Focus and Gaming in some).
Mix: at least 1 clip scene per video (real footage looks more trustworthy than screenshots). Keep light/dark consistent within a video.
`start` skips the slow beginning of a clip; long clips are sped up automatically (max 2x) to fit the voice line; `focus` 0.6-0.8 shows the lower half (keyboard area, timers).
Typing is letter by letter at a natural speed and the typed text stays fully visible before Continue. The 1.3 clips (4 Dec) are in `assets/clips/old-1.3/` with their own clips.json.

- onboarding (~16 s): First launch: 0-2 s hold the ring; 3 s Connect Screen Time with Private by design; 5 s your last week (about 18h, 39 days a year), Let's change that; 6.5-8 s pick the apps; 10 s When to block (hard block Mon to Fri 09:00 to 17:00, 15 min a day after); 11.5 s Unlocking early, Medium; 13 s All set, Open Distract; 15 s Schedules with the new Focus card.
- create_schedule (~25 s): A new schedule (starts in its editor): 1-8 s renamed to Social; 9 s 3 apps chosen; 11-13 s Hard block Mon to Fri 09:00 to 17:00, Done; 16-19 s Daily limit switched on, 15 min, Done; 22 s Save; 24 s the Social card with its week chart.
- daily_limit (~15 s): 0 s Schedules; 1.5 s Work's editor; 3 s the Daily limit sheet, 4.5 s switched on with its days; 6-12 s 15 min, 30 min, 1 hour; 13.5 s Done, the editor shows Mon to Fri 60 min a day.
- per_day_times (~13 s): 0 s Schedules; 2.5 s Focus's editor, the Hard block sheet; 5 s Different times per day on, a row per day 09:00 to 12:00; 7-9 s Friday's end wheeled to 13:00; 11 s Done, back in the editor.
- schedules_overview (~11 s): The Schedules tab at 09:41: Social under Active now (Blocked until 18:00, then daily limit of 15 min), Work under Scheduled (Friday from 12:00); 2-6 s scrolled down to Work's Block now; 7-11 s back up.
- block_now (~14 s): 0-3 s Schedules, scrolled to Work; 3.5 s Work's Block now opens the sheet; 5 s 30 min, Block now until 10:11; 8.5 s Work moves under Active now (Blocked now until 10:11) and the docked bar shows 29:59 left; 11-14 s scrolled back up.
- custom_reason (~13 s): 0-2 s Focus card opens the editor; 2-4 s Unlock early, Custom; 5 s Your reason with the keyboard up; 5.5-10 s "I blocked these apps because my mornings are for work" typed letter by letter, the counter reaching 10 words; 10-13 s Save reason lit, the text held in full.
- pick_difficulty (~12 s): 0 s Schedules; 1.5 s Social's editor, the Unlock early sheet; 4-9 s Easy, Medium, Hard picked in turn; 10 s Custom opens Your reason with the keyboard.
- unlock_reason_sleep (~14 s): 0-1 s Schedules at 09:41, Social blocking; 1.5 s the locked switch opens Unlock; 2.5-8 s "I blocked Instagram because I want to sleep before midnight" typed letter by letter; 8-11 s the full reason held, Continue lit; 11 s Open for how long?; 12.5 s 15m, Social is open with the 15:00 countdown to the end.
- unlock_reason_focus (~14 s): Same as sleep with "I blocked TikTok because this time is for my thesis": typing 2.5-8 s, held to 11 s, then 15m and Social is open.
- unlock_reason_break (~16 s): Same with "I am on a social media break this month and I want to keep my promise": typing 2.5-9.5 s, held to 13 s, then 15m and Social is open.
- unlock_give_up (~10 s): 0-1 s Schedules; 2 s Unlock opens; 2.5-5.5 s "I blocked Instagram because I want" typed letter by letter; 5.5-7.5 s a pause; 7.5 s Cancel, back on Schedules with Social still blocked.
- turn_off_schedule (~20 s): 0-2 s Schedules; 2 s long press on Social, the menu; 4 s Turn off opens Turn off Social; 6-11 s "I blocked TikTok because this time is for my thesis" typed letter by letter; 11-13 s held, Turn off; 14-20 s Social moves to Off, scrolled down to it.
- insights_day_week (~11 s): 0 s Insights on Day (3h 52m today, 21m less than yesterday); 2 s Week: 8h 15m, 2h 15m less than last week, 49 pickups and 2h 4m a day; 6-10 s scrolled to the top apps and Your schedules.
- insights_group (~11 s): 0 s Insights on Week, all apps 8h 15m; 2 s the Social chip: 3h 52m, 1h 13m less than last week; 5-10 s scrolled: 21 pickups and 58m a day, Social's top apps (Instagram, TikTok, YouTube).
- limit_reached (~6 s): 19:00: Social and Work both blocking, Social's card says Daily limit used up, blocked until end of day; 3 s the locked switch opens Unlock, "Your 15 minutes are used up", a 30-word text to type.

## Silent format (experiment since 18 Dec 2026): `pipeline/make_silent.py`
No voice-over. Big text on a dark screen, one real clip zoomed in close, key clicks that follow the typing on
screen, and a beat. 6-13 s, made to loop. Usage and spec: see the top of `pipeline/make_silent.py`.
Why: the voiced videos read as ads (AI voice, same music, spoken call to action) and get swiped; this one should look native.

Sub-formats (history.json "format" value):
- silent-reason: "I had to type this first" - a typing clip (unlock_reason_sleep/focus/break, custom_reason, turn_off_schedule), ends on a question.
- silent-give-up: the reason is typed halfway, then Cancel (unlock_give_up).
- silent-number: one still screen with a number (insights), 2-3 short texts. Only numbers that are on the screen, or plain arithmetic on them (3h 44m a day = 56 days a year). Never present demo numbers as a user's result.
- silent-other: any other single idea in this style (one clip, one thought).

Rules: dark clips only. Before writing the spec, extract one frame of the clip (ffmpeg -ss <t> -frames:v 1) and LOOK at it to choose
`crop` (which rows to show) and `typing` (rows where the typed text appears). For the 1.4 unlock clips (17 Dec; unlock_reason_sleep/focus/break, unlock_give_up, turn_off_schedule): crop [258, 1060] (the Social header down to the Continue or Turn off button), typing [600, 705] (the field with the typed text). custom_reason (Your reason): crop [290, 960] (title down to Save reason), typing [560, 650].
Texts: first one at t 0, max 3 lines, written like a person, not an ad. No "Meet Distract", no spoken or written "download now".
The text must match what the clip shows: in the 1.4 clips Social is "Blocked until 18:00" (a daytime block), so use work, study or afternoon moments for the hook. For a night hook ("1 am"), crop out the header with the time (start the crop at row 330), and only with the sleep reason.
After rendering, look at the QC strip: text readable, the right part of the screen visible, nothing cut off.

Music: Jorrit chose three beats on 17 Dec 2026 (01-late-night-lofi, 08-boom-bap, 09-bright-pop, in pipeline/beats.py). Set `beat` in the spec
and rotate: not the beat of the previous silent entry in history.json (store the beat in the history entry). Match it to the mood:
lo-fi for night and bed moments, boom-bap for work and study, bright-pop for light or funny ones.

**Safe zone (17 Dec 2026).** TikTok crops about 90 px off each side on tall phones and covers the top (search bar), the right edge (like and comment buttons) and the bottom (caption). make_silent.py keeps text, clip and brand line inside x 120..900, y 260..1570; do not widen these. With the clip 780 px wide, the crop can be at most 838 rows tall (e.g. [258, 1060] fits).

## Experiment log: `state/experiments.md`
One table, newest week on top: per format (voiced vs each silent sub-format) the number of posts, average views and average watch
time per platform over the last 7 days, and one line "what to try next". The 21:30 run updates it.

## Animated format (since 30 Dec 2026): `pipeline/make_animated.py`
The thumb character in a short cartoon story, with voice, beat and sound effects. Since 30 Dec 2026 the only format in use, for all four daily videos (Jorrit); the voiced and silent formats above are retired. Read `pipeline/animated/README.md`.
Needs playwright with chromium (`pip install --break-system-packages playwright`; if no browser is found: `playwright install chromium`).
