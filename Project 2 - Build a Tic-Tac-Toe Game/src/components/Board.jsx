import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LINE_COORDINATES,
  formatMoveCoord,
  getBestMove,
  getOpponent,
  getWinnerInfo,
  isBoardFull,
} from '../utils/gameLogic';
import { playMoveSound, playResetSound } from '../utils/sound';

const INITIAL_HISTORY = [
  {
    squares: Array(9).fill(null),
    queues: { X: [], O: [] },
    moveIndex: null,
    player: null,
  },
];

function getNextPlayerFromHistoryLength(moveCount) {
  return moveCount % 2 === 0 ? 'X' : 'O';
}

export function Board({
  variant = 'classic',
  mode = 'pvp',
  difficulty = 'hard',
  humanMark = 'X',
  soundEnabled = false,
  onGameEnd,
}) {
  const [history, setHistory] = useState(() => INITIAL_HISTORY);
  const [viewStep, setViewStep] = useState(0);

  const squareRefs = useRef([]);
  const reportedResultRef = useRef(false);

  const latestStepIndex = history.length - 1;
  const isViewingHistory = viewStep < latestStepIndex;

  // Live game state is always derived from the latest recorded board
  const latestEntry = history[latestStepIndex] || INITIAL_HISTORY[0];
  const latestSquares = latestEntry.squares;
  const latestWinInfo = useMemo(() => getWinnerInfo(latestSquares), [latestSquares]);
  const latestIsDraw = !latestWinInfo && isBoardFull(latestSquares);
  const isGameFinished = Boolean(latestWinInfo || latestIsDraw);

  // Displayed board can be either the live board or a historical snapshot
  const displayedEntry = history[viewStep] || latestEntry;
  const displayedSquares = displayedEntry.squares;
  const displayedWinInfo = useMemo(() => getWinnerInfo(displayedSquares), [displayedSquares]);
  const displayedIsDraw = !displayedWinInfo && isBoardFull(displayedSquares);

  const currentTurnPlayer = getNextPlayerFromHistoryLength(latestStepIndex);
  const aiMark = getOpponent(humanMark);
  const isAiTurn =
    mode === 'ai' &&
    !isGameFinished &&
    !isViewingHistory &&
    currentTurnPlayer === aiMark;

  const canUndo =
    !isGameFinished &&
    latestStepIndex > 0 &&
    !(mode === 'ai' && isAiTurn);

  // Fire onGameEnd once when the live match reaches a win or draw
  useEffect(() => {
    if (!isGameFinished) {
      reportedResultRef.current = false;
      return;
    }

    if (!reportedResultRef.current) {
      reportedResultRef.current = true;
      if (latestWinInfo) {
        onGameEnd?.({
          outcome: latestWinInfo.winner,
          line: latestWinInfo.line,
        });
      } else if (latestIsDraw) {
        onGameEnd?.({
          outcome: 'draw',
          line: null,
        });
      }
    }
  }, [isGameFinished, latestWinInfo, latestIsDraw, onGameEnd]);

  const commitMove = useCallback(
    (index, player) => {
      if (typeof index !== 'number' || index < 0 || index > 8) {
        return false;
      }
      if (isGameFinished || isViewingHistory) {
        return false;
      }
      if (latestSquares[index] !== null) {
        return false;
      }

      const nextSquares = [...latestSquares];
      const latestQueues = latestEntry.queues || { X: [], O: [] };
      const nextPlayerQueue = [...(latestQueues[player] || [])];

      if (variant === 'bolt' && nextPlayerQueue.length >= 3) {
        const oldestIndex = nextPlayerQueue.shift();
        nextSquares[oldestIndex] = null;
      }

      nextSquares[index] = player;
      nextPlayerQueue.push(index);

      const nextHistory = [
        ...history,
        {
          squares: nextSquares,
          queues: {
            ...latestQueues,
            [player]: nextPlayerQueue,
          },
          moveIndex: index,
          player,
        },
      ];

      setHistory(nextHistory);
      setViewStep(nextHistory.length - 1);
      playMoveSound(player, soundEnabled);
      return true;
    },
    [history, isGameFinished, isViewingHistory, latestEntry.queues, latestSquares, soundEnabled, variant]
  );

  // Automatic AI move after a brief 520ms delay
  useEffect(() => {
    if (!isAiTurn) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      const chosenIndex = getBestMove(latestSquares, aiMark, difficulty, {
        variant,
        queues: latestEntry.queues || { X: [], O: [] },
      });
      if (chosenIndex >= 0) {
        commitMove(chosenIndex, aiMark);
      }
    }, 520);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isAiTurn, latestSquares, latestEntry.queues, aiMark, difficulty, variant, commitMove]);

  const handleSquareClick = useCallback(
    (index) => {
      if (isGameFinished || isViewingHistory || isAiTurn) {
        return;
      }
      if (mode === 'ai' && currentTurnPlayer !== humanMark) {
        return;
      }
      commitMove(index, currentTurnPlayer);
    },
    [commitMove, currentTurnPlayer, humanMark, isAiTurn, isGameFinished, isViewingHistory, mode]
  );

  const handleReset = useCallback(() => {
    reportedResultRef.current = false;
    setHistory(INITIAL_HISTORY);
    setViewStep(0);
    playResetSound(soundEnabled);
  }, [soundEnabled]);

  const handleUndo = useCallback(() => {
    if (!canUndo) {
      return;
    }

    // In AI mode, step back past the AI's last response if possible so it's the human's turn again
    let targetStep = latestStepIndex - 1;
    if (mode === 'ai' && targetStep > 0) {
      const stepPlayer = history[targetStep]?.player;
      if (stepPlayer === aiMark) {
        targetStep -= 1;
      }
    }

    const safeStep = Math.max(0, targetStep);
    setHistory(history.slice(0, safeStep + 1));
    setViewStep(safeStep);
  }, [aiMark, canUndo, history, latestStepIndex, mode]);

  const handleSelectHistoryStep = useCallback((stepIndex) => {
    setViewStep(stepIndex);
  }, []);

  const handleBranchFromStep = useCallback(
    (stepIndex) => {
      if (isGameFinished) {
        return;
      }
      const branchedHistory = history.slice(0, stepIndex + 1);
      setHistory(branchedHistory);
      setViewStep(branchedHistory.length - 1);
    },
    [history, isGameFinished]
  );

  // Keyboard navigation and shortcuts (Arrow keys, 1-9, R, Z)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const activeTag = document.activeElement?.tagName;
      const isTextInput =
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
        document.activeElement?.isContentEditable;

      if (isTextInput) {
        return;
      }

      const key = event.key;

      // R: Reset board
      if (key === 'r' || key === 'R') {
        event.preventDefault();
        handleReset();
        return;
      }

      // Z: Undo last move (blocked once finished)
      if (key === 'z' || key === 'Z') {
        if (canUndo) {
          event.preventDefault();
          handleUndo();
        }
        return;
      }

      // 1-9: Place mark on square 1..9
      if (/^[1-9]$/.test(key)) {
        const squareIndex = Number(key) - 1;
        event.preventDefault();
        handleSquareClick(squareIndex);
        return;
      }

      // Arrow keys: Move focus around the 3x3 grid when focused inside .board
      const currentFocusedIndex = squareRefs.current.findIndex(
        (el) => el === document.activeElement
      );
      if (currentFocusedIndex !== -1) {
        const row = Math.floor(currentFocusedIndex / 3);
        const col = currentFocusedIndex % 3;
        let nextRow = row;
        let nextCol = col;

        if (key === 'ArrowRight') {
          nextCol = (col + 1) % 3;
        } else if (key === 'ArrowLeft') {
          nextCol = (col + 2) % 3;
        } else if (key === 'ArrowDown') {
          nextRow = (row + 1) % 3;
        } else if (key === 'ArrowUp') {
          nextRow = (row + 2) % 3;
        } else {
          return;
        }

        event.preventDefault();
        const nextIndex = nextRow * 3 + nextCol;
        squareRefs.current[nextIndex]?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canUndo, handleReset, handleSquareClick, handleUndo]);

  // Required freeCodeCamp contract string
  const winnerMessageText = useMemo(() => {
    if (latestWinInfo) {
      return `Winner: ${latestWinInfo.winner}`;
    }
    if (latestIsDraw) {
      return 'Winner: None';
    }
    return '';
  }, [latestIsDraw, latestWinInfo]);

  const statusBannerText = useMemo(() => {
    if (isViewingHistory) {
      return `Inspecting Move #${viewStep} of ${latestStepIndex} — return to latest move to continue`;
    }
    if (latestWinInfo) {
      return `Game over: ${latestWinInfo.winner} wins the round!`;
    }
    if (latestIsDraw) {
      return 'Game over: Match ended in a draw.';
    }
    if (isAiTurn) {
      return `Computer (${aiMark}) is thinking...`;
    }
    if (mode === 'ai') {
      return `Your turn (${currentTurnPlayer})`;
    }
    return `Current turn: Player ${currentTurnPlayer}`;
  }, [
    aiMark,
    currentTurnPlayer,
    isAiTurn,
    isViewingHistory,
    latestIsDraw,
    latestStepIndex,
    latestWinInfo,
    mode,
    viewStep,
  ]);

  const strikeCoords = displayedWinInfo
    ? LINE_COORDINATES[displayedWinInfo.lineIndex]
    : null;
  const activeQueue = displayedEntry.queues?.[currentTurnPlayer] || [];
  const expiringIndex =
    variant === 'bolt' && !isGameFinished && !isViewingHistory && activeQueue.length >= 3
      ? activeQueue[0]
      : null;

  return (
    <section className="board-panel" aria-label="Tic-Tac-Toe game board">
      <div className="board-status-bar">
        <p className="turn-status" aria-live="polite">
          {statusBannerText}
        </p>
        <p className="winner-message" aria-live="polite">
          {winnerMessageText}
        </p>
      </div>

      <div className="board-stage">
        <div className="board" role="grid" aria-label="3 by 3 Tic-Tac-Toe grid">
          {displayedSquares.map((cell, index) => {
            const row = Math.floor(index / 3) + 1;
            const col = (index % 3) + 1;
            const isWinningCell = Boolean(displayedWinInfo?.line?.includes(index));
            const isLastMove = displayedEntry.moveIndex === index;
            const isExpiring = expiringIndex === index;
            const stateText = cell
              ? `occupied by ${cell}${isExpiring ? ', oldest piece will vanish next' : ''}`
              : 'empty';

            return (
              <button
                key={index}
                ref={(el) => {
                  squareRefs.current[index] = el;
                }}
                type="button"
                role="gridcell"
                className={[
                  'square',
                  cell ? `square--${cell.toLowerCase()}` : '',
                  isWinningCell ? 'is-winning' : '',
                  isLastMove ? 'is-last-move' : '',
                  isExpiring ? 'is-expiring' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={`Row ${row}, Column ${col}, ${stateText}`}
                disabled={Boolean(cell) || isGameFinished || isViewingHistory || isAiTurn}
                onClick={() => handleSquareClick(index)}
              >
                <span className="square__mark" aria-hidden="true">
                  {cell ?? ''}
                </span>
              </button>
            );
          })}
        </div>

        {strikeCoords && (
          <svg
            className="strike-overlay"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              className="strike-line"
              x1={strikeCoords.x1}
              y1={strikeCoords.y1}
              x2={strikeCoords.x2}
              y2={strikeCoords.y2}
            />
          </svg>
        )}
      </div>

      <div className="board-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleUndo}
          disabled={!canUndo}
          title={
            isGameFinished
              ? 'Undo is disabled once a game is finished'
              : 'Undo last move (Shortcut: Z)'
          }
        >
          Undo
        </button>

        {isViewingHistory && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleSelectHistoryStep(latestStepIndex)}
          >
            Back to Latest Move
          </button>
        )}

        <button
          type="button"
          id="reset"
          className="btn-primary"
          onClick={handleReset}
          title="Reset board (Shortcut: R)"
        >
          Reset
        </button>
      </div>

      <div className="history-panel" aria-label="Move history">
        <div className="history-header">
          <h2 className="history-title">Move History</h2>
          {isViewingHistory && !isGameFinished && (
            <button
              type="button"
              className="btn-ghost btn-sm"
              onClick={() => handleBranchFromStep(viewStep)}
            >
              Play from Move #{viewStep}
            </button>
          )}
        </div>

        <ol className="history-list">
          {history.map((entry, stepIndex) => {
            const isSelected = viewStep === stepIndex;
            const coordLabel =
              entry.moveIndex !== null ? formatMoveCoord(entry.moveIndex) : '';
            const pillText =
              stepIndex === 0
                ? 'Start'
                : `#${stepIndex} · ${entry.player} @ ${coordLabel}`;

            return (
              <li key={stepIndex} className="history-item">
                <button
                  type="button"
                  className={`history-pill ${isSelected ? 'is-selected' : ''}`}
                  aria-current={isSelected ? 'step' : undefined}
                  onClick={() => handleSelectHistoryStep(stepIndex)}
                >
                  {pillText}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="shortcut-hint">
        Shortcuts: <strong>1–9</strong> place mark · <strong>Arrow keys</strong> move focus ·{' '}
        <strong>Z</strong> undo · <strong>R</strong> reset
      </p>
    </section>
  );
}