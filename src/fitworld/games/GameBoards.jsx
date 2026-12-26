import React, { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';

const CHESS_GLYPHS = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function resolveName(members, userId) {
  return members?.find((m) => m.userId === userId)?.displayName || 'Người chơi';
}

export function ChessBoard({ game, selfId, members, onAction }) {
  const [selected, setSelected] = useState(null);
  const chess = useMemo(() => new Chess(game.fen), [game.fen]);
  const myColor = game.players?.w === selfId ? 'w' : game.players?.b === selfId ? 'b' : null;
  const isMyTurn = game.status === 'playing' && myColor === game.turn;
  const board = chess.board();
  const rows = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
  const cols = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  const legalTargets = useMemo(() => {
    if (!selected) return new Set();
    return new Set(chess.moves({ square: selected, verbose: true }).map((m) => m.to));
  }, [chess, selected]);

  const handleSquareClick = (sq) => {
    if (!isMyTurn) return;
    if (selected && legalTargets.has(sq)) {
      onAction({ from: selected, to: sq, promotion: 'q' });
      setSelected(null);
      return;
    }
    const piece = chess.get(sq);
    if (piece && piece.color === myColor) setSelected(sq);
    else setSelected(null);
  };

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        <span>Trắng: <strong>{resolveName(members, game.players?.w)}</strong></span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `Người thắng: ${resolveName(members, game.winnerId)} (${game.outcome})` : `Hòa (${game.outcome})`)
            : (isMyTurn ? 'Lượt của bạn!' : 'Đợi đối thủ…') + (game.inCheck ? ' · CHIẾU!' : '')}
        </span>
        <span>Đen: <strong>{resolveName(members, game.players?.b)}</strong></span>
      </div>

      <div className="fw-chess-grid" role="grid" aria-label="Bàn cờ vua">
        {rows.map((r) => cols.map((c) => {
          const piece = board[r][c];
          const sq = `${FILES[c]}${8 - r}`;
          const isLight = (r + c) % 2 === 0;
          const isSelected = selected === sq;
          const isTarget = legalTargets.has(sq);
          return (
            <button
              key={sq}
              type="button"
              className={`fw-chess-sq ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isTarget ? 'target' : ''}`}
              onClick={() => handleSquareClick(sq)}
            >
              {piece ? <span className={`fw-chess-piece ${piece.color}`}>{CHESS_GLYPHS[piece.color + piece.type]}</span> : null}
              {isTarget && !piece ? <span className="fw-chess-dot" /> : null}
            </button>
          );
        }))}
      </div>

      {game.history?.length > 0 && (
        <div className="fw-chess-history">
          {game.history.slice(-12).map((h, i) => (
            <span key={i}>{h.san}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function TicTacToeBoard({ game, selfId, members, onAction }) {
  const mySym = game.players?.X === selfId ? 'X' : game.players?.O === selfId ? 'O' : null;
  const isMyTurn = game.status === 'playing' && mySym === game.turn;
  const winSet = new Set(game.winLine || []);

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        <span>X: <strong>{resolveName(members, game.players?.X)}</strong></span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `Thắng: ${resolveName(members, game.winnerId)}` : 'Hòa!')
            : (isMyTurn ? `Lượt bạn (${mySym})` : `Đợi ${game.turn}…`)}
        </span>
        <span>O: <strong>{resolveName(members, game.players?.O)}</strong></span>
      </div>
      <div className="fw-ttt-grid">
        {game.board.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            className={`fw-ttt-cell ${cell ? `val-${cell}` : ''} ${winSet.has(idx) ? 'win' : ''}`}
            disabled={!isMyTurn || Boolean(cell)}
            onClick={() => onAction({ index: idx })}
          >
            {cell || ''}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ConnectFourBoard({ game, selfId, members, onAction }) {
  const mySym = game.players?.R === selfId ? 'R' : game.players?.Y === selfId ? 'Y' : null;
  const isMyTurn = game.status === 'playing' && mySym === game.turn;

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        <span>🔴 {resolveName(members, game.players?.R)}</span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `Thắng: ${resolveName(members, game.winnerId)}` : 'Hòa!')
            : (isMyTurn ? 'Chọn cột thả quân!' : 'Đợi đối thủ…')}
        </span>
        <span>🟡 {resolveName(members, game.players?.Y)}</span>
      </div>
      <div className="fw-c4-drop-row">
        {[0, 1, 2, 3, 4, 5, 6].map((col) => (
          <button key={col} type="button" disabled={!isMyTurn} onClick={() => onAction({ col })}>↓</button>
        ))}
      </div>
      <div className="fw-c4-grid">
        {game.board.map((row, rIdx) => row.map((cell, cIdx) => (
          <div key={`${rIdx}-${cIdx}`} className="fw-c4-slot">
            <span className={`fw-c4-disc ${cell === 'R' ? 'red' : cell === 'Y' ? 'yellow' : ''}`} />
          </div>
        )))}
      </div>
    </div>
  );
}

export function CheckersBoard({ game, selfId, members, onAction }) {
  const [selected, setSelected] = useState(null);
  const myColor = game.players?.r === selfId ? 'r' : game.players?.b === selfId ? 'b' : null;
  const isMyTurn = game.status === 'playing' && myColor === game.turn;

  const handleCell = (r, c) => {
    if (!isMyTurn) return;
    const piece = game.board[r][c];
    if (selected) {
      if (selected.r === r && selected.c === c) {
        setSelected(null);
        return;
      }
      if (!piece) {
        onAction({ fromR: selected.r, fromC: selected.c, toR: r, toC: c });
        setSelected(null);
        return;
      }
    }
    if (piece && piece.color === myColor) {
      setSelected({ r, c });
    }
  };

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        <span>🔴 {resolveName(members, game.players?.r)}</span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `Thắng: ${resolveName(members, game.winnerId)}` : 'Hòa!')
            : (isMyTurn ? 'Lượt của bạn' : 'Đợi đối thủ…')}
        </span>
        <span>⚫ {resolveName(members, game.players?.b)}</span>
      </div>
      <div className="fw-chess-grid">
        {game.board.map((row, r) => row.map((cell, c) => {
          const isDark = (r + c) % 2 === 1;
          const isSel = selected?.r === r && selected?.c === c;
          return (
            <button
              key={`${r}-${c}`}
              type="button"
              className={`fw-chess-sq ${isDark ? 'dark' : 'light'} ${isSel ? 'selected' : ''}`}
              onClick={() => handleCell(r, c)}
            >
              {cell ? (
                <span className={`fw-checker-disc ${cell.color === 'r' ? 'red' : 'black'} ${cell.king ? 'king' : ''}`}>
                  {cell.king ? '♛' : ''}
                </span>
              ) : null}
            </button>
          );
        }))}
      </div>
    </div>
  );
}

