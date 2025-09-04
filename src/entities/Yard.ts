import { Graphics } from 'pixi.js';

export class Yard extends Graphics {
  constructor(x: number, y: number, w: number, h: number) {
    super();
    this.rect(0, 0, w, h).fill(0xffff00);
    this.position.set(x, y);
  }
}
