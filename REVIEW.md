# ChatCleaner 3.2.4 · Local beta review

## Release gates

- [ ] Check the applicable [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/) and clarify whether automatic reading of titles and identifiers is permitted before distribution. The terms restrict automated data extraction. This project has no special authorization. If needed, revise the design before release.
- [ ] Check [Microsoft Edge Add-ons policies](https://learn.microsoft.com/en-us/legal/microsoft-edge/extensions/developer-policies). Verify all privacy and permission disclosures, choose a license and confirm the product name is available.
- [ ] Complete the manual checks below in a separate Edge profile with disposable test data. Record Edge version, language and results. Neither store approval nor live English compatibility has been verified.

## Проверка на компьютере

1. Сохраните папку 3.1.0. Отключите старую версию на edge://extensions/ и загрузите новую распакованную папку. Не запускайте две версии одновременно.
2. Создайте два ненужных обычных чата с разными именами и один тестовый чат в проекте. Для проверки режима файлов используйте только одноразовые файлы. Откройте четвёртый чат перед запуском расширения.
3. Откройте панель. Проверьте язык, поиск, названия проектов и блокировку проектных чатов. Отметьте только два тестовых чата. Проверьте, что при фильтрации оба попадают в итоговый список. Нажмите «Назад» и убедитесь, что ничего не удалилось.
4. Снова проверьте список. Удаление необратимо. Подтверждайте только тестовые чаты. По умолчанию галочка удаления файлов снята. Не взаимодействуйте с окнами во время обработки. Проверьте результат после обновления страницы, включая сохранность тестового проекта и файлов.
5. Смените язык ChatGPT на английский, обновите страницу и повторно откройте панель. Повторите проверку на новых тестовых чатах. В отдельном тесте нажмите Esc до первого подтверждения. Уже отправленные действия отменить нельзя.
6. При ошибке отмените оставшееся окно. Запишите текст ошибки, не отправляя имена чатов, ссылки и идентификаторы. Для отката отключите 3.2.4, включите 3.1.0 и обновите вкладку.

## Scope and limitations

The package uses activeTab and scripting and has no persistent host permissions. The injected code runs in the page main world. Site scripts can affect the DOM and storage. Project titles and grouping depend on page internals and URL formats. Project classification is a heuristic. Avoid sensitive data during testing. The extension cannot guarantee that disappearance from the sidebar means permanent server deletion. Checks cover simulated flows only, not a penetration test or an independent security audit.
