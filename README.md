# ChatCleaner

[Русская инструкция](README.ru.md) · [Privacy](PRIVACY.md) · [Release guide](RELEASE.md)

**Microsoft Edge • 3.2.4 beta • Russian and English ChatGPT interfaces**

Search and review chats in one panel. Select ordinary chats in bulk, browse project groups by name, or unlock individual project chats. Project protection starts on and file deletion starts off.

## Install locally

1. Download the Edge ZIP from Releases if available. Extract it to a permanent folder. For a source checkout, use the `extension` folder directly.
2. Open `edge://extensions/`, enable Developer mode, choose **Load unpacked** and select the folder containing `manifest.json`.
3. Open chatgpt.com with the sidebar expanded, then click ChatCleaner. Pin it from the extensions menu for quick access.

## Before deleting

Use English or Russian menus. The panel detects the page language at launch. Open **Refresh list** to scan the sidebar. The scan can miss unloaded conversations. Groups are inferred from URLs. Review each title, including selections hidden by a filter or a collapsed group.

**Review selection** shows the final selection. The red button starts irreversible deletion and automatically confirms each dialog. Keep the tab active. Esc stops future actions. It cannot undo requests already sent. If file handling is unclear, the extension skips the chat or stops. A disappearance from the sidebar is not server-side verification. Refresh the page to check.

## Development

Run `python build.py` from the repository root with Python 3.10+ and Node.js 20+. No npm install is required. The build runs simulated tests and creates an upload ZIP in `dist/`. GitHub Actions also produces a build artifact. Test in Edge before releasing.

Independent community project. No affiliation with OpenAI or Microsoft. Changes to ChatGPT can break this UI automation.

Use Back or Esc during review to change the selection. You can also switch file deletion on or off directly in review. After the batch starts, Esc only stops future steps.

The header selector switches between Auto, Русский and English. It remembers your choice on this site. Panel language does not change which ChatGPT menus are supported.

Keep the sidebar visible. Refresh list temporarily expands collapsed Recents and restores the section after scanning. Reviewed batches can also reopen Recents.
