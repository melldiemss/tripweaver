# Setup Instructions

## Google Maps API Key
To enable live data, you must create a `.env.local` file in the root directory (`tripweaver/`).

1. Get a Google Maps API Key with **Places API (New)** enabled.
2. Create `.env.local`:
   ```bash
   GOOGLE_MAPS_KEY=AIzaSyArWqhQUZUmsdCCYiUSTgEmfpHGR9qjP2k
   ```
3. Restart the server:
   ```bash
   npm run dev
   ```