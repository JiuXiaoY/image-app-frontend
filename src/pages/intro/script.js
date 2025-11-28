import gsap from 'https://esm.sh/gsap@3?bundle'
import { ScrollTrigger } from 'https://esm.sh/gsap@3/ScrollTrigger?bundle'
import Lenis from 'https://esm.sh/@studio-freight/lenis@1.0.42?bundle'
import { ParticleSystem } from './particles.js'

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Particles for Outro
  new ParticleSystem('outro-particles', '.outro')
  // Initialize Particles for About
  new ParticleSystem('about-particles', '.about')

  gsap.registerPlugin(ScrollTrigger)

  const lenis = new Lenis()
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  const smoothStep = (p) => p * p * (3 - 2 * p)

  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: '75% top',
    scrub: 1,
    onUpdate: (self) => {
      const progress = self.progress

      const heroCardsContainerOpacity = gsap.utils.interpolate(1, 0.5, smoothStep(progress))
      gsap.set('.hero-cards', {
        opacity: heroCardsContainerOpacity,
      })
      ;['#hero-card-1', '#hero-card-2', '#hero-card-3'].forEach((cardId, index) => {
        const delay = index * 0.9
        const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (1 - delay * 0.1))
        const y = gsap.utils.interpolate('0%', '250%', smoothStep(cardProgress))
        const scale = gsap.utils.interpolate(1, 0.75, smoothStep(cardProgress))

        let x = '0%'
        let rotation = 0
        if (index === 0) {
          x = gsap.utils.interpolate('0%', '90%', smoothStep(cardProgress))
          rotation = gsap.utils.interpolate(0, -15, smoothStep(cardProgress))
        } else if (index === 2) {
          x = gsap.utils.interpolate('0%', '-90%', smoothStep(cardProgress))
          rotation = gsap.utils.interpolate(0, 15, smoothStep(cardProgress))
        }

        gsap.set(cardId, { y: y, x: x, rotation: rotation, scale: scale })
      })
    },
  })

  ScrollTrigger.create({
    trigger: '.services',
    start: 'top top',
    end: `+=${window.innerHeight * 4}px`,
    pin: '.services',
    pinSpacing: true,
  })

  ScrollTrigger.create({
    trigger: '.services',
    start: 'top top',
    end: `+=${window.innerHeight * 4}px`,
    onLeave: () => {
      const servicesSection = document.querySelector('.services')
      const servicesRect = servicesSection.getBoundingClientRect()
      const servicesTop = window.pageYOffset + servicesRect.top

      gsap.set('.cards', {
        position: 'absolute',
        top: servicesTop,
        left: 0,
        width: '100vw',
        height: '100vh',
      })
    },
    onEnterBack: () => {
      gsap.set('.cards', {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
      })
    },
  })

  ScrollTrigger.create({
    trigger: '.services',
    start: 'top bottom',
    end: `+=${window.innerHeight * 4}px`,
    scrub: 1,
    onUpdate: (self) => {
      const progress = self.progress
      const headerProgress = gsap.utils.clamp(0, 1, progress / 0.9)
      const headerY = gsap.utils.interpolate('400%', '0%', smoothStep(headerProgress))
      gsap.set('.services-header', {
        y: headerY,
      })
      ;['#card-1', '#card-2', '#card-3'].forEach((cardId, index) => {
        const delay = index * 0.5
        const cardProgress = gsap.utils.clamp(0, 1, (progress - delay * 0.1) / (0.9 - delay * 0.1))
        const innerCard = document.querySelector(`${cardId} .flip-card-inner`)
        let y
        if (cardProgress < 0.4) {
          const normalizedProgress = cardProgress / 0.4
          y = gsap.utils.interpolate('-100%', '50%', smoothStep(normalizedProgress))
        } else if (cardProgress < 0.6) {
          const normalizedProgress = (cardProgress - 0.4) / 0.2
          y = gsap.utils.interpolate('50%', '0%', smoothStep(normalizedProgress))
        } else {
          y = '0%'
        }
        let scale
        if (cardProgress < 0.4) {
          const normalizedProgress = cardProgress / 0.4
          scale = gsap.utils.interpolate(0.25, 0.75, smoothStep(normalizedProgress))
        } else if (cardProgress < 0.6) {
          const normalizedProgress = (cardProgress - 0.4) / 0.2
          scale = gsap.utils.interpolate(0.75, 1, smoothStep(normalizedProgress))
        } else {
          scale = 1
        }
        let opacity
        if (cardProgress < 0.2) {
          const normalizedProgress = cardProgress / 0.2
          opacity = smoothStep(normalizedProgress)
        } else {
          opacity = 1
        }
        let x, rotate, rotationY
        if (cardProgress < 0.6) {
          x = index === 0 ? '100%' : index === 1 ? '0%' : '-100%'
          rotate = index === 0 ? -5 : index === 1 ? 0 : 5
          rotationY = 0
        } else if (cardProgress < 1) {
          const normalizedProgress = (cardProgress - 0.6) / 0.4
          x = gsap.utils.interpolate(
            index === 0 ? '100%' : index === 1 ? '0%' : '-100%',
            '0%',
            smoothStep(normalizedProgress),
          )
          rotate = gsap.utils.interpolate(
            (rotate = index === 0 ? -5 : index === 1 ? 0 : 5),
            0,
            smoothStep(normalizedProgress),
          )
          rotationY = smoothStep(normalizedProgress) * 180
        } else {
          x = '0%'
          rotate = 0
          rotationY = 180
        }

        gsap.set(cardId, { opacity: opacity, y: y, x: x, rotate: rotate, scale: scale })
        gsap.set(innerCard, { rotationY: rotationY })
      })
    },
  })
})

