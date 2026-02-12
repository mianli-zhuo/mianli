
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Settings {
  model: string;
  theme: 'macaron' | 'obsidian';
  worldBook: string;
  wallpaper: string;
  wallpaperOpacity: number;
  wallpaperBlur: number;
  font: 'sans' | 'serif' | 'mono' | 'pixel';
  fontSize: number;
  screenEffect: 'none' | 'snow' | 'rain' | 'sakura' | 'fireflies';
  widgetQuote: string; 
  customIcons: Record<string, string>;
  autoSummaryThreshold: number; // 新增：自动总结阈值 (消息条数)
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (updates: Partial<Settings>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('nova_global_settings_v10'); // Version bumped
    return saved ? JSON.parse(saved) : {
      model: '', 
      theme: 'macaron',
      worldBook: '',
      wallpaper: 'https://pic1.imgdb.cn/item/69884976bfed04682f94d848.jpg',
      wallpaperOpacity: 1, 
      wallpaperBlur: 0,
      font: 'sans',
      fontSize: 16,
      screenEffect: 'rain',
      widgetQuote: '“ 任何情绪在雨季都被允许。 ”',
      customIcons: {},
      autoSummaryThreshold: 30 // 默认每30条触发一次
    };
  });

  useEffect(() => {
    localStorage.setItem('nova_global_settings_v10', JSON.stringify(settings));
    localStorage.setItem('nova_world_book_content', settings.worldBook);
  }, [settings]);

  const updateSettings = (updates: Partial<Settings>) => setSettings(prev => ({ ...prev, ...updates }));

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
