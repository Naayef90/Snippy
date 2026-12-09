import React from 'react';
import { Appearance } from 'react-native';
import { FlexWidget, ListWidget, SvgWidget, TextWidget } from 'react-native-android-widget';
import i18n from '../i18n';
import { LockStorage } from '../storage/LockStorage';
import type { Snippet } from '../types';
import type { WidgetVariant } from './widgetConfig';

type Hex = `#${string}`;

interface WidgetColors {
  surface: Hex;
  item: Hex;
  onSurface: Hex;
  onSurfaceVariant: Hex;
  primary: Hex;
  tonal: Hex;
  onTonal: Hex;
}

// Material 3 baseline scheme (seed #6750A4) — mirrors src/utils/theme.ts.
const LIGHT: WidgetColors = {
  surface: '#F3EDF7',          // surfaceContainer
  item: '#FEF7FF',             // surface
  onSurface: '#1D1B20',
  onSurfaceVariant: '#49454F',
  primary: '#6750A4',
  tonal: '#E8DEF8',            // secondaryContainer
  onTonal: '#1D192B',
};

const DARK: WidgetColors = {
  surface: '#211F26',
  item: '#2B2930',             // surfaceContainerHigh
  onSurface: '#E6E0E9',
  onSurfaceVariant: '#CAC4D0',
  primary: '#D0BCFF',
  tonal: '#4A4458',
  onTonal: '#E8DEF8',
};

/** Picks the scheme when the widget is drawn (widgets can't react live). */
function widgetColors(): WidgetColors {
  return Appearance.getColorScheme() === 'dark' ? DARK : LIGHT;
}

// Material Symbols paths (24×24).
const ICON = {
  copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  pin: 'M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z',
  open: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
  clipboard: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 16H5V5h2v3h10V5h2v14z',
};

function Icon({ path, color, size }: { path: string; color: Hex; size: number }) {
  return (
    <SvgWidget
      svg={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${color}" d="${path}"/></svg>`}
      style={{ width: size, height: size }}
    />
  );
}

/** Pinned first, then newest — same order as the app. */
function ordered(snippets: Snippet[]): Snippet[] {
  return snippets.slice().sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return b.dateCreated - a.dateCreated;
  });
}

/** Only the id: the task handler looks the snippet up, so content never sits in the widget's tap intent. */
function clickData(snippet: Snippet) {
  return { snippetId: snippet.id };
}

function subtitle(snippet: Snippet): string {
  return (snippet.type ?? 'text') === 'image' ? i18n.t('widget.image') : snippet.content;
}

