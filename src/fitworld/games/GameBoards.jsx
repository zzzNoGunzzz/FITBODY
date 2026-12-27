import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { playFitWorldSfx } from '../sfx.js';
import { burstAtEl, popEl, shakeEl } from '../fx.js';

// Shared SFX settings, injected by the Hub (respects mute + volume).
let sfxSettings = { enabled: true, volume: 70 };
export function configureBoardSfx(next) {
  sfxSettings = { enabled: next?.enabled !== false, volume: next?.volume ?? 70 };
}
const sfx = (kind) => playFitWorldSfx(kind, sfxSettings);

// 3D tilt + specular handling for game cards (pointer-only; disabled for touch/low).
export function useCardTilt(enabled) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!enabled) {
      el.style.transform = '';
      return undefined;
    }
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('is-tilting');
      el.style.transform = `perspective(700px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-3px)`;
    };
    const onLeave = () => {
      el.classList.remove('is-tilting');
      el.style.transform = '';
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      onLeave();
    };
  }, [enabled]);
  return ref;
}

export function GameCard({ game: g, selected, roomsCount, tiltEnabled, onSelect, onCreate }) {
  const ref = useCardTilt(tiltEnabled);
  return (
    <article ref={ref} className={`fw-game-card fw-tilt-card ${selected ? 'is-selected' : ''}`}>
      <button
        type="button"
        className="fw-game-thumb-btn"
        onClick={onSelect}
        aria-label={`Xem ${g.name}`}
      >
        {g.art && <img className="fw-game-thumb" src={g.art} alt={g.name} loading="lazy" />}
        <span className="fw-game-badge">{g.players}</span>
        <span className="fw-game-cat">{g.category === 'board' ? 'Board' : g.category === 'card' ? 'Card' : 'Mini game'}</span>
        <span className={`fw-game-live-dot ${roomsCount > 0 ? '' : 'is-none'}`}>
          <i />{roomsCount > 0 ? `${roomsCount} phòng đang mở` : 'Chưa có phòng'}
        </span>
      </button>
      <div className="fw-game-body">
        <h3>{g.name}</h3>
        <p>{g.desc}</p>
        <div className="fw-game-meta">
          <span><Clock11 /> {g.duration}</span>
          <span><Flame11 /> {g.difficulty}</span>
        </div>
        <div className="fw-game-actions">
          <button type="button" className="fw-btn-primary sm" onClick={onCreate}>
            Tạo phòng chơi
          </button>
        </div>
      </div>
    </article>
  );
}

// Tiny inline glyphs (kept local to avoid an extra lucide tree-shake import here).
function Clock11() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </svg>
  );
}
function Flame11() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22c4.4 0 7-2.8 7-6.5 0-3-2-5.5-3.5-7C14 7 13 5 13 2c-3 2-4.5 4.5-4.5 7 0 1-1-.5-1.5-2C5.5 8.5 5 10.5 5 12.5 5 19.2 7.6 22 12 22Z" />
    </svg>
  );
}