// two
const NUM_LINES = 50 // 每边横线数量
const MIN_SCALE = 0.5
const MAX_SCALE = 1.5

// 创建横线
function createLines(container) {
  for (let i = 0; i < NUM_LINES; i++) {
    const line = document.createElement('div')
    line.classList.add('line')
    container.appendChild(line)
  }
}

const leftContainer = document.querySelector('.left-lines')
const rightContainer = document.querySelector('.right-lines')

createLines(leftContainer)
createLines(rightContainer)

const leftLines = Array.from(leftContainer.children)
const rightLines = Array.from(rightContainer.children)

// 鼠标位置跟踪
let mouseY = window.innerHeight / 2
document.addEventListener('mousemove', (e) => {
  mouseY = e.clientY
})

// 动画帧更新波浪效果
gsap.ticker.add(() => {
  function updateLines(lines) {
    lines.forEach((line, i) => {
      const rect = line.getBoundingClientRect()
      const lineCenter = rect.top + rect.height / 2

      // 横线长度形成波浪：基于鼠标距离 + 正弦波让动画更连续
      const distance = Math.abs(mouseY - lineCenter)
      const wave = Math.sin((i / lines.length) * Math.PI * 2 + Date.now() * 0.002) * 0.3

      const newScale = gsap.utils.clamp(MIN_SCALE, MAX_SCALE, MAX_SCALE - distance / 300 + wave)

      gsap.to(line, { scaleX: newScale, duration: 0.2, ease: 'power2.out' })
    })
  }

  updateLines(leftLines)
  updateLines(rightLines)
})

// 滚动小球功能
const scrollBall = document.querySelector('.scroll-ball')
if (scrollBall) {
  scrollBall.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  })

  // 恢复CSS动画，移除GSAP控制
}

// Outro部分酷炫动画效果
const outroSection = document.querySelector('.outro')
const outroTitle = document.querySelector('.outro h1')

