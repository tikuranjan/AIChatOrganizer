# Google Drive setup for ThreadVault

Google Drive export and backup work only after the steps below. Until then, the buttons show "Google Drive is not set up in this build yet." and nothing is sent anywhere.

## 1. Lock the extension ID

Chrome ties Google sign-in to the extension ID. Get the ID from the Chrome Web Store Developer Dashboard (after the first upload) and use it in step 3. For local testing, the ID of an unpacked build changes unless the manifest has a fixed `key`.

## 2. Google Cloud project

1. Create a project at console.cloud.google.com (for example "ThreadVault").
2. APIs & Services → Library → enable **Google Drive API**.
3. APIs & Services → OAuth consent screen:
   - User type **External**
   - App name **ThreadVault**, support email, developer contact
   - Scopes: add `https://www.googleapis.com/auth/drive.file`
     (this scope only lets the app see files it creates, so it is not a restricted scope)
   - While the app is in *Testing*, add your Google account as a test user.
   - Check whether Google asks for brand verification before publishing.

## 3. OAuth client for the extension

APIs & Services → Credentials → Create credentials → **OAuth client ID**:
- Application type: **Chrome extension**
- Application ID: the extension ID from step 1

Copy the client ID (it ends in `.apps.googleusercontent.com`) into `manifest.json`:

```json
"oauth2": {
  "client_id": "YOUR_CLIENT_ID.apps.googleusercontent.com",
  "scopes": ["https://www.googleapis.com/auth/drive.file"]
}
```

Replace the `REPLACE_WITH_GOOGLE_OAUTH_CLIENT_ID` placeholder. The extension refuses to call Google while the placeholder is still there.

## 4. Test before release

1. Load the build, connect Google Drive, and check that Google's consent screen lists only the Drive file access.
2. Export a chat to `.md` and to `.zip` (Pro), and confirm they appear in the **ThreadVault** folder in Drive.
3. Back up with a passphrase, then restore on a second Chrome profile (or after clearing the extension's data). Check that a wrong passphrase is refused.
4. Back up without a passphrase and confirm the file is readable JSON. The UI warns about this.
5. Revoke access at myaccount.google.com → Third-party access, then confirm the extension asks to sign in again.

## 5. Before you publish

- **Store privacy disclosure:** the extension sends chat exports and workspace backups to the user's own Google Drive when the user asks. Declare Google user data, and state that it is used only to provide this feature.
- **Google API Services User Data Policy:** the Limited Use requirements apply to Google user data. Don't use it for advertising, and don't sell it or transfer it except as the feature needs.
- **Encryption:** backups with a passphrase are encrypted on the device (AES-256-GCM, PBKDF2-SHA256 with 250,000 iterations). Google never sees the passphrase, and a forgotten passphrase cannot be recovered.
- **Plain backups** are readable by anyone with access to the Drive file. Say so in the listing.
