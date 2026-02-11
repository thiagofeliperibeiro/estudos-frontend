const fastify = require('fastify')({ logger: true });
const cors = require('@fastify/cors');
const { z } = require('zod');

const products = [
  { id: 1, name: 'Curso React Senior', price: 599 },
  { id: 2, name: 'Arquitetura Frontend', price: 799 },
  { id: 3, name: 'Node BFF na pratica', price: 499 }
];

async function start() {
  // BFF expoe contrato especifico para o frontend, desacoplando servicos internos.
  await fastify.register(cors, {
    origin: 'http://localhost:3110'
  });

  fastify.get('/health', async () => ({ status: 'ok', now: new Date().toISOString() }));

  fastify.get('/catalog', async (request, reply) => {
    // Validacao de entrada no backend evita propagar query invalida no sistema.
    const querySchema = z.object({
      search: z.string().trim().optional()
    });

    const parsed = querySchema.safeParse(request.query);

    if (!parsed.success) {
      return reply.status(400).send({ message: 'query invalida' });
    }

    const search = parsed.data.search?.toLowerCase();
    const filtered = search
      ? products.filter((item) => item.name.toLowerCase().includes(search))
      : products;

    return { items: filtered, total: filtered.length };
  });

  try {
    await fastify.listen({ port: 3111, host: '0.0.0.0' });
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
}

start();
