import {
  AdsConsent,
  AdsConsentPrivacyOptionsRequirementStatus,
} from 'react-native-google-mobile-ads';

/**
 * Google's consent form (UMP). Users in the EU, UK and other regions that need
 * consent see it once on first launch; everyone else never sees it. Ads may
 * only be requested once canRequestAds() is true.
 */
let canRequest = false;

/** Asks for consent if this user needs to give it. Call once at startup, before any ad loads. */
export async function gatherAdConsent(): Promise<boolean> {
  try {
    const info = await AdsConsent.gatherConsent();
    canRequest = info.canRequestAds;
  } catch {
    // Offline or the form failed: fall back to what the user chose last time.
    try {
      canRequest = (await AdsConsent.getConsentInfo()).canRequestAds;
    } catch {
      canRequest = false;
    }
  }
  return canRequest;
}

export function canRequestAds(): boolean {
  return canRequest;
}

/** Whether this user must be able to change their consent from Settings. */
export async function privacyOptionsRequired(): Promise<boolean> {
  try {
    const info = await AdsConsent.getConsentInfo();
    return info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED;
  } catch {
    return false;
  }
}

/** Reopens the consent form so the user can change their choice. */
export async function showPrivacyOptions(): Promise<void> {
  const info = await AdsConsent.showPrivacyOptionsForm();
  canRequest = info.canRequestAds;
}