function ChessPiece({ color, type }) {
  const fill = color === 'w' ? '#f8fafc' : '#1e293b';
  const stroke = color === 'w' ? '#334155' : '#f8fafc';
  const common = { fill, stroke, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <svg className="fw-chess-svg-piece" viewBox="0 0 64 64" aria-hidden="true">
      {type === 'p' && (
        <>
          <circle cx="32" cy="18" r="9" {...common} />
          <path d="M23 27c1 9-2 12-7 18h32c-5-6-8-9-7-18-5 4-13 4-18 0Z" {...common} />
          <rect x="13" y="46" width="38" height="8" rx="4" {...common} />
          <rect x="19" y="54" width="26" height="5" rx="2.5" {...common} />
        </>
      )}
      {type === 'r' && (
        <>
          <path d="M15 13h8v8h6v-8h6v8h6v-8h8v15H15Z" {...common} />
          <path d="M18 28h28l-4 20H22Z" {...common} />
          <rect x="13" y="48" width="38" height="9" rx="3" {...common} />
        </>
      )}
      {type === 'b' && (
        <>
          <path d="M32 8c-8 7-13 13-10 20 2 5 7 7 10 9 3-2 8-4 10-9 3-7-2-13-10-20Z" {...common} />
          <path d="M29 19l6 9M32 37v11" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M23 37h18l-4 11H27Z" {...common} />
          <rect x="13" y="48" width="38" height="9" rx="4" {...common} />
        </>
      )}
      {type === 'n' && (
        <>
          <path d="M15 49c2-13 8-24 19-31l8 7c7 7 9 15 7 24H15Z" {...common} />
          <path d="M34 18c-1-7 3-10 9-10-1 5 2 8 6 11" fill="none" stroke={stroke} strokeWidth="5" />
          <circle cx="42" cy="29" r="2.2" fill={stroke} />
          <path d="M18 49h34v8H13v-5Z" {...common} />
        </>
      )}
      {type === 'q' && (
        <>
          <circle cx="14" cy="15" r="4" {...common} /><circle cx="32" cy="10" r="4" {...common} /><circle cx="50" cy="15" r="4" {...common} />
          <path d="M16 18l10 18h12l10-18-10 12-6-12-6 12Z" {...common} />
          <path d="M23 36h18l5 12H18Z" {...common} />
          <rect x="13" y="48" width="38" height="9" rx="4" {...common} />
        </>
      )}
      {type === 'k' && (
        <>
          <path d="M32 7v12M26 13h12" fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
          <path d="M32 19c-8 0-13 7-13 15 0 6 5 10 13 12 8-2 13-6 13-12 0-8-5-15-13-15Z" {...common} />
          <path d="M23 36h18l5 12H18Z" {...common} />
          <rect x="13" y="48" width="38" height="9" rx="4" {...common} />
        </>
      )}
    </svg>
  );
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function resolveName(members, userId) {
  return members?.find((m) => m.userId === userId)?.displayName || 'Người chơi';
}

export function ChessBoard({ game, selfId, members, onAction, matchActive = true }) {
  const [selected, setSelected] = useState(null);
  const [promotionMove, setPromotionMove] = useState(null);
  const chess = useMemo(() => new Chess(game.fen), [game.fen]);
  const gridRef = useRef(null);
  const myColor = game.players?.w === selfId ? 'w' : game.players?.b === selfId ? 'b' : null;
  const isMyTurn = matchActive && game.status === 'playing' && myColor === game.turn;
  const board = chess.board();
  const rows = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
  const cols = myColor === 'b' ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

  const legalTargets = useMemo(() => {
    if (!selected) return new Set();
    return new Set(chess.moves({ square: selected, verbose: true }).map((m) => m.to));
  }, [chess, selected]);

  const handleSquareClick = (sq) => {
    if (!isMyTurn || promotionMove) return;
    if (selected && legalTargets.has(sq)) {
      const piece = chess.get(selected);
      const pawnPromotes = piece?.type === 'p' && (sq.endsWith('8') || sq.endsWith('1'));
      const isCapture = Boolean(chess.get(sq)) || piece?.flags?.includes('e'); // en passant
      if (pawnPromotes) {
        sfx('move');
        setPromotionMove({ from: selected, to: sq });
        return;
      }
      sfx(isCapture ? 'capture' : 'move');
      if (isCapture) shakeEl(gridRef.current, 'sm');
      onAction({ from: selected, to: sq, promotion: 'q', actionId: `chess-${selected}-${sq}-${Date.now()}` });
      setSelected(null);
      return;
    }
    const piece = chess.get(sq);
    if (piece && piece.color === myColor) {
      sfx('tap');
      setSelected(sq);
    } else {
      setSelected(null);
    }
  };

  const lastMove = game.history?.length ? game.history[game.history.length - 1] : null;
  const prevHistoryLen = useRef(game.history?.length || 0);
  useEffect(() => {
    const len = game.history?.length || 0;
    if (len > prevHistoryLen.current) {
      const last = game.history[len - 1];
      if (last?.captured) sfx('capture');
    }
    prevHistoryLen.current = len;
  }, [game.history]);

  const choosePromotion = (promotion) => {
    if (!promotionMove) return;
    sfx('success');
    onAction({
      from: promotionMove.from,
      to: promotionMove.to,
      promotion,
      actionId: `chess-${promotionMove.from}-${promotionMove.to}-${promotion}-${Date.now()}`,
    });
    setPromotionMove(null);
    setSelected(null);
  };

  return (
    <div className="fw-game-wrap fw-chess-game">
      <div className="fw-game-status-bar">
        <span>Trắng: <strong>{resolveName(members, game.players?.w)}</strong></span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `Người thắng: ${resolveName(members, game.winnerId)} (${game.outcome})` : `Hòa (${game.outcome})`)
            : (isMyTurn ? 'Lượt của bạn!' : 'Đợi đối thủ…') + (game.inCheck ? ' · CHIẾU!' : '')}
        </span>
        <span>Đen: <strong>{resolveName(members, game.players?.b)}</strong></span>
      </div>

      <div className="fw-chess-grid" ref={gridRef} role="grid" aria-label="Bàn cờ vua">
        {rows.map((r) => cols.map((c) => {
          const piece = board[r][c];
          const sq = `${FILES[c]}${8 - r}`;
          const isLight = (r + c) % 2 === 0;
          const isSelected = selected === sq;
          const isTarget = legalTargets.has(sq);
          const isLastMove = lastMove && (lastMove.from === sq || lastMove.to === sq);
          const isJustMoved = lastMove?.to === sq;
          const isCheck = game.inCheck && piece?.type === 'k' && piece.color === chess.turn();
          const rankLabel = c === (myColor === 'b' ? 7 : 0) ? 8 - r : null;
          const fileLabel = r === (myColor === 'b' ? 0 : 7) ? FILES[c] : null;
          return (
            <button
              key={sq}
              type="button"
              className={`fw-chess-sq ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isTarget ? 'target' : ''} ${isLastMove ? 'last-move' : ''} ${isJustMoved ? 'just-moved' : ''} ${isCheck ? 'in-check' : ''}`}
              onClick={() => handleSquareClick(sq)}
            >
              {rankLabel && <span className="fw-chess-coordinate rank">{rankLabel}</span>}
              {fileLabel && <span className="fw-chess-coordinate file">{fileLabel}</span>}
              {piece ? <ChessPiece color={piece.color} type={piece.type} /> : null}
              {isTarget && !piece ? <span className="fw-chess-dot" /> : null}
              {isTarget && piece ? <span className="fw-chess-capture-ring" /> : null}
            </button>
          );
        }))}
      </div>

      {promotionMove && (
        <div className="fw-promotion-dialog" role="dialog" aria-label="Chọn quân phong cấp">
          {['q', 'r', 'b', 'n'].map((type) => (
            <button key={type} type="button" onClick={() => choosePromotion(type)} aria-label={`Phong cấp thành ${type}`}>
              <ChessPiece color={myColor} type={type} />
            </button>
          ))}
        </div>
      )}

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
  const gridRef = useRef(null);
  const prevLen = useRef((game.board || []).filter(Boolean).length);

  useEffect(() => {
    const len = (game.board || []).filter(Boolean).length;
    if (len > prevLen.current) sfx('move');
    if (game.winLine && game.status === 'finished') {
      sfx(game.winnerId === selfId ? 'win' : game.winnerId ? 'lose' : 'miss');
      burstAtEl(gridRef.current, { count: 16, shape: 'spark' });
    }
    prevLen.current = len;
  }, [game.board, game.winLine, game.status, game.winnerId, selfId]);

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
      <div className="fw-ttt-grid" ref={gridRef}>
        {game.board.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            className={`fw-ttt-cell ${cell ? `val-${cell}` : ''} ${winSet.has(idx) ? 'win' : ''}`}
            disabled={!isMyTurn || Boolean(cell)}
            onClick={(e) => {
              shakeEl(e.currentTarget, 'sm');
              onAction({ index: idx, actionId: `ttt-${idx}-${Date.now()}` });
            }}
          >
            {cell ? <span className="fw-ttt-mark">{cell}</span> : ''}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ConnectFourBoard({ game, selfId, members, onAction }) {
  const mySym = game.players?.R === selfId ? 'R' : game.players?.Y === selfId ? 'Y' : null;
  const isMyTurn = game.status === 'playing' && mySym === game.turn;
  const gridRef = useRef(null);
  const prevCount = useRef((game.board || []).flat().filter(Boolean).length);
  const prevStatus = useRef(game.status);

  useEffect(() => {
    const count = (game.board || []).flat().filter(Boolean).length;
    if (count > prevCount.current) {
      sfx('move');
      shakeEl(gridRef.current, 'sm');
    }
    if (prevStatus.current !== 'finished' && game.status === 'finished') {
      sfx(game.winnerId === selfId ? 'win' : game.winnerId ? 'lose' : 'miss');
      if (game.winnerId) burstAtEl(gridRef.current, { count: 18, shape: 'spark' });
    }
    prevCount.current = count;
    prevStatus.current = game.status;
  }, [game.board, game.status, game.winnerId, selfId]);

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
          <button key={col} type="button" disabled={!isMyTurn} onClick={() => onAction({ col, actionId: `c4-${col}-${Date.now()}` })}>↓</button>
        ))}
      </div>
      <div className="fw-c4-grid" ref={gridRef}>
        {game.board.map((row, rIdx) => row.map((cell, cIdx) => (
          <div key={`${rIdx}-${cIdx}`} className="fw-c4-slot">
            {cell ? <span className={`fw-c4-disc ${cell === 'R' ? 'red' : 'yellow'}`} /> : null}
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
  const gridRef = useRef(null);
  const prevCount = useRef((game.board || []).flat().filter(Boolean).length);

  useEffect(() => {
    const count = (game.board || []).flat().filter(Boolean).length;
    if (count < prevCount.current) {
      sfx('capture');
      shakeEl(gridRef.current, 'sm');
    } else if (count > prevCount.current) {
      sfx('move');
    }
    prevCount.current = count;
  }, [game.board]);

  const handleCell = (r, c) => {
    if (!isMyTurn) return;
    const piece = game.board[r][c];
    if (selected) {
      if (selected.r === r && selected.c === c) {
        setSelected(null);
        return;
      }
      if (!piece) {
        onAction({ fromR: selected.r, fromC: selected.c, toR: r, toC: c, actionId: `chk-${selected.r}${selected.c}-${r}${c}-${Date.now()}` });
        setSelected(null);
        return;
      }
    }
    if (piece && piece.color === myColor) {
      sfx('tap');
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
      <div className="fw-chess-grid" ref={gridRef}>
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

const MEMORY_SYMS = ['🍎', '🚀', '🎧', '🌈', '⚽', '🍩', '🎲', '🌵', '🐙', '🔥'];

export function MemoryCardBoard({ game, selfId, members, onAction }) {
  const isMyTurn = game.status === 'playing' && game.turnUserId === selfId;
  const gridRef = useRef(null);
  const prevMatched = useRef(new Set());

  useEffect(() => {
    const nowMatched = new Set((game.cards || []).filter((c) => c.matched).map((c) => c.index));
    for (const idx of nowMatched) {
      if (!prevMatched.current.has(idx)) {
        // Newly matched this render — find element and celebrate.
        const el = gridRef.current?.querySelector(`[data-card="${idx}"]`);
        sfx('match');
        burstAtEl(el, { count: 14, colors: ['#34d399', '#a7f3d0', '#38bdf8', '#fbbf24'] });
        popEl(el);
      }
    }
    prevMatched.current = nowMatched;
  }, [game.cards]);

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
      <div className="fw-memory-grid" ref={gridRef}>
        {game.cards.map((card, idx) => {
          const revealed = card.matched || card.symbol !== null;
          const sym = card.symbol != null ? (MEMORY_SYMS[Number(card.symbol) % MEMORY_SYMS.length] || '❔') : '?';
          return (
            <button
              key={card.index}
              type="button"
              data-card={card.index}
              className={`fw-memory-card ${revealed ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`}
              disabled={!isMyTurn || revealed || game.pendingHide}
              onClick={() => {
                sfx('flip');
                onAction({ index: card.index, actionId: `mem-${card.index}-${Date.now()}` });
              }}
            >
              <span className="fw-memory-face back">✦</span>
              <span className="fw-memory-face front">{sym}</span>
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
  const padRef = useRef(null);
  const wasGo = useRef(false);
  const prevStatus = useRef(game.status);

  useEffect(() => {
    if (isGo && !wasGo.current && game.status === 'playing' && myTime == null) sfx('go');
    wasGo.current = isGo;
  }, [isGo, game.status, myTime]);

  useEffect(() => {
    if (prevStatus.current !== 'finished' && game.status === 'finished') {
      sfx(game.winnerId === selfId ? 'win' : 'lose');
      if (game.winnerId === selfId) burstAtEl(padRef.current, { count: 20, shape: 'spark' });
    }
    prevStatus.current = game.status;
  }, [game.status, game.winnerId, selfId]);

  return (
    <div className="fw-game-wrap">
      <button
        ref={padRef}
        type="button"
        className={`fw-reaction-pad ${isGo ? 'is-go' : 'is-wait'} ${myTime != null ? 'is-done' : ''}`}
        disabled={myTime != null || game.status !== 'playing'}
        onClick={(e) => {
          if (isGo) {
            burstAtEl(e.currentTarget, { count: 10, colors: ['#4ade80', '#a7f3d0'] });
            sfx('coin');
          } else {
            sfx('miss');
            shakeEl(e.currentTarget, 'lg');
          }
          onAction({ kind: 'click', actionId: `rx-${Date.now()}` });
        }}
      >
        {myTime === 'early'
          ? 'Bấm hơi sớm rồi! 😅'
          : typeof myTime === 'number'
            ? <span className="fw-reaction-ms">{myTime} ms</span>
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

export function ParkourRaceBoard({ game, selfId, members, onAction }) {
  const me = game.players?.[selfId];
  const stages = game.stages || [];
  const currentStage = me ? stages[me.stage] : null;
  const isRunning = game.status === 'playing' && me && !me.fallen && !me.finishedAt;
  const canJump = currentStage && ['platform', 'gap', 'moving'].includes(currentStage.kind);
  const canMove = currentStage && ['run', 'checkpoint', 'start'].includes(currentStage.kind);
  const wrapRef = useRef(null);
  const prevStage = useRef(me?.stage ?? 0);
  const prevFallen = useRef(false);
  const prevStatus = useRef(game.status);

  useEffect(() => {
    const s = me?.stage ?? 0;
    if (s > prevStage.current) {
      if (stages[s]?.kind === 'checkpoint' || stages[s - 1]?.kind === 'checkpoint') sfx('checkpoint');
      else sfx('tick');
    }
    prevStage.current = s;
    if (me?.fallen && prevFallen.current !== true) sfx('fall');
    prevFallen.current = Boolean(me?.fallen);
    if (prevStatus.current !== 'finished' && game.status === 'finished') {
      sfx(game.winnerId === selfId ? 'win' : 'lose');
      if (game.winnerId === selfId) burstAtEl(wrapRef.current, { count: 18, shape: 'spark' });
    }
    prevStatus.current = game.status;
  }, [me?.stage, me?.fallen, game.status, game.winnerId, selfId, stages]);

  const totalStages = Math.max(stages.length, 1);

  return (
    <div className="fw-game-wrap" ref={wrapRef}>
      <div className="fw-game-status-bar">
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `🏆 Người về nhất: ${resolveName(members, game.winnerId)}` : 'Hết giờ!')
            : isRunning
              ? `Giai đoạn: ${currentStage?.label || '—'}${me.finishedAt ? ' · Đã về đích!' : ''}`
              : me?.fallen ? 'Bạn đã bị rơi! 👀' : 'Chờ trận đấu…'}
        </span>
      </div>
      <div className="fw-parkour-track">
        {stages.map((stage, idx) => (
          <div key={idx} className={`fw-parkour-stage ${stage.kind} ${me && me.stage > idx ? 'passed' : ''} ${me?.stage === idx ? 'current' : ''}`}>
            <span className="fw-parkour-stage-label">{stage.label}</span>
          </div>
        ))}
      </div>
      <div className="fw-parkour-actions">
        {canMove && (
          <button type="button" className="fw-btn-ghost" onClick={() => { sfx('tick'); onAction({ kind: 'move', actionId: `m-${Date.now()}` }); }}>
            🏃 Chạy tới
          </button>
        )}
        {canJump && (
          <button type="button" className="fw-btn-primary" onClick={() => { sfx('jump'); onAction({ kind: 'jump', actionId: `j-${Date.now()}` }); }}>
            🦘 Nhảy!
          </button>
        )}
        {isRunning && (
          <button type="button" className="fw-btn-danger sm" onClick={() => { sfx('fall'); onAction({ kind: 'fall', actionId: `f-${Date.now()}` }); }}>
            Rơi (bỏ lượt này)
          </button>
        )}
        {me?.finishedAt && <span className="fw-parkour-done">✅ Bạn đã hoàn thành!</span>}
      </div>
      <div className="fw-parkour-players">
        {game.playerIds.map((uid) => {
          const p = game.players?.[uid];
          const stage = Math.min(p?.stage || 0, totalStages);
          const pct = Math.round((stage / totalStages) * 100);
          const time = p?.finishedAt ? `${((p.finishedAt - game.startedAt) / 1000).toFixed(1)}s` : p?.fallen ? 'Rơi' : `${stage}/${totalStages}`;
          return (
            <div key={uid} className={`fw-reaction-row fw-parkour-runner-row ${game.winnerId === uid ? 'winner' : ''}`}>
              <span>{resolveName(members, uid)}{uid === selfId ? ' (bạn)' : ''}</span>
              <div className="fw-parkour-mini-track">
                <span className="fw-parkour-mini-fill" style={{ width: `${pct}%` }} />
                <span className="fw-parkour-mini-runner" style={{ left: `${pct}%` }}>{p?.fallen ? '💫' : '🏃'}</span>
              </div>
              <strong>{time}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TreasureHuntBoard({ game, selfId, members, onAction }) {
  const myScore = game.scores?.[selfId] || 0;
  const remaining = game.items.filter((i) => !i.collectedBy);
  const gridRef = useRef(null);
  const prevMine = useRef(myScore);
  const prevStatus = useRef(game.status);

  useEffect(() => {
    if (myScore > prevMine.current) {
      sfx('coin');
      shakeEl(gridRef.current, 'sm');
    }
    prevMine.current = myScore;
    if (prevStatus.current !== 'finished' && game.status === 'finished') {
      sfx(game.winnerId === selfId ? 'win' : 'lose');
      if (game.winnerId === selfId) burstAtEl(gridRef.current, { count: 20, shape: 'spark', colors: ['#fbbf24', '#fde047', '#f59e0b'] });
    }
    prevStatus.current = game.status;
  }, [myScore, game.status, game.winnerId, selfId]);

  return (
    <div className="fw-game-wrap">
      <div className="fw-game-status-bar">
        <span>Bạn: <strong>{myScore}/{game.targetCount}</strong> 💎</span>
        <span>
          {game.status === 'finished'
            ? (game.winnerId ? `🏆 ${resolveName(members, game.winnerId)}` : 'Hòa!')
            : `Còn ${remaining.length} vật phẩm`}
        </span>
      </div>
      <div className="fw-treasure-grid" ref={gridRef}>
        {game.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`fw-treasure-item ${item.collectedBy ? 'collected' : ''}`}
            disabled={Boolean(item.collectedBy) || game.status !== 'playing'}
            onClick={(e) => {
              burstAtEl(e.currentTarget, { count: 10, colors: ['#fbbf24', '#fde047'], shape: 'spark' });
              onAction({ itemId: item.id, actionId: `t-${item.id}-${Date.now()}` });
            }}
          >
            {item.collectedBy ? '✨' : <span className="fw-treasure-gem">🎁</span>}
          </button>
        ))}
      </div>
      <div className="fw-reaction-results">
        {game.playerIds.map((uid) => (
          <div key={uid} className={`fw-reaction-row ${game.winnerId === uid ? 'winner' : ''}`}>
            <span>{resolveName(members, uid)}{uid === selfId ? ' (bạn)' : ''}</span>
            <strong>💎 {game.scores?.[uid] || 0}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActiveGameBoard({ gameType, game, selfId, members, onAction, matchActive = true }) {
  if (!game) return null;
  if (gameType === 'chess') return <ChessBoard game={game} selfId={selfId} members={members} onAction={onAction} matchActive={matchActive} />;
  if (gameType === 'tic-tac-toe') return <TicTacToeBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'connect-four') return <ConnectFourBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'checkers') return <CheckersBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'memory-card') return <MemoryCardBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'reaction-test') return <ReactionGameBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'parkour-race') return <ParkourRaceBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  if (gameType === 'treasure-hunt') return <TreasureHuntBoard game={game} selfId={selfId} members={members} onAction={onAction} />;
  return null;
}