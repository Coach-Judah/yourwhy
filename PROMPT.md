Build a complete, production-ready mobile-first web app called "YourWhy" using React + Vite + TailwindCSS. This is a basketball training tracker app for a 16-year-old girl named Lauren who is working toward a D1 basketball offer. The app should be fully self-contained with localStorage persistence (no backend needed). Make it installable as a PWA.

## Design
- Black and white theme throughout. Clean, bold, modern athletic aesthetic.
- App icon/splash: "D1" in large bold black text on white background
- App name: "YourWhy"
- Mobile-first, works perfectly on iPhone

## Sections/Tabs (bottom nav bar):

### 1. DAILY LOG (Home tab)
The main tracking dashboard. Each day has a form with these fields close together for quick entry:
- Date (auto-fills today)
- Shot counts: Form Shots ___/50, Free Throws ___/50, Threes ___/50, Mid-Range ___/50, Game Situation ___/50
- Auto-calculated percentages for each
- Knee pain level (1-10 slider)
- Hours of sleep last night (number input)
- Water intake in oz (number input)
- Supplements taken (Yes/No toggle)
- Skincare done (Yes/No toggle)
- Spearmint tea (Yes/No toggle)
- Notes field (free text)
- Save button
- Should show history of past entries below the form, most recent first

### 2. FILM ROOM (second tab)
- Players listed in alphabetical order with a search bar at top
- Tap a player name to see all notes/photos for that player
- Add new player button
- Within each player: ability to take a photo or upload an image of handwritten notes
- Photos stored with date stamp
- Each photo can have a caption/note
- Images stored as base64 in localStorage (keep them compressed/resized to approx 800px max width)

### 3. NON-NEGOTIABLES (third tab)
A daily checklist that resets each day. Items:
- 8.5 hours of sleep
- 80-100 oz water
- Sea salt in first glass of water
- HistaRelief supplement
- Quercetin + Bromelain supplement
- Drink spearmint tea
- Wash face + skincare routine
- Legs up the wall (10 min)
- 200+ shots
- Film study (30 min)
- Physiological sighs / box breathing
- Track everything in Daily Log
Show a progress bar or percentage at top. Celebrate with a message when 100% complete. Save completion state per day.

### 4. MOTIVATION (fourth tab)
- A collection of motivational phrases that rotate or can be swiped through
- These should be RAW, intense, with explicit language because they motivate the user more. Examples:
  - Nobody gives a damn about your excuses. Get up.
  - You did not survive two knee surgeries to sit on the bench. Move.
  - Tired? So is every other girl trying to take your spot.
  - You want D1? Then act like it. Every. Damn. Day.
  - Pain is temporary. Being average is forever.
  - While you are scrolling, someone else is shooting. Put the phone down.
  - Your knees did not quit on you. Do not you quit on them.
  - Stop waiting to feel ready. You will never feel ready. Just go.
  - The comeback is always stronger than the setback. Prove it.
  - You are not behind. You are on YOUR timeline. But you better be working.
  - Discipline is doing it when you do not feel like it.
  - Every rep you skip is a rep someone else is taking.
  - You want to be like Hidalgo? She did not get there by sleeping in.
  - Your future self is watching. Make her proud.
  - 6 AM you vs 6 AM them. Who is working harder?
  - Two surgeries. Zero excuses.
  - You are one season away from changing everything. Do not waste it.
  - Get comfortable being uncomfortable.
  - The gym does not care about your feelings. Show up anyway.
  - D1 is not a dream. It is a decision. Decide.
  - Rest when you earn it. Not when you feel like it.
  - She believed she could so she did. But first she had to get her butt out of bed.
  - Champions are made when nobody is watching.
  - You are not a victim. You are a comeback story. Write the next chapter.
  - The ball does not care if you are tired. Neither does the scoreboard.
  - Weak days build strong players. Keep going.
  - They counted you out after surgery. Let them. Then show up and dominate.
  - Your alarm clock is your first opponent every day. Beat it.
  - Consistency beats talent when talent does not show up.
  - You want the offer? Outwork every single girl who wants it too.
  - Doubt kills more dreams than failure ever will. Shut it up with action.
  - You do not need motivation. You need discipline. Motivation is a feeling. Discipline is a choice.
  - The girl who works when nobody is clapping is the one who gets the standing ovation.
  - Your body can handle it. It is your mind you need to convince.
  - Sleep like a champion. Train like a champion. Eat like a champion. Become a champion.
- Large text, centered, one at a time, swipeable or tap to shuffle
- Option to favorite/save ones she likes
- Share button to save as image

### 5. CALENDAR (fifth tab)
- Monthly calendar view similar to iOS Calendar
- Tap any day to add goals/events
- Each event has: title, time (optional), color picker (at least 6 colors: red, blue, green, purple, orange, pink)
- Events show as colored dots on the calendar overview
- Day view shows all events/goals listed
- Can mark goals as complete (strikethrough)

### 6. STATS (sixth tab - or accessible from Daily Log)
- Weekly and monthly shooting percentage trends (simple line charts or bar charts)
- Average sleep per week
- Supplement streak (consecutive days taken)
- Non-negotiables completion rate
- Knee pain trend over time
- Use a lightweight chart library or simple CSS/SVG charts

## Additional Features:
- Data export button (download all data as JSON for backup)
- Dark mode toggle (black bg / white text as alternate)
- PWA manifest with D1 icon
- Service worker for offline use

Build everything. All files. Make it complete and working. Use npm/vite to scaffold. Install all dependencies. The app should work immediately with npm run dev.

When completely finished and verified working, run this command:
openclaw system event --text "Done: YourWhy app built and ready" --mode now
