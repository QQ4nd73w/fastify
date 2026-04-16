const path = require('node:path');
const fastify = require('fastify')({ logger: true });
const fastifyStatic = require('@fastify/static');
const fastifyView = require('@fastify/view');
const fastifyFormbody = require('@fastify/formbody');
const pug = require('pug');

const users = [
  { id: 1, name: 'Анна Смирнова', email: 'anna@example.com' },
  { id: 2, name: 'Иван Петров', email: 'ivan@example.com' },
  { id: 3, name: 'Мария Соколова', email: 'maria@example.com' }
];

fastify.register(fastifyFormbody);
fastify.register(fastifyStatic, {
  root: path.join(__dirname, 'public'),
  prefix: '/public/'
});
fastify.register(fastifyView, {
  engine: {
    pug
  },
  root: path.join(__dirname, 'views')
});

fastify.get('/', async (_request, reply) => reply.redirect('/users'));

fastify.get('/users', async (_request, reply) =>
  reply.view('users.pug', {
    title: 'Список пользователей',
    users
  })
);

fastify.get('/users/create', async (_request, reply) =>
  reply.view('create-user.pug', {
    title: 'Создание пользователя',
    error: '',
    formData: {
      name: '',
      email: ''
    }
  })
);

fastify.post('/users', async (request, reply) => {
  const { name = '', email = '' } = request.body || {};
  const preparedName = String(name).trim();
  const preparedEmail = String(email).trim();

  if (!preparedName || !preparedEmail) {
    return reply.code(400).view('create-user.pug', {
      title: 'Создание пользователя',
      error: 'Заполните имя и email пользователя.',
      formData: {
        name: preparedName,
        email: preparedEmail
      }
    });
  }

  const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;

  users.push({
    id: nextId,
    name: preparedName,
    email: preparedEmail
  });

  return reply.redirect('/users');
});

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
