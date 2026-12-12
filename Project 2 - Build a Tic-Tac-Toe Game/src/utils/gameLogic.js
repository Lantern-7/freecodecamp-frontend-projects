export const WINNING_LINES = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3
  [0, 3, 6], // Col 1
  [1, 4, 7], // Col 2
  [2, 5, 8], // Col 3
  [0, 4, 8], // Main diagonal (top-left to bottom-right)
  [2, 4, 6], // Anti-diagonal (top-right to bottom-left)
];

// Normalized SVG coordinates (viewBox="0 0 100 100") aligned to cell centers
// Column centers: 16.67, 50, 83.33 | Row centers: 16.67, 50, 83.33
export const LINE_COORDINATES = [
  { x1: 10, y1: 16.67, x2: 90, y2: 16.67 },
  { x1: 10, y1: 50, x2: 90, y2: 50 },
  { x1: 10, y1: 83.33, x2: 90, y2: 83.33 },
  { x1: 16.67, y1: 10, x2: 16.67, y2: 90 },
  { x1: 50, y1: 10, x2: 50, y2: 90 },
  { x1: 83.33, y1: 10, x2: 83.33, y2: 90 },
  { x1: 12, y1: 12, x2: 88, y2: 88 },
  { x1: 88, y1: 12, x2: 12, y2: 88 },
];

export function getOpponent(player) {
  return player === 'X' ? 'O' : 'X';
}

