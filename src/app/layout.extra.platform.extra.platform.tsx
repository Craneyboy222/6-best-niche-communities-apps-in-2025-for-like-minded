import React from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise App</title>
      </head>
      <body>
        <header>
          <nav>
            <ul>
              <li>Home</li>
              <li>Communities</li>
              <li>Profile</li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>© 2025 Enterprise App. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;
