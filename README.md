# Meme Factory · Telegram Mini App

Интерфейс для заказчиков и авторов: заказчик публикует проект, автор сдаёт выполненное задание, заказчик принимает результат или возвращает его с комментарием. Обе стороны видят изменения в журнале.

![Журнал вымышленного задания после возврата, повторной сдачи и приёмки](docs/media/review-demo.jpg)

Скриншот автономного демонстрационного сценария на вымышленных данных.

## Демо без Telegram и кошелька

Скачайте [автономный сценарий DEMO-21](docs/demo/index.html) и откройте его браузером. Сдайте работу как автор, переключитесь на заказчика и верните её на доработку. Затем отправьте исправление и примите его. Пять записей в журнале показывают путь от создания задания до приёмки.

Сценарий работает на вымышленных данных без сети, регистрации, Telegram и финансовых операций. Это отдельная модель потока, а не работающий сервер или запись производственного приложения. Публичный API: [meme-factory-back](https://github.com/K0rzet/meme-factory-back).

Автономную логику можно проверить без установки пакетов: `node --test docs/demo/smoke.test.cjs`. Тест выполняет обработчики сценария с имитацией DOM; это не браузерный тест рабочего клиента.

## Что смотреть в коде

- [Диалог приёмки](src/pages/ProjectLogsPage/components/RejectApproveTaskSection.tsx) разделяет одобрение и возврат, отправляет решение с комментарием и сигнализирует журналу об изменении.
- [Журнал проекта](src/pages/ProjectLogsPage/ProjectLogsPage.tsx) отображает события по проекту и автору. В текущей ветке `main` вызов API для [загрузки событий](src/shared/utils/api/hooks/project/useGetProjectProgress.ts) отключён. Чтобы посмотреть весь сценарий приёмки без Telegram и API, используйте автономное демо выше.
- [Мутации приёмки](src/shared/utils/api/hooks/task/useApproveTaskCompletion.ts) и [возврата](src/shared/utils/api/hooks/task/useRejectTaskCompletion.ts) обрабатывают ответ API и обновляют состояние интерфейса. Роли и допустимость операций определяются на сервере.

Это командный проект. Изменения в интерфейсе приёмки видны в [истории K0rzet](https://github.com/K0rzet/meme-factory-front/commits/main/src/pages/ProjectLogsPage/components/RejectApproveTaskSection.tsx); эти изменения не означают единоличного авторства всего продукта.

## Сборка клиента

React 18, TypeScript, Create React App 5, React Router, Radix UI и TanStack Query. Используйте Node.js 20 и Yarn Classic 1.22:

```bash
yarn install --frozen-lockfile
yarn build
yarn test --watchAll=false --passWithNoTests
```

Последняя команда вызывает настроенный тест-раннер, но не обещает наличия тестов. При необходимости запустите клиент через `yarn react-scripts start` (обычно `http://localhost:3000`); это обходит привязанный к Windows синтаксис исходного start-скрипта. Текущий клиент использует [конфигурацию Axios](src/shared/utils/api/api.ts), а рабочие сценарии зависят от Telegram init data и API. Для автономного сценария выше переменные окружения не требуются.
