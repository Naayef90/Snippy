import { Linking } from 'react-native';
import * as StoreReview from 'expo-store-review';
import { appSettings } from '../storage/appSettings';

/**
 * Asks for a Play Store rating with Google's in-app review sheet, only once the
 * user has clearly found the app useful: copies on several different days.
 * Google decides whether the sheet actually appears and never says if the user
 * rated, so we just space the requests out and carry on either way.
 */

const PACKAGE = 'com.clipboardsnippetboard.app';

const COPIES_KEY = 'rating_copies';
const DAYS_KEY = 'rating_active_days';
const LAST_DAY_KEY = 'rating_last_day';
const PROMPTED_AT_KEY = 'rating_prompted_at';
const PROMPT_COUNT_KEY = 'rating_prompt_count';

const MIN_COPIES = 5;
const MIN_ACTIVE_DAYS = 3;
const MIN_DAYS_BETWEEN_PROMPTS = 90;
const MAX_PROMPTS = 3;
/** Lets the "Copied" snackbar show before the sheet slides up. */
const PROMPT_DELAY_MS = 1500;

const DAY_MS = 24 * 60 * 60 * 1000;

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function shouldPrompt(): boolean {
  const copies = appSettings.getNumber(COPIES_KEY) ?? 0;
  const days = appSettings.getNumber(DAYS_KEY) ?? 0;
  const count = appSettings.getNumber(PROMPT_COUNT_KEY) ?? 0;
  const last = appSettings.getNumber(PROMPTED_AT_KEY) ?? 0;
  return (
    copies >= MIN_COPIES &&
    days >= MIN_ACTIVE_DAYS &&
    count < MAX_PROMPTS &&
    Date.now() - last >= MIN_DAYS_BETWEEN_PROMPTS * DAY_MS
  );
}

/**
 * Call after every successful copy. Counts the copy and the day, and asks for a
 * rating when the user qualifies. `beforeLeave` runs right before the review
 * sheet opens (it is a Play Store screen, so the app briefly leaves the front).
 */
export function recordSuccessfulCopy(beforeLeave?: () => void): void {
  try {
    appSettings.set(COPIES_KEY, (appSettings.getNumber(COPIES_KEY) ?? 0) + 1);
    const day = today();
    if (appSettings.getString(LAST_DAY_KEY) !== day) {
      appSettings.set(LAST_DAY_KEY, day);
      appSettings.set(DAYS_KEY, (appSettings.getNumber(DAYS_KEY) ?? 0) + 1);
    }
    if (!shouldPrompt()) return;

    // Count it now so a quick second copy can't ask twice.
    appSettings.set(PROMPTED_AT_KEY, Date.now());
    appSettings.set(PROMPT_COUNT_KEY, (appSettings.getNumber(PROMPT_COUNT_KEY) ?? 0) + 1);

    setTimeout(() => {
      void (async () => {
        try {
          if (!(await StoreReview.isAvailableAsync())) return;
          beforeLeave?.();
          await StoreReview.requestReview();
        } catch {
          // The review sheet is best-effort; never bother the user about it.
        }
      })();
    }, PROMPT_DELAY_MS);
  } catch {
    // Rating bookkeeping must never break copying.
  }
}

/** Opens Snippy's Play Store page, for the "Rate Snippy" item in settings. */
export async function openStoreListing(): Promise<void> {
  try {
    await Linking.openURL(`market://details?id=${PACKAGE}`);
  } catch {
    await Linking.openURL(`https://play.google.com/store/apps/details?id=${PACKAGE}`);
  }
}
