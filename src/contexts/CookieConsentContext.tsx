import React, { createContext, useContext, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { enableAnalytics, disableAnalytics } from '../utils/analytics';

type CookiePreferences = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string | null;
};

interface CookieContextType {
  preferences: CookiePreferences;
  hasConsented: boolean;
  openSettings: () => void;
}

const STORAGE_KEY = 'techbyyug_cookie_consent';

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
  timestamp: null,
};

function readStoredPreferences(): { preferences: CookiePreferences; hasStored: boolean } {
  if (typeof window === 'undefined') {
    return { preferences: DEFAULT_PREFERENCES, hasStored: true };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { preferences: DEFAULT_PREFERENCES, hasStored: false };
    }

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof (parsed as CookiePreferences).analytics === 'boolean' &&
      typeof (parsed as CookiePreferences).marketing === 'boolean'
    ) {
      const candidate = parsed as CookiePreferences;
      return {
        preferences: {
          essential: true,
          analytics: candidate.analytics,
          marketing: candidate.marketing,
          timestamp: typeof candidate.timestamp === 'string' ? candidate.timestamp : null,
        },
        hasStored: true,
      };
    }
  } catch {
    // Ignore corrupted storage and reset to safe defaults
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors (e.g. private mode restrictions)
  }

  return { preferences: DEFAULT_PREFERENCES, hasStored: false };
}

const CookieContext = createContext<CookieContextType | undefined>(undefined);

export const useCookieConsent = () => {
  const context = useContext(CookieContext);
  if (!context) throw new Error('useCookieConsent must be used within CookieProvider');
  return context;
};

export const CookieProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initialState] = useState(readStoredPreferences);
  const [preferences, setPreferences] = useState<CookiePreferences>(initialState.preferences);
  const [hasConsented, setHasConsented] = useState<boolean>(initialState.hasStored);
  const [isBannerVisible, setIsBannerVisible] = useState<boolean>(!initialState.hasStored);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Settings modal local state
  const [localAnalytics, setLocalAnalytics] = useState(initialState.preferences.analytics);
  const [localMarketing, setLocalMarketing] = useState(initialState.preferences.marketing);

  useEffect(() => {
    if (preferences.analytics) {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
  }, [preferences.analytics]);

  useEffect(() => {
    if (!isSettingsOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSettingsOpen]);

  const savePreferences = (prefs: CookiePreferences) => {
    const updated: CookiePreferences = {
      ...prefs,
      essential: true,
      timestamp: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Continue with in-memory state if storage is unavailable
    }
    setPreferences(updated);
    setHasConsented(true);
    setIsBannerVisible(false);
    setIsSettingsOpen(false);
  };

  const handleAcceptAll = () => {
    savePreferences({ essential: true, analytics: true, marketing: true, timestamp: null });
  };

  const handleRejectNonEssential = () => {
    savePreferences({ essential: true, analytics: false, marketing: false, timestamp: null });
  };

  const handleSaveSettings = () => {
    savePreferences({ essential: true, analytics: localAnalytics, marketing: localMarketing, timestamp: null });
  };

  const openSettings = () => {
    setLocalAnalytics(preferences.analytics);
    setLocalMarketing(preferences.marketing);
    setIsSettingsOpen(true);
  };

  return (
    <CookieContext.Provider value={{ preferences, hasConsented, openSettings }}>
      {children}

      {/* BANNER */}
      <AnimatePresence>
        {isBannerVisible && !isSettingsOpen && (
          <motion.div
            role="region"
            aria-label="Cookie consent"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          >
            <div className="container mx-auto max-w-6xl">
              <div className="bg-surface border border-border p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-text mb-2">We use cookies</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    We use essential cookies to make this website work. With your permission, we may also use optional analytics cookies to understand how the website is used and improve your experience.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                  <button type="button" onClick={openSettings} className="px-5 py-2.5 bg-background border border-border text-sm font-medium text-text hover:border-muted transition-[border-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap">
                    Manage Preferences
                  </button>
                  <button type="button" onClick={handleRejectNonEssential} className="px-5 py-2.5 bg-background border border-border text-sm font-medium text-text hover:border-muted transition-[border-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap">
                    Reject Non-Essential
                  </button>
                  <button type="button" onClick={handleAcceptAll} className="px-5 py-2.5 bg-primary text-black text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap">
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SETTINGS MODAL */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsSettingsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="bg-surface border border-border w-full max-w-lg relative z-10 flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-border flex justify-between items-center">
                <h3 id="cookie-settings-title" className="text-xl font-bold text-text">Cookie Preferences</h3>
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  aria-label="Close cookie preferences"
                  className="text-muted hover:text-text transition-colors text-2xl leading-none px-1"
                >
                  &times;
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-text font-semibold">Essential</h4>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1">Always Active</span>
                  </div>
                  <p className="text-sm text-muted">Required for basic website functionality. This cannot be disabled.</p>
                </div>

                <div className="w-full h-px bg-border" />

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label htmlFor="cookie-analytics-toggle" className="text-text font-semibold cursor-pointer">Analytics</label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        id="cookie-analytics-toggle"
                        type="checkbox"
                        className="sr-only peer"
                        checked={localAnalytics}
                        onChange={(e) => setLocalAnalytics(e.target.checked)}
                      />
                      <div className="w-11 h-6 bg-background peer-focus:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-primary border border-border peer-checked:bg-primary peer-checked:border-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-muted peer-checked:after:bg-black after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                    </label>
                  </div>
                  <p className="text-sm text-muted">Helps us understand how visitors use the website. Disabled by default until you consent.</p>
                </div>
              </div>

              <div className="p-6 border-t border-border flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={handleSaveSettings} className="flex-1 px-5 py-3 bg-background border border-border text-sm font-medium text-text hover:border-muted transition-[border-color,transform] duration-150 active:scale-[0.97]">
                  Save Preferences
                </button>
                <button type="button" onClick={handleAcceptAll} className="flex-1 px-5 py-3 bg-primary text-black text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-150 active:scale-[0.97]">
                  Accept All
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </CookieContext.Provider>
  );
};
