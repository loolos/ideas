import type { Localized } from '../shared/i18n';

export const strings = {
  tagline: {
    en: 'Small experimental ideas. Download any of them to use offline.',
    zh: '各种小实验点子。每个都可以下载到本地离线使用。',
  },
  search: { en: 'Search', zh: '搜索' },
  allTags: { en: 'All', zh: '全部' },
  open: { en: 'Open', zh: '打开' },
  download: { en: 'Download for offline', zh: '下载离线版' },
  downloading: { en: 'Downloading…', zh: '下载中…' },
  update: { en: 'Update', zh: '更新' },
  remove: { en: 'Remove offline copy', zh: '删除离线版' },
  clearData: { en: 'Clear saved data', zh: '清除保存的数据' },
  confirmClear: {
    en: 'Delete everything this app has saved on this device?',
    zh: '确定删除这个 app 在本设备上保存的所有数据吗？',
  },
  offlineReady: { en: 'Available offline', zh: '可离线使用' },
  offlineOutdated: { en: 'Offline copy is out of date', zh: '离线版有更新' },
  downloadAll: { en: 'Download all', zh: '全部下载' },
  storageUsed: { en: 'Storage used', zh: '已用空间' },
  install: { en: 'Install', zh: '安装' },
  newVersion: { en: 'A new version of ideas is available.', zh: 'ideas 有新版本。' },
  reload: { en: 'Reload', zh: '刷新' },
  hubOffline: { en: 'ideas now works offline.', zh: 'ideas 现在可以离线打开了。' },
  devNote: {
    en: 'Offline downloads are only available in a production build (npm run build && npm run preview).',
    zh: '离线下载只在生产构建中可用（npm run build && npm run preview）。',
  },
  empty: { en: 'No apps yet.', zh: '还没有 app。' },
  noMatch: { en: 'Nothing matches.', zh: '没有匹配的 app。' },
  failed: { en: 'Download failed', zh: '下载失败' },
  experimental: { en: 'experimental', zh: '实验' },
  archived: { en: 'Show archived', zh: '显示已归档' },
} satisfies Record<string, Localized>;
