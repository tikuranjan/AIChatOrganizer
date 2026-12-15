# AI Chat Box v1.9.41 — Chrome Extension (Manifest V3)

Organize conversations from **ChatGPT**, **Claude**, **Gemini**, **Grok**, **Copilot**, **Poe**, **Mistral**, **DeepSeek**, and **Perplexity** with folders, multi-word full-text search, inline `/` prompt library, offline reader, **ZIP export with all media & AI-generated files/ZIPs**, Markdown/PDF export, **14 languages**, and a **7-day free trial, then a free plan (3 folders, 5 prompts) or Pro ($7.99/month or $59.99/year)**.

## What's New in v1.9.35
- Non-intrusive Chrome Web Store review prompt after 5 indexed chats or the first completed export (14 languages, 14-day snooze, never overlaps backup reminders).

## What's New in v1.9.34
- Prompt packs: export all prompts and chains to one JSON file, and import a pack on another computer. Duplicates are skipped, and the Free plan's 5-prompt limit still applies.
- Save chats automatically can be turned off in Export & Backup. When off, chats are saved only when you press Index Chat.

## What's New in v1.9.33
- The import button is labelled "Choose ChatGPT or Claude export" in every language, so it is clear that it imports, not exports.

## What's New in v1.9.32
- Redaction now covers single-chat exports: the Markdown, PDF and ZIP exports of the active chat and of the viewer, Google Drive uploads of a single chat, and the handoff to another AI. These send a redacted copy. Saving to your library keeps the original text.

## What's New in v1.9.31
- Undo for imports. After an import, an Undo bar removes exactly the chats that import added. Chats that already existed are never touched. Only the most recent import can be undone.

## What's New in v1.9.30
- Google Drive section simplified. The separate selection box, its Select Chats button and the Drive picker are removed. One button, "Export selected chats to Drive…", opens the export checklist with the chats selected in the Chats tab. Redaction and the Pro rules apply, and nothing uploads until you confirm.
- Connect Google Drive, Active Chat to Drive, and the Drive backup and passphrase are unchanged.

## What's New in v1.9.29
- The export checklist remembers the last format you chose, so the next export starts from it. Buttons that name a format, such as the Drive buttons, still use their own format.

## What's New in v1.9.28
- Google Drive saves use the same export checklist as local exports. Choose "Save to Google Drive" in the Format menu, review the checked chats, and save. Redaction applies, and unchecked chats are never uploaded.
- The Drive picker is still used when nothing is selected yet.

## What's New in v1.9.27
- Sensitive items are visible before export. Each chat in the export checklist that contains sensitive data shows a badge with its count. Review moves focus to the first checked chat that is flagged. Rows are never hidden, so every checked chat is still exported.

## What's New in v1.9.26
- One export menu. The export checklist has a single Format selector (JSON backup, Markdown in one file, Obsidian notes ZIP, or Context pack) and one primary button. The context pack size appears only when it is needed.
- Every export starts from the same checklist. The folder export opens it, so chats can be unchecked before anything is saved.

## What's New in v1.9.25
- Chrome Web Store packaging fixes: the localized name is "AI Chat Box" in every language, and all descriptions are within the 132-character limit. Internal setup notes are no longer included in the package.

## What's New in v1.9.25
- Context pack builds quickly on long chats (3,000 messages in milliseconds, not seconds).
- Redaction no longer flags ISBN numbers or version strings such as "Version 2.10.3.4" as phone numbers or IP addresses.

## What's New in v1.9.24
- Launch offer applies to the first payment only: 20% off the first monthly or yearly payment, then the full price. The banner says so. The offer is still limited to the first 100 customers.

