import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white">
        <Header />
      </header>
      <div className="flex flex-grow">
        <Sidebar />
        <main className="flex-grow p-4">
          {children}
        </main>
      </div>
      <footer className="bg-gray-800 text-white">
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;