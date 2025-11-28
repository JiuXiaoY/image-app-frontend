export class ParticleSystem {
  constructor(canvasId, containerSelector) {
    this.canvas = document.getElementById(canvasId)
    this.container = document.querySelector(containerSelector)

    if (!this.canvas || !this.container) return

    this.ctx = this.canvas.getContext('2d')
    this.particles = []
    this.mouse = { x: null, y: null, radius: 150 }
    this.resizeTimeout = null

    this.init()
  }

  init() {
    this.resize()
    this.createParticles()
    this.addEventListeners()
    this.animate()
  }

  resize() {
    this.canvas.width = this.container.clientWidth
    this.canvas.height = this.container.clientHeight
  }

  createParticles() {
    this.particles = []
    // Adjust density based on container size
    const numberOfParticles = (this.canvas.width * this.canvas.height) / 9000

    for (let i = 0; i < numberOfParticles; i++) {
      const size = Math.random() * 2 + 1
      const x = Math.random() * (this.canvas.width - size * 2) + size * 2
      const y = Math.random() * (this.canvas.height - size * 2) + size * 2
      const directionX = Math.random() * 2 - 1
      const directionY = Math.random() * 2 - 1
      const color = this.getRandomColor()

      this.particles.push(new Particle(x, y, directionX, directionY, size, color, this.canvas))
    }
  }

  getRandomColor() {
    const colors = ['#00c6ff', '#ff00cc', '#0011ff', '#ffffff']
    return colors[Math.floor(Math.random() * colors.length)]
  }

  addEventListeners() {
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimeout)
      this.resizeTimeout = setTimeout(() => {
        this.resize()
        this.createParticles()
      }, 100)
    })

    // Mouse coordinates relative to the canvas
    this.container.addEventListener('mousemove', (event) => {
      const rect = this.canvas.getBoundingClientRect()
      this.mouse.x = event.clientX - rect.left
      this.mouse.y = event.clientY - rect.top
    })

    this.container.addEventListener('mouseout', () => {
      this.mouse.x = null
      this.mouse.y = null
    })
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this))
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

    for (let i = 0; i < this.particles.length; i++) {
      this.particles[i].update(this.mouse)
      this.particles[i].draw(this.ctx)
    }
    this.connect()
  }

  connect() {
    let opacityValue = 1
    for (let a = 0; a < this.particles.length; a++) {
      for (let b = a; b < this.particles.length; b++) {
        const distance =
          (this.particles[a].x - this.particles[b].x) *
            (this.particles[a].x - this.particles[b].x) +
          (this.particles[a].y - this.particles[b].y) * (this.particles[a].y - this.particles[b].y)

        if (distance < (this.canvas.width / 7) * (this.canvas.height / 7)) {
          opacityValue = 1 - distance / 20000
          this.ctx.strokeStyle = `rgba(100, 100, 255, ${opacityValue * 0.2})`
          this.ctx.lineWidth = 1
          this.ctx.beginPath()
          this.ctx.moveTo(this.particles[a].x, this.particles[a].y)
          this.ctx.lineTo(this.particles[b].x, this.particles[b].y)
          this.ctx.stroke()
        }
      }
    }
  }
}

class Particle {
  constructor(x, y, directionX, directionY, size, color, canvas) {
    this.x = x
    this.y = y
    this.directionX = directionX
    this.directionY = directionY
    this.size = size
    this.color = color
    this.canvas = canvas
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false)
    ctx.fillStyle = this.color
    ctx.globalAlpha = 0.6
    ctx.fill()
    ctx.globalAlpha = 1.0
  }

  update(mouse) {
    if (this.x > this.canvas.width || this.x < 0) {
      this.directionX = -this.directionX
    }
    if (this.y > this.canvas.height || this.y < 0) {
      this.directionY = -this.directionY
    }

    // Check collision detection
    let dx = mouse.x - this.x
    let dy = mouse.y - this.y
    let distance = Math.sqrt(dx * dx + dy * dy)

    if (distance < 150 + this.size) {
      // 150 is mouse radius
      if (mouse.x < this.x && this.x < this.canvas.width - this.size * 10) {
        this.x += 3
      }
      if (mouse.x > this.x && this.x > this.size * 10) {
        this.x -= 3
      }
      if (mouse.y < this.y && this.y < this.canvas.height - this.size * 10) {
        this.y += 3
      }
      if (mouse.y > this.y && this.y > this.size * 10) {
        this.y -= 3
      }
    }

    this.x += this.directionX * 0.4
    this.y += this.directionY * 0.4

    this.draw(this.canvas.getContext('2d'))
  }
}
