import { useState, useEffect } from 'react';

type ValidationFunction = (value: any) => string | null;

export const useValidation = (value: any, validate: ValidationFunction) => {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const error = validate(value);
    setError(error);
  }, [value, validate]);

  return error;
};