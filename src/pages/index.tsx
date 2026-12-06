import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  PLATFORM_LATEST_SUMMARIES,
  formatVersion,
  type PlatformId,
} from '@site/src/data/changelog';

import styles from './index.module.css';

type PrimaryIconName = 'product' | 'quickStart' | 'deploy' | 'troubleshooting';
type EntryTone = 'docs' | 'blog' | 'showcase' | 'changelog';
type GroupIconName = 'product' | 'setup' | 'support';

type PrimaryNavItem = {
  title: string;
  hint: string;
  href: string;
  icon: PrimaryIconName;
};

type NavItem = {
  title: string;
  href: string;
};

type NavGroup = {
  title: string;
  icon: GroupIconName;
  items: NavItem[];
};

type EntryItem = {
  title: string;
  description: string;
  href: string;
  tone: EntryTone;
};

function SectionIcon({
  name,
  size = 18,
}: {
  name:
    | PrimaryIconName
    | EntryTone
    | GroupIconName
    | 'tenant'
    | 'acl'
    | 'relay'
    | 'lightweight';
  size?: number;
}): ReactNode {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'tenant':
      return (
        <svg {...shared}>
          <path d="M12 3 4 7v5c0 5 3.5 8.5 8 9.8 4.5-1.3 8-4.8 8-9.8V7l-8-4Z" />
          <path d="M9 12.2 11.2 14.4 15.5 10" />
        </svg>
      );
    case 'acl':
      return (
        <svg {...shared}>
          <rect x="4" y="11" width="16" height="9" rx="2.2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'relay':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M12 3a14 14 0 0 1 0 18" />
          <path d="M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'lightweight':
      return (
        <svg {...shared}>
          <path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z" />
        </svg>
      );
    case 'product':
      return (
        <svg {...shared}>
          <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
          <path d="m3.5 12 8.5 4.5 8.5-4.5" />
          <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
        </svg>
      );
    case 'quickStart':
      return (
        <svg {...shared}>
          <path d="M5 19c1.5-4.5 5-8 10.5-11.5L19 4l-3.5 3.5C12 13 8.5 16.5 4 18" />
          <path d="M14.5 4H19v4.5" />
          <path d="M6 14l4 4" />
        </svg>
      );
    case 'deploy':
    case 'setup':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="6.5" rx="1.8" />
          <rect x="3" y="13.5" width="18" height="6.5" rx="1.8" />
          <circle cx="7" cy="7.25" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="7" cy="16.75" r="0.9" fill="currentColor" stroke="none" />
          <path d="M11 7.25h6" />
          <path d="M11 16.75h6" />
        </svg>
      );
    case 'troubleshooting':
    case 'support':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="m5.7 5.7 3.8 3.8" />
          <path d="m14.5 14.5 3.8 3.8" />
          <path d="m18.3 5.7-3.8 3.8" />
          <path d="m9.5 14.5-3.8 3.8" />
        </svg>
      );
    case 'docs':
      return (
        <svg {...shared}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
          <path d="M8 7h8" />
          <path d="M8 11h8" />
          <path d="M8 15h5" />
        </svg>
      );
    case 'blog':
      return (
        <svg {...shared}>
          <rect x="3.5" y="4" width="17" height="16" rx="2.2" />
          <path d="M7.5 9h9" />
          <path d="M7.5 13h9" />
          <path d="M7.5 17h5" />
        </svg>
      );
    case 'showcase':
      return (
        <svg {...shared}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'changelog':
      return (
        <svg {...shared}>
          <path d="M12 7v5l3.2 2" />
          <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6" />
          <path d="M3.5 4.5V8h3.5" />
        </svg>
      );
  }
}

