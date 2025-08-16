import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Select, Alert } from '../UI';

const orderSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  customerName: z.string().min(1, 'Customer name is required')
});

type OrderFormInputs = z.infer<typeof orderSchema>;

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Replace with actual order API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Order submitted:', data);
    } catch (error) {
      console.error('Order submission failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-white shadow-md rounded-md">
      <div className="mb-4">
        <label htmlFor="productId" className="block text-sm font-medium text-gray-700">Product ID</label>
        <Input type="text" id="productId" {...register('productId')} aria-invalid={!!errors.productId} />
        {errors.productId && <Alert type="error">{errors.productId.message}</Alert>}
      </div>

      <div className="mb-4">
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
        <Input type="number" id="quantity" {...register('quantity')} aria-invalid={!!errors.quantity} min="1" />
        {errors.quantity && <Alert type="error">{errors.quantity.message}</Alert>}
      </div>

      <div className="mb-4">
        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Customer Name</label>
        <Input type="text" id="customerName" {...register('customerName')} aria-invalid={!!errors.customerName} />
        {errors.customerName && <Alert type="error">{errors.customerName.message}</Alert>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Placing Order...' : 'Place Order'}</Button>
    </form>
  );
};

export default OrderForm;
