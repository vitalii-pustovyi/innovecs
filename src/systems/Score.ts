import { Application, Text } from 'pixi.js';

export class ScoreSystem {
  private score = 0;
  private text: Text;

  constructor(app: Application) {
    this.text = new Text({
      text: 'Score: 0',
      style: {
        fontSize: 24,
        fill: 0xffffff,
      },
    });
    this.text.position.set(10, 10);
    app.stage.addChild(this.text);
  }

  add(points: number) {
    this.score += points;
    this.text.text = `Score: ${this.score}`;
  }
}
