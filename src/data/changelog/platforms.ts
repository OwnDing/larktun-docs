import type {
  ChangeCategory,
  LocalizedText,
  PlatformGroupId,
  PlatformId,
  PlatformMeta,
} from './types';

export const PLATFORM_GROUPS: ReadonlyArray<{
  id: PlatformGroupId;
  label: LocalizedText;
}> = [
  {
    id: 'desktop-host',
    label: {
      zh: '桌面与系统端（共享版本）',
      en: 'Desktop & Linux (Shared Version)',
    },
  },
  {
    id: 'container-router',
    label: {
      zh: '容器与路由器',
      en: 'Container & Router',
    },
  },
  {
    id: 'mobile',
    label: {
      zh: '移动端（含 TV）',
      en: 'Mobile & TV',
    },
  },
];

export const PLATFORMS: readonly PlatformMeta[] = [
  {
    id: 'windows',
    group: 'desktop-host',
    name: {zh: 'Windows', en: 'Windows'},
    shortName: {zh: 'Windows', en: 'Windows'},
    note: {
      zh: '与 macOS / Linux 共享版本号',
      en: 'Shares version with macOS & Linux',
    },
    accent: '#2563eb',
    docLink: {
      label: {zh: '电脑客户端文档', en: 'Desktop Guide'},
      to: '/docs/getting-started/desktop-client-operations',
    },
    downloadHref: 'https://larktun.com/download',
  },
  {
    id: 'macos',
    group: 'desktop-host',
    name: {zh: 'macOS', en: 'macOS'},
    shortName: {zh: 'macOS', en: 'macOS'},
    note: {
      zh: '与 Windows / Linux 共享版本号',
      en: 'Shares version with Windows & Linux',
    },
    accent: '#0f766e',
    docLink: {
      label: {zh: '电脑客户端文档', en: 'Desktop Guide'},
      to: '/docs/getting-started/desktop-client-operations',
    },
    downloadHref: 'https://larktun.com/download',
  },
  {
    id: 'linux',
    group: 'desktop-host',
    name: {zh: 'Linux', en: 'Linux'},
    shortName: {zh: 'Linux', en: 'Linux'},
    note: {
      zh: '与 Windows / macOS 共享版本号',
      en: 'Shares version with Windows & macOS',
    },
    accent: '#d97706',
    docLink: {
      label: {zh: 'Linux 安装文档', en: 'Linux Install Guide'},
      to: '/docs/getting-started/linux-install-larktun',
    },
    downloadHref: 'https://larktun.com/download',
  },
  {
    id: 'docker',
    group: 'container-router',
    name: {zh: 'Docker', en: 'Docker'},
    shortName: {zh: 'Docker', en: 'Docker'},
    note: {
      zh: '独立镜像版本号',
      en: 'Independent image versioning',
    },
    accent: '#0284c7',
    docLink: {
      label: {zh: 'Docker 接入文档', en: 'Docker Guide'},
      to: '/docs/getting-started/docker-login-larktun',
    },
  },
  {
    id: 'openwrt',
    group: 'container-router',
    name: {zh: 'OpenWrt', en: 'OpenWrt'},
    shortName: {zh: 'OpenWrt', en: 'OpenWrt'},
    note: {
      zh: '路由器一键脚本安装',
      en: 'Router one-line installer',
    },
    accent: '#059669',
    docLink: {
      label: {zh: 'OpenWrt 安装文档', en: 'OpenWrt Guide'},
      to: '/docs/getting-started/openwrt-install-larktun',
    },
  },
  {
    id: 'ios',
    group: 'mobile',
    name: {zh: 'iOS', en: 'iOS'},
    shortName: {zh: 'iOS', en: 'iOS'},
    note: {
      zh: '支持 iPhone 与 iPad',
      en: 'Supports iPhone & iPad',
    },
    accent: '#4f46e5',
    docLink: {
      label: {zh: 'iOS 功能介绍', en: 'iOS App Overview'},
      to: '/docs/introduction/ios-app-overview',
    },
  },
  {
    id: 'android',
    group: 'mobile',
    name: {zh: 'Android（含 Android TV）', en: 'Android (incl. Android TV)'},
    shortName: {zh: 'Android / TV', en: 'Android / TV'},
    note: {
      zh: '手机、平板与 Android TV 共用同一版本',
      en: 'Phones, tablets & Android TV share one release',
    },
    accent: '#16a34a',
    docLink: {
      label: {zh: 'TV / Android 文档', en: 'TV & Android Guide'},
      to: '/docs/getting-started/tv-install-larktun',
    },
    downloadHref: 'https://larktun.com/download',
  },
  {
    id: 'harmonyos',
    group: 'mobile',
    name: {zh: '鸿蒙 HarmonyOS', en: 'HarmonyOS'},
    shortName: {zh: '鸿蒙', en: 'HarmonyOS'},
    note: {
      zh: '原生鸿蒙客户端',
      en: 'Native HarmonyOS client',
    },
    accent: '#e11d48',
    docLink: {
      label: {zh: '产品介绍', en: 'Product Overview'},
      to: '/docs/introduction/what-is-larktun',
    },
  },
];

export const PLATFORM_MAP: Record<PlatformId, PlatformMeta> = PLATFORMS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<PlatformId, PlatformMeta>,
);

export const CHANGE_CATEGORIES: ReadonlyArray<{
  id: ChangeCategory;
  label: LocalizedText;
}> = [
  {id: 'added', label: {zh: '新增', en: 'Added'}},
  {id: 'improved', label: {zh: '优化', en: 'Improved'}},
  {id: 'fixed', label: {zh: '修复', en: 'Fixed'}},
  {id: 'security', label: {zh: '安全', en: 'Security'}},
  {id: 'breaking', label: {zh: '注意事项', en: 'Breaking / Notes'}},
];
