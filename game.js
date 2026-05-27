export const COLOURS = {
  orange: { name: "orange", displayColour: "orange" },
  red: { name: "red", displayColour: "red" },
  blue: { name: "blue", displayColour: "blue" },
  black: { name: "black", displayColour: "black" },
};

const colourList = Object.values(COLOURS);

export class Tile {
  /**
   * @param {boolean} joker
   * @param {number?} number
   * @param {object?} colour
   */
  constructor(joker, number, colour) {
    if (joker) {
      /** @type {boolean} */
      this.joker = true;
    } else {
      /** @type {number} */
      this.number = number;
      /** @type {object} */
      this.colour = colour;
    }
  }
}

export class Player {
  constructor() {
    /** @type {Tile[]} */
    this.tiles = [];
  }
}

/**
 * @typedef {"same" | "increasing"} SetType
 */

export class TileSet {
  /**
   * @param {Tile[]} tiles
   * @param {SetType} type
   */
  constructor(tiles, type) {
    /** @type {Tile[]} */
    this.tiles = tiles;

    /** @type {SetType} */
    this.type = type;

    const anchorIndex = tiles.findIndex((tile) => !tile.joker);
    const anchor =
      type === "increasing"
        ? tiles[anchorIndex].number - anchorIndex
        : tiles[anchorIndex].number;

    /** @type {number} */
    this.value = this.tiles
      .map((tile, index) =>
        tile.joker ? (type === "same" ? anchor : anchor + index) : tile.number,
      )
      .reduce((a, b) => a + b, 0);
  }
}

const shuffle = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export class RummikubGame {
  /**
   * @param {number} players
   */
  constructor(players) {
    this.tiles = shuffle(
      Array(106)
        .fill(0)
        .map((_, i) => {
          if (i >= 104) return new Tile(true);

          const number = (i % 13) + 1;
          const colour = colourList[Math.floor(i / 13) % 4];
          return new Tile(false, number, colour);
        }),
    );

    this.players = Array(players)
      .fill(0)
      .map(() => new Player());

    for (const player of this.players) {
      for (let i = 0; i < 14; i++) {
        player.tiles.push(this.tiles.pop());
      }
    }
  }
}
