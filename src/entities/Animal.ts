import { Entity } from '../core/Entity';

const FIELD_WIDTH = 800;
const FIELD_HEIGHT = 600;

const YARD_X = 600;
const YARD_Y = 400;
const YARD_W = 150;
const YARD_H = 150;

export class Animal extends Entity {
  public isFollowing = false;
  public followTarget: Entity | null = null;
  private speed = 2;
  private patrolTarget: { x: number; y: number } | null = null;
  private patrolRadius = 100;

  constructor(x: number, y: number) {
    super();
    this.sprite.circle(0, 0, 10).fill(0xffffff);
    this.position.set(x, y);
  }

  update(delta: number) {
    if (this.isFollowing && this.followTarget) {
      this.moveTowards(this.followTarget.x, this.followTarget.y, delta);
    } else {
      this.patrol(delta);
    }
  }

  private moveTowards(targetX: number, targetY: number, delta: number) {
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 1) {
      this.x += (dx / dist) * this.speed * delta;
      this.y += (dy / dist) * this.speed * delta;
    }

    this.x = Math.min(Math.max(this.x, 0), FIELD_WIDTH);
    this.y = Math.min(Math.max(this.y, 0), FIELD_HEIGHT);
  }

  private patrol(delta: number) {
    if (
      !this.patrolTarget ||
      Math.hypot(this.x - this.patrolTarget.x, this.y - this.patrolTarget.y) < 5
    ) {
      let newX: number;
      let newY: number;

      do {
        newX = this.x + (Math.random() - 0.5) * this.patrolRadius * 2;
        newY = this.y + (Math.random() - 0.5) * this.patrolRadius * 2;

        newX = Math.min(Math.max(newX, 0), FIELD_WIDTH);
        newY = Math.min(Math.max(newY, 0), FIELD_HEIGHT);
      } while (
        newX >= YARD_X &&
        newX <= YARD_X + YARD_W &&
        newY >= YARD_Y &&
        newY <= YARD_Y + YARD_H
      );

      this.patrolTarget = { x: newX, y: newY };
    }

    this.moveTowards(this.patrolTarget.x, this.patrolTarget.y, delta);
  }
}
