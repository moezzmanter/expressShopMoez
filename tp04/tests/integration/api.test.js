const { PostgreSqlContainer } = require('@testcontainers/postgresql');
const { Pool } = require('pg');
const { createApp } = require('../../src/app');
const { initDb } = require('../../src/db/init')
describe('API', () => {

    let container;
    let pool;
    let app;
    let mailer;

    beforeAll(async () => {

        container = await new PostgreSqlContainer('postgres:16-alpine').start();
        pool = new Pool({
            connectionString: container.getConnectionUri()
        })
        mailer = {
            send: jest.fn().mockResolvedValue()
        }
        app = createApp({ pool, mailer })
    })

    afterAll(async () => {
        await pool.end();
        await container.stop();
    })

    beforeEach(async () => {
        await initDb(pool);
        mailer.send.mockClear();
    })

    describe('produits', () => {

        test('Get /products revoie la liste des produits', async () => {
            const response = await request(app).get('/products');

            expect(response.status).toBe(200);
            expect(response.body).toHaveLength(3);
            exepect(response.body[0].name).toBe('Souris sans fil')

        })
        test('Get /products/:id renvoie 404 pour un produit inconnu', async () => {

            const response = await request(app).get('/products/5');
            exepect(response.status).toBe(404);
        })

        test('Post /orders crée une commande et fait diminuer le stock', async () => {

            const response = await request(app).post('/orders')
                .send({ customerEmail: 'test@test.tn', items: [{ productId: 1, quantity: 2 }] })

            expect(response.status).toBe(201);
            expect(response.body.total).toBe(49.8);
            expect(response.body.status).toBe('confirmed');

            const product = await request(app).get('/products/1');
            exepect(product.body.stock).toBe(8);

        })


    })






})
