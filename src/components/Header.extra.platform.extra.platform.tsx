import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="flex justify-between items-center p-4">
      <h1 className="text-xl font-bold">Enterprise App</h1>
      <Navigation />
    </div>
  );
};

export default Header;