# 🎵 Mume – Music Player (Lokal Internship Assignment)

A modern **Music Streaming Player** built using **React Native + Expo**, powered by the **JioSaavn API**.  
This project was developed as part of the **Lokal Internship Assignment** with a strong focus on:

✅ Scalable architecture  
✅ State management  
✅ Smooth playback experience  
✅ UI polish (dark/light mode, tab navigation, mini player)

---

## 📱 App Preview

### Home • Songs • Artists • Albums • Settings
*(Screenshots available in the repository)*

---

## ✅ Features Implemented

### 🎧 Core Music Player Features
- ✅ Play / Pause
- ✅ Next / Previous
- ✅ Seek Bar (interactive slider)
- ✅ Mini Player (persistent bottom player)
- ✅ Full Player Screen with artwork + controls
- ✅ Playback progress + duration tracking

### 📌 Queue Management
- ✅ Add songs to queue
- ✅ Play from queue
- ✅ Drag & Drop reorder queue (long press + drag)
- ✅ Queue persistence using AsyncStorage

### 🔍 Search
- ✅ Search screen navigation (UI ready)
- ✅ API integrated for songs/artists/albums search (JioSaavn)

### 🌗 Theme & Settings
- ✅ Dark mode + Light mode toggle
- ✅ Audio quality option UI (High)

### ⚡ Performance & UX
- ✅ Pagination (Infinite Scroll) on Songs screen
- ✅ Clean UI aligned with reference design
- ✅ Error handling for API and playback failures

---

## 🧱 Tech Stack

- **React Native**
- **Expo**
- **TypeScript**
- **Zustand** (state management)
- **expo-av** (audio playback)
- **AsyncStorage** (local persistence)
- **JioSaavn API** (via `https://saavn.sumit.co`)
- **react-native-draggable-flatlist** (queue drag-drop reorder)

---

## 🗂️ Project Structure

```bash
src/
 ├── api/                # JioSaavn API integration
 ├── components/         # Reusable UI components (MiniPlayer, SeekBar, Controls, etc.)
 ├── constants/          # Theme colors, constants
 ├── navigation/         # App navigation setup (Tabs + Stack)
 ├── screens/            # Home, Songs, Artists, Albums, Player, Settings
 ├── services/           # Audio + Storage services
 ├── store/              # Zustand stores (playerStore, queueStore, themeStore)
 ├── types/              # TypeScript types and interfaces
 └── utils/              # Helper utilities (formatters, url builders)

🎯 Architecture & Approach

This app follows a clean separation of concerns:

Screens handle UI composition and navigation.

Stores (Zustand) manage player state, queue state, theme state.

Services isolate side-effects like audio playback and persistent storage.

API layer keeps all JioSaavn requests centralized.

🔄 State Management

playerStore.ts → playback state, song control logic (play/pause/seek/next/prev)

queueStore.ts → queue list, reorder, persistence

themeStore.ts → dark/light theme state

🎼 Audio Playback Handling

Playback is handled through expo-av, with a dedicated audioService.ts for:

Initializing audio mode

Loading/unloading tracks

Play, pause, stop

Seeking and volume control

Tracking position and duration updates

🧪 Trade-offs / Notes

expo-av is currently used as it provides fast Expo integration.

JioSaavn API results vary based on availability; fallback handling is included.

Background playback behavior may vary slightly depending on device restrictions.

Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/SuvitKumar003/Lokal_Assignement_Thapar_University_Suvit_Kumar.git
cd Lokal_Assignement_Thapar_University_Suvit_Kumar

2️⃣ Install Dependencies
npm install

3️⃣ Start the App
npx expo start


Scan QR using Expo Go (Android) to run on device.

📦 APK Build

An APK build has been generated for evaluation.

✅ If you are the reviewer: the APK can be downloaded from the submission link / release section.

To generate APK via Expo EAS:

npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview



