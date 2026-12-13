import type {CSSProperties, ReactNode} from 'react';
import {useEffect, useMemo, useState} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PlatformIcon from '@site/src/components/Changelog/PlatformIcon';
import {
  CHANGE_CATEGORIES,
  CHANGELOG_ENTRIES,
  PLATFORM_LATEST_SUMMARIES,
  PLATFORM_MAP,
  PLATFORMS,
  formatVersion,
  isValidPlatformId,
  type ChangeCategory,
  type ChangelogEntry,
  type LocalizedText,
  type PlatformId,
} from '@site/src/data/changelog';

import styles from './changelog.module.css';

type FilterPlatform = 'all' | PlatformId;
type FilterCategory = 'all' | ChangeCategory;

const VALID_CATEGORIES = new Set<string>(CHANGE_CATEGORIES.map((item) => item.id));

function isValidCategory(value: string | null): value is ChangeCategory {
  return Boolean(value && VALID_CATEGORIES.has(value));
}

function getEntryCategories(entry: ChangelogEntry): ChangeCategory[] {
  return CHANGE_CATEGORIES.map((item) => item.id).filter((category) => {
    const list = entry.changes[category];
    return Boolean(list && list.length > 0);
  });
}

function entryMatchesQuery(
  entry: ChangelogEntry,
  normalizedQuery: string,
  pick: (item: LocalizedText) => string,
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const haystacks: string[] = [
    entry.id,
    entry.version,
    formatVersion(entry.version),
    entry.date ?? '',
    pick(entry.title),
    entry.summary ? pick(entry.summary) : '',
    entry.statusNote ? pick(entry.statusNote) : '',
    ...entry.platforms.flatMap((id) => {
      const meta = PLATFORM_MAP[id];
      return [id, meta.name.zh, meta.name.en, meta.shortName.zh, meta.shortName.en];
    }),
  ];

  for (const category of getEntryCategories(entry)) {
    const items = entry.changes[category] ?? [];
    for (const item of items) {
      haystacks.push(item.text.zh, item.text.en);
    }
  }

  return haystacks.some((part) => part.toLowerCase().includes(normalizedQuery));
}