## What's New in v1.9.24
- Store packaging: the localized name is "AI Chat Box" in every language (Chrome's 45-character limit), so the Italian name no longer exceeds it.

## What's New in v1.9.23
- Pro prices: $7.99 per month or $59.99 per year, including tax.
- Early-bird offer: 20% off for the first 100 customers, with no time limit. The banner shows the discounted prices, $6.39 per month and $47.99 per year. They are calculated from the store prices.
- Removed an unused setting.

## What's New in v1.9.23
- Export as notes (Obsidian): the checked chats become a ZIP of Markdown notes. Each note has a frontmatter block (title, platform, created and updated dates, folder path, source link, tags) and links to other notes in the same folder. An Index note lists every note, grouped by folder. Redaction applies by default.
- Notes with the same title get numbered names, so every link resolves.

## What's New in v1.9.22
- Prompt variables: an empty field no longer disappears from the inserted prompt. It keeps its {{placeholder}}, and you are told which fields are empty. This applies to single prompts, chains, and the prompt dialog on chat pages.
- Variable fields show readable labels, such as "Option a" for option_a. The variable names themselves do not change.

## What's New in v1.9.22
- Context pack: choose chats in the export checklist, pick a size (4,000 to 128,000 tokens), and build one Markdown document that you can paste into any AI. Chats are arranged oldest first. If the pack is too large, the oldest messages are left out, and the number left out is shown. Copy and Download are included. Redaction applies by default.
- The token count is an estimate (about 4 characters per token).
- Internal setup notes are no longer included in the package.

## What's New in v1.9.21
- Every save failure now says why it happened and what to do: the extension was updated (reload the page), the extension was busy (try again), there is no chat on this page, storage is full (back up, then delete old chats), or an unexpected error (with its reason).
- The bare "Save failed" message is gone.

## What's New in v1.9.21
- Privacy redaction on export. The export checklist removes emails, phone numbers, card numbers (only if they pass the card check), IP addresses, API keys, private keys and bearer tokens. Each one is replaced with a labelled placeholder such as [REDACTED-EMAIL]. The count is shown before you export. Turn the option off for a full copy you can restore.
- Stored chats are never changed by an export.

## What's New in v1.9.20
- Save and Index Chat work after an extension update without reloading the chat page. The side panel and the keyboard shortcut inject the chat reader into the tab when it is missing, and a reader left behind by an update is replaced.
- Save and Index Chat on a page that is not an AI chat (Google Docs, Amazon, and so on) say so, instead of failing silently.
- If the page must be reloaded once after an update, the message says so.
- New permission: scripting, used only to inject the chat reader into the AI sites already listed in host permissions.

## What's New in v1.9.20
- Export now opens a checklist of the selected chats. Every chat is checked by default. Uncheck any chat selected by mistake; only the checked chats are exported.

## What's New in v1.9.19
- Chat text that is hidden or not yet laid out is no longer dropped during capture, so a reply is kept even when the page has not rendered it.
- Markdown exports escape tags in chat prose (code blocks are untouched), so chat text cannot become live HTML in a .md file.
- ChatGPT temporary chats are not saved. Pressing save shows a message instead.

## What's New in v1.9.18
- Claude chat capture works when Claude's markup has no test IDs or known class names. A cautious fallback reads the thread from its class names, and never saves a page that has no chat signals.
- A new chat is saved once and follows its conversation. Previously, Claude, Gemini and Mistral new-chat pages could leave a duplicate behind when the conversation URL appeared.

## What's New in v1.9.17
- ZIP export builds in linear time (65,535 files in about 3 seconds, not 30+).
- ZIP writer resets fully after each build, so files added later get correct offsets that strict ZIP readers accept.
- Help guide version label corrected to v1.9.17.

## What's New in v1.9.5
- Google Drive uploads above 4.5 MB go up in 8 MB chunks. A failed chunk is retried with backoff, and the app asks Google how much it received and resumes from there, so a dropped connection no longer fails the whole export.

## What's New in v1.9.4
- ZIP export refuses archives that exceed the classic ZIP limits (more than 65,535 files, or more than 4 GB) with a clear message, instead of producing a file that some readers would show incomplete.
- ZIP entry names cannot contain `..` path segments.

## What's New in v1.9.3
- Security hardening: ZIP imports are capped on the bytes actually produced, not only on the size the file declares. Drive backup keys use 600,000 PBKDF2 iterations. An explicit extension-page content security policy is set.

## What's New in v1.9.2
- Production Polar organization and checkout links are set. Activation still needs the license benefit IDs.

## What's New in v1.9.1
- **Activation and checkout fixed.** License activation uses Polar's production validation endpoint. Checkout only opens production Polar links. Sandbox links and placeholders are refused.
- README prices and platform list updated to match the app.

## What's New in v1.9.0
- **Faster long chat lists.** The list shows the first 100 matching chats. Show more adds the next 100, and keyboard focus moves to the first new chat. Search, filters, and counts still cover every chat.
- Select all shown now selects every matching chat, including those not yet displayed.

## What's New in v1.8.7
- **Keyboard and dialog focus.** Every dialog now starts on its first field: rules, chains, the chain runner, handoff, the Drive picker, folders, and prompts. The variables dialog focuses its first variable. Each dialog is announced with its title.
- Escape closes dialogs and focus returns to the button that opened them, as the browser provides for modal dialogs. The page-dock dialog already behaved this way.

## What's New in v1.8.6
- **Weekly Google Drive backup reminder.** Once Drive is connected, a banner appears when your last Drive backup is more than a week old. Back up to Drive opens Export & Backup with the passphrase field focused. Later hides it for a week. Nothing secret is stored: you enter the passphrase each time.
- **Drive keeps the newest 10 backups.** After each Drive backup, older AI Chat Box backups beyond the newest 10 are deleted. This uses the drive.file scope, which only reaches files AI Chat Box created.
- **Backup timestamps unified.** The backup reminders, the checklist, and the report now read the same timestamps the backups record.

## What's New in v1.8.5
- **Get started checklist.** Three steps at the top of the Chats tab: save a chat, create a folder, and back up once. Each step ticks itself off when you've done it. The list hides when all three are done, or when you press Dismiss.

## What's New in v1.8.4
- **Storage card.** Export & Backup now shows how much space your chats use, how much of that is saved media, and the five largest chats.
- **Remove stored media.** Deletes saved attachments and media links from all chats, after a confirmation. Message text is kept. ZIP exports of those chats no longer include their media.

## What's New in v1.8.3
- **Rule preview.** While you type a keyword rule, a line shows how many saved chats match, how many of them are unsorted, and a few example titles. Platform filters are included. Only unsorted chats move when rules run, and the preview counts exactly those.

## What's New in v1.9.0
- **Import ChatGPT and Claude chats.** In Export & Backup, choose the `conversations.json` file or the `.zip` from your data export. ChatGPT chats follow the branch you last saw, and system and tool messages are skipped. Claude chats keep their names and text. Imports are read on this device, and chats already in AI Chat Box are not duplicated.
- **Backup reminder.** A banner appears when you have chats and haven't backed up in 30 days (or ever). Back up now, or choose Remind me later for a week. Export & Backup shows when you last backed up.
- Review fixes: the theme button announces the current mode, and two dark-mode badge colours now meet contrast requirements.

## What's New in v1.8.1
- **Privacy wording corrected.** The help guide and the Export & Backup tab no longer say everything is local without exception. They now say data stays on your device unless you choose to send it, and describe Google Drive and optional passphrase encryption.

## What's New in v1.6.3
- **Light theme.** Choose System (the default, which follows your computer's light or dark setting), Light, or Dark, from the selector next to the language picker. Every colour in the side panel now comes from a theme token, and the light palette is checked for WCAG contrast (4.5:1 for text, 3:1 for form-control borders).
- Small contrast fixes in both themes: platform badges, the Pro badge, and form-control borders are easier to read.
- The help guide and the in-page dock keep their current styling.

## What's New in v1.6.2
- **Relative dates on cards:** "2 hours ago", "yesterday", and the calendar date for anything older than a week. Hover for the full date and time.
- **Dismissable offer banner.** Close it with Dismiss. It stays closed until you reopen the side panel.
- **Keyboard navigation:** arrow keys move between chats in the list, and Home and End jump to the first and last.
- **Prompt-variable chips:** the prompt editor offers the variables already used in your prompts as one-click chips, and you can type a new variable name.
- **Narrow windows:** the page dock now spans the window width on small screens. Please check this in a real browser.

## What's New in v1.6.1
- **Filters panel.** Platform and sort are now in a Filters panel, which keeps the toolbar uncluttered. Active filters appear as chips (for example "Claude ×") that you can click to remove, and Clear all resets them. Escape or a click outside closes the panel.

## What's New in v1.6.0
- **Renamed to AI Chat Box.** The Chrome Web Store name, the UI, the help guide, and every language's app name now read AI Chat Box. Each language keeps its own descriptor after the name.
- **Google Drive export.** Save selected chats as `.md` (or `.zip` on Pro) to a **AI Chat Box** folder in your Drive. The chat viewer has Save to Drive buttons too.
- **Google Drive backup and restore.** Back up your workspace to Drive, optionally encrypted with a passphrase (AES-256-GCM), and restore it on another computer. Restores follow the same rules as file restores, including Free-plan limits.
- Uses the `drive.file` scope, so AI Chat Box only sees files it created.

## What's New in v1.5.13
- **Multi-select.** Tick chats with the checkbox on each card, then move, export, or delete them together. One Undo restores a whole bulk delete or move. Bulk export saves a restorable JSON file of just the selected chats.
- **Free-plan usage.** The folder and prompt sections show "2 of 3 folders used" and "4 of 5 prompts used" on the Free plan.

## What's New in v1.5.12
- **Tax note in the upgrade dialog:** "Prices include tax" (translated in all 14 languages). Polar's products must use the Inclusive tax setting for this to be accurate. 

## What's New in v1.5.11
- **Prices follow each language's format.** French shows "8 $" and "60 $" (with a non-breaking space), and decimal separators follow the language (for example "$6,40" in German). Other languages keep the symbol first.
- **No prices in the static page markup.** Prices come from `ACO_PRICES` only.

## What's New in v1.5.10
- **First-100 offer has no time limit.** It is 20% off every payment until 100 customers have redeemed it. The offer banner stays up until you turn it off in `licensing.js`.

## What's New in v1.5.9
- **Polar.sh licensing.** Pro keys are checked with Polar's public validation endpoint (no secret ships in the extension). A key is accepted only when it is granted and belongs to one of your two products.
- **Automatic re-checks.** Pro is re-checked with Polar every 7 days. A cancelled subscription ends Pro at the next check. If Polar is unreachable, Pro continues for 14 more days.
- **First-100 offer.** An optional banner in the upgrade dialog shows the 20% price, until the offer end date. Configure it in `licensing.js`. The 100-customer cap is enforced by the Polar discount itself.
- **Prices and checkout** are configured in `licensing.js`.

## What's New in v1.5.8
- **Prices are set in one place.** `ACO_PRICES` in `i18n.js` holds the monthly and yearly prices. Every translated string and the help guide read from it, so a price change is a one-line edit.

## What's New in v1.5.7
- **Trial wording is 7 days everywhere**, including the README introduction. The trial length is unchanged.

## What's New in v1.5.6
- **Removed the unused paywall screen.** The workspace was always accessible, so the paywall never appeared. Its stale "2-day trial" wording is gone from all 14 languages. Upgrading still works from the Upgrade dialog, which shows the correct Free Forever and Pro details.

## What's New in v1.5.5
- **Free-plan limits apply to restores.** A backup restore keeps at most 3 folders and 5 prompts on the Free plan and reports how many items were skipped. Pro and trial accounts are unaffected.
- **Backups no longer trigger network requests.** Only self-contained `data:` media survives a restore; remote media links in a backup file are dropped instead of being fetched when you export.
- **Safer ZIP entry names.** Filenames cannot start with dots.
- **Help page shows the correct version.**

## What's New in v1.5.4
- **Trial start is configurable.** `TRIAL_START_MODE` (in both `licensing.js` and `background.js`, which must match) sets when the free trial begins: `"install"` (default, unchanged) or `"first_use"`, when the first chat is saved. Opening the side panel no longer starts the trial in `first_use` mode.
- Existing Pro billing details are kept when the install hook runs.

## What's New in v1.3.9
- **Save confirmation:** the floating dock shows the time of the last successful save ("Saved 10:42"), so you can see captures are working.
- **Keyboard search:** press `/` or Ctrl/⌘+K in the side panel to jump to chat search. It does nothing while you are typing in a field or a dialog is open.

## What's New in v1.3.8
- **Accessibility labels are translated:** screen readers now announce labels such as search fields, filters, export and delete buttons, the dock toggle, and the prompt menu in the selected language. The logo alt text is translated too.

## What's New in v1.3.7
- **Sort chats:** a new menu sorts the chat list by recently updated (default), oldest first, title A–Z, or most messages. Pinned chats stay at the top. The choice is remembered.

## What's New in v1.3.6
- **Chat cards show a date and message count** (for example "Messages: 12 · Dec 10, 2026"), so recent and long chats are easy to spot. The date follows the selected language.

## What's New in v1.3.5
- **Undo after delete:** deleting a chat, folder, or prompt takes effect right away, and an Undo bar appears for 6 seconds. Undo restores the item, its position, and (for folders) the chats that were in it. The confirmation dialogs are gone.

## What's New in v1.3.4
- **Full translation coverage:** every UI string (status messages, confirmation dialogs, error messages, and shortcut labels) is now translated into all 14 languages. Earlier releases showed some of these in English.
- **Before launch:** set real checkout URLs and `VERIFY_API_URL`, have native speakers review the translations (they were drafted, not professionally translated), and verify chat capture on live ChatGPT, Claude, and Gemini pages.

## What's New in v1.3.3
- **Message rendering (viewer, PDF, and ZIP HTML):** lists, numbered lists, tables, blockquotes, and horizontal rules now render instead of showing raw Markdown.
- **Inline code:** code containing backticks is exported and displayed correctly.

## What's New in v1.3.2 (stability & security)
- **Licensing:** Pro activation now requires the server (`VERIFY_API_URL`). Local/demo keys are off unless `ALLOW_LOCAL_KEYS` is set for development. Monthly and yearly activations get a real expiry.
- **Backup restore is validated:** every folder, chat, and prompt is checked and cleaned before saving. Invalid entries are skipped and reported. Replacing all data asks for confirmation and downloads a safety backup first.
- **Side panel hardening:** all stored values are escaped; folder colors and platform names are whitelisted. A malformed chat no longer breaks the chat list.
- **Saving:** writes are serialized, so concurrent saves no longer overwrite each other. Failed auto-saves are retried.
- **Prompt library (`/`):** Enter only selects a prompt after you arrow into the list, so normal Enter still sends. Inserting a prompt appends after your draft instead of replacing it.
- **Search:** highlighting is escape-safe, and the search is debounced and caches chat text.
- **Exports:** filenames keep non-Latin characters (Chinese, Arabic, Cyrillic, ...). Image markdown in the viewer and PDF shows as a placeholder instead of raw URLs. ZIP export of a stored chat fetches media from that chat's own site tab.
- **Confirmations:** deleting a chat, folder, or prompt asks first.
- **Fixes:** the banner Upgrade button works after the trial ends. Checkout refuses placeholder URLs.

## What's New in v1.3
- **14 Languages Updated:** Removed Hindi (`hi`) and added **Vietnamese (`vi`)**.
  - Supported locales: `en`, `zh_CN`, `es`, `ar` (RTL), `pt_BR`, `fr`, `de`, `ja`, `ru`, `ko`, `vi`, `id`, `it`, `tr`.
- **Export as `.ZIP` (+ All Media & AI Response Files/ZIPs):**
  - Available in **Export & Backup → Export Active to .ZIP (+ Media)**, on every chat card (**ZIP**), and inside the Offline Reader modal (**Export ZIP**).
  - Powered by a zero-dependency, MV3 CSP-safe ZIP builder (`zipwriter.js`).
  - Automatically bundles:
    - `chat.md` (with relative local links to bundled media/attachments)
    - `chat.html` (standalone styled viewer with embedded relative images/audio/video/download links)
    - `metadata.json` (chat metadata + manifest of all captured assets)
    - `media/` (AI-generated images, charts, inline SVGs, audio, video)
    - `attachments/` (downloadable files & `.zip` packages returned in AI responses, fetched in page context so authenticated & `blob:` links work)

## Installation (Load Unpacked)
1. Unzip `AIChatBox-v1.9.0.zip`.
2. Open Chrome → `chrome://extensions` → enable **Developer mode**.
3. Click **Load unpacked** and select the extracted `AI Chat Box` folder.
4. Refresh any open ChatGPT, Claude, or Gemini tab.

## WCAG 2.1 AA Accessibility (v1.3.1)
- **Full Keyboard Navigation:** Native `<button>` controls for folder chips and chat titles, WAI-ARIA `ArrowLeft`/`ArrowRight`/`Home`/`End` tab switching, keyboard-accessible JSON restore input (`.sr-only` + `:focus-within`), and high-contrast `:focus-visible` outlines.
- **Screen Reader Support:** Complete `tablist`/`tab`/`tabpanel` ARIA roles, `listbox`/`option`/`aria-activedescendant` on inline `/` prompt autocomplete, `role="dialog" aria-modal="true"` with focus trap and `Esc` restore on in-page variable modals, `role="alert"` on billing errors, and descriptive `aria-label` attributes on all icon-only controls.
- **Contrast & Motion:** Verified ≥4.5:1 AA color contrast across dark-mode surfaces and hover states, plus `@media (prefers-reduced-motion: reduce)` support.
