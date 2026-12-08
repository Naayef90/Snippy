import { registerWidgetTaskHandler, requestWidgetUpdate } from 'react-native-android-widget';
import * as Clipboard from 'expo-clipboard';
import * as FileSystem from 'expo-file-system';
import { MMKV } from 'react-native-mmkv';
import { parseSnippetArray } from '../utils/validation';
import i18n from '../i18n';
import { AndroidToast, LaunchActivity, copyTextToClipboard, needsCopyChoice, openCopyChoice } from '../utils/nativeModules';
import { LockStorage, WIDGET_UNLOCK_HOST } from '../storage/LockStorage';
import { SnippetWidget } from './SnippetWidget';
import { WIDGETS } from './widgetConfig';
import type { SnippetType } from '../types';

const WIDGET_SNIPPETS_KEY = 'widget_snippets_v1';

function loadSnippets() {
  try {
    const storage = new MMKV({ id: 'widget_cache_db' });
    const raw = storage.getString(WIDGET_SNIPPETS_KEY);
    return parseSnippetArray(raw);
  } catch {
    return [];
  }
}

async function refreshWidget() {
  const snippets = loadSnippets();
  await Promise.all(
    WIDGETS.map(w =>
      requestWidgetUpdate({
        widgetName: w.name,
        renderWidget: info => SnippetWidget({ snippets, variant: w.variant, width: info.width, height: info.height }),
      }),
    ),
  );
}

registerWidgetTaskHandler(async (event) => {
  if (event.widgetAction === 'WIDGET_CLICK' && event.clickAction === 'COPY_SNIPPET') {
    const tap = event.clickActionData as {
      snippetId?: string;
      // Widgets drawn by older versions also carry the snippet itself.
      type?: SnippetType;
      title?: string;
      content?: string;
      imageUri?: string;
      shareApps?: string[];
    } | undefined;
    if (!tap?.snippetId) return;

    if (LockStorage.isLockedForWidget()) {
      // Hand the tap to the app, which asks for the unlock first.
      const nonce = LockStorage.createWidgetNonce();
      LaunchActivity.openApp(
        `com.clipboardsnippetboard.app://${WIDGET_UNLOCK_HOST}?id=${encodeURIComponent(tap.snippetId)}&n=${nonce}`,
      );
      return;
    }

    const data = loadSnippets().find(s => s.id === tap.snippetId) ?? tap;
    const type = data.type ?? 'text';

    // "Both" snippets and snippets with quick-share apps open the popup.
    if (needsCopyChoice(data)) {
      openCopyChoice(data);
    } else if (type === 'text') {
      if (data.content) {
        await copyTextToClipboard(data.content);
        AndroidToast.show(i18n.t('widget.copied'));
      }
    } else if (type === 'image') {
      if (data.imageUri) {
        try {
          const b64 = await FileSystem.readAsStringAsync(data.imageUri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          await Clipboard.setImageAsync(b64);
          AndroidToast.show(i18n.t('widget.imageCopied'));
        } catch {
          AndroidToast.show(i18n.t('widget.imageCopyFailed'));
        }
      }
    }
    return;
  }

  if (
    event.widgetAction === 'WIDGET_ADDED' ||
    event.widgetAction === 'WIDGET_UPDATE' ||
    event.widgetAction === 'WIDGET_RESIZED'
  ) {
    await refreshWidget();
  }
});
