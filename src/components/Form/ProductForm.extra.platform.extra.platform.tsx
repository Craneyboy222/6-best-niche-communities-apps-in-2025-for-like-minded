import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, TextArea, Alert } from '../UI';

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive')
});

type ProductFormInputs = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Replace with actual product submission API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Product submitted:', data);
    } catch (error) {
      console.error('Product submission failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-white shadow-md rounded-md">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
        <Input type="text" id="name" {...register('name')} aria-invalid={!!errors.name} />
        {errors.name && <Alert type="error">{errors.name.message}</Alert>}
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
        <TextArea id="description" {...register('description')} />
      </div>

      <div className="mb-4">
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
        <Input type="number" id="price" {...register('price')} aria-invalid={!!errors.price} step="0.01" />
        {errors.price && <Alert type="error">{errors.price.message}</Alert>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Submitting...' : 'Submit Product'}</Button>
    </form>
  );
};

export default ProductForm;
