<script setup>
// 导入 Slidev 的导航 API
import { useNav } from '@slidev/client'

// 获取当前页码和总页数
const { currentPage, total } = useNav()
</script>

<template>
  <!-- 顶部进度条 - Vue 绿色渐变 -->
  <div class="fixed top-0 left-0 right-0 z-50 h-1 bg-black/20">
    <div class="h-full transition-all duration-500 ease-out"
      :style="{ width: `${(currentPage / total) * 100}%`, background: 'linear-gradient(90deg, #33a06f, #42b883, #42d392)' }" />
  </div>

  <!-- 右下角页码指示器 -->
  <div class="fixed bottom-6 right-6 z-50 flex items-center gap-3">
    <!-- 页码显示 -->
    <div class="flex items-center gap-2 backdrop-blur-md px-4 py-2 rounded-full shadow-lg"
      style="background: rgba(255, 255, 255, 0.9); border: 1px solid rgba(66, 184, 131, 0.3);">
      <span class="font-mono text-sm font-medium" style="color: #42b883;">
        {{ currentPage }}
      </span>
      <span style="color: rgba(44, 62, 80, 0.4);">/</span>
      <span class="font-mono text-sm" style="color: rgba(44, 62, 80, 0.6);">
        {{ total }}
      </span>
    </div>

    <!-- 圆形进度环 -->
    <div class="relative w-10 h-10">
      <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
        <!-- 背景圆环 -->
        <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(66, 184, 131, 0.2)" stroke-width="2" />
        <!-- 进度圆环 - Vue 绿色 -->
        <circle cx="18" cy="18" r="16" fill="none" stroke="#42b883" stroke-width="2" stroke-linecap="round"
          :stroke-dasharray="`${(currentPage / total) * 100.5} 100.5`" class="transition-all duration-500 ease-out" />
      </svg>
    </div>
  </div>
</template>
