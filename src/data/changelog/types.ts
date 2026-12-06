export type LocalizedText = {
  zh: string;
  en: string;
};

export type PlatformId =
  | 'windows'
  | 'macos'
  | 'linux'
  | 'docker'
  | 'openwrt'
  | 'ios'
  | 'android'
  | 'harmonyos';

export type PlatformGroupId = 'desktop-host' | 'container-router' | 'mobile';

export type ReleaseStatus = 'released' | 'upcoming';

export type ReleaseChannel = 'stable' | 'beta';

export type ChangeCategory =
  | 'added'
  | 'improved'
  | 'fixed'
  | 'security'
  | 'breaking';

export type ChangelogLink = {
  label: LocalizedText;
  /** Internal docs route (e.g. /docs/...) */
  to?: string;
  /** External URL (e.g. https://larktun.com/download) */
  href?: string;
};

export type ChangeItem = {
  text: LocalizedText;
  /** Optional sub-platforms if this bullet applies only to a subset of the entry's platforms */
  platforms?: PlatformId[];
};

export type ChangelogChanges = Partial<Record<ChangeCategory, ChangeItem[]>>;

export type ChangelogEntry = {
  /** Unique anchor ID used for deep linking, e.g. /changelog#desktop-1.0.3 */
  id: string;
  /** Version string, e.g. '1.0.3', '1.11', '1.0' */
  version: string;
  /** Optional release date in YYYY-MM-DD format; omit if release date is not announced yet */
  date?: string;
  /** 'released' (default) or 'upcoming' (e.g. dev completed, pending store review) */
  status: ReleaseStatus;
  /** Optional status detail badge, e.g. "开发完成，待上架" */
  statusNote?: LocalizedText;
  /** Release channel, defaults to 'stable' */
  channel?: ReleaseChannel;
  /** One or more platforms covered by this release entry */
  platforms: PlatformId[];
  /** Concise release headline */
  title: LocalizedText;
  /** Optional brief context summary */
  summary?: LocalizedText;
  /** Categorized plain-text change items */
  changes: ChangelogChanges;
  /** Related documentation or download links */
  links?: ChangelogLink[];
};

export type PlatformMeta = {
  id: PlatformId;
  group: PlatformGroupId;
  name: LocalizedText;
  shortName: LocalizedText;
  /** Version lineage / extra hint shown on overview cards */
  note: LocalizedText;
  accent: string;
  /** Primary documentation link for this platform */
  docLink?: ChangelogLink;
  /** Optional secondary link (e.g. download page) */
  downloadHref?: string;
};
