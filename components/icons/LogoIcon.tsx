
import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2l-4.5 4.5h3v5h3v-5h3L12 2z" />
      <path d="M12 22l4.5-4.5h-3v-5h-3v5h-3L12 22z" />
      <path d="M22 12l-4.5-4.5v3h-5v3h5v3L22 12z" />
      <path d="M2 12l4.5 4.5v-3h5v-3h-5v-3L2 12z" />
    </svg>
  );
};

export default LogoIcon;
