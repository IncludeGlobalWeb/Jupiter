# Momento Jupiter (React)
Run: `npm install && npm run dev`

- `public/legacy/`: your prototype, byte-for-byte. All screens except those in the registry run from here.
- `src/features/<screen>/`: one folder per React screen (component, CSS, API). Features never import each other.
- `src/shell/legacyBridge.js`: the only link to prototype state.
- Set `VITE_API_URL` (see `.env.example`) to call Spring Boot. Without it, data comes from the prototype's memory.
  In API mode, actions done on prototype screens are not sent to the backend yet.
