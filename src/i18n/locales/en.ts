/**
 * English source strings. ar.ts and es.ts must have the same keys
 * (plus extra plural forms where the language needs them).
 * Run `node scripts/check-translations.js` after editing.
 */
const en = {
  common: {
    cancel: 'Cancel',
    delete: 'Delete',
    back: 'Back',
    settings: 'Settings',
    dismiss: 'Dismiss',
    continue: 'Continue',
  },

  boot: {
    failedTitle: 'Initialization failed',
    failedDefault: 'Failed to initialize storage.',
  },

  noInternet: {
    title: 'No internet connection',
    body: 'Snippy requires an internet connection to run.\nPlease connect to Wi-Fi or mobile data and try again.',
    retry: 'Try again',
  },

  home: {
    snippetCount_one: '{{count}} snippet',
    snippetCount_other: '{{count}} snippets',
    removeAdsA11y: 'Remove ads',
    searchPlaceholder: 'Search snippets',
    clearSearch: 'Clear search',
    addSnippet: 'Add new snippet',
    copied: '"{{title}}" copied',
    textCopied: '"{{title}}" text copied',
    imageCopied: '"{{title}}" image copied',
    copyFailed: 'Copy failed.',
    imageCopyFailed: 'Failed to copy image.',
    deleteTitle: 'Delete Snippet',
    deleteMessage: 'Delete "{{title}}"? This cannot be undone.',
    deleted: 'Snippet deleted.',
    updated: 'Snippet updated.',
    created: 'Snippet created.',
    removeAdsTitle: 'Remove Ads',
    removeAdsMessage: 'Remove all ads and use Snippy offline, forever. One-time purchase.',
    removeAdsMessageWithPrice: 'Remove all ads and use Snippy offline, forever for {{price}}. One-time purchase.',
  },

  grid: {
    emptyTitle: 'No snippets yet',
    emptyBody: 'Tap the + button to add your first reusable text block.',
  },

  card: {
    image: 'Image',
    copyA11y: 'Copy {{title}}',
    pin: 'Pin',
    unpin: 'Unpin',
    edit: 'Edit',
    delete: 'Delete',
  },

  copyChoice: {
    fallbackTitle: 'Copy as…',
    subtitle: 'Choose what to copy to the clipboard',
    copyText: 'Copy text',
    copyTextDesc: 'Copy the text content only',
    copyImage: 'Copy image',
    copyImageDesc: 'Copy the image only',
    share: 'Share…',
    shareDesc: 'Send text and image together',
  },

  form: {
    newTitle: 'New snippet',
    editTitle: 'Edit snippet',
    save: 'Save',
    create: 'Create',
    type: 'Type',
    typeText: 'Text',
    typeImage: 'Image',
    typeBoth: 'Both',
    bothNote:
      "Android's clipboard can only hold one type of data at a time, so text and image can't be copied together. When you tap Copy, you'll get a <b>Share</b> option that sends both the text and image together.",
    title: 'Title',
    titlePlaceholder: 'e.g. My Email Signature',
    content: 'Content',
    contentPlaceholder: 'Paste or type the text you want to copy repeatedly...',
    image: 'Image',
    chooseImage: 'Choose image',
    removeImage: 'Remove image',
    imageSource: 'Choose Image Source',
    camera: 'Camera',
    gallery: 'Gallery',
    accentColor: 'Accent color',
    accentColorA11y: 'Accent color {{color}}',
    category: 'Category',
    customCategory: 'Custom category (optional)',
    customCategoryPlaceholder: 'Or type a custom category',
    preview: 'Preview',
    untitled: 'Untitled',
    empty: '(empty)',
    noImage: 'No image selected',
    quickShare: 'Quick share apps',
    quickShareHint: 'Pick up to 3 apps. Tap this snippet on the home screen widget to send it to one of them in one tap.',
    quickShareNone: 'None of the supported apps are installed on this phone.',
    quickShareMax: 'You can pick up to 3 apps.',
  },

  categories: {
    General: 'General',
    Work: 'Work',
    Personal: 'Personal',
    Finance: 'Finance',
    Medical: 'Medical',
    Legal: 'Legal',
    Travel: 'Travel',
    Tech: 'Tech',
  },

  validation: {
    titleRequired: 'Title is required.',
    titleTooLong: 'Title must be {{max}} characters or fewer.',
    contentRequired: 'Content is required.',
    contentTooLong: 'Content must be {{max}} characters or fewer.',
    imageRequired: 'Please select an image.',
    colorInvalid: 'Please select a valid color.',
    categoryTooLong: 'Category must be {{max}} characters or fewer.',
  },

  clipboard: {
    notForeground: 'App is not in the foreground.',
    writeFailed: 'Clipboard write failed.',
  },

  billing: {
    errProductUnavailable:
      "Remove Ads isn't available in this copy of Snippy. Install Snippy from Google Play and try again.",
    errInProgress: 'A purchase is already in progress.',
    errNoActivity: 'Open Snippy and try again.',
    errBillingUnavailable:
      "Google Play Billing isn't available. Check that the Play Store is installed and signed in.",
    errGeneric: "Couldn't reach Google Play. Check your connection and try again.",
    purchased: 'Ads removed. Thank you!',
    alreadyOwned: 'You already own Remove Ads. Ads are now off.',
    pending: 'Payment pending. Ads will be removed once Google Play confirms it.',
    cancelled: 'Purchase cancelled.',
    restored: 'Purchase restored. Ads are off.',
    noPurchaseFound: 'No earlier purchase found on this Google account.',
  },

  settings: {
    title: 'Settings',
    adsSection: 'Ads',
    adsRemoved: 'Ads Removed',
    adsRemovedSub: "You're enjoying an ad-free experience",
    active: 'Active',
    removeAds: 'Remove Ads',
    removeAdsSub: 'One-time purchase for lifetime ad-free',
    restore: 'Restore Purchase',
    restoreSub: 'Already bought Remove Ads? Get it back here',
    offline: 'Offline Access',
    offlineSub: 'App works without an internet connection',
    internetRequired: 'Internet Required',
    internetRequiredSub: 'Remove Ads to unlock full offline use',
    generalSection: 'General',
    language: 'Language',
    languageSystem: 'System default',
    languageRestartTitle: 'Restart Snippy',
    languageRestartMessage: 'Snippy will restart to apply the language.',
    restartNow: 'Restart',
    saveSound: 'Sound on save',
    saveSoundSub: 'Play a short chime when you save a new snippet',
    securitySection: 'Security',
    appLock: 'App lock',
    appLockSub: 'Ask for fingerprint, face or PIN to open Snippy',
    appLockUnavailable: 'Set up a screen lock on your phone first',
    lockAfter: 'Lock after',
    lockImmediately: 'Immediately',
    lockOneMinute: 'After 1 minute',
    lockFiveMinutes: 'After 5 minutes',
    lockFifteenMinutes: 'After 15 minutes',
    lockOn: 'App lock is on.',
    lockOff: 'App lock is off.',
    lockSetupFailed: "Couldn't confirm it's you. App lock is still off.",
    widgetSection: 'Home screen widget',
    widgetSizes: 'Many widget sizes available',
    widgetSizesSub:
      'From a slim one-row strip to a full-page list. Long-press your home screen → "Widgets" → search "Snippy" to pick one.',
    dataSection: 'Data',
    stored: 'Snippets Stored',
    export: 'Export All Snippets',
    exportSub: 'Copies all snippets as JSON to clipboard',
    exported_one: '{{count}} snippet copied as JSON',
    exported_other: '{{count}} snippets copied as JSON',
    clearAll: 'Clear All Snippets',
    clearAllSub: 'Permanently delete every snippet',
    noSnippetsToDelete: 'No snippets to delete.',
    clearAllTitle: 'Clear All Snippets',
    clearAllMessage_one: 'This will permanently delete {{count}} snippet. This cannot be undone.',
    clearAllMessage_other: 'This will permanently delete all {{count}} snippets. This cannot be undone.',
    deleteAll: 'Delete All',
    allDeleted: 'All snippets deleted.',
    aboutSection: 'About',
    appName: 'App Name',
    version: 'Version',
    privacy: 'Privacy Policy',
    privacySub: 'How we handle your data',
    rate: 'Rate Snippy',
    rateSub: 'Enjoying it? A quick rating helps a lot',
    adPrivacy: 'Ad privacy choices',
    adPrivacySub: 'Change your ad consent',
    adPrivacyFailed: 'Could not open ad privacy choices',
  },

  lock: {
    title: 'Snippy is locked',
    body: 'Unlock with your fingerprint, face or PIN.',
    unlock: 'Unlock',
    prompt: 'Unlock Snippy',
    noScreenLock: 'Your phone no longer has a screen lock, so app lock was turned off.',
  },

  snackbar: {
    dismiss: 'Dismiss',
  },

  widget: {
    empty: 'No snippets yet — tap to add some',
    emptyCompact: 'No snippets yet',
    image: 'Image',
    copied: 'Copied!',
    imageCopied: 'Image copied!',
    imageCopyFailed: 'Failed to copy image',
  },

  /** Passed to the native CopyChoiceActivity, which has no access to i18next. */
  nativeCopyChoice: {
    fallbackTitle: 'Copy as…',
    subtitle: 'Choose what to copy to clipboard',
    copyText: 'Copy Text',
    copyTextDesc: 'Copy the text content only',
    copyImage: 'Copy Image',
    copyImageDesc: 'Copy the image only',
    share: 'Share…',
    shareDesc: 'Text + Image via share sheet',
    cancel: 'Cancel',
    textCopied: 'Text copied!',
    noImage: 'No image',
    imageNotFound: 'Image not found',
    imageCopied: 'Image copied!',
    imageCopyFailed: 'Could not copy image',
    shareVia: 'Share via',
    shareFailed: 'Could not open share sheet',
    shareTo: 'Share to',
    more: 'More…',
    captionCopied: 'Text copied, paste it as your caption',
    pasteInApp: 'Text copied, paste it in {app}',
  },

  privacy: {
    title: 'Privacy policy',
    lastUpdated: 'Last updated: December 2026',
    overviewTitle: 'Overview',
    overviewBody:
      'Snippy ("the App") is a clipboard snippet manager that lets you save, organise, and quickly copy text and images on your Android device. We are committed to protecting your privacy. This policy explains what data the App collects, how it is used, and your rights.',
    collectTitle: 'Data We Collect',
    collectBody:
      'We (the developer) do not collect, receive, or store any of your personal data.\n\n• Snippet content: the titles, text, images, colours, and categories you create are stored only on your device.\n• No account, login, or registration is required.\n• We do not run our own analytics or crash reporting.\n\nThe App does include Google AdMob, a third-party advertising service, which collects some device data as described under "Advertising" below.',
    storageTitle: 'Local Storage',
    storageBody:
      "All snippet data, including any images you attach, is stored in the App's private storage on your device, which other apps cannot access. The App does not add its own encryption layer; your data is protected by Android's built-in device encryption and your screen lock. Snippets are excluded from Android backups and are deleted when you uninstall the App. Please do not store passwords or other sensitive secrets in the App.",
    cameraTitle: 'Camera & Photos',
    cameraBody:
      "The App accesses your camera or photo library only when you choose to attach an image to a snippet. The selected image is copied into the App's private storage. Images are never uploaded.",
    clipboardTitle: 'Clipboard Access',
    clipboardBody:
      'The App writes to your device clipboard only when you explicitly tap "Copy" on a snippet. The App does not read your clipboard in the background, does not monitor clipboard changes, and does not access clipboard content from other apps.',
    widgetTitle: 'Home Screen Widget',
    widgetBody:
      'If you add a Snippy widget, it shows your snippet titles and text on your home screen, where anyone who can see your unlocked screen can read them. To show them, the App keeps a copy of your snippets in its private storage for the widget. While App lock is on, the widget shows titles only. Remove the widget if you do not want snippets visible on your home screen.',
    lockTitle: 'App Lock',
    lockBody:
      "If you turn on App lock, Snippy asks for your phone's own fingerprint, face or PIN unlock. Android performs this check; Snippy never sees or stores your fingerprint, face data or PIN. While App lock is on, home screen widgets show snippet titles only, and Snippy is hidden from the recent-apps view and from screenshots.",
    shareTitle: 'Sharing to Other Apps',
    shareBody:
      "When you choose quick share apps for a snippet, Snippy checks which of a fixed list of popular apps (such as WhatsApp, Telegram and Gmail) are installed, so it can show their names and icons. Snippy cannot see any other apps on your phone, and this check never leaves your device. A snippet is sent to another app only when you tap that app, and from then on that app's own privacy policy applies.",
    adsTitle: 'Advertising',
    adsBody:
      "The App shows banner and full-screen advertisements served by Google AdMob. To deliver ads, measure them, and prevent fraud, AdMob may collect your device's advertising ID, IP address, and app interaction data, as described in Google's privacy policy (policies.google.com/privacy). The App requests non-personalised ads only. You can reset or delete your advertising ID in your device's Google settings.",
    purchasesTitle: 'Purchases',
    purchasesBody:
      'You can buy "Remove Ads", a one-time in-app purchase, through Google Play. Payment is processed entirely by Google Play under Google\'s privacy policy; we never see or store your payment details. The App asks Google Play whether your Google account owns this purchase so it can turn ads off and restore the purchase after a reinstall. We receive only the order information Google Play provides to all developers, such as the order ID, date, price, and country.',
    internetTitle: 'Internet Permission',
    internetBody:
      'The App uses internet access to load advertisements through Google AdMob and to check purchases with Google Play. Your snippets are never sent over the internet.',
    childrenTitle: "Children's Privacy",
    childrenBody:
      'The App is not directed at children under the age of 13. We do not knowingly collect personal information from children.',
    changesTitle: 'Changes to This Policy',
    changesBody:
      "We may update this Privacy Policy from time to time. Any changes will be reflected in the App's settings screen. Continued use of the App after changes constitutes acceptance of the updated policy.",
    contactTitle: 'Contact',
    contactBody:
      'If you have any questions about this Privacy Policy or your data, please contact us at:\n\nhorizenapps@gmail.com',
  },
  rating: {
    title: 'Enjoying Snippy?',
    message: 'If Snippy saves you time, would you rate it on Google Play? It only takes a moment and really helps.',
    rate: 'Rate',
    later: 'Later',
    never: 'No thanks',
  },
};

export default en;
