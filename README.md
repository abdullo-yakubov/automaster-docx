# AutoMaster CRM

Проект реализован как фронтенд + бэкенд на C# с PostgreSQL. Использована архитектура Clean Architecture:

- `backend/src/AutoMaster.Domain` — доменные сущности и типы.
- `backend/src/AutoMaster.Application` — контрактный слой, сервисы и DTO.
- `backend/src/AutoMaster.Infrastructure` — EF Core, PostgreSQL, сидирование данных.
- `backend/src/AutoMaster.Api` — ASP.NET Core Web API + статический фронтенд в `wwwroot`.

## Запуск локально

1. Установите .NET 10 SDK.
2. Установите PostgreSQL или используйте `docker-compose`.
3. Запустите из корня проекта:

```bash
cd "c:\Users\user\Desktop\Новая папка"
docker-compose up --build
```

4. Откройте `http://localhost:5000`.

## Запуск без Docker

1. Запустите PostgreSQL и проверьте строку подключения в `backend/src/AutoMaster.Api/appsettings.json`.
2. Откройте терминал в `backend/src/AutoMaster.Api`:

```bash
dotnet run
```

3. Перейдите на `https://localhost:5001` или `http://localhost:5000`.

## API

- `GET /api/dashboard`
- `GET /api/orders`
- `POST /api/orders`
- `PATCH /api/orders/{id}/status`
- `DELETE /api/orders/{id}`
- `GET /api/customers`
- `POST /api/customers`

## Примечание

Ведущая статическая фронтенд-страница находится в `backend/src/AutoMaster.Api/wwwroot/index.html`.
