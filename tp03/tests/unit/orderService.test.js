


describe('orderService.placeOrder', () => {
    const customerEmail = 'test@test.com'
    const items = [
        {prodcutId : 1 ,quantity : 2, unitPrice : 24.9},
    ]
    let paymentGateway;
    let orderRepository;
    let mailer ;
    let service ;
    beforeEach(() => {
        paymentGateway = {
            charge: jest.fn().mockResolvedValue({ok : true})
        }
        orderRepository = {
            save: jest.fn(async(order) => ({...order, id: 50}))
        }
        mailer = {
            send: jest.fn().mockResolvedValue()
        }
    })
        service = createOrderService(paymentGateway, orderRepository, mailer)
})