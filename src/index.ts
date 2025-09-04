import { Game } from './core/Game';
import { Hero } from './entities/Hero';
import { Animal } from './entities/Animal';
import { Yard } from './entities/Yard';
import { PointerEvent } from './systems/PointerEvent';
import { ScoreSystem } from './systems/Score';
import { AnimalSpawner } from './systems/AnimalSpawner';

export const FIELD_WIDTH = 800;
export const FIELD_HEIGHT = 600;

const MIN_ANIMALS_AMOUNT = 5;
const MAX_ANIMALS_AMOUNT = 20;

const MIN_SPAWN_INTERVAL = 1000;
const MAX_SPAWN_INTERVAL = 10000;

async function main() {
  const game = new Game(FIELD_WIDTH, FIELD_HEIGHT);
  await game.init();

  const hero = new Hero();
  game.addEntity(hero);

  new PointerEvent(game, hero);

  const scoreSystem = new ScoreSystem(game.app);

  const yard = new Yard(600, 400, 150, 150);
  game.addEntity(yard);

  const animals: Animal[] = [];
  const amount = Math.floor(
    Math.random() * (MAX_ANIMALS_AMOUNT - MIN_ANIMALS_AMOUNT + 1) + MIN_ANIMALS_AMOUNT + 0.999,
  );

  for (let i = 0; i < amount; i++) {
    const animal = new Animal(Math.random() * 600, Math.random() * 400);
    animals.push(animal);
    game.addEntity(animal);
  }

  new AnimalSpawner(game, animals, MIN_SPAWN_INTERVAL, MAX_SPAWN_INTERVAL);

  game.app.ticker.add((time) => {
    hero.update(time.deltaTime);

    animals.forEach((animal, index) => {
      if (!animal.isFollowing && animals.filter((a) => a.isFollowing).length < 5) {
        if (Math.hypot(hero.x - animal.x, hero.y - animal.y) < 30) {
          animal.isFollowing = true;
          animal.followTarget = hero;
        }
      }

      const b = yard.getBounds();
      const insideYard =
        animal.x >= b.x &&
        animal.x <= b.x + b.width &&
        animal.y >= b.y &&
        animal.y <= b.y + b.height;

      if (insideYard && animal.isFollowing) {
        scoreSystem.add(1);
        game.removeEntity(animal);
        animals.splice(index, 1);
      }

      animal.update(time.deltaTime);
    });
  });
}

main();
