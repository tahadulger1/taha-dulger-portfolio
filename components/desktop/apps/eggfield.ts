/** Yumurta Tarlası'nın kuralları; ekrandan bağımsız. */
export type Cell = {egg: boolean; open: boolean; flag: boolean; near: number};
export type Level = {cols: number; rows: number; eggs: number};
export type Game = Level & {
  cells: Cell[];
  status: 'ready' | 'playing' | 'won' | 'lost';
  /** Kırılan yumurtanın yeri. */
  broken?: number;
};

export const levels = {
  easy: {cols: 9, rows: 9, eggs: 10},
  hard: {cols: 13, rows: 10, eggs: 22}
} satisfies Record<string, Level>;
export type LevelId = keyof typeof levels;

export const newGame = (level: Level): Game => ({
  ...level,
  status: 'ready',
  cells: Array.from({length: level.cols * level.rows}, () => ({egg: false, open: false, flag: false, near: 0}))
});

export function neighbours({cols, rows}: Level, at: number) {
  const x = at % cols;
  const y = Math.floor(at / cols);
  const found: number[] = [];
  for (let ny = Math.max(0, y - 1); ny <= Math.min(rows - 1, y + 1); ny++) {
    for (let nx = Math.max(0, x - 1); nx <= Math.min(cols - 1, x + 1); nx++) {
      if (nx !== x || ny !== y) found.push(ny * cols + nx);
    }
  }
  return found;
}

/** Yumurtalar ilk adımdan sonra saklanır; ilk kare ve çevresi hep boştur. */
function hideEggs(game: Game, first: number, random: () => number): Cell[] {
  const safe = new Set([first, ...neighbours(game, first)]);
  const spots = game.cells.map((_, i) => i).filter((i) => !safe.has(i));
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const eggs = new Set(spots.slice(0, game.eggs));
  return game.cells.map((cell, i) => ({
    ...cell,
    egg: eggs.has(i),
    near: neighbours(game, i).filter((n) => eggs.has(n)).length
  }));
}

/**
 * Kareyi açar. Açık bir sayıya basılırsa ve çevresinde o kadar bayrak varsa
 * kalan komşuları açar.
 */
export function openCell(game: Game, at: number, random: () => number = Math.random): Game {
  if (game.status === 'won' || game.status === 'lost' || game.cells[at].flag) return game;
  const cells = game.status === 'ready' ? hideEggs(game, at, random) : game.cells.map((cell) => ({...cell}));

  let queue = [at];
  if (cells[at].open) {
    const around = neighbours(game, at);
    if (!cells[at].near || around.filter((n) => cells[n].flag).length !== cells[at].near) return game;
    queue = around.filter((n) => !cells[n].open && !cells[n].flag);
    if (!queue.length) return game;
  }

  const broken = queue.find((i) => cells[i].egg);
  if (broken !== undefined) {
    cells[broken].open = true;
    return {...game, cells, status: 'lost', broken};
  }

  while (queue.length) {
    const i = queue.pop()!;
    if (cells[i].open || cells[i].flag) continue;
    cells[i].open = true;
    if (!cells[i].near) queue.push(...neighbours(game, i));
  }

  const won = cells.every((cell) => cell.egg || cell.open);
  if (won) cells.forEach((cell) => (cell.flag = cell.egg));
  return {...game, cells, status: won ? 'won' : 'playing'};
}

export function toggleFlag(game: Game, at: number): Game {
  if (game.status === 'won' || game.status === 'lost' || game.cells[at].open) return game;
  return {...game, cells: game.cells.map((cell, i) => (i === at ? {...cell, flag: !cell.flag} : cell))};
}
