import { Entity } from "../core/Entity"

export class Hero extends Entity {
  private speed = 2
  private target: { x: number; y: number } | null = null

  constructor() {
    super()
    this.sprite.circle(0, 0, 15).fill(0xff0000)
    this.position.set(100, 100)
  }

  setTarget(x: number, y: number) {
    this.target = { x, y }
  }

  update(delta: number) {
    if (!this.target) return
    const dx = this.target.x - this.x
    const dy = this.target.y - this.y
    const dist = Math.hypot(dx, dy)
    if (dist < 1) return
    this.x += (dx / dist) * this.speed * delta
    this.y += (dy / dist) * this.speed * delta
  }
}
