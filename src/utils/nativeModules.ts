import { NativeModules } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import i18n, { currentLanguage, isRTLLanguage } from '../i18n';
import type en from '../i18n/locales/en';
import type { Snippet } from '../types';
import { shareTargetsFor } from '../constants/shareApps';

interface AndroidToastInterface {
  show(message: string): void;
}

interface CopyChoiceData {
  title: string;
  content: string;
  imageUri: string;
  strings?: Record<string, string>;
  rtl?: boolean;
  type?: string;
  shareApps?: string[];
  dropsTextPackages?: string[];
}

export interface InstalledApp {
  package: string;
  label: string;
  /** PNG, base64. */
  icon: string;
}

interface LaunchActivityInterface {
  openCopyChoice(data: CopyChoiceData): void;
  shareSnippet(data: { content: string; imageUri: string; chooserTitle?: string }): void;
  restartApp(): void;
  setSecure(secure: boolean): void;
  moveToBack(): void;
  openApp(url: string): void;
  getInstalledApps(packages: string[]): Promise<InstalledApp[]>;
  playSaveSound(): void;
  copyText(text: string): Promise<void>;
}

export const AndroidToast: AndroidToastInterface =
  NativeModules.AndroidToast ?? { show: () => {} };

export const LaunchActivity: LaunchActivityInterface =
  NativeModules.LaunchActivity ?? {
    openCopyChoice: () => {},
    shareSnippet: () => {},
    restartApp: () => {},
    setSecure: () => {},
    moveToBack: () => {},
    openApp: () => {},
    getInstalledApps: async () => [],
    playSaveSound: () => {},
    copyText: (text: string) => Clipboard.setStringAsync(text).then(() => {}),
  };

/**
 * Copies text to the clipboard. With app lock on it is marked sensitive, so
 * Android 13+ doesn't show it in the "copied" preview or keyboard suggestions.
 */
export function copyTextToClipboard(text: string): Promise<void> {
  return LaunchActivity.copyText(text);
}

/** Every string the native "Copy as…" popup shows, in the current language. */
export function nativeCopyChoiceStrings(): Record<string, string> {
  const keys = Object.keys(i18n.getResource('en', 'translation', 'nativeCopyChoice') as typeof en.nativeCopyChoice);
  return Object.fromEntries(keys.map(k => [k, i18n.t(`nativeCopyChoice.${k}`)]));
}

/** Opens the native "Copy as…" popup with translated text and the snippet's share apps. */
export function openCopyChoice(snippet: Partial<Pick<Snippet, 'title' | 'content' | 'imageUri' | 'type' | 'shareApps'>>): void {
  LaunchActivity.openCopyChoice({
    title: snippet.title ?? '',
    content: snippet.content ?? '',
    imageUri: snippet.imageUri ?? '',
    type: snippet.type ?? 'both',
    ...shareTargetsFor(snippet.shareApps),
    strings: nativeCopyChoiceStrings(),
    rtl: isRTLLanguage(currentLanguage()),
  });
}

/** Whether a widget tap on this snippet opens the popup instead of copying at once. */
export function needsCopyChoice(snippet: Partial<Pick<Snippet, 'type' | 'shareApps'>>): boolean {
  return (snippet.type ?? 'text') === 'both' || (snippet.shareApps?.length ?? 0) > 0;
}
