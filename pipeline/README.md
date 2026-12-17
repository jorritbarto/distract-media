# Video pipeline

`python3 pipeline/make_video.py spec.json` renders a 15-25 s vertical promo (1080x1920, 30 fps, H.264 crf 14,
Kokoro voice am_michael, own techpop music 8 LU under the voice, -14 LUFS) to `public/videos/<slug>.mp4`.
Needs: ffmpeg, python3 with numpy scipy soundfile pillow kokoro-onnx (pip install --break-system-packages kokoro-onnx soundfile).
The Kokoro model downloads itself from GitHub on first use. QC montage + report land in $DM_OUT (default /tmp/dm_out).

Scene types: hook (bg accent or night; top / pop1 / pop2), brand ("Meet Distract!"), feature (title, subtitle, screen), end (fixed:
"Get Distract now! Download it free, on the App Store!"). Video hosting (4 Dec 2026): do NOT rely on Netlify (free plan credits; builds are skipped). After pushing, use the jsDelivr URL pinned to the commit: https://cdn.jsdelivr.net/gh/jorritbarto/distract-media@<commit-sha>/public/videos/<slug>.mp4 (get the sha with `git rev-parse HEAD` after the push).

Opening rule (3 Dec 2026, from TikTok data: viewers swiped after ~1.3 s on videos with a silent opening): NO silent or empty start. The first scene must be a hook with a `top` line: that text is on screen from frame 0 and the voice starts at 0.05 s. Put the most gripping words in `top`.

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

7. evening-work-block (Jorrit's own setup): 8pm, you open Teams/Slack/work mail on autopilot... "App blocked." So no message from a colleague in another time zone ruins your evening. Distract part: a "Work" schedule that blocks work apps on weekday evenings and weekends (clips: create_schedule_per_day, schedules_overview).
8. work-hours-group (Jorrit's own setup): one group with all your distracting apps, blocked during working hours; the only way in is typing your own reason (e.g. why you don't want Instagram during work), so you usually just don't (clips: create_schedule_simple, custom_reason, unlock_reason_focus, unlock_give_up).
9. still-exploring (tone): Jorrit sharing how he currently tackles his phone, as someone still learning what works best, not a pitch. Allowed message: free time is fine, some "free brain rot" to relax, as long as it has a limit. Do NOT claim Distract has a daily time cap/timer per app unless it is listed as a feature in this README.

## Real app clips (assets/clips, simulator recordings 4 Dec 2026)
Use them in a `clip` scene: the recording plays inside the phone frame. Each flow exists as `<flow>-light` and `<flow>-dark`.
Mix: at least 1 clip scene per video (real footage looks more trustworthy than screenshots). Keep light/dark consistent within a video.
`start` skips the slow beginning of a clip; long clips are sped up automatically (max 2x) to fit the voice line; `focus` 0.6-0.8 shows the lower half (keyboard area, timers).

- onboarding (~13 s): First launch: welcome, Private by design, the four tour pages, Screen Time access, the first schedule with Create schedule, You're all set, then Today.
- create_schedule_simple (~19 s): Schedules, + then New schedule: typing Social, Weekdays, the time wheels set to 21:00 and 07:00, apps chosen, Save; the new card appears.
- create_schedule_per_day (~20 s): New schedule Work: end set to 18:00, Different times per day switched on, Friday's end turned to 17:00, apps chosen, Save.
- pick_difficulty (~10 s): The Social editor: Unlock difficulty stepping through Easy, Medium, Hard and Custom, the hint line changing under it.
- custom_reason (~13 s, dark 1.4): 0-2 s Focus card opens the editor, 2-4 s Unlock early, Custom; 5 s Your reason with the keyboard up; 5.5-10 s the reason typed letter by letter ("I blocked these apps because my mornings are for work"), the counter reaching 10 words; 10-13 s Save reason lit, the text held in full.
- unlock_reason_sleep (~14.5 s, dark 1.4): 0-1 s Schedules at 09:41, Social blocking; 1.5 s the locked switch opens Unlock; 2.5-7.5 s "I blocked Instagram because I want to sleep before midnight" typed letter by letter; 7.5-10.5 s the full reason held, Continue lit; 11 s Open for how long?; 12.5 s 15m, Social is open with the 15:00 countdown to the end.
- unlock_reason_focus (~15 s, dark 1.4): same as sleep with "I blocked TikTok because this time is for my thesis": typing 2.5-8 s, held to 11 s, then 15m and Social is open.
- unlock_reason_break (~17 s, dark 1.4): same with "I am on a social media break this month and I want to keep my promise": typing 2.5-9.5 s, held to 13 s, then 15m and Social is open.
- unlock_give_up (~8.5 s, dark 1.4): 0-1 s Schedules; 2 s Unlock opens; 2.5-5.5 s "I blocked Instagram because I want" typed letter by letter; 5.5-7 s a pause; 7.5 s Cancel, back on Schedules with Social still blocked.
- turn_off_schedule (~20 s, dark 1.4): 0-2 s Schedules; 2 s long press on Social, the menu; 4 s Turn off opens Turn off Social; 6-11 s "I blocked TikTok because this time is for my thesis" typed letter by letter; 11-13 s held, Turn off; 14-20 s Social moves to Off, scrolled down to it.
- block_now (~9 s): Schedules, + then Block now: Social for 1 hour, Start block; the Blocking now card with the time left appears on top.
- schedules_overview (~11 s): The Schedules tab at night: a Block now session and Social and Work under Blocking now, Focus and Gaming under Scheduled, scrolled slowly down and up.
- insights_day_week (~10 s): Insights on Day, then Week: the week's screen time against last week, the tiles, top apps, scrolled slowly.
- insights_group_compare (~14 s): Insights scoped to Social via the scope pill: this week against last week, pickups, Social's apps, then the Unlocks card.
- privacy (~5 s): Onboarding's Private by design: no account, stays on your iPhone, no ads or tracking, private by Apple; Continue.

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

## Experiment log: `state/experiments.md`
One table, newest week on top: per format (voiced vs each silent sub-format) the number of posts, average views and average watch
time per platform over the last 7 days, and one line "what to try next". The 21:30 run updates it.
