# BreatheWise AI

A beginner-friendly starter for a Delhi-focused air-quality guide that runs on Android and the web from one shared Expo app. It combines local rule-based guidance with an optional server-side Generative AI assistant.

## What is included

- One shared React Native + Expo app for Android and web.
- Clear Delhi demo mode. The sample AQI is 285, labeled Poor on India's AQI scale. It is illustrative, not live.
- Household indoor-air tips, lower-emission routines, and direct explanations of why each suggestion may help.
- An impact estimate that shows its input, formula, placeholder factor, and limits.
- Local advice that works without internet or API credentials.
- An optional cloud GenAI endpoint using OpenAI's Responses API. The secret key stays in the Node server.
- A server-side AQI provider boundary that currently returns only demo data.
- A video walkthrough outline in docs/VIDEO_WALKTHROUGH.md for the challenge's required submission video.

## Project structure

    breathewise-ai/
    ├── apps/
    │   ├── api/
    │   │   ├── .env.example
    │   │   ├── aqi-provider.mjs
    │   │   └── server.mjs
    │   └── mobile/
    │       ├── .env.example
    │       ├── App.js
    │       ├── app.json
    │       ├── package.json
    │       └── src/
    │           ├── data/
    │           │   ├── aqi.js
    │           │   └── recommendations.js
    │           ├── features/
    │           │   └── impact.js
    │           └── services/
    │               └── advice.js
    ├── docs/
    │   ├── AQI_PROVIDER_CONTRACT.md
    │   ├── IMPACT_ASSUMPTIONS.md
    │   └── VIDEO_WALKTHROUGH.md
    ├── .gitignore
    └── package.json

## Framework versions checked

Checked against official documentation on 27 November 2026:

- Expo SDK 58 is the current stable SDK in Expo's versioned docs. The documented pairing is React Native 0.88, React 19.3, React Native Web 0.21, and Node.js 22.13 or newer.
- The project uses Node.js 26 LTS, which is the current LTS line in the official Node release listing.
- Expo supports a shared React Native codebase for Android and web. This starter uses Expo's Metro web bundler.
- OpenAI's current text-generation guide recommends the Responses API for new text-generation integrations.

Install Node.js 26 LTS from the official Node website. The app can be run on Android using Expo Go on a physical device; Android Studio is optional unless you want an emulator or native build tools.

## Install on Windows

1. Install the current Node.js 26 LTS Windows installer from https://nodejs.org/en/download. Choose the installer that matches your PC, finish setup, then close and reopen PowerShell.

2. Open PowerShell in the BreatheWise AI folder and confirm Node.js and npm are installed:

    node --version
    npm --version

3. Install the project packages:

    npm install

4. Start the web version:

    npm run web

Expo opens the app in a browser. Keep this PowerShell window open while you use the app.

### Run on an Android phone

1. Install Expo Go on the Android phone.
2. Connect the phone and PC to the same Wi-Fi network.
3. In a second PowerShell window, open the project folder and run:

    npm start

4. Scan the QR code using Expo Go. If Windows asks whether Node can use the private network, allow it for your home or trusted network.

If Expo Go reports that the project SDK is incompatible, install the matching Android build from https://expo.dev/go or use the Android Studio emulator.

If QR connection is unavailable, run:

    npm start -- --tunnel

A tunnel can be slower. Android Studio is not required for testing on a physical phone.

### Run on an Android emulator (optional)

Install Android Studio and an Android SDK, start an emulator, then run:

    npm run android

## Optional cloud GenAI setup

The app works locally without any API account. To demonstrate the challenge's Generative AI requirement, connect the optional server-side AI path:

1. Copy apps/api/.env.example to apps/api/.env.
2. Add your own OpenAI API key to OPENAI_API_KEY. Keep it in this server-only file.
3. Copy apps/mobile/.env.example to apps/mobile/.env.
   In PowerShell, the copy commands are:

       Copy-Item apps\api\.env.example apps\api\.env
       Copy-Item apps\mobile\.env.example apps\mobile\.env

4. Set EXPO_PUBLIC_API_BASE_URL in apps/mobile/.env to one of:
   - Browser on the same PC: http://localhost:8787
   - Android emulator: http://10.0.2.2:8787
   - Physical Android phone: http://YOUR_PC_LAN_IP:8787
