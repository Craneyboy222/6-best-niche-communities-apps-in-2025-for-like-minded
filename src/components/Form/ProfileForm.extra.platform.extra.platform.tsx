import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, TextArea, Alert } from '../UI';

const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  bio: z.string().max(200, 'Bio must be less than 200 characters')
});

type ProfileFormInputs = z.infer<typeof profileSchema>;

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema)
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Replace with actual profile update API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Profile updated:', data);
    } catch (error) {
      console.error('Profile update failed', error);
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
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Bio</label>
        <TextArea id="bio" {...register('bio')} aria-invalid={!!errors.bio} />
        {errors.bio && <Alert type="error">{errors.bio.message}</Alert>}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Updating...' : 'Update Profile'}</Button>
    </form>
  );
};

export default ProfileForm;