export function getAvailableMoves(squares) {
  const moves = [];
  for (let i = 0; i < squares.length; i += 1) {
    if (squares[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

export function getWinnerInfo(squares) {
  for (let i = 0; i < WINNING_LINES.length; i += 1) {
    const [a, b, c] = WINNING_LINES[i];
    const mark = squares[a];
    if (mark && mark === squares[b] && mark === squares[c]) {
      return {
        winner: mark,
        line: [a, b, c],
        lineIndex: i,
      };
    }
  }
  return null;
}

export function isBoardFull(squares) {
  return squares.every((cell) => cell !== null);
}

export function isGameOver(squares) {
  return getWinnerInfo(squares) !== null || isBoardFull(squares);
}

export function formatMoveCoord(index) {
  if (typeof index !== 'number' || index < 0 || index > 8) {
    return '';
  }
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  return `R${row}·C${col}`;
}

function scoreTerminalState(squares, depth, aiPlayer, humanPlayer) {
  const winInfo = getWinnerInfo(squares);
  if (winInfo) {
    if (winInfo.winner === aiPlayer) {
      return 10 - depth;
    }
    if (winInfo.winner === humanPlayer) {
      return depth - 10;
    }
  }
  if (isBoardFull(squares)) {
    return 0;
  }
  return null;
}

export function minimax(
  squares,
  depth,
  isMaximizing,
  aiPlayer,
  humanPlayer = getOpponent(aiPlayer),
  alpha = -Infinity,
  beta = Infinity
) {
  const terminalScore = scoreTerminalState(squares, depth, aiPlayer, humanPlayer);
  if (terminalScore !== null) {
    return terminalScore;
  }

  const available = getAvailableMoves(squares);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < available.length; i += 1) {
      const move = available[i];
      squares[move] = aiPlayer;
      const score = minimax(squares, depth + 1, false, aiPlayer, humanPlayer, alpha, beta);
      squares[move] = null;

      if (score > bestScore) {
        bestScore = score;
      }
      if (bestScore > alpha) {
        alpha = bestScore;
      }
      if (beta <= alpha) {
        break; // Prune remaining branches
      }
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (let i = 0; i < available.length; i += 1) {
    const move = available[i];
    squares[move] = humanPlayer;
    const score = minimax(squares, depth + 1, true, aiPlayer, humanPlayer, alpha, beta);
    squares[move] = null;

    if (score < bestScore) {
      bestScore = score;
    }
    if (bestScore < beta) {
      beta = bestScore;
    }
    if (beta <= alpha) {
      break; // Prune remaining branches
    }
  }
  return bestScore;
}

function pickRandomItem(items) {
  const idx = Math.floor(Math.random() * items.length);
  return items[idx];
}

function applyBoltMove(squares, queues, index, player) {
  const nextSquares = [...squares];
  const nextQueue = [...(queues[player] || [])];

  if (nextQueue.length >= 3) {
    const oldestIndex = nextQueue.shift();
    nextSquares[oldestIndex] = null;
  }

  nextSquares[index] = player;
  nextQueue.push(index);

  return {
    squares: nextSquares,
    queues: {
      ...queues,
      [player]: nextQueue,
    },
  };
}

function minimaxBolt(
  squares,
  queues,
  depth,
  isMaximizing,
  aiPlayer,
  humanPlayer,
  alpha,
  beta,
  maxDepth = 6
) {
  const winInfo = getWinnerInfo(squares);
  if (winInfo) {
    return winInfo.winner === aiPlayer ? 10 - depth : depth - 10;
  }
  if (depth >= maxDepth) {
    return 0;
  }

  const available = getAvailableMoves(squares);
  if (available.length === 0) {
    return 0;
  }

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < available.length; i += 1) {
      const move = available[i];
      const next = applyBoltMove(squares, queues, move, aiPlayer);
      const score = minimaxBolt(
        next.squares,
        next.queues,
        depth + 1,
        false,
        aiPlayer,
        humanPlayer,
        alpha,
        beta,
        maxDepth
      );

      if (score > bestScore) bestScore = score;
      if (bestScore > alpha) alpha = bestScore;
      if (beta <= alpha) break;
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (let i = 0; i < available.length; i += 1) {
    const move = available[i];
    const next = applyBoltMove(squares, queues, move, humanPlayer);
    const score = minimaxBolt(
      next.squares,
      next.queues,
      depth + 1,
      true,
      aiPlayer,
      humanPlayer,
      alpha,
      beta,
      maxDepth
    );

    if (score < bestScore) bestScore = score;
    if (bestScore < beta) beta = bestScore;
    if (beta <= alpha) break;
  }
  return bestScore;
}

export function getBestMove(squares, aiPlayer = 'O', difficulty = 'hard', options = {}) {
  const { variant = 'classic', queues = { X: [], O: [] } } = options;
  const available = getAvailableMoves(squares);
  if (available.length === 0) {
    return -1;
  }

  if (difficulty === 'easy') {
    return pickRandomItem(available);
  }

  // Medium blends optimal play (~55%) with casual moves (~45%)
  if (difficulty === 'medium' && Math.random() < 0.45) {
    return pickRandomItem(available);
  }

  // On a completely empty board, center + corners are all optimal in Tic-Tac-Toe;
  // picking randomly among them adds natural opening variety without extra search cost.
  if (available.length === 9) {
    const strongOpenings = [0, 2, 4, 6, 8];
    return pickRandomItem(strongOpenings);
  }

  const humanPlayer = getOpponent(aiPlayer);
  let bestScore = -Infinity;
  let bestMoves = [];

  if (variant === 'bolt') {
    for (let i = 0; i < available.length; i += 1) {
      const move = available[i];
      const next = applyBoltMove(squares, queues, move, aiPlayer);
      const score = minimaxBolt(
        next.squares,
        next.queues,
        0,
        false,
        aiPlayer,
        humanPlayer,
        -Infinity,
        Infinity
      );

      if (score > bestScore) {
        bestScore = score;
        bestMoves = [move];
      } else if (score === bestScore) {
        bestMoves.push(move);
      }
    }

    return pickRandomItem(bestMoves);
  }

  const boardCopy = [...squares];

  for (let i = 0; i < available.length; i += 1) {
    const move = available[i];
    boardCopy[move] = aiPlayer;
    const score = minimax(boardCopy, 0, false, aiPlayer, humanPlayer, -Infinity, Infinity);
    boardCopy[move] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return pickRandomItem(bestMoves);
}