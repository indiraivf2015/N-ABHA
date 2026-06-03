"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface PrivacyModeContextType {
  isPrivate: boolean;
  togglePrivacy: () => void;
}

const PrivacyModeContext = createContext<PrivacyModeContextType>({
  isPrivate: false,
  togglePrivacy: () => {},
});

export const PrivacyModeProvider = ({ children }: { children: ReactNode }) => {
  const [isPrivate, setIsPrivate] = useState(false);

  const togglePrivacy = useCallback(() => {
    setIsPrivate((prev) => !prev);
  }, []);

  return (
    <PrivacyModeContext.Provider value={{ isPrivate, togglePrivacy }}>
      {/* Quick Exit overlay */}
      {isPrivate && (
        <div className="fixed inset-0 z-[9999] bg-background flex items-center justify-center cursor-pointer" onClick={togglePrivacy}>
          <div className="text-center space-y-4">
            <div className="text-6xl">🔒</div>
            <h2 className="font-display text-2xl font-bold text-foreground">Your privacy is protected</h2>
            <p className="text-muted-foreground">Click anywhere to return</p>
          </div>
        </div>
      )}
      {children}
    </PrivacyModeContext.Provider>
  );
};

export const usePrivacyMode = () => useContext(PrivacyModeContext);
