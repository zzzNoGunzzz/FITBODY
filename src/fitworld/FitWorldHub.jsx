import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Dumbbell,
  Gamepad2,
  Heart,
  Lock,
  MessageCircle,
  Send,
  Settings,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { apiRequest } from '../api.js';
import WorkoutCamera from '../WorkoutCamera.jsx';
import {
  AVATAR_OPTIONS,
  DEFAULT_AVATAR,
  EMOTES,
  FITWORLD_ZONES,
  GAMES_CATALOG,
  MAX_INSTANCE_CAPACITY,
  QUICK_MESSAGES,
  ROOM_VISIBILITIES,
  SHOP_ITEMS,
  VOLUNTARY_CHALLENGES,
} from './constants.js';
import { FitWorldAdaptiveClient, getFitWorldRealtimeLabel, shouldUseFitWorldRestFallback } from './wsClient.js';
import FitWorldScene from './FitWorldScene.jsx';
import { ActiveGameBoard } from './games/GameBoards.jsx';
import './fitworld.css';

const QUALITY_OPTIONS = [
  { id: 'low', label: 'Thấp (Nhẹ)' },
  { id: 'medium', label: 'Vừa' },
  { id: 'high', label: 'Cao' },
];

export default function FitWorldHub({ currentUser, onOpenAuth, onExit }) {
  const clientRef = useRef(null);
  const [wsStatus, setWsStatus] = useState('disconnected');
  const [wsError, setWsError] = useState('');
  const [panel, setPanel] = useState('world'); // world | games | friends | shop | leaderboard | fitness | profile | settings
  const [quality, setQuality] = useState('medium');

  const [profile, setProfile] = useState(null);
  const [avatarDraft, setAvatarDraft] = useState(DEFAULT_AVATAR);
  const [displayNameDraft, setDisplayNameDraft] = useState('');

  const [zoneInfo, setZoneInfo] = useState({ zoneId: 'plaza', instanceId: '—', playerCount: 0, maxCapacity: MAX_INSTANCE_CAPACITY });
  const [totalOnline, setTotalOnline] = useState(0);
  const [onlineList, setOnlineList] = useState([]);
  const [remotePlayers, setRemotePlayers] = useState(() => new Map());

  const [chatOpen, setChatOpen] = useState(true);
  const [chatScope, setChatScope] = useState('zone');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [emoteEvent, setEmoteEvent] = useState(null);
  const [lastChatEvent, setLastChatEvent] = useState(null);

  const [publicRooms, setPublicRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);
  const [roomInvite, setRoomInvite] = useState(null);
  const [joinCode, setJoinCode] = useState('');
  const [selectedGameType, setSelectedGameType] = useState('chess');
  const [isPrivateRoom, setIsPrivateRoom] = useState(false);
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [roomDraft, setRoomDraft] = useState({ name: '', description: '', visibility: 'public', password: '', minPlayers: 2, maxPlayers: 2, rounds: 1, turnTimeSec: 45, allowInvites: true, allowSpectators: true, deckPairs: 8, minDelayMs: 1800, maxDelayMs: 4200 });
  const [gameSearch, setGameSearch] = useState('');
  const [gameCategory, setGameCategory] = useState('all');
  const [gamePlayerFilter, setGamePlayerFilter] = useState('all');
  const [matchActionSeq, setMatchActionSeq] = useState(0);
  const [creatingRoom, setCreatingRoom] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [roomDraftExtras, setRoomDraftExtras] = useState({ timeLimitSec: 120, targetCount: 8 });

  const [friends, setFriends] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [blockedIds, setBlockedIds] = useState([]);
  const [notice, setNotice] = useState('');

  // Voluntary Fitness Arena state (strictly opt-in!)
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [challengeReps, setChallengeReps] = useState(0);
  const [challengeHoldSec, setChallengeHoldSec] = useState(0);
  const [challengeConsent, setChallengeConsent] = useState(true);
  const [challengeDone, setChallengeDone] = useState(false);

  const showNotice = useCallback((msg) => {
    setNotice(msg);
    setTimeout(() => setNotice((prev) => (prev === msg ? '' : prev)), 3200);
  }, []);

  // Load FitWorld profile linked to existing FitBody account.
  useEffect(() => {
    if (!currentUser) return;
    let active = true;
    apiRequest('/fitworld/profile')
      .then(({ profile: p }) => {
        if (!active || !p) return;
        setProfile(p);
        setAvatarDraft({ ...DEFAULT_AVATAR, ...(p.avatar || {}) });
        setDisplayNameDraft(p.displayName || currentUser.name || '');
      })
      .catch(() => {
        // Fallback read-only local profile mirror when DB is offline in local dev.
        setProfile({
          userId: currentUser.id,
          displayName: currentUser.name,
          avatar: DEFAULT_AVATAR,
          xp: 0,
          level: 1,
        });
        setDisplayNameDraft(currentUser.name || '');
      });
    apiRequest('/fitworld/friends').then((r) => active && setFriends(r.relations || [])).catch(() => {});
    apiRequest('/fitworld/leaderboard').then((r) => active && setLeaderboard(r.leaderboard || [])).catch(() => {});
    return () => { active = false; };
  }, [currentUser]);

  // Connect real WebSocket multiplayer client when logged in.
  useEffect(() => {
    if (!currentUser) return undefined;
    const client = new FitWorldAdaptiveClient(currentUser);
    clientRef.current = client;

    client.on('status', (status) => {
      setWsStatus(status);
      setWsError(client.error || '');
    });
    client.on('welcome', (msg) => {
      if (msg.self) {
        setProfile((prev) => ({ ...(prev || {}), ...msg.self }));
      }
      setPublicRooms(msg.rooms || []);
      client.send({ type: 'join_zone', zoneId: 'plaza' });
      client.send({ type: 'list_online' });
    });
    client.on('zone_joined', (msg) => {
      setZoneInfo({
        zoneId: msg.zoneId,
        instanceId: msg.instanceId,
        playerCount: msg.playerCount,
        maxCapacity: msg.maxCapacity || MAX_INSTANCE_CAPACITY,
      });
      const map = new Map();
      (msg.players || []).forEach((p) => map.set(p.userId, p));
      setRemotePlayers(map);
    });
    client.on('player_joined', ({ player }) => {
      setRemotePlayers((prev) => {
        const next = new Map(prev);
        next.set(player.userId, player);
        return next;
      });
      setZoneInfo((z) => ({ ...z, playerCount: z.playerCount + 1 }));
    });
    client.on('player_moved', (msg) => {
      setRemotePlayers((prev) => {
        const cur = prev.get(msg.userId);
        if (!cur) return prev;
        const next = new Map(prev);
        next.set(msg.userId, { ...cur, x: msg.x, y: msg.y, z: msg.z, rotationY: msg.rotationY, animation: msg.animation });
        return next;
      });
    });
    client.on('player_updated', (msg) => {
      setRemotePlayers((prev) => {
        const cur = prev.get(msg.userId);
        if (!cur) return prev;
        const next = new Map(prev);
        next.set(msg.userId, { ...cur, displayName: msg.displayName, avatar: msg.avatar });
        return next;
      });
    });
    client.on('player_left', ({ userId }) => {
      setRemotePlayers((prev) => {
        if (!prev.has(userId)) return prev;
        const next = new Map(prev);
        next.delete(userId);
        return next;
      });
    });
    client.on('player_emote', (msg) => {
      const def = EMOTES.find((e) => e.id === msg.emote);
      setEmoteEvent({ ...msg, emoji: def?.emoji || msg.emote, seq: Date.now() + Math.random() });
    });
    client.on('chat_message', (msg) => {
      setChatMessages((prev) => [...prev.slice(-49), msg]);
      setLastChatEvent(msg);
    });
    client.on('presence', (msg) => {
      setTotalOnline(msg.totalOnline || 0);
    });
    client.on('online_list', (msg) => {
      setOnlineList(msg.players || []);
    });
    client.on('rooms_list', (msg) => {
      setPublicRooms(msg.rooms || []);
    });
    client.on('room_state', (msg) => {
      setActiveRoom(msg.room || null);
      setCreatingRoom(false);
      if (msg.room) setPanel('games');
    });
    client.on('room_countdown', (msg) => {
      if (msg.seconds != null) {
        setCountdown(msg.seconds);
        if (msg.seconds <= 0) setTimeout(() => setCountdown(null), 900);
      }
    });
    client.on('room_invite', (msg) => {
      setRoomInvite(msg);
    });
    client.on('block_updated', (msg) => {
      setBlockedIds(msg.blockedIds || []);
    });
    client.on('error', (msg) => {
      if (msg.error) showNotice(msg.error);
    });
    client.on('notice', (msg) => {
      if (msg.message) showNotice(msg.message);
    });

    client.connect();
    return () => {
      client.disconnect();
      clientRef.current = null;
    };
  }, [currentUser, showNotice]);

  const sendMove = useCallback((pos) => {
    clientRef.current?.send({ type: 'move', ...pos });
  }, []);

  const handleZoneChange = (zoneId) => {
    clientRef.current?.send({ type: 'join_zone', zoneId });
    setPanel('world');
  };

  const handleInteract = useCallback((spot) => {
    if (spot.action === 'games' || spot.action === 'board') {
      clientRef.current?.send({ type: 'list_rooms' });
      setPanel('games');
    } else if (spot.action === 'fitness') {
      setPanel('fitness');
    } else if (spot.action === 'social') {
      clientRef.current?.send({ type: 'list_online' });
      setPanel('friends');
    } else if (spot.action === 'shop') {
      setPanel('shop');
    } else if (spot.action === 'leaderboard') {
      apiRequest('/fitworld/leaderboard').then((r) => setLeaderboard(r.leaderboard || [])).catch(() => {});
      setPanel('leaderboard');
    }
  }, []);

  const sendChat = (text) => {
    const clean = String(text || '').trim();
    if (!clean) return;
    clientRef.current?.send({ type: 'chat', scope: activeRoom && chatScope === 'room' ? 'room' : 'zone', text: clean });
    setChatInput('');
  };

  const sendEmote = (emoteId) => {
    clientRef.current?.send({ type: 'emote', emote: emoteId });
    const def = EMOTES.find((e) => e.id === emoteId);
    setEmoteEvent({ userId: profile?.userId || currentUser?.id, emote: emoteId, emoji: def?.emoji || emoteId, seq: Date.now() });
  };

  const saveAvatarProfile = async () => {
    const payload = { displayName: displayNameDraft || currentUser?.name || 'Player', avatar: avatarDraft };
    setProfile((prev) => ({ ...(prev || {}), ...payload }));
    clientRef.current?.send({ type: 'avatar_update', ...payload });
    try {
      const res = await apiRequest('/fitworld/profile', { method: 'PUT', body: payload });
      if (res.profile) setProfile(res.profile);
      showNotice('Đã lưu nhân vật FitWorld!');
    } catch (err) {
      showNotice(err.message || 'Đã cập nhật tạm thời (chưa lưu DB).');
    }
  };

  const handleSaveChallengeResult = async () => {
    if (!activeChallenge) return;
    const isHold = activeChallenge.id === 'plank';
    const validCount = isHold ? Math.floor(challengeHoldSec) : challengeReps;
    try {
      await apiRequest('/fitworld/challenges', {
        method: 'POST',
        body: {
          exerciseKind: activeChallenge.id,
          target: activeChallenge.target,
          validCount,
          consentSaved: challengeConsent,
        },
      });
      showNotice(challengeConsent ? 'Đã lưu kết quả thử thách & cộng XP!' : 'Đã hoàn thành (không lưu lịch sử).');
    } catch {
      showNotice('Hoàn thành thử thách! (Offline DB)');
    }
    setActiveChallenge(null);
    setChallengeDone(false);
    setChallengeReps(0);
    setChallengeHoldSec(0);
  };

  const visibleMessages = useMemo(
    () => chatMessages.filter((m) => !blockedIds.includes(m.userId)),
    [chatMessages, blockedIds],
  );

  // If user is not signed in to FitBody, show clean FitWorld Entry requiring existing FitBody account.
  if (!currentUser) {
    return (
      <div className="fw-root fw-entry">
        <div className="fw-entry-card">
          <div className="fw-entry-badge"><Sparkles size={14} /> HYBRID CUTE 3D WORLD</div>
          <h1>Chào mừng đến <span>FitWorld</span></h1>
          <p>Thế giới ảo 3D nhiều người chơi tích hợp ngay trong FitBody. Đăng nhập bằng tài khoản FitBody sẵn có để đồng bộ hồ sơ, gặp gỡ bạn bè, chơi Cờ vua, mini games và tham gia Fitness Arena tự nguyện.</p>
          <div className="fw-entry-highlights">
            <span>🌍 Max 50 người / instance</span>
            <span>♟️ Cờ vua &amp; Mini Games server-authoritative</span>
            <span>💪 Fitness Challenge tự nguyện</span>
          </div>
          <div className="fw-entry-actions">
            <button type="button" className="fw-btn-primary" onClick={onOpenAuth}>Đăng nhập tài khoản FitBody</button>
            <button type="button" className="fw-btn-ghost" onClick={onExit}><ArrowLeft size={16} /> Quay lại FitBody</button>
          </div>
        </div>
      </div>
    );
  }

  const realtimeModeLabel = getFitWorldRealtimeLabel();
  const wsBadgeText = wsStatus === 'connected'
    ? `${realtimeModeLabel} · ${zoneInfo.instanceId} (${zoneInfo.playerCount}/${zoneInfo.maxCapacity})`
    : wsStatus === 'connecting'
      ? 'Đang kết nối…'
      : shouldUseFitWorldRestFallback()
        ? `Offline · REST (${wsError || 'đang thử lại'})`
        : `Offline (${wsError || 'Chưa kết nối realtime'})`;

  const myXp = profile?.xp || 0;

  return (
    <div className="fw-root">
      {/* Top HUD */}
      <header className="fw-topbar">
        <div className="fw-topbar-left">
          <button type="button" className="fw-icon-btn" onClick={onExit} title="Quay lại FitBody">
            <ArrowLeft size={16} />
          </button>
          <div className="fw-brand">
            <strong>FITWORLD</strong>
            <span className={`fw-ws-pill ${wsStatus === 'connected' ? 'ok' : 'off'}`}>
              {wsStatus === 'connected' ? <Wifi size={12} /> : <WifiOff size={12} />}
              {wsBadgeText}
            </span>
          </div>
        </div>

        <nav className="fw-nav-tabs" aria-label="Khu vực FitWorld">
          {[
            { id: 'world', label: 'Thế giới 3D', icon: Sparkles },
            { id: 'games', label: 'Game Center', icon: Gamepad2 },
            { id: 'friends', label: 'Bạn bè', icon: Users },
            { id: 'fitness', label: 'Fitness Arena', icon: Dumbbell },
            { id: 'shop', label: 'Shop', icon: ShoppingBag },
            { id: 'leaderboard', label: 'BXH', icon: Trophy },
            { id: 'settings', label: 'Cài đặt', icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={panel === id ? 'active' : ''}
              onClick={() => {
                setPanel(id);
                if (id === 'games') clientRef.current?.send({ type: 'list_rooms' });
                if (id === 'friends') {
                  clientRef.current?.send({ type: 'list_online' });
                  apiRequest('/fitworld/friends').then((r) => setFriends(r.relations || [])).catch(() => {});
                }
                if (id === 'leaderboard') apiRequest('/fitworld/leaderboard').then((r) => setLeaderboard(r.leaderboard || [])).catch(() => {});
              }}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="fw-topbar-right">
          <span className="fw-xp-pill">Lv.{profile?.level || 1} · {myXp} XP</span>
        </div>
      </header>

      {notice && <div className="fw-notice">{notice}</div>}

      {countdown != null && (
        <div className="fw-countdown-overlay">
          <div className="fw-countdown-num">{countdown > 0 ? countdown : '🎉 Bắt đầu!'}</div>
        </div>
      )}

      {roomInvite && (
        <div className="fw-invite-banner">
          <span><strong>{roomInvite.fromName}</strong> mời bạn vào phòng <strong>{roomInvite.roomName}</strong></span>
          <div>
            <button type="button" className="fw-btn-primary sm" onClick={() => {
              clientRef.current?.send({ type: 'join_room', roomId: roomInvite.roomId });
              setRoomInvite(null);
            }}>Tham gia</button>
            <button type="button" className="fw-btn-ghost sm" onClick={() => setRoomInvite(null)}>Bỏ qua</button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="fw-body">
        {/* Always keep 3D world visible on `world` tab */}
        {panel === 'world' && (
          <div className="fw-world-view">
            <FitWorldScene
              selfProfile={{ userId: currentUser.id, displayName: profile?.displayName || currentUser.name, level: profile?.level || 1, avatar: avatarDraft }}
              remotePlayers={remotePlayers}
              emoteEvent={emoteEvent}
              chatEvent={lastChatEvent}
              quality={quality}
              onMove={sendMove}
              onInteract={handleInteract}
            />

            {/* Quick Zone Selector */}
            <div className="fw-zone-strip">
              {FITWORLD_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  className={zoneInfo.zoneId === z.id ? 'active' : ''}
                  onClick={() => handleZoneChange(z.id)}
                >
                  {z.shortName}
                </button>
              ))}
              <span className="fw-online-count">{totalOnline} online</span>
            </div>

            {/* Emote Bar */}
            <div className="fw-emote-bar">
              {EMOTES.map((e) => (
                <button key={e.id} type="button" onClick={() => sendEmote(e.id)} title={e.label}>
                  {e.emoji}
                </button>
              ))}
            </div>

            {/* Safe Chat Widget */}
            <div className={`fw-chat-box ${chatOpen ? 'open' : ''}`}>
              <div className="fw-chat-head">
                <button type="button" onClick={() => setChatOpen((v) => !v)}>
                  <MessageCircle size={14} /> Chat ({chatScope === 'room' ? 'Phòng' : 'Khu vực'})
                </button>
              </div>
              {chatOpen && (
                <>
                  <div className="fw-chat-log">
                    {visibleMessages.length === 0 ? (
                      <small className="fw-chat-empty">Chưa có tin nhắn. Gửi lời chào đầu tiên nhé!</small>
                    ) : visibleMessages.map((m) => (
                      <div key={m.id} className="fw-chat-line">
                        <strong>{m.displayName}:</strong> <span>{m.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="fw-quick-row">
                    {QUICK_MESSAGES.slice(0, 3).map((q) => (
                      <button key={q} type="button" onClick={() => sendChat(q)}>{q}</button>
                    ))}
                  </div>
                  <form className="fw-chat-form" onSubmit={(e) => { e.preventDefault(); sendChat(chatInput); }}>
                    <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Nhắn tin an toàn…" maxLength={180} />
                    <button type="submit" aria-label="Gửi"><Send size={14} /></button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

        {/* Game Center & Board Game Club */}
        {panel === 'games' && (
          <div className="fw-panel-page">
            {activeRoom ? (
              <div className="fw-room-screen">
                <div className="fw-room-head">
                  <div>
                    <h2>{activeRoom.name}</h2>
                    <small>Mã phòng: <strong>{activeRoom.id}</strong> · {activeRoom.isPrivate ? 'Riêng tư' : 'Công khai'} · {activeRoom.members.length}/{activeRoom.maxPlayers} người</small>
                  </div>
                  <div className="fw-room-actions">
                    {activeRoom.status === 'playing' && (
                      <button type="button" className="fw-btn-ghost sm" onClick={() => clientRef.current?.send({ type: 'game_action', action: { kind: 'resign' } })}>
                        Đầu hàng
                      </button>
                    )}
                    <button type="button" className="fw-btn-danger sm" onClick={() => clientRef.current?.send({ type: 'leave_room' })}>
                      Rời phòng
                    </button>
                  </div>
                </div>

                <div className="fw-room-members">
                  {activeRoom.members.map((m) => (
                    <span key={m.userId} className="fw-member-chip">
                      {m.userId === activeRoom.hostId ? '👑 ' : ''}{m.displayName}
                      {m.connected === false ? ' · offline' : m.ready ? ' · ✅ Sẵn sàng' : ' · ⏳ Chưa sẵn sàng'}
                    </span>
                  ))}
                </div>

                {(activeRoom.status === 'waiting' || activeRoom.status === 'configuring' || activeRoom.status === 'ready_check') && (
                  <div className="fw-lobby-controls">
                    <select
                      value={activeRoom.gameType}
                      disabled={activeRoom.hostId !== currentUser.id}
                      onChange={(e) => clientRef.current?.send({ type: 'set_room_game', gameType: e.target.value })}
                    >
                      {GAMES_CATALOG.map((g) => <option key={g.id} value={g.id}>{g.emoji} {g.name}</option>)}
                    </select>
                    <button type="button" className="fw-btn-ghost sm" onClick={() => clientRef.current?.send({ type: 'set_ready', ready: !(activeRoom.members.find((m) => m.userId === currentUser.id)?.ready) })}>
                      {activeRoom.members.find((m) => m.userId === currentUser.id)?.ready ? 'Hủy sẵn sàng' : 'Sẵn sàng'}
                    </button>
                    {activeRoom.hostId === currentUser.id ? (
                      <button type="button" className="fw-btn-primary" onClick={() => {
                        if (activeRoom.members.length < 2) { showNotice('Cần ít nhất 2 người chơi để bắt đầu!'); return; }
                        if (activeRoom.members.some((m) => !m.ready)) { showNotice('Chưa tất cả thành viên sẵn sàng!'); return; }
                        setCountdown(3);
                        clientRef.current?.send({ type: 'start_match' });
                        let sec = 3;
                        const interval = setInterval(() => {
                          sec -= 1;
                          setCountdown(sec);
                          if (sec <= 0) clearInterval(interval);
                        }, 1000);
                      }}>
                        Bắt đầu trận đấu
                      </button>
                    ) : (
                      <span>Chờ chủ phòng bắt đầu…</span>
                    )}
                  </div>
                )}

                {activeRoom.config && activeRoom.status !== 'playing' && (
                  <div className="fw-room-config-summary">
                    <span>Hiển thị: {activeRoom.visibility}</span>
                    <span>Số người: {activeRoom.minPlayers}–{activeRoom.maxPlayers}</span>
                    <span>Số vòng: {activeRoom.config.rounds || 1}</span>
                    <span>Thời gian lượt: {activeRoom.config.turnTimeSec || 45}s</span>
                  </div>
                )}

                {activeRoom.game && (
                  <ActiveGameBoard
                    gameType={activeRoom.gameType}
                    game={activeRoom.game}
                    selfId={currentUser.id}
                    members={activeRoom.members}
                    onAction={(action) => clientRef.current?.send({ type: 'game_action', action })}
                  />
                )}

                {activeRoom.status === 'finished' && (
                  <div className="fw-post-match">
                    <div className="fw-match-points">
                      {activeRoom.members.map((m) => (
                        <span key={m.userId} className="fw-member-chip">{m.displayName}: {activeRoom.matchPoints?.[m.userId] || 0} MP</span>
                      ))}
                    </div>
                    <button type="button" className="fw-btn-primary" onClick={() => clientRef.current?.send({ type: 'vote_rematch' })}>
                      Chơi lại ({activeRoom.rematchVotes?.length || 0}/{activeRoom.members.length})
                    </button>
                    <button type="button" className="fw-btn-ghost" onClick={() => setPanel('fitness')}>
                      <Dumbbell size={15} /> Thử thách Fitness tự nguyện (bỏ qua thoải mái)
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <div className="fw-panel-header">
                  <div>
                    <h2>🎮 Game Center &amp; Board Game Club</h2>
                    <p>Mọi trò chơi đều xác thực luật &amp; kết quả trên server. Không cá cược tiền bạc.</p>
                  </div>
                  <div className="fw-create-room-bar">
                    <select value={selectedGameType} onChange={(e) => setSelectedGameType(e.target.value)}>
                      {GAMES_CATALOG.map((g) => <option key={g.id} value={g.id}>{g.emoji} {g.name}</option>)}
                    </select>
                    <button
                      type="button"
                      className="fw-btn-primary"
                      onClick={() => {
                        const def = GAMES_CATALOG.find((g) => g.id === selectedGameType) || GAMES_CATALOG[0];
                        setRoomDraft((draft) => ({ ...draft, minPlayers: def.minPlayers, maxPlayers: def.maxPlayers, name: '', description: '', visibility: 'public', password: '' }));
                        setRoomModalOpen(true);
                      }}
                    >
                      Tạo phòng nâng cao
                    </button>
                    <button
                      type="button"
                      className="fw-btn-ghost"
                      onClick={() => {
                        const def = GAMES_CATALOG.find((g) => g.id === selectedGameType) || GAMES_CATALOG[0];
                        clientRef.current?.send({ type: 'create_room', gameType: selectedGameType, name: `${def.name} nhanh`, isPrivate: false, config: { ...roomDraft, minPlayers: def.minPlayers, maxPlayers: def.maxPlayers, visibility: 'public' } });
                        showNotice('Đang tạo phòng nhanh…');
                      }}
                    >
                      Tạo nhanh
                    </button>
                  </div>
                </div>
                {wsStatus !== 'connected' && <div className="fw-offline-banner">Realtime đang kết nối lại — bạn vẫn có thể tạo phòng qua REST.</div>}

                <div className="fw-discovery-bar">
                  <input value={gameSearch} onChange={(e) => setGameSearch(e.target.value)} placeholder="Tìm game…" aria-label="Tìm game" />
                  <select value={gameCategory} onChange={(e) => setGameCategory(e.target.value)} aria-label="Thể loại">
                    <option value="all">Tất cả thể loại</option>
                    <option value="board">Board</option>
                    <option value="card">Card</option>
                    <option value="mini">Mini</option>
                  </select>
                  <select value={gamePlayerFilter} onChange={(e) => setGamePlayerFilter(e.target.value)} aria-label="Số người">
                    <option value="all">Mọi số người</option>
                    <option value="2">2 người</option>
                    <option value="4">Tới 4 người</option>
                    <option value="6">Tới 6 người</option>
                  </select>
                </div>

                <div className="fw-game-catalog">
                  {GAMES_CATALOG.filter((g) => {
                    if (gameSearch && !`${g.name} ${g.desc}`.toLowerCase().includes(gameSearch.toLowerCase())) return false;
                    if (gameCategory !== 'all' && g.category !== gameCategory) return false;
                    if (gamePlayerFilter !== 'all' && g.maxPlayers < Number(gamePlayerFilter)) return false;
                    return true;
                  }).map((g) => (
                    <article key={g.id} className="fw-game-card">
                      <div className="fw-game-emoji">{g.emoji}</div>
                      <h3>{g.name}</h3>
                      <small>{g.players} · {g.category} · {g.duration}</small>
                      <p>{g.desc}</p>
                      <div className="fw-game-meta"><span>Độ khó: {g.difficulty}</span><span>Multiplayer server</span></div>
                      <button
                        type="button"
                        className="fw-btn-primary sm"
                        onClick={() => {
                          setSelectedGameType(g.id);
                          setRoomDraft((draft) => ({ ...draft, minPlayers: g.minPlayers, maxPlayers: g.maxPlayers, name: '', description: '', visibility: 'public', password: '' }));
                          setRoomModalOpen(true);
                        }}
                      >
                        Tạo phòng chơi
                      </button>
                    </article>
                  ))}
                </div>

                {roomModalOpen && (() => {
                  const def = GAMES_CATALOG.find((g) => g.id === selectedGameType) || GAMES_CATALOG[0];
                  return (
                    <div className="fw-modal-backdrop" role="dialog" aria-modal="true" aria-label="Tạo phòng nâng cao">
                      <div className="fw-room-modal">
                        <div className="fw-room-modal-head">
                          <div><h3>Tạo phòng · {def.emoji} {def.name}</h3><small>Điều chỉnh theo luật game. Giới hạn server: {def.minPlayers}–{def.maxPlayers} người.</small></div>
                          <button type="button" className="fw-icon-btn" onClick={() => setRoomModalOpen(false)} aria-label="Đóng">×</button>
                        </div>
                        <div className="fw-room-form-grid">
                          <label>Tên phòng<input value={roomDraft.name} onChange={(e) => setRoomDraft({ ...roomDraft, name: e.target.value })} maxLength={60} placeholder={`${def.name} vui vẻ`} /></label>
                          <label>Mô tả<input value={roomDraft.description} onChange={(e) => setRoomDraft({ ...roomDraft, description: e.target.value })} maxLength={120} placeholder="Chơi vui, fair play…" /></label>
                          <label>Hiển thị<select value={roomDraft.visibility} onChange={(e) => setRoomDraft({ ...roomDraft, visibility: e.target.value })}>{ROOM_VISIBILITIES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}</select></label>
                          {['private', 'invite'].includes(roomDraft.visibility) && <label>Mật khẩu<input value={roomDraft.password} onChange={(e) => setRoomDraft({ ...roomDraft, password: e.target.value })} maxLength={32} placeholder="Tùy chọn" /></label>}
                          <label>Số người tối đa<input type="number" min={def.minPlayers} max={def.maxPlayers} value={roomDraft.maxPlayers} onChange={(e) => setRoomDraft({ ...roomDraft, maxPlayers: Math.max(def.minPlayers, Math.min(def.maxPlayers, Number(e.target.value) || def.minPlayers)) })} /></label>
                          {def.id !== 'chess' && def.id !== 'checkers' && <label>Số vòng<input type="number" min={1} max={5} value={roomDraft.rounds} onChange={(e) => setRoomDraft({ ...roomDraft, rounds: Number(e.target.value) || 1 })} /></label>}
                          {def.id !== 'reaction-test' && <label>Thời gian mỗi lượt (giây)<input type="number" min={10} max={180} value={roomDraft.turnTimeSec} onChange={(e) => setRoomDraft({ ...roomDraft, turnTimeSec: Number(e.target.value) || 45 })} /></label>}
                          {def.id === 'memory-card' && <label>Số cặp bài<input type="number" min={4} max={8} value={roomDraft.deckPairs} onChange={(e) => setRoomDraft({ ...roomDraft, deckPairs: Number(e.target.value) || 8 })} /></label>}
                          {def.id === 'reaction-test' && <><label>Độ trễ tối thiểu (ms)<input type="number" min={600} max={5000} value={roomDraft.minDelayMs} onChange={(e) => setRoomDraft({ ...roomDraft, minDelayMs: Number(e.target.value) || 1800 })} /></label><label>Độ trễ tối đa (ms)<input type="number" min={800} max={8000} value={roomDraft.maxDelayMs} onChange={(e) => setRoomDraft({ ...roomDraft, maxDelayMs: Number(e.target.value) || 4200 })} /></label></>}
                          {def.id === 'parkour-race' && <label>Giới hạn thời gian (giây)<input type="number" min={30} max={300} value={roomDraftExtras.timeLimitSec} onChange={(e) => setRoomDraftExtras((prev) => ({ ...prev, timeLimitSec: Number(e.target.value) || 120 }))} /></label>}
                          {def.id === 'treasure-hunt' && <><label>Số vật phẩm mục tiêu<input type="number" min={3} max={15} value={roomDraftExtras.targetCount} onChange={(e) => setRoomDraftExtras((prev) => ({ ...prev, targetCount: Number(e.target.value) || 8 }))} /></label><label>Giới hạn thời gian (giây)<input type="number" min={30} max={600} value={roomDraftExtras.timeLimitSec} onChange={(e) => setRoomDraftExtras((prev) => ({ ...prev, timeLimitSec: Number(e.target.value) || 180 }))} /></label></>}
                        </div>
                        <div className="fw-room-modal-flags">
                          <label className="fw-checkbox"><input type="checkbox" checked={roomDraft.allowInvites} onChange={(e) => setRoomDraft({ ...roomDraft, allowInvites: e.target.checked })} /> Cho phép mời bạn bè</label>
                          <label className="fw-checkbox"><input type="checkbox" checked={roomDraft.allowSpectators} onChange={(e) => setRoomDraft({ ...roomDraft, allowSpectators: e.target.checked })} /> Cho phép xem trận</label>
                        </div>
                        <div className="fw-room-modal-foot">
                          <button type="button" className="fw-btn-primary" disabled={creatingRoom} onClick={() => {
                            setCreatingRoom(true);
                            const sent = clientRef.current?.send({ type: 'create_room', gameType: selectedGameType, name: roomDraft.name, isPrivate: roomDraft.visibility !== 'public', config: { ...roomDraft, ...roomDraftExtras, maxPlayers: Math.min(def.maxPlayers, Math.max(def.minPlayers, roomDraft.maxPlayers)), minPlayers: def.minPlayers } });
                            if (!sent) setCreatingRoom(false);
                            setRoomModalOpen(false);
                          }}>{creatingRoom ? 'Đang tạo…' : 'Tạo phòng'}</button>
                          <button type="button" className="fw-btn-ghost" onClick={() => setRoomModalOpen(false)}>Hủy</button>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div className="fw-rooms-section">
                  <div className="fw-rooms-head">
                    <h3>Phòng đang mở ({publicRooms.length})</h3>
                    <form className="fw-join-code" onSubmit={(e) => {
                      e.preventDefault();
                      if (joinCode.trim()) clientRef.current?.send({ type: 'join_room', roomId: joinCode.trim() });
                    }}>
                      <input value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} placeholder="Nhập mã phòng…" maxLength={8} />
                      <button type="submit" className="fw-btn-ghost sm">Vào phòng</button>
                    </form>
                  </div>
                  {publicRooms.length === 0 ? (
                    <p className="fw-empty-msg">Chưa có phòng công khai nào. Hãy tạo phòng đầu tiên hoặc mời bạn bè!</p>
                  ) : (
                    <div className="fw-room-list">
                      {publicRooms.map((r) => (
                        <div key={r.id} className="fw-room-item">
                          <div>
                            <strong>{r.name}</strong>
                            <small>{r.id} · {r.gameType} · {r.playerCount}/{r.maxPlayers}</small>
                          </div>
                          <button type="button" className="fw-btn-primary sm" onClick={() => clientRef.current?.send({ type: 'join_room', roomId: r.id })}>
                            Tham gia
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Friends & Online Players */}
        {panel === 'friends' && (
          <div className="fw-panel-page">
            <h2>👥 Cộng đồng &amp; Bạn bè</h2>
            <div className="fw-two-col">
              <section className="fw-card">
                <h3>Người chơi đang Online ({onlineList.length})</h3>
                {onlineList.length === 0 ? (
                  <p className="fw-empty-msg">Chưa có người chơi khác kết nối tới server realtime.</p>
                ) : onlineList.map((p) => (
                  <div key={p.userId} className="fw-user-row">
                    <div>
                      <strong>{p.displayName}</strong>
                      <small>{p.zoneId} · {p.instanceId}</small>
                    </div>
                    {p.userId !== currentUser.id && (
                      <div className="fw-row-actions">
                        <button type="button" className="fw-btn-ghost sm" onClick={async () => {
                          await apiRequest('/fitworld/friends/request', { method: 'POST', body: { targetUserId: p.userId } }).catch(() => {});
                          showNotice('Đã gửi lời mời kết bạn!');
                        }}><UserPlus size={13} /></button>
                        {activeRoom && (
                          <button type="button" className="fw-btn-primary sm" onClick={() => {
                            clientRef.current?.send({ type: 'invite_room', targetUserId: p.userId });
                            showNotice('Đã mời vào phòng!');
                          }}>Mời</button>
                        )}
                        <button type="button" className="fw-btn-ghost sm" onClick={() => {
                          clientRef.current?.send({ type: 'block_user', targetUserId: p.userId });
                          showNotice('Đã chặn tin nhắn từ người chơi này.');
                        }}>Chặn</button>
                      </div>
                    )}
                  </div>
                ))}
              </section>

              <section className="fw-card">
                <h3>Danh sách bạn bè &amp; Lời mời</h3>
                {friends.length === 0 ? (
                  <p className="fw-empty-msg">Chưa có bạn bè. Kết bạn ngay từ danh sách online!</p>
                ) : friends.map((f) => (
                  <div key={f.userId} className="fw-user-row">
                    <div>
                      <strong>{f.displayName}</strong>
                      <small>Lv.{f.level} · {f.status}</small>
                    </div>
                    {f.status === 'pending' && f.addresseeId === currentUser.id && (
                      <div className="fw-row-actions">
                        <button type="button" className="fw-btn-primary sm" onClick={async () => {
                          await apiRequest('/fitworld/friends/respond', { method: 'POST', body: { requesterId: f.requesterId, accept: true } });
                          const r = await apiRequest('/fitworld/friends');
                          setFriends(r.relations || []);
                        }}>Đồng ý</button>
                        <button type="button" className="fw-btn-ghost sm" onClick={async () => {
                          await apiRequest('/fitworld/friends/respond', { method: 'POST', body: { requesterId: f.requesterId, accept: false } });
                          const r = await apiRequest('/fitworld/friends');
                          setFriends(r.relations || []);
                        }}>Từ chối</button>
                      </div>
                    )}
                  </div>
                ))}
              </section>
            </div>
          </div>
        )}

        {/* Avatar Shop & Character Creator */}
        {panel === 'shop' && (
          <div className="fw-panel-page">
            <h2>🎨 Nhân vật &amp; Avatar Shop</h2>
            <p className="fw-muted">Mở khóa phụ kiện &amp; màu áo bằng XP từ trò chơi và thử thách tự nguyện. Không có loot box trả tiền.</p>
            <div className="fw-card fw-avatar-editor">
              <label>
                <span>Tên hiển thị FitWorld (không lộ email)</span>
                <input value={displayNameDraft} onChange={(e) => setDisplayNameDraft(e.target.value)} maxLength={32} />
              </label>

              <div className="fw-option-group">
                <span>Kiểu tóc</span>
                <div className="fw-chip-row">
                  {AVATAR_OPTIONS.hairStyles.map((h) => (
                    <button key={h.id} type="button" className={avatarDraft.hairStyle === h.id ? 'active' : ''} onClick={() => setAvatarDraft((a) => ({ ...a, hairStyle: h.id }))}>
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fw-option-group">
                <span>Biểu cảm khuôn mặt</span>
                <div className="fw-chip-row">
                  {AVATAR_OPTIONS.faceStyles.map((f) => (
                    <button key={f.id} type="button" className={avatarDraft.faceStyle === f.id ? 'active' : ''} onClick={() => setAvatarDraft((a) => ({ ...a, faceStyle: f.id }))}>
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fw-option-group">
                <span>Màu da</span>
                <div className="fw-swatch-row">
                  {AVATAR_OPTIONS.skinColors.map((c) => (
                    <button key={c} type="button" style={{ background: c }} className={avatarDraft.skinColor === c ? 'active' : ''} onClick={() => setAvatarDraft((a) => ({ ...a, skinColor: c }))} />
                  ))}
                </div>
              </div>

              <div className="fw-option-group">
                <span>Màu tóc</span>
                <div className="fw-swatch-row">
                  {AVATAR_OPTIONS.hairColors.map((c) => (
                    <button key={c} type="button" style={{ background: c }} className={avatarDraft.hairColor === c ? 'active' : ''} onClick={() => setAvatarDraft((a) => ({ ...a, hairColor: c }))} />
                  ))}
                </div>
              </div>

              <div className="fw-option-group">
                <span>Màu áo &amp; Phụ kiện (XP hiện có: {myXp})</span>
                <div className="fw-chip-row">
                  {SHOP_ITEMS.map((item) => {
                    const locked = myXp < item.unlockXp;
                    const active = avatarDraft[item.slot] === item.value;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={locked}
                        className={active ? 'active' : ''}
                        onClick={() => setAvatarDraft((a) => ({ ...a, [item.slot]: item.value }))}
                      >
                        {item.name} {locked ? `(${item.unlockXp} XP)` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button type="button" className="fw-btn-primary" onClick={saveAvatarProfile}>
                Lưu &amp; Áp dụng nhân vật
              </button>
            </div>
          </div>
        )}

        {/* Voluntary Fitness Arena */}
        {panel === 'fitness' && (
          <div className="fw-panel-page">
            <h2>💪 Fitness Arena (Hoàn toàn tự nguyện)</h2>
            <p className="fw-muted">Bạn có thể bỏ qua hoặc dừng bất cứ lúc nào. Không khóa bất kỳ tính năng hay trò chơi nào của FitWorld.</p>
            {activeChallenge ? (
              <div className="fw-challenge-stage">
                <div className="fw-challenge-head">
                  <strong>{activeChallenge.label} · Mục tiêu {activeChallenge.target} {activeChallenge.unit}</strong>
                  <div className="fw-row-actions">
                    <span>{activeChallenge.id === 'plank' ? `${Math.floor(challengeHoldSec)}s` : `${challengeReps}`} / {activeChallenge.target}</span>
                    <button type="button" className="fw-btn-ghost sm" onClick={() => { setActiveChallenge(null); setChallengeDone(false); }}>
                      Dừng / Bỏ qua
                    </button>
                  </div>
                </div>
                <div className="fw-challenge-cam">
                  <WorkoutCamera
                    kindId={activeChallenge.id}
                    isActive={!challengeDone}
                    autoStart
                    showReminder
                    onRep={() => {
                      setChallengeReps((v) => {
                        const next = v + 1;
                        if (next >= activeChallenge.target) setChallengeDone(true);
                        return next;
                      });
                    }}
                    onHoldTick={(sec) => {
                      setChallengeHoldSec(sec);
                      if (sec >= activeChallenge.target) setChallengeDone(true);
                    }}
                  />
                </div>
                <div className="fw-challenge-foot">
                  <label className="fw-checkbox">
                    <input type="checkbox" checked={challengeConsent} onChange={(e) => setChallengeConsent(e.target.checked)} />
                    Đồng ý lưu kết quả vào lịch sử &amp; nhận XP
                  </label>
                  <button type="button" className="fw-btn-primary" onClick={handleSaveChallengeResult}>
                    {challengeDone ? 'Hoàn thành & Nhận XP' : 'Kết thúc'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="fw-game-catalog">
                {VOLUNTARY_CHALLENGES.map((ch) => (
                  <article key={ch.id} className="fw-game-card">
                    <div className="fw-game-emoji"><Heart size={24} /></div>
                    <h3>{ch.label}</h3>
                    <small>Mục tiêu gợi ý: {ch.target} {ch.unit}</small>
                    <p>{ch.desc}</p>
                    <button
                      type="button"
                      className="fw-btn-primary sm"
                      onClick={() => {
                        setChallengeReps(0);
                        setChallengeHoldSec(0);
                        setChallengeDone(false);
                        setActiveChallenge(ch);
                      }}
                    >
                      Tôi đồng ý tham gia
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Leaderboard */}
        {panel === 'leaderboard' && (
          <div className="fw-panel-page">
            <h2>🏆 Bảng xếp hạng FitWorld</h2>
            <div className="fw-card">
              {leaderboard.length === 0 ? (
                <p className="fw-empty-msg">Chưa có dữ liệu bảng xếp hạng.</p>
              ) : leaderboard.map((row, idx) => (
                <div key={row.userId} className="fw-user-row">
                  <span><strong>#{idx + 1}</strong> {row.displayName}</span>
                  <span>Lv.{row.level} · <strong>{row.xp} XP</strong></span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        {panel === 'settings' && (
          <div className="fw-panel-page">
            <h2>⚙️ Cài đặt đồ họa &amp; An toàn</h2>
            <div className="fw-card">
              <div className="fw-option-group">
                <span>Chất lượng đồ họa 3D</span>
                <div className="fw-chip-row">
                  {QUALITY_OPTIONS.map((q) => (
                    <button key={q.id} type="button" className={quality === q.id ? 'active' : ''} onClick={() => setQuality(q.id)}>
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="fw-muted" style={{ marginTop: 12 }}>
                Máy chủ Realtime: {wsStatus === 'connected' ? 'Đã kết nối' : 'Chưa kết nối'} · Sức chứa mỗi zone instance: {MAX_INSTANCE_CAPACITY} người chơi.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
