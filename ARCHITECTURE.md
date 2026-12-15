# NUMI architecture

- **UI:** React + TypeScript + Vite; Motion animations; custom responsive CSS with Tailwind available for future utility styling; SVG-free emoji illustration keeps the starter lightweight.
- **Learning engine:** `src/engine.ts` owns the 300 equation records, weighted question selection, due review scheduling, answer statistics and conservative mastery estimation.
- **Persistence:** `src/storage.ts` stores one app state record in IndexedDB through `idb`, with localStorage and in-memory fallbacks. Data stays on the device.
- **Speech:** browser `speechSynthesis` is feature-detected and localized through Web Speech API language tags; unsupported browsers simply skip speech.
- **PWA:** Vite-served web manifest with standalone display settings.
- **App:** `src/App.tsx` contains home, lesson, games and parent views. All game screens share the same equation source while each has a distinct game presentation and interaction.

Known starter limitations are listed in README; do not overstate voice recognition, handwriting input, multi-profile controls, or mastery data that has not been implemented.
