# SecureGate

The preview is an in-memory demo. Sign in using a sample email and any nonempty sample password, or create a demo profile. The verification code is `123456`. “Remember me,” reset delivery, and password changes do not persist in demo mode. Refreshing clears demo account data. Do not enter real credentials.

## Connecting FastAPI

Set `VITE_AUTH_API_URL` to the public API base path (for example, `/api/auth` with a same-origin proxy). The adapter is `src/auth.ts`. Requests use JSON and send cookies; no keys or secrets belong in the Vite environment.

| Method and path | JSON request | Success response |
| --- | --- | --- |
| POST `/login` | `email`, `password`, `remember` | `{ challengeId, destination }` or `{ profile }` |
| POST `/register` | `name`, `email`, `password` | `{ challengeId, destination }` or `{ profile }` |
| POST `/verify-otp` | `challengeId`, `code` as strings | Profile |
| POST `/resend-otp` | `challengeId` | 204 |
| POST `/forgot-password` | `email` | 204, regardless of account existence |
| POST `/change-password` | `currentPassword`, `newPassword` | 204 |
| POST `/logout` | `{}` | 204 |
| GET `/session` | — | Profile or `null` |

A profile includes `name`, `email`, `twoFactorEnabled`, and `sessions`. Session objects contain `id`, `device`, `current`, and an ISO 8601 `signedInAt`. `destination` is a masked delivery destination.

The backend must enforce authentication, authorization, secure password hashing, session lifetimes, OTP expiration and attempt limits, resend limits, reset delivery and completion, and CSRF protection. Use HTTPS and secure, HttpOnly session cookies. For cross-origin hosting, configure credentialed CORS with an explicit frontend origin and coordinate cookie and CSRF settings. Only issue authenticated session cookies once all required authentication steps have succeeded. The frontend demo is not a security boundary.