if (outroSection && outroTitle) {
  // 创建滚动触发器
  ScrollTrigger.create({
    trigger: '.outro',
    start: 'top 80%',
    onEnter: () => {
      // 保存原始文字
      const originalText = outroTitle.textContent

      // 清空文字并创建字符容器
      outroTitle.innerHTML = ''
      outroTitle.style.position = 'relative'

      // 为每个字符创建独立的span元素
      const characters = originalText.split('')
      const characterElements = []

      characters.forEach((char) => {
        const span = document.createElement('span')
        span.textContent = char
        span.style.cssText = `
          display: inline-block;
          position: relative;
          opacity: 0;
          transform: translateY(100px) rotateX(90deg) scale(0.5);
        `
        outroTitle.appendChild(span)
        characterElements.push(span)
      })

      // 创建主时间线
      const mainTimeline = gsap.timeline()

      // 第一阶段：字符从四面八方飞入
      mainTimeline.to(characterElements, {
        opacity: 1,
        y: 0,
        rotationX: 0,
        scale: 1,
        duration: 0.8,
        stagger: {
          amount: 1.5,
          from: 'random',
          grid: 'auto',
          axis: 'x',
        },
        ease: 'back.out(1.7)',
        onComplete: () => {
          // 字符飞入完成后的组合动画
          createAssemblyEffect(characterElements)
        },
      })

      // 背景粒子效果
      createParticleEffect(outroSection)

      // 添加背景光效
      createBackgroundGlow(outroSection)
    },
  })
}

// 创建粒子效果函数
function createParticleEffect(container) {
  const particleCount = 50

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div')
    particle.className = 'particle'
    particle.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: linear-gradient(45deg, #00c6ff, #ff00cc);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
    `

    container.appendChild(particle)

    // 随机位置和动画
    const x = Math.random() * window.innerWidth
    const y = Math.random() * window.innerHeight
    const duration = 3 + Math.random() * 4
    const delay = Math.random() * 2

    gsap.set(particle, {
      x: x,
      y: y,
      opacity: 0,
      scale: 0,
    })

    gsap.to(particle, {
      opacity: 0.8,
      scale: 1,
      duration: 0.5,
      delay: delay,
      ease: 'power2.out',
    })

    gsap.to(particle, {
      y: y - 100,
      x: x + (Math.random() - 0.5) * 100,
      opacity: 0,
      scale: 0,
      duration: duration,
      delay: delay,
      ease: 'power2.inOut',
      onComplete: () => {
        particle.remove()
      },
    })
  }
}

// 创建字符组装效果
function createAssemblyEffect(characterElements) {
  const assemblyTimeline = gsap.timeline()

  // 第二阶段：字符重新排列组合
  assemblyTimeline
    .to(characterElements, {
      scale: 1.2,
      duration: 0.3,
      ease: 'power2.out',
      stagger: 0.1,
    })
    .to(characterElements, {
      scale: 1,
      duration: 0.3,
      ease: 'bounce.out',
      stagger: 0.05,
    })
    .to(characterElements, {
      y: -10,
      duration: 0.2,
      ease: 'power2.out',
      stagger: 0.02,
    })
    .to(characterElements, {
      y: 0,
      duration: 0.3,
      ease: 'bounce.out',
      stagger: 0.02,
    })
    .call(() => {
      // 最终闪烁效果
      gsap.to(characterElements, {
        textShadow: '0 0 20px rgba(0, 198, 255, 0.8)',
        duration: 0.5,
        yoyo: true,
        repeat: 2,
        ease: 'power2.inOut',
        stagger: 0.1,
      })
    })
}

// 创建背景光效
function createBackgroundGlow(container) {
  // 创建多个光效层
  for (let i = 0; i < 3; i++) {
    const glow = document.createElement('div')
    glow.className = 'background-glow'
    glow.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: radial-gradient(circle at ${Math.random() * 100}% ${Math.random() * 100}%,
        rgba(${Math.random() * 255}, ${Math.random() * 255}, 255, 0.1) 0%,
        transparent 70%);
      pointer-events: none;
      z-index: 1;
    `
    container.appendChild(glow)

    // 光效动画
    gsap.to(glow, {
      scale: 1.5,
      rotation: 360,
      duration: 8 + Math.random() * 4,
      ease: 'none',
      repeat: -1,
    })

    gsap.to(glow, {
      opacity: 0.3,
      duration: 2 + Math.random() * 2,
      yoyo: true,
      repeat: -1,
      ease: 'power2.inOut',
    })
  }
}
