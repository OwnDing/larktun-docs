import {CHANGELOG_2026} from './2026';
import {PLATFORMS, PLATFORM_MAP} from './platforms';
import type {ChangelogEntry, PlatformId, PlatformMeta} from './types';

export {CHANGE_CATEGORIES, PLATFORMS, PLATFORM_GROUPS, PLATFORM_MAP} from './platforms';
export type {
  ChangeCategory,
  ChangeItem,
  ChangelogChanges,
  ChangelogEntry,
  ChangelogLink,
  LocalizedText,
  PlatformGroupId,
  PlatformId,
  PlatformMeta,
  ReleaseChannel,
  ReleaseStatus,
} from './types';

const RAW_ENTRIES: ChangelogEntry[] = [...CHANGELOG_2026];

/**
 * Entries sorted newest-first:
 * 1. Entries with dates are sorted descending by YYYY-MM-DD.
 * 2. Entries without dates (or sharing the same date) preserve authored order.
 */
export const CHANGELOG_ENTRIES: ChangelogEntry[] = RAW_ENTRIES.map(
  (entry, index) => ({entry, index}),
)
  .sort((a, b) => {
    if (a.entry.date && b.entry.date && a.entry.date !== b.entry.date) {
      return b.entry.date.localeCompare(a.entry.date);
    }
    return a.index - b.index;
  })
  .map((item) => item.entry);

export type PlatformLatestSummary = {
  platform: PlatformMeta;
  latest: ChangelogEntry | null;
  entryCount: number;
};

/**
 * Automatically computes each platform's latest release entry (preferring released over upcoming).
 */
export const PLATFORM_LATEST_SUMMARIES: PlatformLatestSummary[] = PLATFORMS.map(
  (platform) => {
    const matching = CHANGELOG_ENTRIES.filter((entry) =>
      entry.platforms.includes(platform.id),
    );
    const latestReleased =
      matching.find((entry) => entry.status === 'released') ?? null;
    const latest = latestReleased ?? matching[0] ?? null;

    return {
      platform,
      latest,
      entryCount: matching.length,
    };
  },
);

export function isValidPlatformId(value: string | null): value is PlatformId {
  if (!value) {
    return false;
  }
  return Object.prototype.hasOwnProperty.call(PLATFORM_MAP, value);
}

export function formatVersion(version: string): string {
  return version.startsWith('v') || version.startsWith('V')
    ? version
    : `v${version}`;
}
