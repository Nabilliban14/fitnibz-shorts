# Scheduled run: make one Fitnibz short and draft it for its slot

Each run makes ONE finished, audited video for the next posting slot (9:00 AM, 12:00 PM, 5:00 PM or 10:00 PM America/Chicago), drafts it to TikTok + Instagram + YouTube in vidIQ for that slot, and asks Nabil to approve. Never publish without Nabil's explicit "post it" (or similar) in the run's conversation. If he doesn't answer before the slot, leave the draft unpublished and say so.

## 0. Setup (every run starts fresh)
1. Attach repos: add_repo Nabilliban14/fitnibz-shorts (access "push") and Nabilliban14/fitnibz (read); shallow-clone both to /home/claude/.
2. Read the rules. If the Projects tool is available, read the project docs: `claude/README - new chat starter.md`, `claude/niche-guide.md`, `claude/posting-playbook.md`, `claude/music-library.md`. If the Projects tool isn't available in this run, use `engine/docs/RULES.md` (digest of the same docs) and say in your summary that you worked from the digest. The README and the skill's rules both apply; the README wins where they differ.
3. Load the cartoon-audio-short skill (Skill tool) and follow its stages from script onward.
4. Project: `mkdir -p ~/shorts/<slug>` and copy `engine/web`, `engine/tools`, `engine/package.json` into it; `npm i` (three@0.160.0, playwright, @fontsource fonts are already vendored/converted in web/assets); `pip install --break-system-packages pocketsphinx scipy fonttools brotli`; install fonts for the end card (copy web/assets/ArchivoBlack-Regular.ttf to /usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ and Inter-ExtraBold.otf to /usr/share/fonts/opentype/inter/). Serve `web/` with `python3 -m http.server 8765` in the background.

## 1. Pick niche + slot
- Read `engine/state/rotation.json`: `next` index into the rotation list, `slots` already filled per date. Take the next niche and the next unfilled slot (today, or tomorrow if today's are all past/filled).
- Check `engine/state/posted.json` so the story idea, characters' situation and music track aren't repeats of the last ~10 for that niche.

## 2. Script
- Fresh, original idea for the niche (see niche-guide.md). ~70-80 words ≈ 30 s. Problem first, escalation, app moment with real filter wording, twist last line. Nutrition must make sense; no pork; no health promises.
- Witty title (also the post's first line).

## 3. Voice (ElevenLabs connector)
- creative_generate_speech with the niche's voice_id from Nabil's saved voices, model eleven_v4, generations_count 1. Download the MP3 from the generation's full_res_url (creative_get_generations).
- If the connector is down, stop and notify Nabil — no other voice source.
- Word timings: `python3 tools/align.py voice/voice.mp3 script.txt work/words.json` (pocketsphinx forced alignment).

## 4. Build
- Copy `web/story.js` / `web/overlay.js` as the pattern: SHOTS with frames from words.json, camera keys, actors, overlays (captions chunks, timestamps/labels, stamps, phone screen with real app wording). Reuse/extend sets in `web/world.js` (move niche sets into `web/sets/<niche>.js` as they grow). Characters: `web/lib/toon.ts` (+ compiled toon.js) bodyFront/bodySide with props mug, donut, phone, cup, offer.
- Captions on, phone UI elegant and aligned (equal-width pills, no squished icons).
- Pre-audit: `node tools/render.mjs stills/a "0-<N>:20,<key frames>"` + `python3 tools/sheet.py` → look at every still; fix framing (faces/labels never cut, nothing blocking faces, no empty halves, eating convincing).
- Render: `node tools/render.mjs frames "0-<N-1>"` in ≤10-minute foreground chunks with RESUME=1 (≈2 s/frame).
- End card: `python3 tools/endcard.py <N-1> web/assets/celebrate.png` (54 frames).

## 5. Sound
- Music only from the library: `engine/music/*.mp3` in this repo (same files as the Fitnibz Music Library artifact cfc3038a-9d1b-43fc-8e12-e99b2be37d48); pick by niche mood, avoid the last tracks used on that channel. Pattern: `tools/music_from_lib.py` (−16 LUFS per segment, cut, fades). SFX: `tools/audio.py` cue pattern (stems only). Mix: `python3 tools/mix.py` (music ≈ −6 dB under voice, final −14.5 LUFS, TP ≤ −1 dBFS).

## 6. Encode + audit
- ffmpeg compatible encode (libx264 main 4.1, yuv420p, CRF 18, AAC 192k 48 kHz, +faststart).
- Post-audit: contact sheets of every 8th frame — look at every sheet; fix and re-render affected shots; freeze/black check.

## 7. Host + draft
- Copy the MP4 to `videos/YYYY-MM-DD_<slot>_<slug>.mp4` in fitnibz-shorts, commit (attribution lines), push to main.
- vidiq_video_upload with url https://raw.githubusercontent.com/Nabilliban14/fitnibz-shorts/main/videos/<file>.
- vidiq_social_post_draft_create per posting-playbook.md: TikTok (PUBLIC_TO_EVERYONE, allowComment true, musicUsageConfirmed true, brandOrganic false), Instagram (rotate Texas store locationId), YouTube (title "<witty title> #Shorts", public, category 24) — YouTube only if today's 3 vidIQ YouTube uploads aren't used up. Casual human caption, max 5 hashtags. publishAt = the slot. Check every destination's scheduledFor before asking.
- Update `engine/state/rotation.json` and `posted.json` (niche, title, music, slot, postId), commit + push.

## 8. Ask for approval
- Send the MP4 to Nabil (SendUserFile) and a message with the caption, slot and accounts, and push-notify him (PushNotification if available). Publish with vidiq_social_post_publish only after he approves in this conversation; then check vidiq_social_post_status after the slot and share the links.
