const fastify = require('fastify')({ logger: true });

fastify.get('/', async (_request, reply) => {
  reply
    .type('text/html; charset=utf-8')
    .send(`<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Fastify API Demo</title>
</head>
<body>
  <button id="apiButton">сделать запрос на АПИ</button>

  <script>
    const button = document.getElementById('apiButton');

    button.addEventListener('click', async () => {
      try {
        const response = await fetch('/api');
        const message = await response.text();
        console.log(message);
      } catch (error) {
        console.error('Ошибка запроса:', error);
      }
    });
  </script>
</body>
</html>`);
});

fastify.get('/api', async () => 'Запрос прошел успешно');

const start = async () => {
  try {
    await fastify.listen({
      port: Number(process.env.PORT) || 3000,
      host: '0.0.0.0'
    });
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
