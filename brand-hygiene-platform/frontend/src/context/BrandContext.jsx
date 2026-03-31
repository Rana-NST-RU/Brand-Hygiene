import React, { createContext, useContext, useState } from 'react';

const BrandContext = createContext(null);

export const BrandProvider = ({ children }) => {
  const [brand, setBrand] = useState(null);

  return (
    <BrandContext.Provider value={{ brand, setBrand }}>
      {children}
    </BrandContext.Provider>
  );
};

export const useBrandContext = () => useContext(BrandContext);
