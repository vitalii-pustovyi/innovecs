import { Application, Graphics } from 'pixi.js';

export class Game {
  public app: Application;
  private width: number;
  private height: number;
  public playfield: Graphics;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.app = new Application();
    this.playfield = new Graphics();
    this.playfield.rect(0, 0, width, height).fill(0x228b22);
    this.playfield.eventMode = 'static';
  }

  async init() {
    await this.app.init({
      width: this.width,
      height: this.height,
      background: 0x000000,
    });

    document.body.appendChild(this.app.canvas);

    this.app.stage.addChild(this.playfield);
  }

  addEntity(entity: any) {
    this.app.stage.addChild(entity);
  }

  removeEntity(entity: any) {
    this.app.stage.removeChild(entity);
  }
}
