import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Alert } from '../UI';

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

type RegisterFormInputs = z.infer<typeof registerSchema>;

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormInputs>({
    resolver: zodResolver(registerSchema)
  });
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      // Replace with actual register API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate('/welcome');
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 bg-white shadow-md rounded-md">
      <div className="mb-4">
        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
        <Input type="text" id="username" {...register('username')} aria-invalid={!!errors.username} />
        {errors.username && <Alert type="error">{errors.username.message}</Alert>}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <Input type="email" id="email" {...register('email')} aria-invalid={!!errors.email} />
        {errors.email && <Alert type="error">{errors.email.message}</Alert>}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <Input type="password" id="password" {...register('password')} aria-invalid={!!errors.password} />
        {errors.password && <Alert type="error">{errors.password.message}</Alert>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Registering...' : 'Register'}</Button>
    </form>
  );
};

export default RegisterForm;
