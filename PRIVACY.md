# ChatCleaner privacy notice · 3.2.4

ChatCleaner runs when invoked. It uses activeTab and scripting to run bundled code on chatgpt.com in the page's main JavaScript world. It reads sidebar links, conversation titles and identifiers, project names and identifiers, UI state and deletion dialogs. It may inspect project metadata in sidebar components and load ChatGPT project pages in background frames. Refreshes and actions use the signed-in ChatGPT session. ChatGPT may log these requests under its own policies.

The extension has no separate data collection server, advertising, or analytics. Chat and file deletion is sent to ChatGPT through its interface after you approve the batch. ChatCleaner does not keep backups.

Project labels, project names, fold state and refresh timestamps are saved in chatgpt.com local storage under ChatCleaner.v19 keys. This storage is accessible to the site and can persist across sign-outs and extension removal. It is shared within the same browser profile and site storage partition. Delete the site's stored data in Edge to clear it. This may also sign you out and remove other site preferences.

For questions, use the repository's issue tracker. Never include chat contents, account identifiers, or private screenshots.

## Кратко по-русски

Расширение читает названия и идентификаторы чатов и проектов, состояние интерфейса и окна удаления. Оно может загружать страницы проектов на chatgpt.com в фоне. Собственного сервера и аналитики у расширения нет. Действия выполняются в вашей сессии ChatGPT. Названия проектов, метки, даты проверки и состояние папок сохраняются в хранилище сайта. Удаление расширения не очищает эти данные. Очистка данных chatgpt.com в Edge удалит их вместе с другими настройками сайта и может завершить сеанс.

The panel language is stored on chatgpt.com as ChatCleaner.panelLanguage. Язык панели хранится на этом же сайте под ключом ChatCleaner.panelLanguage.
