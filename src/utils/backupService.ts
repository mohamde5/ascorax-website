import { CmsState } from '../types';

export interface BackupHistoryItem {
  id: string;
  timestamp: string; // ISO string
  size: number; // size in bytes
  type: 'auto' | 'manual';
  data: CmsState;
  hash: string; // to detect duplicates
}

// Simple fast rolling hash to identify state content and prevent duplicate imports
export function generateHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16);
}

// Format bytes into human readable format
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Get approximate byte size of a string (UTF-8)
export function getByteSize(str: string): number {
  return new Blob([str]).size;
}

// Validate if the imported data is a valid CmsState
export function validateBackupData(data: any): { isValid: boolean; error?: string } {
  if (!data || typeof data !== 'object') {
    return { isValid: false, error: 'البنية البرمجية للملف غير صالحة. يجب أن يكون ملف JSON يحتوي على كائن.' };
  }

  const requiredKeys: (keyof CmsState)[] = [
    'sections',
    'services',
    'projects',
    'videos',
    'images',
    'testimonials',
    'faqs',
    'websiteSettings',
    'designSettings',
    'messages'
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      return { isValid: false, error: `الملف تالف أو غير متوافق. المفتاح البرمجي المطلق (${key}) مفقود.` };
    }
  }

  // Validate array structures
  const arrayKeys: (keyof CmsState)[] = [
    'sections',
    'services',
    'projects',
    'videos',
    'images',
    'testimonials',
    'faqs',
    'messages'
  ];

  for (const key of arrayKeys) {
    if (!Array.isArray(data[key])) {
      return { isValid: false, error: `الملف تالف. الحقل البرمجي (${key}) يجب أن يكون قائمة (Array).` };
    }
  }

  // Validate objects
  if (typeof data.websiteSettings !== 'object' || data.websiteSettings === null) {
    return { isValid: false, error: 'الملف تالف. إعدادات الموقع العامة (websiteSettings) غير صالحة.' };
  }
  if (typeof data.designSettings !== 'object' || data.designSettings === null) {
    return { isValid: false, error: 'الملف تالف. إعدادات المظهر العام والألوان (designSettings) غير صالحة.' };
  }

  return { isValid: true };
}

// LocalStorage Keys
const HISTORY_KEY = 'ascorax_backup_history';

// Retrieve backup history from LocalStorage
export function getBackupHistory(): BackupHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (e) {
    console.error('Failed to retrieve backup history:', e);
  }
  return [];
}

// Save backup history to LocalStorage
export function saveBackupHistory(history: BackupHistoryItem[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (e) {
    console.error('Failed to save backup history:', e);
  }
}

// Create an automatic or manual backup
export function createBackup(state: CmsState, type: 'auto' | 'manual'): BackupHistoryItem | null {
  try {
    const stringified = JSON.stringify(state);
    const hash = generateHash(stringified);
    const history = getBackupHistory();

    // Prevent duplicate backups from cluttering the history
    if (history.length > 0 && history[0].hash === hash) {
      return null;
    }

    const size = getByteSize(stringified);
    const newItem: BackupHistoryItem = {
      id: `backup-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      size,
      type,
      data: state,
      hash
    };

    // Filter and update history
    let updatedHistory = [newItem, ...history];

    // Maintain only the last 10 versions of auto backups OR total backups as required
    // "Automatically save a backup to localStorage every time content changes. Keep the last 10 backup versions."
    if (updatedHistory.length > 10) {
      updatedHistory = updatedHistory.slice(0, 10);
    }

    saveBackupHistory(updatedHistory);
    return newItem;
  } catch (e) {
    console.error('Failed to create backup:', e);
    return null;
  }
}

// Delete a backup from history
export function deleteBackupFromHistory(id: string): BackupHistoryItem[] {
  const history = getBackupHistory();
  const filtered = history.filter(item => item.id !== id);
  saveBackupHistory(filtered);
  return filtered;
}

// Clear all backup history
export function clearAllBackupHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}
