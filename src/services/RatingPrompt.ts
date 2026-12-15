import { Alert, Linking } from 'react-native';
import i18n from 'i18next';
import { appSettings } from '../storage/appSettings';

/**
 * Asks for a Play Store rating with Snippy's own small dialog, only once the
 * user has clearly found the app useful (copies on several different days).
 *
 * - "Rate" opens the Play Store page and we never ask again.
 * - "No thanks" means never ask again.
 * - "Later" (or dismissing) asks again after a few days.
 * - At most MAX_ASKS times in total, and at most once per app session.
 *
 * Google's own in-app review sheet can't tell the app whether the user rated,
 * and Google silently limits how often it shows, so we use a plain dialog.
 */

const PACKAGE = 'com.clipboardsnippetboard.app';

const COPIES_KEY = 'rating_copies';
const DAYS_KEY = 'rating_active_days';
const LAST_DAY_KEY = 'rating_last_day';
const ASKED_AT_KEY = 'rating_asked_at';
const ASK_COUNT_KEY = 'rating_ask_count';
/** Set once the user rated or said "No thanks": never ask again. */
const DONE_KEY = 'rating_done';

// Debug builds use tiny thresholds so the dialog can be seen in a minute
// (after the 2nd copy, then again on each fresh launch). Release builds keep
// the real rules.
const MIN_COPIES = __DEV__ ? 2 : 5;
const MIN_ACTIVE_DAYS = __DEV__ ? 1 : 3;
const DAYS_BETWEEN_ASKS = __DEV__ ? 0 : 3;
const MAX_ASKS = 4;
/** Lets the "Copied" snackbar show before the dialog appears. */
const ASK_DELAY_MS = 1500;

const DAY_MS = 24 * 60 * 60 * 1000;

let askedThisSession = false;

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function markDone(): void {
  appSettings.set(DONE_KEY, true);
}

function shouldAsk(): boolean {
  if (askedThisSession || appSettings.getBoolean(DONE_KEY)) return false;
  const copies = appSettings.getNumber(COPIES_KEY) ?? 0;
  const days = appSettings.getNumber(DAYS_KEY) ?? 0;
  const count = appSettings.getNumber(ASK_COUNT_KEY) ?? 0;
  const last = appSettings.getNumber(ASKED_AT_KEY) ?? 0;
  return (
    copies >= MIN_COPIES &&
    days >= MIN_ACTIVE_DAYS &&
    count < MAX_ASKS &&
    Date.now() - last >= DAYS_BETWEEN_ASKS * DAY_MS
  );
}

/**
 * Call after every successful copy. Counts the copy and the day, and asks for a
 * rating when the user qualifies. `beforeLeave` runs right before the Play Store
 * opens, so the app lock doesn't kick in on the way back.
 */
export function recordSuccessfulCopy(beforeLeave?: () => void): void {
  try {
    appSettings.set(COPIES_KEY, (appSettings.getNumber(COPIES_KEY) ?? 0) + 1);
    const day = today();
    if (appSettings.getString(LAST_DAY_KEY) !== day) {
      appSettings.set(LAST_DAY_KEY, day);
      appSettings.set(DAYS_KEY, (appSettings.getNumber(DAYS_KEY) ?? 0) + 1);
    }
    if (!shouldAsk()) return;

    // Count it now so a quick second copy can't ask twice.
    askedThisSession = true;
    appSettings.set(ASKED_AT_KEY, Date.now());
    appSettings.set(ASK_COUNT_KEY, (appSettings.getNumber(ASK_COUNT_KEY) ?? 0) + 1);

    setTimeout(() => {
      Alert.alert(
        i18n.t('rating.title'),
        i18n.t('rating.message'),
        [
          { text: i18n.t('rating.never'), style: 'cancel', onPress: markDone },
          { text: i18n.t('rating.later') },
          {
            text: i18n.t('rating.rate'),
            onPress: () => {
              beforeLeave?.();
              void openStoreListing();
            },
          },
        ],
        { cancelable: true },
      );
    }, ASK_DELAY_MS);
  } catch {
    // Rating bookkeeping must never break copying.
  }
}

/**
 * Opens Snippy's Play Store page. Used by the dialog and by "Rate Snippy" in
 * settings; either way the user went to rate, so we stop asking.
 */
export async function openStoreListing(): Promise<void> {
  markDone();
  try {
    await Linking.openURL(`market://details?id=${PACKAGE}`);
  } catch {
    await Linking.openURL(`https://play.google.com/store/apps/details?id=${PACKAGE}`);
  }
}
