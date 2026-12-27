import React, { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';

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
      if (pawnPromotes) {
        setPromotionMove({ from: selected, to: sq });
        return;
      }
      onAction({ from: selected, to: sq, promotion: 'q', actionId: `chess-${selected}-${sq}-${Date.now()}` });
      setSelected(null);
      return;
    }
    const piece = chess.get(sq);
    if (piece && piece.color === myColor) setSelected(sq);
    else setSelected(null);
  };

  const lastMove = game.history?.length ? game.history[game.history.length - 1] : null;

  const choosePromotion = (promotion) => {
    if (!promotionMove) return;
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

      <div className="fw-chess-grid" role="grid" aria-label="Bàn cờ vua">
        {rows.map((r) => cols.map((c) => {
          const piece = board[r][c];
          const sq = `${FILES[c]}${8 - r}`;
          const isLight = (r + c) % 2 === 0;
          const isSelected = selected === sq;
          const isTarget = legalTargets.has(sq);
          const isLastMove = lastMove && (lastMove.from === sq || lastMove.to === sq);
          const isCheck = game.inCheck && piece?.type === 'k' && piece.color === chess.turn();
          const rankLabel = c === (myColor === 'b' ? 7 : 0) ? 8 - r : null;
          const fileLabel = r === (myColor === 'b' ? 0 : 7) ? FILES[c] : null;
          return (
            <button
              key={sq}
              type="button"
              className={`fw-chess-sq ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isTarget ? 'target' : ''} ${isLastMove ? 'last-move' : ''} ${isCheck ? 'in-check' : ''}`}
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
            onClick={() => onAction({ index: idx, actionId: `ttt-${idx}-${Date.now()}` })}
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
          <button key={col} type="button" disabled={!isMyTurn} onClick={() => onAction({ col, actionId: `c4-${col}-${Date.now()}` })}>↓</button>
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
        onAction({ fromR: selected.r, fromC: selected.c, toR: r, toC: c, actionId: `chk-${selected.r}${selected.c}-${r}${c}-${Date.now()}` });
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
              onClick={() => onAction({ index: card.index, actionId: `mem-${card.index}-${Date.now()}` })}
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
        onClick={() => onAction({ kind: 'click', actionId: `rx-${Date.now()}` })}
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

export function ParkourRaceBoard({ game, selfId, members, onAction }) {
  const me = game.players?.[selfId];
  const stages = game.stages || [];
  const currentStage = me ? stages[me.stage] : null;
  const isRunning = game.status === 'playing' && me && !me.fallen && !me.finishedAt;
  const canJump = currentStage && ['platform', 'gap', 'moving'].includes(currentStage.kind);
  const canMove = currentStage && ['run', 'checkpoint', 'start'].includes(currentStage.kind);

  return (
    <div className="fw-game-wrap">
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
          <div key={idx} className={`fw-parkour-stage ${stage.kind} ${me && me.stage >= idx ? 'passed' : ''} ${me?.stage === idx ? 'current' : ''}`}>
            <span className="fw-parkour-stage-label">{stage.label}</span>
          </div>
        ))}
      </div>
      <div className="fw-parkour-actions">
        {canMove && (
          <button type="button" className="fw-btn-ghost" onClick={() => onAction({ kind: 'move', actionId: `m-${Date.now()}` })}>
            🏃 Chạy tới
          </button>
        )}
        {canJump && (
          <button type="button" className="fw-btn-primary" onClick={() => onAction({ kind: 'jump', actionId: `j-${Date.now()}` })}>
            🦘 Nhảy!
          </button>
        )}
        {isRunning && (
          <button type="button" className="fw-btn-danger sm" onClick={() => onAction({ kind: 'fall', actionId: `f-${Date.now()}` })}>
            Rơi (bỏ lượt này)
          </button>
        )}
        {me?.finishedAt && <span className="fw-parkour-done">✅ Bạn đã hoàn thành!</span>}
      </div>
      <div className="fw-parkour-players">
        {game.playerIds.map((uid) => {
          const p = game.players?.[uid];
          const time = p?.finishedAt ? `${((p.finishedAt - game.startedAt) / 1000).toFixed(1)}s` : p?.fallen ? 'Rơi' : `${p?.stage || 0}/${stages.length}`;
          return (
            <div key={uid} className={`fw-reaction-row ${game.winnerId === uid ? 'winner' : ''}`}>
              <span>{resolveName(members, uid)}{uid === selfId ? ' (bạn)' : ''}</span>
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
      <div className="fw-treasure-grid">
        {game.items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`fw-treasure-item ${item.collectedBy ? 'collected' : ''}`}
            disabled={Boolean(item.collectedBy) || game.status !== 'playing'}
            onClick={() => onAction({ itemId: item.id, actionId: `t-${item.id}-${Date.now()}` })}
          >
            {item.collectedBy ? '✨' : '🎁'}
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
