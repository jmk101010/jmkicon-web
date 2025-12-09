'use client';

import React, { createContext, useContext, useState } from 'react';
import { Icon } from '@/constant/icon-info';

interface AppContextType {
  iconSize: number;
  setIconSize: (size: number) => void;
  iconColor: string;
  setIconColor: (color: string) => void;
  selectedIcon: Icon | null;
  setSelectedIcon: (icon: Icon | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [iconSize, setIconSize] = useState<number>(32);
  const [iconColor, setIconColor] = useState<string>('currentColor');
  const [selectedIcon, setSelectedIcon] = useState<Icon | null>(null);

  return (
    <AppContext.Provider
      value={{
        iconSize,
        setIconSize,
        iconColor,
        setIconColor,
        selectedIcon,
        setSelectedIcon,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
