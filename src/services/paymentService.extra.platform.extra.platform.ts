import Stripe from 'stripe';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

class PaymentService {
  static async createCustomer(email: string): Promise<Stripe.Customer> {
    return await stripe.customers.create({ email });
  }

  static async createCharge(customerId: string, amount: number, currency: string): Promise<Stripe.Charge> {
    return await stripe.charges.create({
      amount,
      currency,
      customer: customerId,
    });
  }
}

export default PaymentService;