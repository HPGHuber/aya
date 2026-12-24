# Contributing to AYA° (`AYA-RFC-0001`)

AYA° is an open, global standard built so **every human, phone, developer, organisation, and website** can connect cleanly without gatekeepers. Everyone is welcome to contribute.

## Ways to Contribute

1. **Adopt `aya-sdk.js` on your website or mobile app:**
   Add `<script src="https://wodaonce.web.app/aya-sdk.js"></script>`, validate your UCP 4.0 object at https://wodaonce.web.app/standard#validator, and display your **`AYA° 4.0 CONFORMANT`** badge.
2. **Build Living Organisms & Ecosystems:**
   Contribute new UCP 4.0 templates (for example extending **NECO World Currency**, **EUDI Wallet**, municipal commons, healthcare, education, or renewable energy grids).
3. **Implement `AYA-RFC-0001` in Other Languages:**
   Build conformant SDKs in **Rust, Go, Swift (iOS), Kotlin (Android), Python, C#, or WebAssembly** against:
   - `public/schemas/ucp-4.0.schema.json`
   - `public/schemas/aya-did-1.0.schema.json`
4. **Propose RFC Improvements:**
   Open an Issue or Pull Request on `https://github.com/HPGHuber/aya` describing your proposal and how it upholds the **5 Principles of the Global Uniting Charter**.

## Security & Privacy Rules
- Never commit private keys, service-account JSON files, or `.env` secrets.
- Every `AYA°DID` private key MUST remain strictly on the user's device.
