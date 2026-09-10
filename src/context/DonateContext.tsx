import React, { createContext, useContext, useState } from 'react';

interface DonateContextType {
  isDonateOpen: boolean;
  openDonateModal: () => void;
  closeDonateModal: () => void;
}

const DonateContext = createContext<DonateContextType | undefined>(undefined);

export const DonateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  const openDonateModal = () => setIsDonateOpen(true);
  const closeDonateModal = () => setIsDonateOpen(false);

  return (
    <DonateContext.Provider value={{ isDonateOpen, openDonateModal, closeDonateModal }}>
      {children}
    </DonateContext.Provider>
  );
};

export const useDonate = () => {
  const context = useContext(DonateContext);
  if (context === undefined) {
    throw new Error('useDonate must be used within a DonateProvider');
  }
  return context;
};
