/* Shiki 代码高亮配置 */
import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup(() => {
  return {
    // 使用 vitesse 主题 (Vue 生态推荐)
    theme: {
      light: 'vitesse-light',
      dark: 'vitesse-dark',
    },
  }
})