export function MemoryCardBoard({ game, selfId, members, onAction }) {
  const isMyTurn = game.status === 'playing' && game.turnUserId === selfId;

  useEffect(() => {
    if (!game.pendingHide || !isMyTurn) return undefined;
    const t = setTimeout(() => {
      onAction({ kind: 'ack-hide' });
    }, 950);
    return () => clearTimeout(t);
  }, [game.pendingHide, isMyTurn, onAction]);

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        {game.playerIds.map((uid) => (
          <span key={uid} className={game.turnUserId === uid && game.status === 'playing' ? 'is-turn' : ''}>
            {resolveName(members, uid)}: <strong>{game.scores?.[uid] || 0}</strong>
          </span>
        ))}
      </div>
      <div className="fw-memory-grid">
        {game.cards.map((card) => {
          const revealed = card.matched || card.symbol !== null;
          return (
            <button
              key={card.index}
              type="button"
              className={`fw-memory-card ${revealed ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
              disabled={!isMyTurn || revealed || game.pendingHide}
              onClick={() => onAction({ index: card.index })}
            >
              {revealed ? card.symbol : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ReactionGameBoard({ game, selfId, members, onAction }) {
  const myTime = game.times?.[selfId];
  const isGo = Boolean(game.isGo) || Date.now() >= (game.goAt || Infinity);

  return (
    <div className="fw-game-wrap">
      <button
        type="button"
        className={`fw-reaction-pad ${isGo ? 'is-go' : 'is-wait'} ${myTime != null ? 'is-done' : ''}`}
        disabled={myTime != null || game.status !== 'playing'}
        onClick={() => onAction({ kind: 'click' })}
      >
        {myTime === 'early'
          ? 'Bấm hơi sớm rồi! 😅'
          : typeof myTime === 'number'
            ? `${myTime} ms`
            : isGo
              ? 'BẤM NGAY! ⚡'
              : 'CHỜ MÀU XANH…'}
      </button>
      <div className="fw-reaction-results">
        {game.playerIds.map((uid) => {
          const val = game.times?.[uid];
          return (
            <div key={uid} className={`fw-reaction-row ${game.winnerId === uid ? 'winner' : ''}`}>
              <span>{resolveName(members, uid)}</span>
              <strong>{val == null ? 'Đang chờ…' : val === 'early' ? 'Bấm sớm' : `${val} ms`}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ActiveGameBoard({ gameType, game, selfId, members, onAction }) {
  if (!game) return null;
  if (gameType === 'chess') return <ChessBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'tic-tac-toe') return <TicTacToeBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'connect-four') return <ConnectFourBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'checkers') return <CheckersBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'memory-card') return <MemoryCardBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'reaction-test') return <ReactionGameBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  return null;
}
