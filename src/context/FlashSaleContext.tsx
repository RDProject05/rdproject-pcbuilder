import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FlashSaleConfig {
  isActive: boolean;
  endTime: string; // ISO string
  discountPercentage: number;
  productIds: string[];
}

interface FlashSaleContextType {
  config: FlashSaleConfig;
  updateConfig: (newConfig: Partial<FlashSaleConfig>) => void;
}

const defaultContext: FlashSaleContextType = {
  config: {
    isActive: false,
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    discountPercentage: 20,
    productIds: [],
  },
  updateConfig: () => {},
};

const FlashSaleContext = createContext<FlashSaleContextType>(defaultContext);

export function FlashSaleProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<FlashSaleConfig>({
    isActive: false,
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    discountPercentage: 20,
    productIds: [],
  });

  const updateConfig = (newConfig: Partial<FlashSaleConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return (
    <FlashSaleContext.Provider value={{ config, updateConfig }}>
      {children}
    </FlashSaleContext.Provider>
  );
}

export function useFlashSale() {
  return useContext(FlashSaleContext);
}
