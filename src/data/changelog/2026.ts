import type {ChangelogEntry} from './types';

/**
 * 2026 年程序更新记录（按发布顺序，最新条目放在数组最前面）
 *
 * 新增记录模板：
 * {
 *   id: 'docker-1.0.0',                  // 唯一锚点 ID（用于 /changelog#docker-1.0.0）
 *   version: '1.0.0',                    // 版本号
 *   date: '2026-12-10',                  // 可选：发布日期 YYYY-MM-DD
 *   status: 'released',                  // 'released' | 'upcoming'
 *   platforms: ['docker'],               // 支持单端或多端，如 ['windows', 'macos', 'linux']
 *   title: {zh: '...', en: '...'},
 *   changes: {
 *     added: [{text: {zh: '...', en: '...'}}],
 *     improved: [{text: {zh: '...', en: '...'}}],
 *     fixed: [{text: {zh: '...', en: '...'}}],
 *   },
 *   links: [{label: {zh: '相关文档', en: 'Docs'}, to: '/docs/...'}],
 * }
 */
export const CHANGELOG_2026: ChangelogEntry[] = [
  {
    id: 'ios-1.20',
    version: '1.20',
    date: '2026-12-13',
    status: 'released',
    channel: 'stable',
    platforms: ['ios'],
    title: {
      zh: '支持 iPhone Duo，新增 TCP P2P 直连功能',
      en: 'Added iPhone Duo support and TCP P2P direct connection',
    },
    summary: {
      zh: 'iOS 客户端升级至 1.20 版本，支持 iPhone Duo，并新增 TCP P2P 直连功能，提升复杂网络及 UDP 受限环境下的直连成功率与传输稳定性。',
      en: 'Larktun for iOS 1.20 adds iPhone Duo support and introduces TCP P2P direct connections, improving peer-to-peer reachability and stability in UDP-restricted networks.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '支持 iPhone Duo，适配新设备形态与日常使用体验。',
            en: 'Added support for iPhone Duo.',
          },
        },
        {
          text: {
            zh: '新增 TCP P2P 直连功能，在 UDP 受限或运营商限速环境下可建立基于 TCP 的点对点直连链路。',
            en: 'Added TCP P2P direct connection support to establish peer-to-peer links over TCP in UDP-restricted or throttled networks.',
          },
        },
      ],
    },
    links: [
      {
        label: {
          zh: 'v1.20 发布详解（iPhone Duo 与 TCP 直连）',
          en: 'v1.20 Release Post (iPhone Duo & TCP P2P)',
        },
        to: '/blog/larktun-ios-v1-20-iphone-duo-tcp-p2p',
      },
      {
        label: {zh: 'App Store 下载', en: 'Download on App Store'},
        href: 'https://apps.apple.com/app/%E4%BA%91%E9%9B%80%E9%80%9A/id6767086284',
      },
      {
        label: {zh: 'iOS 客户端功能介绍', en: 'iOS App Overview'},
        to: '/docs/introduction/ios-app-overview',
      },
      {
        label: {zh: 'iOS 第三方登录说明', en: 'iOS Third-Party Login'},
        to: '/docs/getting-started/ios-third-party-login',
      },
    ],
  },
  {
    id: 'desktop-linux-1.0.3',
    version: '1.0.3',
    status: 'released',
    channel: 'stable',
    platforms: ['windows', 'macos', 'linux'],
    title: {
      zh: '增加 TCP P2P 直连能力',
      en: 'Added TCP P2P direct connection support',
    },
    summary: {
      zh: 'Windows、macOS 与 Linux 客户端统一升级至 1.0.3，新增 TCP P2P 功能，提升复杂网络及 UDP 受限环境下的直连成功率与传输稳定性。',
      en: 'Windows, macOS, and Linux clients are updated together to 1.0.3 with TCP P2P support, improving direct-connection reachability and stability in UDP-restricted networks.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '增加 TCP P2P 功能，在 UDP 受限或运营商限速场景下可建立基于 TCP 的点对点直连链路。',
            en: 'Added TCP P2P support to establish direct peer-to-peer links over TCP in UDP-restricted or throttled network environments.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: '电脑客户端操作说明', en: 'Desktop Client Guide'},
        to: '/docs/getting-started/desktop-client-operations',
      },
      {
        label: {zh: 'Linux 安装与登入指南', en: 'Linux Installation Guide'},
        to: '/docs/getting-started/linux-install-larktun',
      },
      {
        label: {zh: '下载客户端', en: 'Download Client'},
        href: 'https://larktun.com/download',
      },
    ],
  },
  {
    id: 'ios-1.11',
    version: '1.11',
    status: 'released',
    channel: 'stable',
    platforms: ['ios'],
    title: {
      zh: '界面交互与视觉体验优化',
      en: 'UI polish and visual experience improvements',
    },
    summary: {
      zh: 'iOS 客户端升级至 1.11 版本，对整体界面布局、视觉细节与日常操作流畅度进行了优化。',
      en: 'Larktun for iOS 1.11 refines layout clarity, visual details, and day-to-day interaction polish across iPhone and iPad.',
    },
    changes: {
      improved: [
        {
          text: {
            zh: '全面优化客户端界面排版、视觉层级与交互细节，提升移动设备上的浏览与操作体验。',
            en: 'Refined interface layout, visual hierarchy, and interaction details for a smoother mobile experience.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: 'iOS 客户端功能介绍', en: 'iOS App Overview'},
        to: '/docs/introduction/ios-app-overview',
      },
      {
        label: {zh: 'iOS 第三方登录说明', en: 'iOS Third-Party Login'},
        to: '/docs/getting-started/ios-third-party-login',
      },
    ],
  },
  {
    id: 'android-1.0',
    version: '1.0',
    status: 'released',
    channel: 'stable',
    platforms: ['android'],
    title: {
      zh: '新增 Pad 界面，支持 WebRTC H.265',
      en: 'Added tablet (Pad) UI and WebRTC H.265 support',
    },
    summary: {
      zh: '云雀通 Android 客户端（含 Android TV）1.0 版本发布，新增适配安卓平板的 Pad 界面，并支持 WebRTC H.265 远程控制。',
      en: 'Larktun for Android (including Android TV) 1.0 introduces a dedicated Pad UI for Android tablets and adds WebRTC H.265 remote-control support.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '新增 Pad 界面，针对安卓平板大屏优化布局与操作体验。',
            en: 'Added a dedicated Pad UI with layout and interaction optimizations for Android tablets.',
          },
        },
        {
          text: {
            zh: '支持 WebRTC H.265，提升远控视频编码效率并降低带宽占用。',
            en: 'Added WebRTC H.265 support for improved remote-control video efficiency and lower bandwidth usage.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: 'WebRTC 远程控制操作说明', en: 'WebRTC Remote Control Guide'},
        to: '/docs/getting-started/webrtc-remote-control',
      },
      {
        label: {zh: 'TV 电视安装指南', en: 'Android TV Install Guide'},
        to: '/docs/getting-started/tv-install-larktun',
      },
      {
        label: {zh: 'Android 平板与 WebRTC 详解', en: 'Android Tablet & WebRTC Blog'},
        to: '/blog/larktun-android-webrtc-tablet-phone-ui',
      },
      {
        label: {zh: '下载客户端', en: 'Download Client'},
        href: 'https://larktun.com/download',
      },
    ],
  },
  {
    id: 'docker-1.0',
    version: '1.0',
    status: 'released',
    channel: 'stable',
    platforms: ['docker'],
    title: {
      zh: 'Docker 客户端镜像 1.0 发布',
      en: 'Docker client image 1.0 release',
    },
    summary: {
      zh: '云雀通 Docker 镜像 1.0 正式发布，支持多架构容器部署，并提供用户态（userspace）与内核 TUN 接入模式。',
      en: 'Larktun Docker image 1.0 is now available with multi-arch container support, offering both userspace and kernel TUN networking modes.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '发布云雀通 Docker 1.0 正式版本，支持通过 Auth Key 将容器节点快速接入云雀通网络。',
            en: 'Released Larktun Docker 1.0 with fast container onboarding via Auth Key.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: 'Docker 接入指南', en: 'Docker Guide'},
        to: '/docs/getting-started/docker-login-larktun',
      },
      {
        label: {zh: '批准子网路由', en: 'Approve Subnet Routes'},
        to: '/docs/getting-started/approve-subnet-routes',
      },
    ],
  },
  {
    id: 'openwrt-1.0',
    version: '1.0',
    status: 'released',
    channel: 'stable',
    platforms: ['openwrt'],
    title: {
      zh: 'OpenWrt 路由器客户端 1.0 发布',
      en: 'OpenWrt router client 1.0 release',
    },
    summary: {
      zh: '云雀通 OpenWrt 1.0 正式发布，支持在 OpenWrt 路由器上一键安装并作为局域网子网路由节点运行。',
      en: 'Larktun for OpenWrt 1.0 is now available with one-line router installation and LAN subnet routing support.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '发布云雀通 OpenWrt 1.0 正式版本，支持一键脚本安装部署与局域网子网路由接入。',
            en: 'Released Larktun for OpenWrt 1.0 with one-line script installation and LAN subnet routing.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: 'OpenWrt 安装指南', en: 'OpenWrt Install Guide'},
        to: '/docs/getting-started/openwrt-install-larktun',
      },
      {
        label: {zh: '批准子网路由', en: 'Approve Subnet Routes'},
        to: '/docs/getting-started/approve-subnet-routes',
      },
    ],
  },
  {
    id: 'harmonyos-1.0',
    version: '1.0',
    status: 'upcoming',
    statusNote: {
      zh: '开发完成，待上架',
      en: 'Dev complete, pending store release',
    },
    channel: 'stable',
    platforms: ['harmonyos'],
    title: {
      zh: '鸿蒙客户端 1.0 开发完成，等待上架',
      en: 'HarmonyOS client 1.0 development complete, awaiting store release',
    },
    summary: {
      zh: '云雀通鸿蒙客户端 1.0 现已完成开发，正在准备应用市场上架发布。正式上架后将第一时间在此更新下载方式与文档。',
      en: 'Larktun for HarmonyOS 1.0 has completed development and is awaiting store publication. Download instructions and guides will be published here as soon as it goes live.',
    },
    changes: {
      added: [
        {
          text: {
            zh: '完成鸿蒙客户端 1.0 首个版本开发，目前处于待上架阶段。',
            en: 'Completed initial development of Larktun for HarmonyOS 1.0; currently pending store release.',
          },
        },
      ],
    },
    links: [
      {
        label: {zh: '了解云雀通产品架构', en: 'Product Architecture'},
        to: '/docs/introduction/product-architecture',
      },
      {
        label: {zh: '快速开始', en: 'Quick Start'},
        to: '/docs/getting-started/quick-start',
      },
    ],
  },
];