function ArrowRightIcon({size = 15}: {size?: number}): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ChevronRightIcon({size = 14}: {size?: number}): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.15}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function getPrimaryItems(): PrimaryNavItem[] {
  return [
    {
      title: translate({
        id: 'homepage.link.product',
        message: '产品介绍',
      }),
      hint: translate({
        id: 'homepage.primaryHint.product',
        message: '了解零信任组网与多租户架构',
      }),
      href: '/docs/introduction/what-is-larktun',
      icon: 'product',
    },
    {
      title: translate({
        id: 'homepage.link.quickStart',
        message: '快速开始',
      }),
      hint: translate({
        id: 'homepage.primaryHint.quickStart',
        message: '几分钟内完成首台设备接入',
      }),
      href: '/docs/getting-started/quick-start',
      icon: 'quickStart',
    },
    {
      title: translate({
        id: 'homepage.link.deploy',
        message: '部署方式与配置',
      }),
      hint: translate({
        id: 'homepage.primaryHint.deploy',
        message: 'SaaS、专用中继与自建中继规划',
      }),
      href: '/docs/getting-started/install-and-configure',
      icon: 'deploy',
    },
    {
      title: translate({
        id: 'homepage.link.troubleshooting',
        message: '问题处理',
      }),
      hint: translate({
        id: 'homepage.primaryHint.troubleshooting',
        message: '常见连通性排查与诊断方法',
      }),
      href: '/docs/troubleshooting/common-issues',
      icon: 'troubleshooting',
    },
  ];
}

function getGroups(): NavGroup[] {
  return [
    {
      title: translate({
        id: 'homepage.group.product',
        message: '产品',
      }),
      icon: 'product',
      items: [
        {
          title: translate({
            id: 'homepage.link.product',
            message: '产品介绍',
          }),
          href: '/docs/introduction/what-is-larktun',
        },
        {
          title: translate({
            id: 'homepage.link.architecture',
            message: '产品架构',
          }),
          href: '/docs/introduction/product-architecture',
        },
        {
          title: translate({
            id: 'homepage.link.concepts',
            message: '核心概念',
          }),
          href: '/docs/introduction/core-concepts',
        },
        {
          title: translate({
            id: 'homepage.link.acls',
            message: 'ACLs 介绍',
          }),
          href: '/docs/introduction/acls-introduction',
        },
        {
          title: translate({
            id: 'homepage.link.routes',
            message: '路由介绍',
          }),
          href: '/docs/introduction/routes-introduction',
        },
      ],
    },
    {
      title: translate({
        id: 'homepage.group.setup',
        message: '接入与部署',
      }),
      icon: 'setup',
      items: [
        {
          title: translate({
            id: 'homepage.link.quickStart',
            message: '快速开始',
          }),
          href: '/docs/getting-started/quick-start',
        },
        {
          title: translate({
            id: 'homepage.link.deploy',
            message: '部署方式与配置',
          }),
          href: '/docs/getting-started/install-and-configure',
        },
        {
          title: translate({
            id: 'homepage.link.firstPath',
            message: '开通第一条安全访问链路',
          }),
          href: '/docs/getting-started/publish-your-first-service',
        },
        {
          title: translate({
            id: 'homepage.link.nas',
            message: 'NAS 安装与登入',
          }),
          href: '/docs/getting-started/nas-install-larktun',
        },
        {
          title: translate({
            id: 'homepage.link.openwrt',
            message: 'OpenWrt 路由器安装',
          }),
          href: '/docs/getting-started/openwrt-install-larktun',
        },
      ],
    },
    {
      title: translate({
        id: 'homepage.group.support',
        message: '支持与内容',
      }),
      icon: 'support',
      items: [
        {
          title: translate({
            id: 'homepage.link.troubleshooting',
            message: '问题处理',
          }),
          href: '/docs/troubleshooting/common-issues',
        },
        {
          title: translate({
            id: 'homepage.link.topics',
            message: '专题指南',
          }),
          href: '/docs/topics/larktun-vs-tailscale-headscale',
        },
        {
          title: translate({
            id: 'homepage.link.blog',
            message: '博客',
          }),
          href: '/blog',
        },
        {
          title: translate({
            id: 'homepage.link.showcase',
            message: '案例展示',
          }),
          href: '/showcase',
        },
        {
          title: translate({
            id: 'homepage.link.changelog',
            message: '更新日志',
          }),
          href: '/changelog',
        },
      ],
    },
  ];
}

