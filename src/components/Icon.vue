<template>
  <!-- #ifdef MP-WEIXIN -->
  <image 
    v-if="hasIcon" 
    class="uni-icon-img" 
    :class="customClass"
    :src="svgDataUri" 
    mode="aspectFit"
  />
  <text v-else class="uni-icon-fallback" :class="customClass">{{ fallbackChar }}</text>
  <!-- #endif -->
  <!-- #ifndef MP-WEIXIN -->
  <text class="icon" :class="customClass">{{ name }}</text>
  <!-- #endif -->
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  name: string;
  customClass?: string;
}>();

// SVG 路径映射 (苹果极简风格)
const svgPaths: Record<string, string> = {
  // 铃铛 (notifications)
  'notifications': '<path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="%2364748b"/>',
  
  // 筛选/调节 (tune)
  'tune': '<path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" fill="%2364748b"/>',
  
  // 用户 (person)
  'person': '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="%2364748b"/>',
  
  // 关闭 (close)
  'close': '<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="%2364748b"/>',
  
  // 勾选 (check)
  'check': '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="%2364748b"/>',
  
  // 右箭头 (chevron_right)
  'chevron_right': '<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="%2364748b"/>',
  
  // 设置 (settings)
  'settings': '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" fill="%2364748b"/>',
  
  // 邮件 (mail)
  'mail': '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="%2364748b"/>',

  // 添加 (add)
  'add': '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="%2364748b"/>',

  // 更多 (more_vert / expand_more)
  'expand_more': '<path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" fill="%2364748b"/>',
  'more_vert': '<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="%2364748b"/>',

  // 系统公告 (campaign)
  'campaign': '<path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.39-.4.53-.8 1.07-1.2 1.6zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.39.4.53.8 1.07 1.2 1.6.96-.71 2.21-1.65 3.2-2.39zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v5h2v-5h1l5 3V6L8 9H4zm11 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z" fill="%2364748b"/>',

  // 帮助与文档 (help_center / help)
  'help_center': '<path d="M11.5 2C6.81 2 3 5.81 3 10.5S6.81 19 11.5 19h.5v3c4.86-2.34 8-7 8-11.5C20 5.81 16.19 2 11.5 2zm1 14.5h-2v-2h2v2zm0-3.5h-2c0-3.25 3-3 3-5 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.21 1.79-4 4-4s4 1.79 4 4c0 2.5-3 2.75-3 5z" fill="%2364748b"/>',
  'help': '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" fill="%2364748b"/>',

  // 意见反馈 (feedback)
  'feedback': '<path d="M20 2H4.01c-1.1 0-2 .9-2 2v18L6 18h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z" fill="%2364748b"/>',

  // 导航返回 (arrow_back)
  'arrow_back': '<path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="%2364748b"/>',
  
  // 光伏/晴天 (wb_sunny / light_mode)
  'wb_sunny': '<path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-5.66L15.36 6.76l1.41-1.42-1.79-1.79-1.41 1.41zM23 10.5h-3v2h3v-2zM12 5.5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm8.66-2.4l1.79-1.8-1.41-1.41-1.79 1.79 1.41 1.42zM10.5 23h2v-3h-2v3zm-4.34-1.64l1.8-1.79-1.42-1.41-1.79 1.79 1.41 1.41zm11.68-3.2l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4z" fill="%2364748b"/>',
  'light_mode': '<path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-5.66L15.36 6.76l1.41-1.42-1.79-1.79-1.41 1.41zM23 10.5h-3v2h3v-2zM12 5.5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm8.66-2.4l1.79-1.8-1.41-1.41-1.79 1.79 1.41 1.42zM10.5 23h2v-3h-2v3zm-4.34-1.64l1.8-1.79-1.42-1.41-1.79 1.79 1.41 1.41zm11.68-3.2l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4z" fill="%2364748b"/>',
  // 移除/减少 (remove)
  'remove': '<path d="M19 13H5v-2h14v2z" fill="%2364748b"/>',

  // 定位 (my_location)
  'my_location': '<path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" fill="%2364748b"/>',

  // 地点 (location_on)
  'location_on': '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="%2364748b"/>',

  // 向右箭头 (arrow_forward)
  'arrow_forward': '<path d="M12 4l-1.41 1.41L15.17 11H4v2h11.17l-4.58 4.59L12 18l8-8z" fill="%2364748b"/>',
};

// 检查是否有对应 SVG
const hasIcon = computed(() => !!svgPaths[props.name]);

// 生成 SVG Data URI
const svgDataUri = computed(() => {
  const path = svgPaths[props.name];
  if (!path) return '';
  // 默认灰色，如果需要可以通过 CSS filter 修改颜色
  const svg = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${path}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
});

// 回退字符
const fallbackMap: Record<string, string> = {
  'remove': '-',
  'arrow_back': '<',
  'arrow_forward': '>',
  'expand_less': '^',
};

const fallbackChar = computed(() => fallbackMap[props.name] || '·');
</script>

<style scoped>
.uni-icon-img {
  width: 48rpx;
  height: 48rpx;
  display: inline-block;
  vertical-align: middle;
}

.uni-icon-fallback {
  font-size: inherit;
  line-height: 1;
  display: inline-block;
  color: inherit;
}

.icon {
  font-family: 'Material Symbols Outlined';
  font-size: inherit;
  line-height: 1;
  display: inline-block;
}
</style>
