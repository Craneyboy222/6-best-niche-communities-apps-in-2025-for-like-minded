import React from 'react';

export function Spinner() {
  return <div className="spinner">Loading...</div>;
}

export function ErrorBanner({ message }: { message: string }) {
  return <div className="error-banner">{message}</div>;
}