function getEntryItems(): EntryItem[] {
  return [
    {
      title: translate({
        id: 'homepage.entries.docs.title',
        message: '文档',
      }),
      description: translate({
        id: 'homepage.entries.docs.description',
        message: '涵盖产品介绍、安装部署、访问配置与常见问题排查。',
      }),
      href: '/docs',
      tone: 'docs',
    },
    {
      title: translate({
        id: 'homepage.entries.blog.title',
        message: '博客',
      }),
      description: translate({
        id: 'homepage.entries.blog.description',
        message: '技术实践、架构解析与产品功能动态。',
      }),
      href: '/blog',
      tone: 'blog',
    },
    {
      title: translate({
        id: 'homepage.entries.showcase.title',
        message: '使用场景',
      }),
      description: translate({
        id: 'homepage.entries.showcase.description',
        message: '覆盖远程办公、研发联调、NAS 远程访问与企业运维等场景方案。',
      }),
      href: '/showcase',
      tone: 'showcase',
    },
    {
      title: translate({
        id: 'homepage.entries.changelog.title',
        message: '更新日志',
      }),
      description: translate({
        id: 'homepage.entries.changelog.description',
        message: '按平台查看 Windows、macOS、Linux、Docker、OpenWrt 与移动端版本记录。',
      }),
      href: '/changelog',
      tone: 'changelog',
    },
  ];
}

function getLatestVersion(platformId: PlatformId) {
  return (
    PLATFORM_LATEST_SUMMARIES.find((item) => item.platform.id === platformId)
      ?.latest ?? null
  );
}

