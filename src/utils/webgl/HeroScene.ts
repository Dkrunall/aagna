import * as THREE from 'three'

export class HeroScene {
  container: HTMLElement
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  particles: THREE.Points | null
  animationId: number | null

  constructor(container: HTMLElement) {
    this.container = container
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000)
    this.camera.position.z = 14
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(this.renderer.domElement)
    this.particles = null
    this.animationId = null
    this.animate = this.animate.bind(this)
    this.init()
    window.addEventListener('resize', this.onResize)
    container.addEventListener('mousemove', this.onMouseMove)
  }

  init() {
    const geometry = new THREE.BufferGeometry()
    const count = 2000
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 4
      const a = Math.random() * Math.PI * 2
      const z = (Math.random() - 0.5) * 6
      positions[i * 3] = Math.cos(a) * r
      positions[i * 3 + 1] = Math.sin(a) * r
      positions[i * 3 + 2] = z
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const material = new THREE.PointsMaterial({ size: 0.06, color: new THREE.Color('#90cdf4'), transparent: true, opacity: 0.9 })
    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
    const light = new THREE.PointLight('#7b2fff', 1, 50)
    light.position.set(0, 0, 10)
    this.scene.add(light)
    this.animate()
  }

  onResize = () => {
    const w = this.container.clientWidth
    const h = this.container.clientHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
  }

  onMouseMove = (e: MouseEvent) => {
    const x = (e.clientX / this.container.clientWidth) * 2 - 1
    const y = -(e.clientY / this.container.clientHeight) * 2 + 1
    this.camera.position.x = x * 2
    this.camera.position.y = y * 1.5
  }

  animate() {
    if (this.particles) {
      const pos = this.particles.geometry.attributes.position as THREE.BufferAttribute
      const t = performance.now() * 0.0004
      for (let i = 0; i < pos.count; i++) {
        const ix = i * 3
        const iy = i * 3 + 1
        const iz = i * 3 + 2
        pos.array[ix] *= 1 + Math.sin(t + i) * 0.0003
        pos.array[iy] *= 1 + Math.cos(t + i) * 0.0003
        pos.array[iz] += Math.sin(t + i) * 0.0001
      }
      pos.needsUpdate = true
    }
    this.renderer.render(this.scene, this.camera)
    this.animationId = requestAnimationFrame(this.animate)
  }

  destroy() {
    cancelAnimationFrame(this.animationId as number)
    window.removeEventListener('resize', this.onResize)
    this.container.removeEventListener('mousemove', this.onMouseMove)
    this.renderer.dispose()
  }
}