5. In the project folder, start the API:

    npm run api

6. In another PowerShell window, start the app:

    npm start

7. In Ask AI, submit a short question. A successful provider response is marked “Generative AI.” If the key is missing or the cloud call fails, local rules answer instead.

Find your PC's local network address with ipconfig and use its IPv4 Address for a physical Android phone. Restart Expo after changing the mobile .env file.

No Google Cloud project or GCP credits are used. A working cloud AI response requires an OpenAI API key and may incur provider charges according to your account. Do not place the key in a mobile environment variable, source file, screen recording, or public repository.

The server sends only the question submitted in the assistant screen. It does not send the sample AQI, location, or household profile. The Responses API request sets store=false. Review the provider's current data and billing terms before using real household questions.

## AQI data boundary

The interface and GET /api/aqi endpoint return an illustrative sample only: 285, Poor, Delhi, timestamp unavailable, isLive=false. The AQI card always displays “DEMO MODE · NOT LIVE.”

There is no CPCB, DPCC, or other live feed connected. To add live data, implement an authorized and documented server-side adapter in apps/api/aqi-provider.mjs. Validate the source, station, timestamp, freshness, pollutant units, and methodology. Do not scrape undocumented endpoints, expose credentials in the app, or replace an unavailable reading with a sample presented as current. Read docs/AQI_PROVIDER_CONTRACT.md before connecting a source.

CPCB publishes limitations for its real-time AQI feeds, including unverified analyser data and possible disruptions. CPCB's India AQI methodology also requires adequate pollutant and time coverage. The project therefore keeps provenance and freshness fields in the provider contract.

## Impact estimate boundary

The estimate is:

    estimated tailpipe CO2 avoided = solo-car vehicle-kilometres avoided × 0.18 kg CO2 per vehicle-kilometre

The factor is a visible, editable placeholder, not a verified Delhi fleet value. The result only estimates assumed tailpipe CO2 and does not subtract replacement-mode emissions or calculate AQI or health impact. See docs/IMPACT_ASSUMPTIONS.md before making a public claim.

## API routes

- GET /health — confirms that the local API is running and whether a server key is configured.
- GET /api/aqi — returns the demo-only AQI fixture.
- POST /api/advice — accepts a JSON body such as {"question":"How can I reduce cooking smoke?"}. Uses OpenAI when a server key is configured; otherwise returns local guidance.

The API allows cross-origin requests for local development, caps the question length, limits request size, and applies a small in-memory request limit. Before public deployment, add authentication, a production rate limiter, an explicit allowed-origin list, HTTPS, monitoring, and abuse controls.

## Challenge video

The challenge screenshot says a video must accompany each submission. This repository includes a recording outline, not a recorded or uploaded video. Follow docs/VIDEO_WALKTHROUGH.md to record the running app, show the AI configuration without exposing the key, and clearly call out demo AQI and impact assumptions.

## Helpful references

- Expo create-a-project guide: https://docs.expo.dev/get-started/create-a-project/
- Expo SDK version reference: https://docs.expo.dev/versions/latest/
- Expo web guide: https://docs.expo.dev/workflow/web/
- Expo environment-variable security: https://docs.expo.dev/guides/environment-variables/
- Node.js LTS releases: https://nodejs.org/en/about/previous-releases
- Node.js environment-file options: https://nodejs.org/api/cli.html
- OpenAI text-generation guide: https://developers.openai.com/api/docs/guides/text
- CPCB National AQI categories: https://cpcb.nic.in/displaypdf.php?id=bmF0aW9uYWwtYWlyLXF1YWxpdHktaW5kZXgvQWJvdXRfQVFJLnBkZg
- CPCB real-time AQI limitations: https://cpcb.nic.in/displaypdf.php?id=bmF0aW9uYWwtYWlyLXF1YWxpdHktaW5kZXgvTGltaXRhdGlvbnMucGRm
- EPA guide to air cleaners in homes: https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home
- EPA cleaner-air room guidance: https://www.epa.gov/wildfires/how-create-clean-air-room-home