function SnippetRow({ snippet, c, dense, compact, rowHeight }: {
  snippet: Snippet;
  c: WidgetColors;
  dense?: boolean;
  compact?: boolean;
  /** Fixed row height (dp). The copy button shrinks to fit inside it. */
  rowHeight?: number;
}) {
  const type = snippet.type ?? 'text';
  // App lock on: titles only.
  const hideContent = LockStorage.isEnabled();
  const copySize = Math.min(compact ? 28 : 32, rowHeight !== undefined ? rowHeight - 6 : Infinity);
  return (
    <FlexWidget
      clickAction="COPY_SNIPPET"
      clickActionData={clickData(snippet)}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        width: 'match_parent',
        backgroundColor: c.item,
        borderRadius: 16,
        paddingLeft: compact ? 10 : 12,
        paddingRight: compact ? 6 : 12,
        ...(rowHeight !== undefined ? { height: rowHeight } : { paddingVertical: dense ? 6 : 10 }),
      }}
    >
      <FlexWidget
        style={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: snippet.color as Hex,
          marginRight: compact ? 8 : 12,
        }}
      />
      <FlexWidget style={{ flex: 1, flexDirection: 'column', justifyContent: 'center' }}>
        <FlexWidget style={{ flexDirection: 'row', alignItems: 'center' }}>
          {/* Pin sits before the title: widget text can't shrink, so a trailing pin gets clipped. */}
          {snippet.pinned ? (
            <FlexWidget style={{ marginRight: 4 }}>
              <Icon path={ICON.pin} color={c.primary} size={12} />
            </FlexWidget>
          ) : null}
          <TextWidget
            text={snippet.title}
            maxLines={1}
            truncate="END"
            style={{ fontSize: 14, fontWeight: '500', color: c.onSurface }}
          />
        </FlexWidget>
        {!dense && !hideContent && (
          <TextWidget
            text={subtitle(snippet)}
            maxLines={1}
            truncate="END"
            style={{ fontSize: 12, color: c.onSurfaceVariant }}
          />
        )}
      </FlexWidget>
      {type !== 'text' && !compact && !hideContent && (
        <FlexWidget style={{ marginLeft: 8 }}>
          <Icon path={ICON.image} color={c.onSurfaceVariant} size={16} />
        </FlexWidget>
      )}
      <FlexWidget
        style={{
          marginLeft: compact ? 4 : 8,
          width: copySize,
          height: copySize,
          borderRadius: copySize / 2,
          backgroundColor: c.tonal,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon path={ICON.copy} color={c.onTonal} size={compact ? 14 : 16} />
      </FlexWidget>
    </FlexWidget>
  );
}

function Header({ c, compact }: { c: WidgetColors; compact?: boolean }) {
  return (
    <FlexWidget
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        width: 'match_parent',
        paddingLeft: compact ? 12 : 16,
        paddingRight: compact ? 4 : 8,
        paddingTop: compact ? 6 : 12,
        paddingBottom: compact ? 4 : 8,
      }}
    >
      <Icon path={ICON.clipboard} color={c.primary} size={compact ? 16 : 18} />
      <FlexWidget style={{ flex: 1, marginLeft: compact ? 6 : 8 }}>
        <TextWidget
          text="Snippy"
          maxLines={1}
          truncate="END"
          style={{ fontSize: compact ? 14 : 16, fontWeight: '500', color: c.onSurface }}
        />
      </FlexWidget>
      <FlexWidget
        clickAction="OPEN_APP"
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon path={ICON.open} color={c.onSurfaceVariant} size={18} />
      </FlexWidget>
    </FlexWidget>
  );
}

function Empty({ c, compact }: { c: WidgetColors; compact?: boolean }) {
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        flex: 1,
        width: 'match_parent',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
      }}
    >
      <TextWidget
        text={compact ? i18n.t('widget.emptyCompact') : i18n.t('widget.empty')}
        maxLines={2}
        style={{ fontSize: 12, color: c.onSurfaceVariant, textAlign: 'center' }}
      />
    </FlexWidget>
  );
}

interface SnippetWidgetProps {
  snippets: Snippet[];
  variant?: WidgetVariant;
  /** Actual widget width in dp (from WidgetInfo); narrow widgets get a compact layout. */
  width?: number;
  /** Actual widget height in dp (from WidgetInfo); one-row-tall widgets drop the header. */
  height?: number;
}

/** Below this width (dp) rows drop the subtitle and spacing tightens. */
const COMPACT_WIDTH = 230;
/** Below this height (dp) a header doesn't fit, whatever size the widget was added at. */
const STRIP_HEIGHT = 100;

/** Strip list: space above the first row, gap between rows, and room kept free below
 *  the second row. The bottom room also absorbs launchers (Honor) that report up to
 *  ~10dp more height than they give, so two rows still show in full there. */
const STRIP_TOP = 6;
const STRIP_GAP = 4;
const STRIP_BOTTOM = 10;
const STRIP_ROW_MIN = 28;
const STRIP_ROW_MAX = 40;

