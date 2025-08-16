import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Select } from '../UI';

const filterSchema = z.object({
  category: z.string().optional(),
  sortBy: z.enum(['date', 'popularity', 'relevance']).optional()
});

type FilterFormInputs = z.infer<typeof filterSchema>;

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterFormInputs>({
    resolver: zodResolver(filterSchema)
  });

  const onSubmit = (data: FilterFormInputs) => {
    // Implement filter logic
    console.log('Filter data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-4">
      <Select {...register('category')} className="mr-2">
        <option value="">All Categories</option>
        <option value="technology">Technology</option>
        <option value="science">Science</option>
      </Select>

      <Select {...register('sortBy')} className="mr-2">
        <option value="date">Date</option>
        <option value="popularity">Popularity</option>
        <option value="relevance">Relevance</option>
      </Select>

      <Button type="submit">Apply Filters</Button>
    </form>
  );
};

export default FilterForm;
