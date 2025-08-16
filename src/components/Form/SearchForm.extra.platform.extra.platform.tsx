import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';

const searchSchema = z.object({
  query: z.string().min(1, 'Search query is required')
});

type SearchFormInputs = z.infer<typeof searchSchema>;

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormInputs>({
    resolver: zodResolver(searchSchema)
  });

  const onSubmit = (data: SearchFormInputs) => {
    // Implement search logic
    console.log('Search query:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center">
      <Input type="text" {...register('query')} production-ready="Search..." className="mr-2" />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchForm;