/** Row height that fits two whole rows in a strip of this height. */
function stripRowHeight(height: number | undefined): number {
  if (height === undefined) return STRIP_ROW_MIN;
  const fit = Math.floor((height - STRIP_TOP - STRIP_GAP - STRIP_BOTTOM) / 2);
  return Math.max(STRIP_ROW_MIN, Math.min(STRIP_ROW_MAX, fit));
}

/** Open-app button for header-less widgets: sits at the end of the strip. */
function OpenButton({ c, compact }: { c: WidgetColors; compact?: boolean }) {
  const size = compact ? 28 : 32;
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        marginLeft: compact ? 4 : 6,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon path={ICON.open} color={c.onSurfaceVariant} size={compact ? 16 : 18} />
    </FlexWidget>
  );
}

export function SnippetWidget({ snippets, variant = 'list', width, height }: SnippetWidgetProps) {
  const c = widgetColors();
  const compact = width !== undefined && width < COMPACT_WIDTH;
  const list = ordered(snippets);
  // Layout follows the real size, so a resized widget still fits: short → strip, tall → header + list.
  const strip = height !== undefined ? height < STRIP_HEIGHT : variant === 'strip';
  const showHeader = !strip;

  // No surface here: rn_widget.xml's root draws it (widget_background), so it
  // fits the real widget even when the launcher over-reports the height.
  const root = {
    flexDirection: 'column' as const,
    width: 'match_parent' as const,
    height: 'match_parent' as const,
  };

  if (strip) {
    const rowHeight = stripRowHeight(height);
    // One row tall: scrollable list with the open-app button at the end.
    return (
      <FlexWidget
        style={{
          ...root,
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: compact ? 6 : 8,
          paddingRight: compact ? 4 : 6,
          // A list spaces its own rows (STRIP_TOP) and runs to the bottom edge.
          paddingVertical: list.length > 1 ? 0 : 6,
        }}
      >
        {list.length === 0 ? (
          <Empty c={c} compact />
        ) : list.length === 1 ? (
          // A lone row in a ListWidget sticks to the top; center it instead.
          <FlexWidget style={{ flex: 1, height: 'match_parent', justifyContent: 'center' }}>
            <SnippetRow snippet={list[0]} c={c} dense compact={compact} />
          </FlexWidget>
        ) : (
          // Rows sized so two fit whole; the list runs to the panel's bottom edge,
          // so a third row slides under the rounded corner instead of a hard cut.
          <FlexWidget style={{ flex: 1, height: 'match_parent' }}>
            <ListWidget style={{ width: 'match_parent', height: 'match_parent' }}>
              {list.map((s, i) => (
                <FlexWidget key={s.id} style={{ width: 'match_parent', paddingTop: i === 0 ? STRIP_TOP : STRIP_GAP }}>
                  <SnippetRow snippet={s} c={c} dense compact={compact} rowHeight={rowHeight} />
                </FlexWidget>
              ))}
            </ListWidget>
          </FlexWidget>
        )}
        <OpenButton c={c} compact={compact} />
      </FlexWidget>
    );
  }

  return (
    <FlexWidget style={{ ...root, paddingBottom: 8 }}>
      {showHeader && <Header c={c} compact={compact} />}
      {list.length === 0 ? (
        <Empty c={c} compact={!showHeader} />
      ) : (
        <FlexWidget
          style={{
            flex: 1,
            width: 'match_parent',
            paddingHorizontal: compact ? 6 : 8,
            paddingTop: showHeader ? 0 : compact ? 6 : 8,
          }}
        >
          <ListWidget style={{ width: 'match_parent', height: 'match_parent' }}>
            {list.map((s, i) => (
              <FlexWidget
                key={s.id}
                style={{ width: 'match_parent', paddingTop: i === 0 ? 0 : 4 }}
              >
                <SnippetRow snippet={s} c={c} dense={!showHeader || compact} compact={compact} />
              </FlexWidget>
            ))}
          </ListWidget>
        </FlexWidget>
      )}
    </FlexWidget>
  );
}
