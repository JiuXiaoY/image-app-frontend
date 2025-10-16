<template>
  <div id="introPage">
    <section class="hero">
      <h1>AI 应用生成平台</h1>
      <p>一句话，快速创建你的专属网站与应用。</p>
    </section>

    <section class="features">
      <div class="feature">
        <h3>可视化编辑</h3>
        <p>所见即所得，拖拽与指令结合，高效改版页面。</p>
      </div>
      <div class="feature">
        <h3>一键部署</h3>
        <p>生成后立即部署，自动生成访问链接，快速上线。</p>
      </div>
      <div class="feature">
        <h3>多种模版</h3>
        <p>博客、电商、展示页等多场景模版，随取随用。</p>
      </div>
    </section>

    <section class="how-it-works">
      <h2>如何使用</h2>
      <ol>
        <li>输入你的想法或需求描述</li>
        <li>查看生成的网页并按需微调</li>
        <li>一键部署并分享给你的用户</li>
      </ol>
    </section>

    <a-button type="primary" class="floating-cta" @click="goHome">去体验</a-button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
#introPage {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 16px 120px;
}

.hero {
  text-align: center;
  margin-bottom: 32px;
}

.hero h1 {
  margin: 0 0 12px;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.feature {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 16px;
}

.how-it-works h2 {
  margin-bottom: 12px;
}

.floating-cta {
  position: fixed;
  right: 24px;
  bottom: 24px;
}

@media (max-width: 768px) {
  .features {
    grid-template-columns: 1fr;
  }
}
</style>
