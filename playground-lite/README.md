# The Playground

A personal discovery app: 9 worlds, 27 playable activities, XP, badges, a discovery journal and a hands-free Car Mode. No accounts, no paid APIs. Progress is saved in your browser (localStorage).

## Run
Open `index.html`, or serve the folder: `python3 -m http.server`.

## Deploy on GitHub Pages
1. Create a repo and push these files to `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Open `https://<your-username>.github.io/<repo>/` on your phone and choose "Add to Home Screen".

## Add activities
Edit the `A` array in `index.html`. Format: `[id, world, title, length(q/m/d), kind, type, data]`.
Types: `quiz`, `story`, `memory`, `write`. New worlds go in the `W` object.

## Android APK
Push to `main`, then open the **Actions** tab → "Build Android APK" → latest run → download the `playground-apk` artifact (contains `app-debug.apk`). Unzip it, copy the APK to your phone and install it (allow "install unknown apps").
Alternative: after deploying to Pages, paste the URL into pwabuilder.com and choose Android.
