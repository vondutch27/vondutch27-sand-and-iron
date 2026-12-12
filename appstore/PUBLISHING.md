# Publishing The Last Gladiator on the App Store

The game is wrapped as a native iPhone app with Capacitor. The `ios/` folder is a ready
Xcode project; the website files at the repo root are unchanged and still power GitHub Pages.

**What you need**
- A Mac with Xcode (free from the Mac App Store; use the current version).
- Node.js 22 or newer on the Mac (https://nodejs.org).
- An Apple Developer Program membership ($99/year): https://developer.apple.com/programs/enroll/
  Enrolment can take a day or two to be approved, so start this first.

## 1. Get the project onto your Mac
```
git clone https://github.com/vondutch27/vondutch27-sand-and-iron.git
cd vondutch27-sand-and-iron
npm install
npm run ios
```
`npm run ios` copies the game into the app, with the app settings (real-time waits, "Continue
now" after 2 minutes), syncs it into the Xcode project and opens Xcode.
Run `npm run sync` again whenever you change the game files.

## 2. Try it in the simulator
In Xcode, pick an iPhone simulator at the top and press ▶ (Run). Play a little, let Henry go
quiet, and check the notification prompt and the "Continue now" button.
To run on your own iPhone, plug it in, pick it at the top, and press ▶ (step 3 first).

## 3. Signing
In Xcode: click **App** in the left sidebar → target **App** → **Signing & Capabilities**.
- Tick **Automatically manage signing**.
- **Team**: choose your Apple Developer team (sign in under Xcode → Settings → Accounts).
- **Bundle Identifier** is `com.vondutch27.lastgladiator`. You can change it now, but not
  after the first upload. If you change it, also change `appId` in `capacitor.config.json`.

## 4. Create the app in App Store Connect
https://appstoreconnect.apple.com → **Apps** → **+** → **New App**
- Platform: iOS · Name: The Last Gladiator · Language: English
- Bundle ID: pick `com.vondutch27.lastgladiator` (it appears after step 3)
- SKU: anything, e.g. `lastgladiator1`

Then fill in the listing from `appstore/LISTING.md`: the text, the privacy policy URL, App
Privacy ("Data Not Collected"), the age rating, the price (Pricing and Availability) and the
screenshots from `appstore/screenshots/`.

## 5. Upload a build
In Xcode:
1. Set the run destination at the top to **Any iOS Device (arm64)**.
2. **Product → Archive**. When it finishes, the Organizer window opens.
3. **Distribute App → App Store Connect → Upload**, and accept the defaults.

After 5–30 minutes the build appears in App Store Connect under **TestFlight**. You can install
it on your phone through the TestFlight app before submitting, which is recommended.

## 6. Submit for review
In App Store Connect, open the version (1.0 Prepare for Submission), choose the build under
**Build**, paste the review notes from `LISTING.md`, and press **Add for Review** →
**Submit**. Reviews usually take 1–3 days.

## Updating later
1. Change the game files and test them on the website as usual.
2. In Xcode, raise **Version** (e.g. 1.1) or **Build** (2, 3…) under target App → General.
3. `npm run sync`, then Archive and Upload again, and submit the new version.

## What is set up already
- `capacitor.config.json`: app ID, name, splash and status bar settings.
- `scripts/build-www.mjs`: builds the app copy of the game into `www/`, with app pacing in `config.js`.
- `ios/`: Xcode project. iPhone only, portrait only, 1024px icon from the cover art, dark splash
  that fades into the animated cover, and the export-compliance answer (no encryption) already
  set, so Apple won't ask about it on every upload.
- Local notifications for when Henry writes back. The app asks for permission when a player
  starts a new story.
- Fonts are bundled with the app, so it looks right offline.
- `privacy.html`: the privacy policy, published by GitHub Pages at the URL in `LISTING.md`.
