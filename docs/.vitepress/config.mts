import { defineConfig } from 'vitepress'

// 与 GitHub Pages 项目页仓库名严格一致（小写）；绑定自定义域名或子路径时用 DOCS_BASE 环境变量覆盖
const base = process.env.DOCS_BASE || '/evo-doc/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Evo 使用文档',
  description: '开源、轻量的战绩记录器使用指南 · for Apex Legends',
  base,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Evo 使用文档',

    nav: [
      { text: '反馈前必读', link: '/community/' },
      { text: '快速上手', link: '/guide/getting-started' },
      { text: '功能指南', link: '/features/matches' },
      { text: '录像与高光', link: '/features/recording' },
      { text: '常见问题', link: '/faq/' },
      {
        text: '相关链接',
        items: [
          { text: 'Evo 官网', link: 'https://evotracker.cn' },
          { text: 'GitHub 主仓库', link: 'https://github.com/Evo-Apex/Evo' },
          { text: '问题反馈（Issue）', link: 'https://github.com/Evo-Apex/Evo/issues' },
          { text: 'QQ 反馈群（1128519951）', link: 'https://qm.qq.com/q/6L2kTbmCWc' },
        ],
      },
    ],

    sidebar: [
      {
        text: '社区与反馈',
        items: [
          { text: '反馈与社区规范（必读）', link: '/community/' },
        ],
      },
      {
        text: '开始使用',
        items: [
          { text: '简介与运行要求', link: '/guide/getting-started' },
          { text: '下载、安装与更新', link: '/guide/install' },
          { text: '日常使用流程', link: '/guide/daily-use' },
        ],
      },
      {
        text: '核心功能',
        items: [
          { text: '战绩记录与校准', link: '/features/matches' },
          { text: '整局录像与高光剪辑', link: '/features/recording' },
          { text: '电竞赛事与看直播', link: '/features/esports' },
          { text: '绑定「派圈助手」小程序', link: '/features/miniprogram' },
          { text: '历史赛季、多账号与分享', link: '/features/more' },
        ],
      },
      {
        text: '帮助与说明',
        items: [
          { text: '常见问题（FAQ）', link: '/faq/' },
          { text: '排查问题与发送日志', link: '/faq/troubleshooting' },
          { text: '安全原理与隐私说明', link: '/faq/privacy' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Evo-Apex/Evo' },
    ],

    editLink: {
      pattern: 'https://github.com/Evo-Apex/evo-doc/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    footer: {
      message: 'Evo 为玩家自制的开源非官方工具，与 EA、Respawn 无关。',
      copyright: 'Evo Tracker · 文档持续完善中',
    },
  },
})
