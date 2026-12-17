# HeadStart

A study web app that helps students learn next semester's courses **before** lectures start, then revise with past questions sorted by topic. It works on phones (installable, works offline) and laptops.

## Project structure

```
studyhub/
├── index.html              Page shell (you rarely touch this)
├── css/styles.css          All styling. Colours are at the top in :root
├── js/
│   ├── config.js           ⚙️ Firebase keys + allowed email domain
│   ├── app.js              Screens: login, home, course, lesson, quiz
│   ├── backend.js          Everything that talks to Firebase (login + database)
│   ├── content.js          Loads course files, turns lessons into HTML
│   └── playgrounds.js      Interactive widgets inside lessons
├── content/                📚 ALL course material lives here (see content/README.md)
├── sw.js                   Offline support. Bump VERSION when you deploy changes
├── manifest.webmanifest    Makes the app installable ("Add to Home Screen")
├── firestore.rules         Database security rules
└── firebase.json           Hosting settings
```

## Run it on your computer

**Easiest:** double-click `start.bat`. It starts a local server and opens the app in your browser. Close the black window to stop it.

The app must be served over `http://`. Double-clicking `index.html` won't work, because browsers block the app's scripts on `file://` pages. To start the server by hand, run this from this folder:

```powershell
py -m http.server 8000
```

Then open http://localhost:8000. If you don't have Python, install the **Live Server** extension in VS Code, right-click `index.html` and choose "Open with Live Server".

Until Firebase is connected the app runs in **Preview mode**: there's no login, and progress is saved only in that browser.

## Connect Firebase (login + database)

1. Go to https://console.firebase.google.com and click **Add project**. Name it, e.g. `headstart`. You can turn Google Analytics off.
2. **Register the web app:** on the project home page, click the `</>` (Web) icon. Give it a nickname and register it. Firebase shows a `firebaseConfig = {...}` block. Copy those values into `js/config.js`.
3. **Turn on login:** go to *Build → Authentication → Get started → Sign-in method* and enable:
   - **Email/Password**
   - **Google** (choose a support email)
4. **Create the database:** go to *Build → Firestore Database → Create database*. Pick a location close to Ghana (e.g. `europe-west1`) and start in **production mode**.
5. **Add the security rules:** open *Firestore → Rules*, replace everything with the contents of `firestore.rules`, and click **Publish**.
6. **Authorised domains:** in *Authentication → Settings → Authorized domains*, `localhost` is already there. When you deploy, add your live domain if it isn't listed.

Reload the app and you'll see the real login screen.

### How login is restricted to students

- The app rejects any email that doesn't end in `@wiuc-ghana.edu.gh` (set in `js/config.js`).
- Email/password accounts must **verify their email** before they get in.
- The database rules (`firestore.rules`) check the same domain and the verified status **on Google's servers**. Even if someone edits the app's code in their browser, they can't read or write any data.
- Limitation: lesson files in `content/` are ordinary public files, so someone who knows the exact URL can open them without logging in. The login protects student accounts and progress, not the lesson text.

## Where student data is stored (Firestore)

```
users/{userId}                          name, email, joinedAt, lastSeen
users/{userId}/progress/{course__topic} status ("learning" | "done"), bestScore, lastOpened
users/{userId}/attempts/{autoId}        courseId, topicId, score, total, wrongIds, at
```

You can browse all of it in the Firebase console under **Firestore Database → Data**, and see every user under **Authentication → Users**. To remove a user, delete them in Authentication.

## Deploy (free) with Firebase Hosting

You need Node.js once: install the LTS version from https://nodejs.org. Then:

```powershell
npm install -g firebase-tools
firebase login
firebase use --add            # pick your project
firebase deploy               # uploads the site AND the database rules
```

Your app will be live at `https://<your-project>.web.app`. Share that link. On Android/Chrome, students tap **⋮ → Add to Home screen / Install app**. On iPhone/Safari, they tap **Share → Add to Home Screen**.

**Every time you update anything**, change `VERSION` in `sw.js` (`"v1"` → `"v2"`) before deploying, so phones pick up the new files.

## Adding courses and lessons

See **content/README.md**.
