# AI Chat Organizer v1.3.9 — Chrome Extension (Manifest V3)

Organize **ChatGPT**, **Claude**, and **Gemini** conversations with folders, multi-word full-text search, inline `/` prompt library, offline reader, **ZIP export with all media & AI-generated files/ZIPs**, Markdown/PDF export, **14 languages**, and a **2-day free trial + Pro subscription ($8/month or $60/year)**.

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
1. Unzip `ai-chat-organizer-extension-v1.3.9.zip`.
2. Open Chrome → `chrome://extensions` → enable **Developer mode**.
3. Click **Load unpacked** and select the extracted `ai-chat-organizer-extension` folder.
4. Refresh any open ChatGPT, Claude, or Gemini tab.

## WCAG 2.1 AA Accessibility (v1.3.1)
- **Full Keyboard Navigation:** Native `<button>` controls for folder chips and chat titles, WAI-ARIA `ArrowLeft`/`ArrowRight`/`Home`/`End` tab switching, keyboard-accessible JSON restore input (`.sr-only` + `:focus-within`), and high-contrast `:focus-visible` outlines.
- **Screen Reader Support:** Complete `tablist`/`tab`/`tabpanel` ARIA roles, `listbox`/`option`/`aria-activedescendant` on inline `/` prompt autocomplete, `role="dialog" aria-modal="true"` with focus trap and `Esc` restore on in-page variable modals, `role="alert"` on billing errors, and descriptive `aria-label` attributes on all icon-only controls.
- **Contrast & Motion:** Verified ≥4.5:1 AA color contrast across dark-mode surfaces and hover states, plus `@media (prefers-reduced-motion: reduce)` support.
