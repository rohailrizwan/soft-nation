import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children }) => {
  return (
    <div className={`w-full px-4  mx-auto lg:max-w-[1440px]`}>
      {children}
    </div>
  );
};

export default Container;