function PrimaryList({items}: {items: PrimaryNavItem[]}): ReactNode {
  return (
    <div className={styles.primaryList}>
      {items.map((item) => (
        <Link key={item.href} className={styles.primaryItem} to={item.href}>
          <span className={styles.primaryIcon}>
            <SectionIcon name={item.icon} size={18} />
          </span>
          <span className={styles.primaryBody}>
            <span className={styles.primaryTitle}>{item.title}</span>
            <span className={styles.primaryHint}>{item.hint}</span>
          </span>
          <span className={styles.primaryArrow} aria-hidden="true">
            <ChevronRightIcon size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}

function ReleaseSnapshotCard(): ReactNode {
  const {
    i18n: {currentLocale},
  } = useDocusaurusContext();
  const isEn = currentLocale === 'en';

  const desktop = getLatestVersion('windows');
  const ios = getLatestVersion('ios');
  const android = getLatestVersion('android');
  const docker = getLatestVersion('docker');
  const openwrt = getLatestVersion('openwrt');
  const harmony = getLatestVersion('harmonyos');

  const chips: Array<{
    label: string;
    version: string;
    to: string;
    upcoming?: boolean;
  }> = [
    desktop && {
      label: 'Win / Mac / Linux',
      version: formatVersion(desktop.version),
      to: '/changelog?platform=windows',
    },
    ios && {
      label: 'iOS',
      version: formatVersion(ios.version),
      to: '/changelog?platform=ios',
    },
    android && {
      label: 'Android / TV',
      version: formatVersion(android.version),
      to: '/changelog?platform=android',
    },
    docker && {
      label: 'Docker',
      version: formatVersion(docker.version),
      to: '/changelog?platform=docker',
    },
    openwrt && {
      label: 'OpenWrt',
      version: formatVersion(openwrt.version),
      to: '/changelog?platform=openwrt',
    },
    harmony && {
      label: isEn ? 'HarmonyOS' : '鸿蒙',
      version: isEn
        ? `${formatVersion(harmony.version)} Pending`
        : `${formatVersion(harmony.version)} 待上架`,
      to: '/changelog?platform=harmonyos',
      upcoming: harmony.status === 'upcoming',
    },
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className={styles.releaseCard}>
      <div className={styles.releaseCardHead}>
        <div className={styles.releaseCardTitleWrap}>
          <span className={styles.releasePulse} aria-hidden="true" />
          <Heading as="h2" className={styles.releaseCardTitle}>
            <Translate id="homepage.releaseBox.title">各端最新版本</Translate>
          </Heading>
        </div>
        <Link className={styles.releaseCardMore} to="/changelog">
          <Translate id="homepage.releaseBox.viewAll">更新日志</Translate>
          <ArrowRightIcon size={14} />
        </Link>
      </div>
      <div className={styles.releaseChipGrid}>
        {chips.map((chip) => (
          <Link
            key={chip.to}
            to={chip.to}
            className={
              chip.upcoming
                ? `${styles.releaseChip} ${styles.releaseChipUpcoming}`
                : styles.releaseChip
            }>
            <span className={styles.releaseChipName}>{chip.label}</span>
            <span className={styles.releaseChipVersion}>{chip.version}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function EntryGrid({items}: {items: EntryItem[]}): ReactNode {
  return (
    <div className={styles.entryGrid}>
      {items.map((item, index) => (
        <Link key={item.href} className={styles.entryCard} data-tone={item.tone} to={item.href}>
          <div className={styles.entryCardTop}>
            <span className={styles.entryIcon}>
              <SectionIcon name={item.tone} size={19} />
            </span>
            <span className={styles.entryIndex}>{String(index + 1).padStart(2, '0')}</span>
          </div>
          <Heading as="h3" className={styles.entryTitle}>
            {item.title}
          </Heading>
          <p className={styles.entryDescription}>{item.description}</p>
          <span className={styles.entryAction}>
            <Translate id="homepage.section.all">全部内容</Translate>
            <ArrowRightIcon size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}

function GroupList({groups}: {groups: NavGroup[]}): ReactNode {
  return (
    <div className={styles.library}>
      {groups.map((group) => (
        <section key={group.title} className={styles.group}>
          <div className={styles.groupHeader}>
            <span className={styles.groupIcon}>
              <SectionIcon name={group.icon} size={16} />
            </span>
            <Heading as="h3" className={styles.groupTitle}>
              {group.title}
            </Heading>
            <span className={styles.groupCount}>{group.items.length}</span>
          </div>
          <div className={styles.groupList}>
            {group.items.map((item) => (
              <Link key={item.href} className={styles.groupItem} to={item.href}>
                <span>{item.title}</span>
                <span className={styles.groupArrow} aria-hidden="true">
                  <ChevronRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function Home(): ReactNode {
  const primaryItems = getPrimaryItems();
  const entryItems = getEntryItems();
  const groups = getGroups();

  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: '云雀通 Larktun 文档：零信任组网与安全远程访问',
      })}
      description={translate({
        id: 'homepage.meta.description',
        message:
          '云雀通 Larktun 文档覆盖零信任组网、远程访问、安全内网访问、设备组网、ACL、多租户、中继、NAS 远程访问、安全 SSH 和移动端访问。',
      })}>
      <main className={styles.page}>
        <div className="container">
          <section className={styles.topShell}>
            <section className={styles.brandPanel}>
              <div className={styles.brandGlow} aria-hidden="true" />
              <div className={styles.brandMark}>
                <div className={styles.brandHead}>
                  <div className={styles.brandIdentity}>
                    <span className={styles.brandName}>
                      <Translate id="homepage.panel.brand">云雀通</Translate>
                    </span>
                    <div className={styles.panelMeta}>
                      <span>
                        <Translate id="homepage.panel.meta.primary">官网内容同步</Translate>
                      </span>
                      <span className={styles.metaDivider} />
                      <span>
                        <Translate id="homepage.panel.meta.secondary">含截图与部署导引</Translate>
                      </span>
                    </div>
                  </div>
                  <div className={styles.stats}>
                    <span className={styles.statPill}>
                      <Translate id="homepage.stats.devices">免费设备额度</Translate>
                    </span>
                    <span className={styles.statPill}>
                      <Translate id="homepage.stats.rollout">快速开通</Translate>
                    </span>
                  </div>
                </div>

                <Heading as="h1" className={styles.title}>
                  <Translate id="homepage.title">云雀通 Larktun 文档中心</Translate>
                </Heading>

                <p className={styles.brandLead}>
                  <Translate id="homepage.panel.title">
                    SaaS 多租户网络、独立 ACL、自定义中继与低占用稳定体验
                  </Translate>
                </p>

                <div className={styles.capabilityBadges}>
                  <span className={styles.capabilityBadge}>
                    <span className={styles.badgeDot} aria-hidden="true" />
                    <Translate id="homepage.hero.badge.mesh">零信任网络</Translate>
                  </span>
                  <span className={styles.capabilityBadge}>
                    <span className={styles.badgeDot} aria-hidden="true" />
                    <Translate id="homepage.hero.badge.remote">RDP / SSH / VNC 远程控制</Translate>
                  </span>
                  <span className={styles.capabilityBadge}>
                    <span className={styles.badgeDot} aria-hidden="true" />
                    <Translate id="homepage.hero.badge.audit">MFA / SSO / 审计日志</Translate>
                  </span>
                </div>
              </div>

              <ul className={styles.highlights}>
                <li className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>
                    <SectionIcon name="tenant" size={17} />
                  </span>
                  <span>
                    <Translate id="homepage.panel.item.docs">
                      每个租户都拥有隔离网络边界，租户间设备和访问数据互不影响
                    </Translate>
                  </span>
                </li>
                <li className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>
                    <SectionIcon name="acl" size={17} />
                  </span>
                  <span>
                    <Translate id="homepage.panel.item.blog">
                      ACL 按租户独立配置和生效，可按用户组、标签和时间窗进行精细授权
                    </Translate>
                  </span>
                </li>
                <li className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>
                    <SectionIcon name="relay" size={17} />
                  </span>
                  <span>
                    <Translate id="homepage.panel.item.showcase">
                      支持共享、专用和用户自建中继，满足不同网络和合规要求
                    </Translate>
                  </span>
                </li>
                <li className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>
                    <SectionIcon name="lightweight" size={17} />
                  </span>
                  <span>
                    <Translate id="homepage.panel.item.i18n">
                      客户端低内存后台运行，不打扰终端用户，并保持跨地域访问稳定
                    </Translate>
                  </span>
                </li>
              </ul>

              <div className={styles.brandActions}>
                <Link className={styles.primaryAction} to="/docs/getting-started/quick-start">
                  <Translate id="homepage.link.quickStart">快速开始</Translate>
                  <ArrowRightIcon size={15} />
                </Link>
                <Link
                  className={styles.secondaryAction}
                  to="/docs/getting-started/install-and-configure">
                  <Translate id="homepage.link.deploy">部署方式与配置</Translate>
                </Link>
                <Link className={styles.tertiaryAction} to="/docs/introduction/what-is-larktun">
                  <Translate id="homepage.link.product">产品介绍</Translate>
                </Link>
              </div>
            </section>

            <div className={styles.sideColumn}>
              <section className={styles.quickPanel}>
                <div className={styles.quickHeader}>
                  <div>
                    <Heading as="h2" className={styles.quickTitle}>
                      <Translate id="homepage.section.common">常用入口</Translate>
                    </Heading>
                  </div>
                  <Link className={styles.quickMore} to="/docs">
                    <Translate id="homepage.section.all">全部内容</Translate>
                    <ArrowRightIcon size={14} />
                  </Link>
                </div>
                <PrimaryList items={primaryItems} />
              </section>

              <ReleaseSnapshotCard />
            </div>
          </section>

          <section className={styles.entriesSection}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionEyebrow}>
                <Translate id="homepage.features.eyebrow">资源导航</Translate>
              </span>
              <Heading as="h2" className={styles.sectionTitle}>
                <Translate id="homepage.features.heading">文档与资源</Translate>
              </Heading>
              <p className={styles.sectionLead}>
                <Translate id="homepage.features.subheading">
                  覆盖零信任组网、远程访问、多端接入、权限控制与典型场景，帮助你快速完成部署与日常运维。
                </Translate>
              </p>
            </div>
            <EntryGrid items={entryItems} />
          </section>

          <section className={styles.librarySection}>
            <div className={styles.directoryHead}>
              <span className={styles.sectionEyebrow}>
                <Translate id="homepage.directory.eyebrow">快速索引</Translate>
              </span>
              <Heading as="h2" className={styles.directoryTitle}>
                <Translate id="homepage.directory.heading">文档目录</Translate>
              </Heading>
            </div>
            <GroupList groups={groups} />
          </section>
        </div>
      </main>
    </Layout>
  );
}
