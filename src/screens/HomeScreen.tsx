import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Snippet, SnippetFormData } from '../types';
import { useSnippets } from '../context/SnippetContext';
import { useTheme } from '../context/ThemeContext';
import { purchaseErrorMessage, purchaseOutcomeMessage, useInAppBilling } from '../hooks/useInAppBilling';
import { useClipboardManager } from '../hooks/useClipboardManager';
import { useSnackbar } from '../hooks/useSnackbar';
import { SnippetGrid } from '../components/features/SnippetGrid';
import { SnippetFormModal } from '../components/features/SnippetFormModal';
import { CopyChoiceModal } from '../components/features/CopyChoiceModal';
import { BannerAdContainer } from '../components/features/BannerAdContainer';
import { SnackbarHost } from '../components/common/SnackbarHost';
import AdScheduler from '../services/AdScheduler';
import { recordSuccessfulCopy } from '../services/RatingPrompt';
import { SettingsScreen } from './SettingsScreen';
import { Shape, Spacing, Typography } from '../utils/theme';
import { Icon } from '../components/common/Icon';
import { IconButton } from '../components/common/IconButton';
import { readImageAsBase64 } from '../utils/imageStorage';
import { AndroidToast, LaunchActivity, copyTextToClipboard, needsCopyChoice, openCopyChoice } from '../utils/nativeModules';
import { getSaveSound } from '../storage/appSettings';
import { useLock } from '../context/LockContext';