export default function ChangelogPage(): ReactNode {
  const {
    i18n: {currentLocale},
  } = useDocusaurusContext();
  const isEn = currentLocale === 'en';
  const pick = (item: LocalizedText): string => (isEn ? item.en : item.zh);

  const [selectedPlatform, setSelectedPlatform] = useState<FilterPlatform>('all');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [urlHydrated, setUrlHydrated] = useState(false);

  // Hydrate initial filter state from URL query params (?platform=ios&type=added&q=...)
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const platformParam = params.get('platform');
    const typeParam = params.get('type');
    const queryParam = params.get('q');

    if (isValidPlatformId(platformParam)) {
      setSelectedPlatform(platformParam);
    }
    if (isValidCategory(typeParam)) {
      setSelectedCategory(typeParam);
    }
    if (queryParam) {
      setQuery(queryParam);
    }
    setUrlHydrated(true);
  }, []);

  // Keep URL query parameters synchronized for shareable links & client deep links
  useEffect(() => {
    if (!urlHydrated || typeof window === 'undefined') {
      return;
    }

    const url = new URL(window.location.href);
    if (selectedPlatform === 'all') {
      url.searchParams.delete('platform');
    } else {
      url.searchParams.set('platform', selectedPlatform);
    }

    if (selectedCategory === 'all') {
      url.searchParams.delete('type');
    } else {
      url.searchParams.set('type', selectedCategory);
    }

    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      url.searchParams.delete('q');
    } else {
      url.searchParams.set('q', trimmedQuery);
    }

    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [selectedPlatform, selectedCategory, query, urlHydrated]);

  const platformCounts = useMemo(() => {
    const counts: Record<PlatformId, number> = {
      windows: 0,
      macos: 0,
      linux: 0,
      docker: 0,
      openwrt: 0,
      ios: 0,
      android: 0,
      harmonyos: 0,
    };
    for (const entry of CHANGELOG_ENTRIES) {
      for (const platform of entry.platforms) {
        counts[platform] += 1;
      }
    }
    return counts;
  }, []);

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return CHANGELOG_ENTRIES.filter((entry) => {
      if (
        selectedPlatform !== 'all' &&
        !entry.platforms.includes(selectedPlatform)
      ) {
        return false;
      }
      if (selectedCategory !== 'all') {
        const list = entry.changes[selectedCategory];
        if (!list || list.length === 0) {
          return false;
        }
      }
      return entryMatchesQuery(entry, normalizedQuery, pick);
    });
  }, [selectedPlatform, selectedCategory, query, isEn]);

  const hasActiveFilter =
    selectedPlatform !== 'all' ||
    selectedCategory !== 'all' ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSelectedPlatform('all');
    setSelectedCategory('all');
    setQuery('');
  };

  const handleSelectPlatformFromMatrix = (platformId: PlatformId) => {
    setSelectedPlatform((prev) => (prev === platformId ? 'all' : platformId));
    const timelineEl = document.getElementById('changelog-timeline');
    if (timelineEl) {
      timelineEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleCopyAnchor = async (entryId: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    const shareUrl = `${window.location.origin}${window.location.pathname}#${entryId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      window.location.hash = entryId;
    }
    setCopiedId(entryId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entryId ? null : prev));
    }, 1800);
  };

  const pageTitle = isEn ? 'Changelog' : '程序更新记录';
  const pageDescription = isEn
    ? 'Larktun client release notes and version history across Windows, macOS, Linux, Docker, OpenWrt, iOS, Android (including Android TV), and HarmonyOS.'
    : '云雀通 Larktun 各平台客户端版本更新记录，覆盖 Windows、macOS、Linux、Docker、OpenWrt、iOS、Android（含 Android TV）与鸿蒙 HarmonyOS。';
  const pageKeywords = isEn
    ? 'Larktun changelog,Larktun release notes,Windows,macOS,Linux,Docker,OpenWrt,iOS,Android,Android TV,HarmonyOS'
    : '云雀通更新记录,Larktun 更新日志,版本说明,Windows,macOS,Linux,Docker,OpenWrt,iOS,Android,Android TV,鸿蒙,HarmonyOS';

  const desktopLatest = PLATFORM_LATEST_SUMMARIES.find(
    (item) => item.platform.id === 'windows',
  )?.latest;
  const iosLatest = PLATFORM_LATEST_SUMMARIES.find(
    (item) => item.platform.id === 'ios',
  )?.latest;
  const androidLatest = PLATFORM_LATEST_SUMMARIES.find(
    (item) => item.platform.id === 'android',
  )?.latest;
  const harmonyLatest = PLATFORM_LATEST_SUMMARIES.find(
    (item) => item.platform.id === 'harmonyos',
  )?.latest;

  const selectedPlatformMeta =
    selectedPlatform !== 'all' ? PLATFORM_MAP[selectedPlatform] : null;
  const latestEntryIds = useMemo(
    () =>
      new Set(
        PLATFORM_LATEST_SUMMARIES.map((item) => item.latest?.id).filter(
          (id): id is string => Boolean(id),
        ),
      ),
    [],
  );

  return (
    <Layout title={pageTitle} description={pageDescription}>
      <Head>
        <meta name="keywords" content={pageKeywords} />
      </Head>

      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.sectionInner}>
            <div className={styles.heroLayout}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>
                  {isEn ? 'Release Notes' : '版本演进 · Changelog'}
                </p>
                <Heading as="h1" className={styles.heroTitle}>
                  {isEn ? 'Program Changelog' : '程序更新记录'}
                </Heading>
                <p className={styles.heroLead}>
                  {isEn
                    ? 'Track version releases, new capabilities, and documentation links across Windows, macOS, Linux, Docker, OpenWrt, iOS, Android (including Android TV), and HarmonyOS.'
                    : '集中记录云雀通各平台客户端的版本发布、功能增强与问题修复，涵盖 Windows、macOS、Linux、Docker、OpenWrt、iOS、Android（含 Android TV）及鸿蒙客户端。'}
                </p>
                <div className={styles.heroActions}>
                  <a
                    className={clsx('button button--primary', styles.primaryAction)}
                    href="https://larktun.com/download"
                    target="_blank"
                    rel="noopener noreferrer">
                    {isEn ? 'Download Center' : '前往下载中心'}
                  </a>
                  <Link
                    className={clsx('button', styles.secondaryAction)}
                    to="/docs/getting-started/quick-start">
                    {isEn ? 'Quick Start Docs' : '查看快速开始文档'}
                  </Link>
                </div>
              </div>

              <div className={styles.heroSummaryCard} aria-label={isEn ? 'Current highlights' : '当前版本速览'}>
                <div className={styles.heroSummaryHeader}>
                  <span>{isEn ? 'Current Highlights' : '当前版本速览'}</span>
                  <span className={styles.heroSummaryBadge}>
                    {isEn ? `${PLATFORMS.length} Platforms` : `覆盖 ${PLATFORMS.length} 个平台`}
                  </span>
                </div>
                <ul className={styles.heroHighlights}>
                  {desktopLatest && (
                    <li>
                      <div>
                        <strong>Windows / macOS / Linux</strong>
                        <span>{pick(desktopLatest.title)}</span>
                      </div>
                      <span className={styles.versionPill}>
                        {formatVersion(desktopLatest.version)}
                      </span>
                    </li>
                  )}
                  {iosLatest && (
                    <li>
                      <div>
                        <strong>iOS</strong>
                        <span>{pick(iosLatest.title)}</span>
                      </div>
                      <span className={styles.versionPill}>
                        {formatVersion(iosLatest.version)}
                      </span>
                    </li>
                  )}
                  {androidLatest && (
                    <li>
                      <div>
                        <strong>Android / TV</strong>
                        <span>{pick(androidLatest.title)}</span>
                      </div>
                      <span className={styles.versionPill}>
                        {formatVersion(androidLatest.version)}
                      </span>
                    </li>
                  )}
                  {harmonyLatest && (
                    <li>
                      <div>
                        <strong>{isEn ? 'HarmonyOS' : '鸿蒙 HarmonyOS'}</strong>
                        <span>
                          {harmonyLatest.statusNote
                            ? pick(harmonyLatest.statusNote)
                            : pick(harmonyLatest.title)}
                        </span>
                      </div>
                      <span className={clsx(styles.versionPill, styles.versionPillUpcoming)}>
                        {formatVersion(harmonyLatest.version)}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.matrixSection} aria-labelledby="platform-matrix-heading">
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.sectionEyebrow}>
                  {isEn ? 'Latest Versions by Platform' : '各端最新版本总览'}
                </p>
                <Heading as="h2" id="platform-matrix-heading" className={styles.sectionTitle}>
                  {isEn ? 'Select a platform to filter updates' : '按平台查看当前版本与更新记录'}
                </Heading>
              </div>
              <p className={styles.sectionHint}>
                {isEn
                  ? 'Windows, macOS, and Linux share a unified version number; Android and Android TV share one release.'
                  : 'Windows / macOS / Linux 共享版本号；Docker、OpenWrt 独立发版；Android 与 Android TV 为同一版本。'}
              </p>
            </div>

            <div className={styles.matrixGrid}>
              {PLATFORM_LATEST_SUMMARIES.map(({platform, latest}) => {
                const isSelected = selectedPlatform === platform.id;
                const isUpcoming = latest?.status === 'upcoming';
                const hasVersion = Boolean(latest);

                return (
                  <div
                    key={platform.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={clsx(
                      styles.platformCard,
                      isSelected && styles.platformCardActive,
                    )}
                    style={{'--platform-accent': platform.accent} as CSSProperties}
                    onClick={() => handleSelectPlatformFromMatrix(platform.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleSelectPlatformFromMatrix(platform.id);
                      }
                    }}>
                    <div className={styles.platformCardTop}>
                      <span className={styles.platformIconBox}>
                        <PlatformIcon platform={platform.id} size={18} />
                      </span>
                      <div className={styles.platformIdentity}>
                        <span className={styles.platformName}>{pick(platform.name)}</span>
                        <span className={styles.platformNote}>{pick(platform.note)}</span>
                      </div>
                    </div>

                    <div className={styles.platformVersionRow}>
                      {hasVersion && latest ? (
                        <>
                          <span
                            className={clsx(
                              styles.versionBadge,
                              isUpcoming && styles.versionBadgeUpcoming,
                            )}>
                            {formatVersion(latest.version)}
                          </span>
                          <span
                            className={clsx(
                              styles.statusTag,
                              isUpcoming ? styles.statusTagUpcoming : styles.statusTagReleased,
                            )}>
                            {isUpcoming
                              ? latest.statusNote
                                ? pick(latest.statusNote)
                                : isEn
                                  ? 'Pending Release'
                                  : '待上架'
                              : latest.date ?? (isEn ? 'Current' : '当前版本')}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className={clsx(styles.versionBadge, styles.versionBadgeEmpty)}>
                            {isEn ? 'Records Pending' : '记录待补充'}
                          </span>
                        </>
                      )}
                    </div>

                    <div className={styles.platformCardFooter}>
                      <span className={styles.platformActionHint}>
                        {isSelected
                          ? isEn
                            ? 'Filtered · Click to show all'
                            : '已筛选 · 点击取消'
                          : isEn
                            ? 'Filter timeline'
                            : '筛选此端记录'}
                      </span>
                      {platform.docLink?.to && (
                        <Link
                          className={styles.platformDocLink}
                          to={platform.docLink.to}
                          onClick={(event) => event.stopPropagation()}>
                          {pick(platform.docLink.label)} →
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="changelog-timeline"
          className={styles.timelineSection}
          aria-labelledby="timeline-heading">
          <div className={styles.sectionInner}>
            <div className={styles.filterPanel}>
              <div className={styles.filterHeader}>
                <Heading as="h2" id="timeline-heading" className={styles.filterTitle}>
                  {isEn ? 'Release History' : '更新记录时间轴'}
                </Heading>
                <div className={styles.filterMeta}>
                  <span>
                    {isEn
                      ? `Showing ${filteredEntries.length} of ${CHANGELOG_ENTRIES.length} entries`
                      : `当前显示 ${filteredEntries.length} / ${CHANGELOG_ENTRIES.length} 条记录`}
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className={styles.resetButton}
                      onClick={resetFilters}>
                      {isEn ? 'Reset filters' : '重置筛选'}
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.filterRow} role="group" aria-label={isEn ? 'Filter by platform' : '按平台筛选'}>
                <button
                  type="button"
                  className={clsx(
                    styles.filterChip,
                    selectedPlatform === 'all' && styles.filterChipActive,
                  )}
                  onClick={() => setSelectedPlatform('all')}>
                  {isEn ? 'All Platforms' : '全部平台'}
                  <span className={styles.chipCount}>{CHANGELOG_ENTRIES.length}</span>
                </button>
                {PLATFORMS.map((platform) => (
                  <button
                    key={platform.id}
                    type="button"
                    className={clsx(
                      styles.filterChip,
                      selectedPlatform === platform.id && styles.filterChipActive,
                    )}
                    onClick={() => setSelectedPlatform(platform.id)}>
                    <PlatformIcon platform={platform.id} size={14} />
                    <span>{pick(platform.shortName)}</span>
                    <span className={styles.chipCount}>{platformCounts[platform.id]}</span>
                  </button>
                ))}
              </div>

              <div className={styles.filterSecondaryRow}>
                <div
                  className={styles.categoryGroup}
                  role="group"
                  aria-label={isEn ? 'Filter by change type' : '按变更类型筛选'}>
                  <button
                    type="button"
                    className={clsx(
                      styles.categoryChip,
                      selectedCategory === 'all' && styles.categoryChipActive,
                    )}
                    onClick={() => setSelectedCategory('all')}>
                    {isEn ? 'All Types' : '全部类型'}
                  </button>
                  {CHANGE_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      className={clsx(
                        styles.categoryChip,
                        selectedCategory === category.id && styles.categoryChipActive,
                      )}
                      onClick={() => setSelectedCategory(category.id)}>
                      {pick(category.label)}
                    </button>
                  ))}
                </div>

                <div className={styles.searchBox}>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className={styles.searchInput}
                    placeholder={
                      isEn
                        ? 'Filter by version, platform, or keyword...'
                        : '搜索版本号、平台或更新关键词...'
                    }
                    aria-label={isEn ? 'Search changelog entries' : '搜索更新记录'}
                  />
                  {query && (
                    <button
                      type="button"
                      className={styles.searchClear}
                      onClick={() => setQuery('')}
                      aria-label={isEn ? 'Clear search' : '清空搜索'}>
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            {filteredEntries.length === 0 ? (
              <div className={styles.emptyState}>
                {selectedPlatformMeta &&
                platformCounts[selectedPlatformMeta.id] === 0 &&
                selectedCategory === 'all' &&
                !query.trim() ? (
                  <>
                    <span
                      className={styles.emptyIcon}
                      style={{'--platform-accent': selectedPlatformMeta.accent} as CSSProperties}>
                      <PlatformIcon platform={selectedPlatformMeta.id} size={26} />
                    </span>
                    <Heading as="h3" className={styles.emptyTitle}>
                      {isEn
                        ? `${selectedPlatformMeta.name.en} release records are being compiled`
                        : `${selectedPlatformMeta.name.zh} 更新记录整理中`}
                    </Heading>
                    <p className={styles.emptyDescription}>
                      {isEn
                        ? 'No changelog entries have been published for this platform yet. You can check its installation documentation below or view all platform updates.'
                        : '该平台的历史版本更新记录正在陆续补充。你可以先查阅对应的安装与使用文档，或切换查看全部平台的最新更新。'}
                    </p>
                    <div className={styles.emptyActions}>
                      {selectedPlatformMeta.docLink?.to && (
                        <Link
                          className={clsx('button button--primary', styles.primaryAction)}
                          to={selectedPlatformMeta.docLink.to}>
                          {pick(selectedPlatformMeta.docLink.label)}
                        </Link>
                      )}
                      <button
                        type="button"
                        className={clsx('button', styles.secondaryAction)}
                        onClick={resetFilters}>
                        {isEn ? 'View All Platforms' : '查看全部平台更新'}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Heading as="h3" className={styles.emptyTitle}>
                      {isEn ? 'No matching changelog entries' : '没有找到匹配的更新记录'}
                    </Heading>
                    <p className={styles.emptyDescription}>
                      {isEn
                        ? 'Try clearing the keyword or switching platform and change-type filters.'
                        : '可以尝试清空搜索关键词，或切换平台与变更类型筛选条件。'}
                    </p>
                    <div className={styles.emptyActions}>
                      <button
                        type="button"
                        className={clsx('button button--primary', styles.primaryAction)}
                        onClick={resetFilters}>
                        {isEn ? 'Reset All Filters' : '重置全部筛选'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <ol className={styles.timelineList}>
                {filteredEntries.map((entry) => {
                  const isUpcoming = entry.status === 'upcoming';
                  const categories = getEntryCategories(entry).filter((category) =>
                    selectedCategory === 'all' ? true : category === selectedCategory,
                  );

                  return (
                    <li
                      key={entry.id}
                      id={entry.id}
                      className={styles.timelineItem}>
                      <div className={styles.timelineRail} aria-hidden="true">
                        <span
                          className={clsx(
                            styles.timelineDot,
                            isUpcoming && styles.timelineDotUpcoming,
                          )}
                        />
                        <span className={styles.timelineLine} />
                      </div>

                      <article
                        className={clsx(
                          styles.releaseCard,
                          isUpcoming && styles.releaseCardUpcoming,
                        )}>
                        <header className={styles.releaseHeader}>
                          <div className={styles.releaseVersionGroup}>
                            <span
                              className={clsx(
                                styles.releaseVersion,
                                isUpcoming && styles.releaseVersionUpcoming,
                              )}>
                              {formatVersion(entry.version)}
                            </span>

                            {isUpcoming ? (
                              <span className={clsx(styles.statusTag, styles.statusTagUpcoming)}>
                                {entry.statusNote
                                  ? pick(entry.statusNote)
                                  : isEn
                                    ? 'Upcoming'
                                    : '待上架'}
                              </span>
                            ) : (
                              <span className={clsx(styles.statusTag, styles.statusTagReleased)}>
                                {entry.date ??
                                  (latestEntryIds.has(entry.id)
                                    ? isEn
                                      ? 'Current Release'
                                      : '当前版本'
                                    : isEn
                                      ? 'Released'
                                      : '已发布')}
                              </span>
                            )}

                            {entry.channel === 'beta' && (
                              <span className={styles.betaTag}>Beta</span>
                            )}
                          </div>

                          <button
                            type="button"
                            className={styles.copyAnchorButton}
                            onClick={() => void handleCopyAnchor(entry.id)}
                            title={isEn ? 'Copy direct link' : '复制本条更新链接'}>
                            {copiedId === entry.id
                              ? isEn
                                ? 'Copied'
                                : '已复制链接'
                              : `#${entry.id}`}
                          </button>
                        </header>

                        <div className={styles.releasePlatforms}>
                          {entry.platforms.map((platformId) => {
                            const meta = PLATFORM_MAP[platformId];
                            return (
                              <button
                                key={platformId}
                                type="button"
                                className={styles.releasePlatformTag}
                                style={{'--platform-accent': meta.accent} as CSSProperties}
                                onClick={() => setSelectedPlatform(platformId)}
                                title={
                                  isEn
                                    ? `Filter by ${meta.name.en}`
                                    : `筛选 ${meta.name.zh} 更新`
                                }>
                                <PlatformIcon platform={platformId} size={13} />
                                <span>{pick(meta.name)}</span>
                              </button>
                            );
                          })}
                        </div>

                        <Heading as="h3" className={styles.releaseTitle}>
                          {pick(entry.title)}
                        </Heading>

                        {entry.summary && (
                          <p className={styles.releaseSummary}>{pick(entry.summary)}</p>
                        )}

                        <div className={styles.changesContainer}>
                          {categories.map((category) => {
                            const items = entry.changes[category] ?? [];
                            const categoryMeta = CHANGE_CATEGORIES.find(
                              (c) => c.id === category,
                            );

                            return (
                              <div key={category} className={styles.changeGroup}>
                                <span
                                  className={clsx(
                                    styles.changeBadge,
                                    styles[`changeBadge_${category}`],
                                  )}>
                                  {categoryMeta ? pick(categoryMeta.label) : category}
                                </span>
                                <ul className={styles.changeList}>
                                  {items.map((item, idx) => (
                                    <li key={idx} className={styles.changeListItem}>
                                      <span>{pick(item.text)}</span>
                                      {item.platforms && item.platforms.length > 0 && (
                                        <span className={styles.inlinePlatformTags}>
                                          {item.platforms.map((subPlatform) => (
                                            <span
                                              key={subPlatform}
                                              className={styles.inlinePlatformTag}>
                                              {pick(PLATFORM_MAP[subPlatform].shortName)}
                                            </span>
                                          ))}
                                        </span>
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>

                        {entry.links && entry.links.length > 0 && (
                          <footer className={styles.releaseFooter}>
                            <span className={styles.releaseFooterLabel}>
                              {isEn ? 'Related Docs' : '相关文档与链接'}
                            </span>
                            <div className={styles.releaseLinks}>
                              {entry.links.map((link, idx) =>
                                link.to ? (
                                  <Link
                                    key={idx}
                                    className={styles.releaseLink}
                                    to={link.to}>
                                    {pick(link.label)} →
                                  </Link>
                                ) : link.href ? (
                                  <a
                                    key={idx}
                                    className={styles.releaseLink}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    {pick(link.label)} ↗
                                  </a>
                                ) : null,
                              )}
                            </div>
                          </footer>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </section>
      </main>
    </Layout>
  );
}
