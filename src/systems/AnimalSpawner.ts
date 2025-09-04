import { Game } from '../core/Game';
import { Animal } from '../entities/Animal';

export class AnimalSpawner {
  private game: Game;
  private animals: Animal[];
  private minInterval: number;
  private maxInterval: number;
  private spawnArea: { width: number; height: number };

  constructor(game: Game, animals: Animal[], minInterval = 1000, maxInterval = 5000) {
    this.game = game;
    this.animals = animals;
    this.minInterval = minInterval;
    this.maxInterval = maxInterval;
    this.spawnArea = { width: 600, height: 400 };

    this.scheduleNextSpawn();
  }

  private scheduleNextSpawn() {
    const interval = Math.random() * (this.maxInterval - this.minInterval) + this.minInterval;
    setTimeout(() => {
      this.spawnAnimal();
      this.scheduleNextSpawn();
    }, interval);
  }

  private spawnAnimal() {
    const x = Math.random() * this.spawnArea.width;
    const y = Math.random() * this.spawnArea.height;
    const animal = new Animal(x, y);
    this.animals.push(animal);
    this.game.addEntity(animal);
  }
}
