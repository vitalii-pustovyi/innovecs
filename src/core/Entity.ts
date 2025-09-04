import { Container, Graphics } from "pixi.js"

export abstract class Entity extends Container {
  public sprite: Graphics

  constructor() {
    super()
    this.sprite = new Graphics()
    this.addChild(this.sprite)
  }

  abstract update(delta: number): void
}