export function HomeScreen() {
  const { colors, isDark } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { snippets, isLoading, addSnippet, updateSnippet, deleteSnippet, togglePin } = useSnippets();
  const { isAdsRemoved, removeAdsPrice, purchaseAdsRemoval } = useInAppBilling();
  const { copyToClipboard } = useClipboardManager();
  const { current: snackbar, showSnackbar, dismissSnackbar } = useSnackbar();
  const { locked, pauseLock, pendingWidgetSnippetId, clearPendingWidgetSnippet } = useLock();

  const [formVisible,       setFormVisible]       = useState(false);
  const [settingsVisible,   setSettingsVisible]   = useState(false);
  const [editTarget,        setEditTarget]        = useState<Snippet | null>(null);
  const editTargetRef = useRef<Snippet | null>(null);
  const [search,            setSearch]            = useState('');
  const [copyTarget,        setCopyTarget]        = useState<Snippet | null>(null);

  const filtered = search.trim()
    ? snippets.filter(
        s =>
          s.title.toLowerCase().includes(search.toLowerCase()) ||
          s.content.toLowerCase().includes(search.toLowerCase()) ||
          s.category.toLowerCase().includes(search.toLowerCase()),
      )
    : snippets;

  const copyImageByUri = useCallback(async (snippet: Snippet) => {
    if (!snippet.imageUri) return;
    try {
      const b64 = await readImageAsBase64(snippet.imageUri);
      await Clipboard.setImageAsync(b64);
      recordSuccessfulCopy(pauseLock);
      await showSnackbar(t('home.imageCopied', { title: snippet.title }), 'success');
    } catch {
      await showSnackbar(t('home.imageCopyFailed'), 'error');
    }
  }, [showSnackbar, t, pauseLock]);

  const handleCopy = useCallback(async (snippet: Snippet) => {
    const type = snippet.type ?? 'text';

    if (type === 'both') {
      setCopyTarget(snippet);
      return;
    }

    if (type === 'image' && snippet.imageUri) {
      await copyImageByUri(snippet);
      return;
    }

    const result = await copyToClipboard(snippet.content);
    if (result.success) recordSuccessfulCopy(pauseLock);
    await showSnackbar(
      result.success ? t('home.copied', { title: snippet.title }) : result.error ?? t('home.copyFailed'),
      result.success ? 'success' : 'error',
    );
  }, [copyToClipboard, copyImageByUri, showSnackbar, t, pauseLock]);

  const handleCopyText = useCallback(async () => {
    if (!copyTarget) return;
    const result = await copyToClipboard(copyTarget.content);
    if (result.success) recordSuccessfulCopy(pauseLock);
    await showSnackbar(
      result.success ? t('home.textCopied', { title: copyTarget.title }) : result.error ?? t('home.copyFailed'),
      result.success ? 'success' : 'error',
    );
  }, [copyTarget, copyToClipboard, showSnackbar, t, pauseLock]);

  const handleCopyImage = useCallback(async () => {
    if (!copyTarget) return;
    await copyImageByUri(copyTarget);
  }, [copyTarget, copyImageByUri]);

  const handleShare = useCallback(() => {
    if (!copyTarget) return;
    pauseLock();
    LaunchActivity.shareSnippet({
      content:  copyTarget.content,
      imageUri: copyTarget.imageUri ?? '',
      chooserTitle: t('nativeCopyChoice.shareVia'),
    });
  }, [copyTarget, t, pauseLock]);

  const handlePin = useCallback((snippet: Snippet) => {
    togglePin(snippet.id);
  }, [togglePin]);

  const handleDelete = useCallback((snippet: Snippet) => {
    Alert.alert(t('home.deleteTitle'), t('home.deleteMessage', { title: snippet.title }), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'), style: 'destructive',
        onPress: async () => {
          deleteSnippet(snippet.id);
          await showSnackbar(t('home.deleted'), 'info');
        },
      },
    ]);
  }, [deleteSnippet, showSnackbar, t]);

  const handleEdit = useCallback((snippet: Snippet) => {
    editTargetRef.current = snippet;
    setEditTarget(snippet);
    setFormVisible(true);
  }, []);

  const handleFormSubmit = useCallback(async (form: SnippetFormData) => {
    setFormVisible(false);
    const target = editTargetRef.current;
    if (target) {
      editTargetRef.current = null;
      updateSnippet(target.id, form);
      await showSnackbar(t('home.updated'), 'success');
    } else {
      await addSnippet(form);
      if (getSaveSound()) LaunchActivity.playSaveSound();
      await showSnackbar(t('home.created'), 'success');
    }
    AdScheduler.getInstance().onWriteCommit();
  }, [addSnippet, updateSnippet, showSnackbar, t]);

  const handleRemoveAds = useCallback(() => {
    Alert.alert(
      t('home.removeAdsTitle'),
      removeAdsPrice
        ? t('home.removeAdsMessageWithPrice', { price: removeAdsPrice })
        : t('home.removeAdsMessage'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.continue'),
          onPress: async () => {
            pauseLock();
            try {
              const { text, kind } = purchaseOutcomeMessage(await purchaseAdsRemoval());
              await showSnackbar(text, kind);
            } catch (err) {
              await showSnackbar(purchaseErrorMessage(err), 'error');
            }
          },
        },
      ],
    );
  }, [purchaseAdsRemoval, removeAdsPrice, showSnackbar, t, pauseLock]);

  // A widget tap while locked opens Snippy; once unlocked, finish what the tap
  // asked for, then step out of the way.
  useEffect(() => {
    if (locked || !pendingWidgetSnippetId || isLoading) return;
    const snippet = snippets.find(s => s.id === pendingWidgetSnippetId);
    clearPendingWidgetSnippet();
    if (!snippet) return;
    const type = snippet.type ?? 'text';
    if (needsCopyChoice(snippet)) {
      // Same popup the widget shows, over the home screen.
      LaunchActivity.moveToBack();
      openCopyChoice(snippet);
      return;
    }
    void (async () => {
      try {
        if (type === 'image' && snippet.imageUri) {
          await Clipboard.setImageAsync(await readImageAsBase64(snippet.imageUri));
          AndroidToast.show(t('widget.imageCopied'));
        } else {
          await copyTextToClipboard(snippet.content);
          AndroidToast.show(t('widget.copied'));
        }
        LaunchActivity.moveToBack();
      } catch {
        await showSnackbar(t('home.copyFailed'), 'error');
      }
    })();
  }, [locked, pendingWidgetSnippetId, isLoading, snippets, clearPendingWidgetSnippet, showSnackbar, t]);

  // Safe top padding — under Android 15 edge-to-edge the window draws behind the
  // status bar, so use the largest reliable inset to keep content clear of it.
  const topPad = Math.max(insets.top, StatusBar.currentHeight ?? 0, 24);

  const fabBottom = 74 + insets.bottom;

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Manual top inset — replaces SafeAreaView which misbehaves on Android */}
      <View style={{ height: topPad }} />

      {/* ── Top app bar (M3 small) ──────────────────────────────────── */}
      <View style={styles.appBar}>
        <View style={styles.appBarTitles}>
          <Text style={[Typography.titleLarge, { color: colors.onSurface }]}>Snippy</Text>
          <Text style={[Typography.labelMedium, { color: colors.onSurfaceVariant }]}>
            {t('home.snippetCount', { count: snippets.length })}
          </Text>
        </View>
        {!isAdsRemoved && (
          <IconButton
            icon="workspace-premium"
            onPress={handleRemoveAds}
            accessibilityLabel={t('home.removeAdsA11y')}
          />
        )}
        <IconButton
          icon="settings"
          onPress={() => setSettingsVisible(true)}
          accessibilityLabel={t('common.settings')}
        />
      </View>

      {/* ── Search bar (M3) ─────────────────────────────────────────── */}
      <View style={[styles.searchBar, { backgroundColor: colors.surfaceContainerHigh }]}>
        <Icon name="search" color={colors.onSurfaceVariant} />
        <TextInput
          style={[styles.searchInput, Typography.bodyLarge, { color: colors.onSurface }]}
          placeholder={t('home.searchPlaceholder')}
          placeholderTextColor={colors.onSurfaceVariant}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          cursorColor={colors.primary}
          selectionColor={`${colors.primary}50`}
        />
        {search.length > 0 && (
          <IconButton
            icon="close"
            onPress={() => setSearch('')}
            accessibilityLabel={t('home.clearSearch')}
            style={styles.searchClear}
          />
        )}
      </View>

      {/* ── Snippet list ────────────────────────────────────────────── */}
      <View style={styles.list}>
        <SnippetGrid
          snippets={filtered}
          isLoading={isLoading}
          onCopy={handleCopy}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPin={handlePin}
          ListFooterComponent={<View style={{ height: 88 }} />}
        />
      </View>

      {/* ── Bottom Banner Ad ────────────────────────────────────────── */}
      <View style={[styles.bottomBanner, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 4 }]}>
        <BannerAdContainer />
      </View>

      {/* ── FAB (M3, primary container) ─────────────────────────────── */}
      <Pressable
        onPress={() => { editTargetRef.current = null; setEditTarget(null); setFormVisible(true); }}
        android_ripple={{ color: `${colors.onPrimaryContainer}1A` }}
        style={[styles.fab, { backgroundColor: colors.primaryContainer, bottom: fabBottom }]}
        accessibilityLabel={t('home.addSnippet')}
        accessibilityRole="button"
      >
        <Icon name="add" color={colors.onPrimaryContainer} />
      </Pressable>

      {/* ── Overlays ────────────────────────────────────────────────── */}
      <SnippetFormModal
        visible={formVisible}
        editTarget={editTarget}
        onSubmit={handleFormSubmit}
        onCancel={() => setFormVisible(false)}
      />
      <CopyChoiceModal
        visible={copyTarget !== null}
        title={copyTarget?.title ?? ''}
        onCopyText={handleCopyText}
        onCopyImage={handleCopyImage}
        onShare={handleShare}
        onDismiss={() => setCopyTarget(null)}
      />
      <SettingsScreen
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
      <SnackbarHost
        current={snackbar}
        onDismiss={dismissSnackbar}
        bottomOffset={(isAdsRemoved ? 80 : 134) + insets.bottom}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  appBar: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.xs,
    gap: Spacing.xs,
  },
  appBarTitles: { flex: 1 },

  searchBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm,
    borderRadius: Shape.full,
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.xs,
    gap: Spacing.lg,
  },
  searchInput: { flex: 1, padding: 0, margin: 0 },
  searchClear: { marginRight: Spacing.xs },

  list: { flex: 1 },

  bottomBanner: {
    alignItems: 'center',
    paddingTop: 4,
  },

  fab: {
    position: 'absolute',
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: Shape.large,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    overflow: 'hidden',
  },
});
