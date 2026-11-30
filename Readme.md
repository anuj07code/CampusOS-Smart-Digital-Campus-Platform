# CampusOS — Smart Digital Campus Frontend

CampusOS is a modular frontend prototype for a connected college experience. It combines academics, campus intelligence, placements and a student-to-student community.

## Run
1. Extract the project folder.
2. Open `Frontened_Project` in VS Code.
3. Start `index.html` with Live Server.
4. Use **Create Account** or **Sign In** in the sidebar to try the demo account flow.

## Community pages
These are separate webpages linked from the dashboard and from each other:
- `signup.html` — create a student/senior/alumni demo profile
- `login.html` — sign in to a locally created demo account
- `connect.html` — find peers and create study circles
- `skill-exchange.html` — post a skill session, request peer help and earn/spend demo Campus Credits
- `notes.html` — browse, save and share notes/resource listings
- `messages.html` — local demo chat UI
- `alumni.html` — alumni directory and mentorship request form
- `campus-quests.html` — Opportunity Radar, Focus Pods, Project Rescue Board, Campus Kindness Credits and Campus Quest

## New in this version
- **Ctrl+K command palette** to jump to any page
- **Study Hub**: attendance what-if sliders, workload radar, Pomodoro focus timer with XP and levels, placement skill-gap analyzer, QR skill passport (demo checksum)

- **Polish**: page fade-in, card hover lift, button ripple, count-up stat numbers, quick tasks list (saved locally, confetti when all done), click-to-read notifications, back-to-top button

## Existing modules
Dashboard, academics, placement, events, notices, lost & found, Nova Campus AI and Campus Intelligence remain part of the original app.

## Prototype limitations
This is a frontend-only demo. Data is stored in browser `localStorage`; it is not synced between devices or users. Login is not secure authentication and passwords are stored locally for demonstration only—do not enter a real password. Chat is not real-time across accounts. Campus Credits are demo points, not money. Notes upload currently creates a listing (a URL may be added); it does not upload files to a server. Real authentication, chat, payments, file storage, QR verification, live campus sensors and bus tracking require a backend and appropriate integrations.
