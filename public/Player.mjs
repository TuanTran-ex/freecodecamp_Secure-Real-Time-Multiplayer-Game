class Player {
  constructor({x, y, score, id}) {
    this.x = x;
    this.y = y;
    this.score = score;
    this.id = id;
  }

  movePlayer(dir, speed) {
    switch (dir) {
      case 'up':
        this.y -= speed;
        break;
      case 'down':
        this.y += speed;
        break;
      case 'left':
        this.x -= speed;
        break;
      case 'right':
        this.x += speed;
        break;
      default:
        break;
    }
  }

  collision(item) {
    if (this.x === item.x && this.y === item.y) {
      return true;
    }
    
    return false;
  }

  calculateRank(arr) {
    let rank = 1;
    for (const player of arr) {
      if (player.score > this.score) {
        rank++;
      }
    }
    
    return `Rank: ${rank}/${arr.length}`;
  }
}

export default Player;
