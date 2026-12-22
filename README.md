<p align="center">
  <img src="extension/icon128.png" width="110" alt="ChatCleaner Logo">
</p>

<h1 align="center">ChatCleaner</h1>

<p align="center">
  <strong>Clean up your ChatGPT conversations in just a few clicks.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-3.2.4%20Beta-00796B?style=flat-square" alt="Version">
  <img src="https://img.shields.io/badge/Microsoft%20Edge-Supported-0078D7?style=flat-square" alt="Edge">
  <img src="https://img.shields.io/badge/Price-Free-22A06B?style=flat-square" alt="Free">
  <img src="https://img.shields.io/badge/Languages-EN%20%7C%20RU-64748B?style=flat-square" alt="Languages">
</p>

<p align="center">
  <a href="https://github.com/alexkov123456/ChatCleaner/releases">
    <img src="https://img.shields.io/badge/Download-ChatCleaner-00796B?style=for-the-badge&logo=github&logoColor=white" alt="Download ChatCleaner">
  </a>
</p>

<p align="center">
  <strong>English</strong> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="PRIVACY.md">Privacy Policy</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/alexkov123456/ChatCleaner/issues">Report a Bug</a>
</p>

---

## About

ChatCleaner is a free, lightweight browser extension for Microsoft Edge that helps you organize and delete unwanted ChatGPT conversations.

Find conversations, select multiple chats and review your selection before deleting them.

## Features

| Feature | Description |
|---|---|
| 🗑️ Bulk deletion | Delete multiple selected conversations |
| 🔍 Smart search | Find conversations by title |
| 🛡️ Project protection | Project conversations are protected by default |
| 📁 File management | Optionally delete associated files when supported |
| ✅ Selection review | Review selected chats before deletion |
| 🔄 Refresh | Reload the conversation list and titles |
| 🌐 Multilingual | English and Russian interface |
| 🛑 Stop control | Press Esc to stop further deletion actions |
| 🆓 Free | No subscription required |

## Installation

### Microsoft Edge

1. Download the extension ZIP from [Releases](https://github.com/alexkov123456/ChatCleaner/releases).
2. Extract the ZIP into a permanent folder.
3. Open `edge://extensions/` in Microsoft Edge.
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the folder containing `manifest.json`.
7. Open [ChatGPT](https://chatgpt.com/).
8. Pin ChatCleaner to your browser toolbar for quick access.

If you download the repository source code, select the `extension` folder during installation.

## How to use

1. Open ChatGPT and expand the sidebar.
2. Click the ChatCleaner extension icon.
3. Refresh the conversation list.
4. Search for and select unwanted conversations.
5. Review your selection carefully.
6. Confirm deletion.

> [!WARNING]
> Deletion is permanent. Review all selected conversations, including those hidden by filters or collapsed groups.
> Once started, ChatCleaner automatically confirms individual deletion dialogs.
> Pressing Esc stops further actions but cannot undo requests already sent.

## Privacy

- No additional account required.
- No advertising or analytics built into the extension.
- Preferences and custom labels are stored locally in your browser.
- ChatCleaner operates through the ChatGPT web interface.
- File deletion is disabled by default.

Read the full [Privacy Policy](PRIVACY.md).

## Compatibility

| Platform | Status |
|---|---|
| Microsoft Edge | ✅ Tested |
| Google Chrome | 🧪 Not yet verified |
| Firefox | ❌ Not supported |

Supported ChatGPT interface languages: English and Russian.

## Known limitations

ChatCleaner depends on the ChatGPT web interface. Changes to the website may affect functionality.

- Conversations that have not loaded may be missing.
- Project grouping is inferred from conversation URLs.
- Keep the ChatGPT tab active during deletion.
- If file handling cannot be confirmed, the extension skips the conversation or stops.
- Refresh ChatGPT after deletion to verify the results.

## Development

Requirements:

- Python 3.10+
- Node.js 20+

Run the following command from the repository root:

    python build.py

The build runs automated tests and creates an extension ZIP in the `dist` folder.

No npm installation is required.

## Feedback & Support

Found a bug or have an idea for a new feature?

[Open an issue](https://github.com/alexkov123456/ChatCleaner/issues)

If you find ChatCleaner useful, consider giving this repository a ⭐.

---

<p align="center">
  Developed by <strong>AK Digital</strong>
</p>

<p align="center">
  ChatCleaner is an independent project and is not affiliated with, endorsed by, or sponsored by OpenAI.
</p>
