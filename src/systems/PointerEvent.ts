import { Hero } from "../entities/Hero"
import { Game } from "../core/Game"

export class PointerEvent {
  constructor(game: Game, hero: Hero) {
    game.app.stage.eventMode = "static"
    game.app.stage.on("pointerdown", (e) => {
      const pos = e.global
      hero.setTarget(pos.x, pos.y)
    })
  }
}
