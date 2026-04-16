# Fastify Users Server

## Установка

```bash
npm install
```

## Запуск

```bash
npm start
```

Сервер поднимается на `http://localhost:3000`.

- `GET /users` рендерит Pug-шаблон со списком пользователей.
- `GET /users/create` рендерит Pug-шаблон с формой создания пользователя.
- `POST /users` принимает данные формы и добавляет нового пользователя в массив на сервере.
- `GET /` перенаправляет на `/users`.
- Статика раздается из папки `public` через `@fastify/static`.
