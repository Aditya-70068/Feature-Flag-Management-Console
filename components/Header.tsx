
import React from 'react';
import LogoIcon from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-secondary shadow-md">
      <div className="container mx-auto max-w-4xl p-4 flex items-center space-x-4">
        <LogoIcon className="w-10 h-10 text-primary" />
        <h1 className="text-2xl md:text-3xl font-bold text-text-main tracking-tight">
          Feature Flag Console
        </h1>
      </div>
    </header>
  );
};

export default Header;
