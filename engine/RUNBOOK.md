# Scheduled run: make TOMORROW's batch of 5 Fitnibz shorts and draft them for their slots

Each nightly run (starts 1:41 AM so the batch is ready for Nabil by ~9 AM, a full day before tomorrow's first post; send as soon as ready) makes FIVE finished, audited videos, one per slot TOMORROW (America/Chicago): **9:00 AM, 12:00 PM, 5:00 PM, 7:00 PM, 10:00 PM**. It drafts each to TikTok + Instagram (+ YouTube for 3 of them) in vidIQ for its slot, then asks Nabil ONCE to approve the whole batch. Never publish without Nabil's explicit approval in this run's conversation ("post all", "post all five", "post 1, 3, 5", etc.); publish only the ones he names. If he answers after some slots have passed, publish only the remaining slots and ask before rescheduling any missed one. Unanswered drafts stay unpublished.

Work order: setup once → for each of the 5 videos do steps 1–7 → step 8 once. Make the videos one after another; if one video fails (connector down, render bug you can't fix), skip it, carry on with the rest, and say which slot is empty.

## 0. Setup (every run starts fresh)
1. Attach repos: add_repo Nabilliban14/fitnibz-shorts (access "push") and Nabilliban14/fitnibz (read); shallow-clone both to /home/claude/.
2. Read the rules. If the Projects tool is available, read the project docs: `claude/README - new chat starter.md`, `claude/story-rules.md`, `claude/niche-guide.md`, `claude/posting-playbook.md`, `claude/music-library.md`. If the Projects tool isn't available in this run, use `engine/docs/RULES.md` (digest of the same docs) and say in your summary that you worked from the digest. The README and the skill's rules both apply; the README wins where they differ.
3. Load the cartoon-audio-short skill (Skill tool) and follow its stages from script onward.
4. Project: `mkdir -p ~/shorts/<slug>` and copy `engine/web`, `engine/tools`, `engine/package.json` into it; `npm i` (three@0.160.0, playwright, @fontsource fonts are already vendored/converted in web/assets); `pip install --break-system-packages pocketsphinx scipy fonttools brotli`; install fonts for the end card (copy web/assets/ArchivoBlack-Regular.ttf to /usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ and Inter-ExtraBold.otf to /usr/share/fonts/opentype/inter/). Serve `web/` with `python3 -m http.server 8765` in the background.

## 1. Pick niche + slot (new mix from Dec 11, Nabil Dec 9)
- Every day: ONE cutting + ONE bulking video, always. The other 3 come from `pool` in `engine/state/rotation.json`, in order from `pool_next` (advance by 3, wrap around): health conditions, allergens and dietary tags (36 of them: high fiber, high volume, low sugar, dairy-free, nut/egg/shellfish allergy, mediterranean, kosher, vegetarian, pescatarian, seed-oil-free, whole food, anti-inflammatory, acid reflux, IBS, menopause, sleep, bone health, iron, gout, kidneys, longevity, …; app wording in the project niche-guide). Vegan, diabetes/prediabetes and keto stay in the pool but only come round about once every 12 days. Skip ahead past a niche that was used in either of the last 2 days.
- Spread the five across the slots (9 AM, 12 PM, 5 PM, 7 PM, 10 PM) so cutting and bulking are not always in the same slots and no niche is back to back with the previous day's last slot.
- Pick the signature story format(s) here too (see step 2): `formats` from `format_next`.
- Claim all five niches and slots at the START of the run: `git pull`, update `engine/state/rotation.json` (advance `pool_next` by 3 and `format_next` per format used, record the five niches under tomorrow's date in `slots`), commit and push right away. Another run may overlap; always `git pull --rebase` before every push and merge state files rather than overwrite them.
- Check `engine/state/posted.json` so the story idea, characters' situation, format and music track aren't repeats of the last ~10 for that niche.

## 2. Script
- Signature formats (Nabil, Dec 9: "sprinkle some unique stories in there… not saying to always do that because it'll become repetitive"): at least 1 and at most 2 of the 5 videos use a format from `formats`, never the same format within 7 days. wild-doc = Romeo (British, `Y6FMJQzB8Hprka91pf7R`) narrating a shopper like a nature documentary, safari / nature-doc music; standoff = western showdown in the aisle with the old snack; road-trip = drives to several stores until the app's store list / aisle locator ends it; heist; courtroom (snacks on trial); game-show; noir-detective (label mystery); sports-commentary (play-by-play grocery run); time-loop (same day again until the swap). The rest are everyday slice-of-life stories. Use the matching mood from engine/music (see music-library.md for which tracks fit which format).
- Plan all five together first: at least 2 brand-new leads (new name + look), at least 2 app moments that are not just filters/sort (barcode scanner, product locator aisle, Nibz AI chat only; no price drop alerts, store reminders, lists or recipes yet), and no callbacks to other videos — each short stands alone (RULES.md "Fresh casts").
- Fresh, original idea for the niche (see niche-guide.md). Follow the story rules (project `claude/story-rules.md` / RULES.md "Story"): like-for-like swaps (candy bar → high-protein candy bar, not Greek yogurt), and condition niches name the condition in the first line. ~70-80 words ≈ 30 s. Problem first, escalation, app moment with real filter wording, twist last line. Nutrition must make sense; no pork; no health promises.
- Witty title (also the post's first line).

## 3. Voice (ElevenLabs connector)
- creative_generate_speech with the niche's voice_id from Nabil's saved voices, model eleven_v4, generations_count 1. Download the MP3 from the generation's full_res_url (creative_get_generations).
- If the connector is down, stop and notify Nabil — no other voice source.
- Word timings: `python3 tools/align.py voice/voice.mp3 script.txt work/words.json` (pocketsphinx forced alignment).

## 4. Build
- Copy `web/story.js` / `web/overlay.js` as the pattern: SHOTS with frames from words.json, camera keys, actors, overlays (captions chunks, timestamps/labels, stamps, phone screen with real app wording). Reuse/extend sets in `web/world.js` (move niche sets into `web/sets/<niche>.js` as they grow). Characters: `web/lib/toon.ts` (+ compiled toon.js) bodyFront/bodySide with props mug, donut, phone, cup, offer.
- Captions on, phone UI elegant and aligned (equal-width pills, no squished icons).
- Pre-audit: `node tools/render.mjs stills/a "0-<N>:20,<key frames>"` + `python3 tools/sheet.py` → look at every still; fix framing (faces/labels never cut, nothing blocking faces, no empty halves) AND the contact/seating/stability checklist in engine/docs/RULES.md (hands on whatever is shaken, pushed, lifted or read; real bites at the mouth; seated cards on the floor in front of a real seat with op.seat; no coplanar decals; phone gone before the cut). Every bite/sip: hand driven by kit.js `biteHand` / `mouthAt` (never a hand-picked handAt), utensils angled with `propAng: EAT_ANG`, `overHead: true` for the whole eating shot, and a full-res face crop of each bite/sip peak checked — bite point on the open mouth.
- Render: `node tools/render.mjs frames "0-<N-1>"` in ≤10-minute foreground chunks with RESUME=1 (≈2 s/frame).
- End card: `python3 tools/endcard.py <N-1> web/assets/celebrate.png` (54 frames).

## 5. Sound
- Music only from the library: `engine/music/*.mp3` in this repo (same files as the Fitnibz Music Library artifact cfc3038a-9d1b-43fc-8e12-e99b2be37d48); pick by niche mood, avoid the last tracks used on that channel. Pattern: `tools/music_from_lib.py` (−16 LUFS per segment, cut, fades). SFX: `tools/audio.py` cue pattern (stems only). Mix: `python3 tools/mix.py` (music ≈ −6 dB under voice, final −14.5 LUFS, TP ≤ −1 dBFS).

## 6. Encode + audit
- ffmpeg compatible encode (libx264 main 4.1, yuv420p, CRF 18, AAC 192k 48 kHz, +faststart).
- Post-audit: contact sheets of every 8th frame — look at every sheet; fix and re-render affected shots; freeze/black check; `python3 tools/flicker.py frames 0 <N-1> audit/flicker.jpg` (engine/kit2/tools) and look at the heatmap — static set pieces must not flicker. Re-run the RULES.md contact checklist on the final frames.

## 7. Host + draft
- Copy the MP4 to `videos/YYYY-MM-DD_<slot>_<slug>.mp4` in fitnibz-shorts, commit (attribution lines), push to main.
- vidiq_video_upload with url https://raw.githubusercontent.com/Nabilliban14/fitnibz-shorts/main/videos/<file>.
- vidiq_social_post_draft_create per posting-playbook.md: TikTok (PUBLIC_TO_EVERYONE, allowComment true, musicUsageConfirmed true, brandOrganic false), Instagram (rotate Texas store locationId), YouTube (title "<witty title> #Shorts", public, category 24) — YouTube only for the 12 PM, 5 PM and 7 PM videos (vidIQ free plan: 3 YouTube uploads/day, resets midnight Pacific); 9 AM and 10 PM go to TikTok + Instagram only. X (@fitnibz, platformAccountId `1803074708583161856`): ONLY the 7 PM video, as a native video post. X text = the caption trimmed to fit 280 characters, NO links (a link makes it cost 40 credits instead of 5), max 5 hashtags. X is the only paid destination (5 vidIQ credits, charged when published): check vidiq_balance first and skip X (say so) if fewer than 10 credits remain. Casual human caption, max 5 hashtags. publishAt = the slot (tomorrow's date). Check every destination's scheduledFor before asking.
- **Draft checklist (mandatory, check with vidiq_social_post_draft_get before asking Nabil):** every destination has `scheduledFor` = its slot — YouTube MUST have `publishAt` + `privacyStatus: "public"` or it goes live the moment it's approved (this happened Dec 5–7); every destination has `allowDeferral: true` (Nabil consented Dec 7 to late publishing for retries); the 7 PM post has the X destination. Fix anything missing with vidiq_social_post_draft_update before step 8.
- Failed posts are retried automatically by the separate "Fitnibz post retry watcher" scheduled task (state in `engine/state/retries.json`); don't duplicate that here.
- Update `engine/state/rotation.json` and `posted.json` (niche, title, music, slot, postId), commit + push.

## 8. Ask for approval (once, for the whole batch)
- Send all five MP4s (SendUserFile) and ONE message (SendUserMessage) listing, numbered 1–5: slot, niche, witty title, caption, location, which accounts (note that the 7 PM X post costs 5 vidIQ credits and show the remaining balance). End with: reply "post all" or name the numbers to post.
- Push-notify him (PushNotification if available): "5 Fitnibz shorts ready for tomorrow — tap to approve".
- After approval, vidiq_social_post_publish each approved draft (re-check YouTube publishAt is still set before publishing); confirm each destination's scheduledFor matches its slot, and report what's scheduled. Don't publish any post he didn't approve.
