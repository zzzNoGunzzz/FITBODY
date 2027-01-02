import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Camera,
  Crown,
  Dumbbell,
  Eye,
  Flame,
  Gamepad2,
  Gift,
  Heart,
  Joystick,
  Lock,
  Medal,
  MessageCircle,
  Monitor,
  Clock,
  Music,
  Pause,
  Play,
  Send,
  SkipForward,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  Volume2,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { apiRequest } from '../api.js';
import WorkoutCamera from '../WorkoutCamera.jsx';
import { useGlobalMusic } from '../MusicProvider.jsx';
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
import { EMPTY_ART, GAME_ART, avatarBust } from './assets/art.js';
import { playFitWorldSfx } from './sfx.js';
import { FitWorldAdaptiveClient, getFitWorldRealtimeLabel, shouldUseFitWorldRestFallback } from './wsClient.js';
import FitWorldScene from './FitWorldScene.jsx';
import AvatarPreview3D from './AvatarPreview3D.jsx';
import { ActiveGameBoard, GameCard, configureBoardSfx } from './games/GameBoards.jsx';
import { setFxEnabled, celebrate as fxCelebrate } from './fx.js';
import { playFitWorldSfx as fxTick } from './sfx.js';
import './fitworld.css';
import './design-system.css';
import './premium-fx.css';
import './fitworld-refresh.css';

const QUALITY_OPTIONS = [
  { id: 'low', label: 'Thấp (Nhẹ)' },
  { id: 'medium', label: 'Vừa' },
  { id: 'high', label: 'Cao' },
];

export default function FitWorldHub({ currentUser, onOpenAuth, onExit, onLaunchUnity }) {
  const music = useGlobalMusic();
  const clientRef = useRef(null);
  const activeRoomRef = useRef(null);
  const sfxRef = useRef({ sfx: true, volume: 70 });
  const [wsStatus, setWsStatus] = useState('disconnected');
  const [wsError, setWsError] = useState('');
  const [panel, setPanel] = useState('world'); // world | games | friends | shop | leaderboard | fitness | profile | settings
  const [quality, setQuality] = useState('medium');
  const [worldMode, setWorldMode] = useState('glb');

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
  const [communityTab, setCommunityTab] = useState('online');
  const [shopCategory, setShopCategory] = useState('hair');
  const [volume, setVolume] = useState(70);
  const [sfx, setSfx] = useState(true);
  const [performanceMode, setPerformanceMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [compactNav, setCompactNav] = useState(false);
  const [panelFadeKey, setPanelFadeKey] = useState(0);
  const fxEnabled = !reducedMotion && quality !== 'low' && !performanceMode;
  sfxRef.current = { sfx, volume };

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

  // Drive the FX engine (particles/shake/tilt) + board SFX settings.
  useEffect(() => {
    setFxEnabled(fxEnabled);
    configureBoardSfx({ enabled: sfx, volume });
  }, [fxEnabled, sfx, volume]);

  // Auto-detect weak devices: sustained low FPS or no WebGL -> Low mode hint.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl') || probe.getContext('experimental-webgl');
      if (!gl) setPerformanceMode(true);
    } catch {
      setPerformanceMode(true);
    }
    return undefined;
  }, []);

  useEffect(() => {
    music.setFitWorldMode(true);
    return () => music.setFitWorldMode(false);
  }, [music.setFitWorldMode]);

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
      const prev = activeRoomRef.current;
      const room = msg.room || null;
      setActiveRoom(room);
      setCreatingRoom(false);
      if (room) setPanel('games');
      // Juice: celebrate match end / start based on server state transitions.
      if (prev && room && room.id === prev.id) {
        if (prev.status !== 'finished' && room.status === 'finished') {
          const iWon = room.winnerId && room.winnerId === profile?.userId;
          playFitWorldSfx(iWon ? 'win' : room.winnerId ? 'lose' : 'success', { enabled: sfxRef.current.sfx, volume: sfxRef.current.volume });
          if (iWon || !room.winnerId) fxCelebrate();
        }
        if (prev.status === 'playing' && room.status !== 'playing' && room.status !== 'finished') sfxTick();
      }
      activeRoomRef.current = room;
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
    let active = true;
    let appStateListener;
    if (Capacitor.isNativePlatform()) {
      CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        if (isActive) client.resume();
        else client.pause();
      }).then((listener) => {
        if (active) appStateListener = listener;
        else void listener.remove();
      }).catch((error) => {
        console.error('[FitWorldHub] Không thể theo dõi trạng thái ứng dụng:', error);
      });
    }
    return () => {
      active = false;
      void appStateListener?.remove();
      client.send({ type: 'leave_room' });
      client.disconnect();
      clientRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, showNotice]);

  const sendMove = useCallback((pos) => {
    clientRef.current?.send({ type: 'move', ...pos });
  }, []);

  const handleZoneChange = (zoneId) => {
    clientRef.current?.send({ type: 'join_zone', zoneId });
    setPanel('world');
  };

  const leaveRoomAndReturnToPlaza = () => {
    clientRef.current?.send({ type: 'leave_room' });
    clientRef.current?.send({ type: 'join_zone', zoneId: 'plaza' });
    setActiveRoom(null);
    setPanel('world');
  };

  const exitFitWorldToFitBody = () => {
    leaveRoomAndReturnToPlaza();
    onExit();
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
    } else if (spot.action === 'npc') {
      // Friendly NPC: greet + share the tip as a zone chat so everyone nearby sees it.
      const lines = {
        mia: 'Chào bạn! Muốn chơi game cùng mọi người thì qua Game Center phía tây bắc nhé!',
        leo: 'Fitness Arena luôn welcome — nhớ chỉ tham gia khi bạn thấy thoải mái!',
      };
      if (spot.npcId === 'mia') clientRef.current?.send({ type: 'emote', emote: 'wave' });
      if (spot.npcId === 'leo') clientRef.current?.send({ type: 'emote', emote: 'muscle' });
      showNotice(`NPC ${spot.npcId === 'mia' ? 'Mia' : 'Leo'}: “${lines[spot.npcId] || ''}”`);
      clientRef.current?.send({ type: 'chat', scope: 'zone', text: `(NPC) ${lines[spot.npcId] || ''}` });
    } else if (spot.action === 'checkin') {
      clientRef.current?.send({ type: 'emote', emote: 'cheer' });
      showNotice('Đã check-in tại FitWorld Plaza! Mọi người cùng thấy bạn vừa cổ vũ đó.');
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
    playFitWorldSfx('emote', { enabled: sfx, volume });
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
      playFitWorldSfx('success', { enabled: sfx, volume });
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
          <img className="fw-entry-art" src={GAME_ART.treasure_hunt || ''} alt="" />
          <div className="fw-entry-badge"><Sparkles size={14} /> CUTE 3D SOCIAL WORLD</div>
          <h1>Chào mừng đến <span>FitWorld</span></h1>
          <p>Thế giới ảo 3D nhiều người chơi tích hợp ngay trong FitBody. Đăng nhập bằng tài khoản FitBody sẵn có để đồng bộ hồ sơ, gặp gỡ bạn bè, chơi Cờ vua, mini games và tham gia Fitness Arena tự nguyện.</p>
          <div className="fw-entry-highlights">
            <span><Users size={13} /> Max 50 người / instance</span>
            <span><Joystick size={13} /> Cờ vua &amp; Mini Games server-authoritative</span>
            <span><Heart size={13} /> Fitness Challenge tự nguyện</span>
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
  const myLevel = profile?.level || 1;
  const xpIntoLevel = myXp % 100;
  const currentZone = FITWORLD_ZONES.find((z) => z.id === zoneInfo.zoneId);
  const pendingInvites = friends.filter((f) => f.status === 'pending' && f.addresseeId === currentUser.id);
  const friendCount = friends.filter((f) => f.status === 'accepted').length;

  const switchPanel = (id) => {
    setPanel(id);
    setPanelFadeKey((k) => k + 1);
    if (id === 'games') clientRef.current?.send({ type: 'list_rooms' });
    if (id === 'friends') {
      clientRef.current?.send({ type: 'list_online' });
      apiRequest('/fitworld/friends').then((r) => setFriends(r.relations || [])).catch(() => {});
    }
    if (id === 'leaderboard') apiRequest('/fitworld/leaderboard').then((r) => setLeaderboard(r.leaderboard || [])).catch(() => {});
  };

  return (
    <div className={`fw-root ${reducedMotion ? 'fw-reduced-motion' : ''} ${performanceMode || quality === 'low' ? 'fw-perf-low' : ''}`}>
      {/* Top HUD */}
      <header className="fw-topbar">
        <div className="fw-topbar-left">
          <button type="button" className="fw-icon-btn" onClick={exitFitWorldToFitBody} title="Quay lại FitBody">
            <ArrowLeft size={16} />
          </button>
          <div className="fw-brand">
            <span className="fw-brand-mark"><Sparkles size={15} /></span>
            <strong>FITWORLD</strong>
            <span className={`fw-ws-pill ${wsStatus === 'connected' ? 'ok' : 'off'}`} title={wsBadgeText}>
              {wsStatus === 'connected' ? <Wifi size={12} /> : <WifiOff size={12} />}
              <span className="fw-ws-pill-text">{wsStatus === 'connected' ? `${zoneInfo.playerCount}/${zoneInfo.maxCapacity}` : 'Offline'}</span>
            </span>
          </div>
        </div>

        <nav className="fw-nav-tabs" aria-label="Khu vực FitWorld">
          {[
            { id: 'world', label: 'Thế giới', icon: Sparkles },
            { id: 'games', label: 'Game Center', icon: Gamepad2 },
            { id: 'friends', label: 'Cộng đồng', icon: Users },
            { id: 'fitness', label: 'Fitness', icon: Dumbbell },
            { id: 'shop', label: 'Shop', icon: ShoppingBag },
            { id: 'leaderboard', label: 'Xếp hạng', icon: Trophy },
            { id: 'settings', label: 'Cài đặt', icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={panel === id ? 'active' : ''}
              onClick={() => switchPanel(id)}
            >
              <Icon size={15} />
              <span className={compactNav ? 'fw-nav-label-hide' : ''}>{label}</span>
              {id === 'friends' && pendingInvites.length > 0 && <span className="fw-nav-badge">{pendingInvites.length}</span>}
            </button>
          ))}
        </nav>

        <div className="fw-topbar-right">
          <button type="button" className="fw-unity-launch" onClick={onLaunchUnity} title="Mở gameplay Unity FitWorld">
            <Gamepad2 size={16} /> <span>Chơi FitWorld</span>
          </button>
          <div className="fw-music-control">
            <button
              type="button"
              className="fw-music-toggle"
              onClick={music.togglePlay}
              aria-label={music.isPlaying ? 'Tạm dừng nhạc FitWorld' : 'Phát nhạc FitWorld'}
              title={music.isPlaying ? 'Tạm dừng nhạc FitWorld' : 'Phát nhạc FitWorld'}
            >
              {music.isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <Music size={14} />
            </button>
            <span className="fw-music-title" title={music.currentTrack.title}>{music.currentTrack.title}</span>
            <button type="button" className="fw-music-next" onClick={music.nextTrack} aria-label="Bài nhạc FitWorld tiếp theo" title="Bài nhạc tiếp theo">
              <SkipForward size={14} />
            </button>
          </div>
          <button type="button" className="fw-hud-player" onClick={() => switchPanel('shop')} title="Mở Avatar Shop">
            <span className="fw-hud-avatar">
              <img src={avatarBust(profile?.avatar || avatarDraft, 36)} alt="" width={36} height={36} />
            </span>
            <span className="fw-hud-player-info">
              <strong>{profile?.displayName || currentUser.name || 'Người chơi'}</strong>
              <span className="fw-hud-xp-row">
                <span className="fw-hud-level">Lv.{myLevel}</span>
                <span className="fw-hud-xpbar"><span style={{ width: `${xpIntoLevel}%` }} /></span>
                <em>{myXp} XP</em>
              </span>
            </span>
          </button>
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
              worldMode={worldMode}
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
                  style={{ '--fw-zone-color': z.color }}
                  title={z.desc}
                  onClick={() => handleZoneChange(z.id)}
                >
                  <span className="fw-zone-dot" />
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
          <div className="fw-panel-page" key={panelFadeKey}>
            {activeRoom ? (
              <div className="fw-room-screen">
                <div className="fw-room-head">
                  <div className="fw-room-title">
                    {(() => { const gd = GAMES_CATALOG.find((g) => g.id === activeRoom.gameType); return gd?.art ? <img src={gd.art} alt="" className="fw-room-title-art" /> : null; })()}
                    <div>
                      <h2>{activeRoom.name}</h2>
                      <small>Mã phòng: <strong>{activeRoom.id}</strong> · {activeRoom.isPrivate ? 'Riêng tư' : 'Công khai'} · {activeRoom.members.length}/{activeRoom.maxPlayers} người</small>
                    </div>
                  </div>
                  <div className="fw-room-actions">
                    {activeRoom.status === 'playing' && (
                      <button type="button" className="fw-btn-ghost sm" onClick={() => clientRef.current?.send({ type: 'game_action', action: { kind: 'resign' } })}>
                        Đầu hàng
                      </button>
                    )}
                    <button type="button" className="fw-btn-danger sm" onClick={leaveRoomAndReturnToPlaza}>
                      Rời phòng
                    </button>
                  </div>
                </div>

                <div className="fw-room-members">
                  {activeRoom.members.map((m) => {
                    const isHost = m.userId === activeRoom.hostId;
                    const offline = m.connected === false;
                    const ready = Boolean(m.ready);
                    return (
                      <span key={m.userId} className={`fw-member-chip ${offline ? 'is-offline' : ready ? 'is-ready' : ''}`}>
                        {isHost && <Crown size={12} />}
                        {m.displayName}
                        <small>{offline ? 'offline' : ready ? 'Sẵn sàng' : 'Chờ…'}</small>
                      </span>
                    );
                  })}
                </div>

                {(activeRoom.status === 'waiting' || activeRoom.status === 'configuring' || activeRoom.status === 'ready_check') && (
                  <div className="fw-lobby-controls">
                    <select
                      value={activeRoom.gameType}
                      disabled={activeRoom.hostId !== currentUser.id}
                      onChange={(e) => clientRef.current?.send({ type: 'set_room_game', gameType: e.target.value })}
                    >
                      {GAMES_CATALOG.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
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
                    matchActive={activeRoom.status === 'playing'}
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
                    <h2><Gamepad2 size={22} className="fw-h2-icon" /> Game Center &amp; Board Game Club</h2>
                    <p>Mọi trò chơi đều xác thực luật &amp; kết quả trên server. Không cá cược tiền bạc.</p>
                  </div>
                  <div className="fw-create-room-bar">
                    <select value={selectedGameType} onChange={(e) => setSelectedGameType(e.target.value)} aria-label="Chọn trò chơi">
                      {GAMES_CATALOG.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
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
                      Tạo phòng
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
                  <div className="fw-cat-chips" role="group" aria-label="Lọc thể loại">
                    {[{ id: 'all', label: 'Tất cả' }, { id: 'board', label: 'Board' }, { id: 'card', label: 'Card' }, { id: 'mini', label: 'Mini' }].map((c) => (
                      <button key={c.id} type="button" className={gameCategory === c.id ? 'active' : ''} onClick={() => setGameCategory(c.id)}>{c.label}</button>
                    ))}
                  </div>
                  <select value={gamePlayerFilter} onChange={(e) => setGamePlayerFilter(e.target.value)} aria-label="Số người">
                    <option value="all">Mọi số người</option>
                    <option value="2">2 người</option>
                    <option value="4">Tới 4 người</option>
                    <option value="6">Tới 6 người</option>
                  </select>
                </div>

                <div className="fw-game-layout">
                  <div>
                    <div className="fw-game-catalog">
                      {GAMES_CATALOG.filter((g) => {
                        if (gameSearch && !`${g.name} ${g.desc}`.toLowerCase().includes(gameSearch.toLowerCase())) return false;
                        if (gameCategory !== 'all' && g.category !== gameCategory) return false;
                        if (gamePlayerFilter !== 'all' && g.maxPlayers < Number(gamePlayerFilter)) return false;
                        return true;
                      }).map((g) => (
                        <GameCard
                          key={g.id}
                          game={g}
                          selected={selectedGameType === g.id}
                          tiltEnabled={fxEnabled}
                          roomsCount={publicRooms.filter((r) => r.gameType === g.id).length}
                          onSelect={() => setSelectedGameType(g.id)}
                          onCreate={() => {
                            setSelectedGameType(g.id);
                            setRoomDraft((draft) => ({ ...draft, minPlayers: g.minPlayers, maxPlayers: g.maxPlayers, name: '', description: '', visibility: 'public', password: '' }));
                            setRoomModalOpen(true);
                          }}
                        />
                      ))}
                    </div>

                    {roomModalOpen && (() => {
                  const def = GAMES_CATALOG.find((g) => g.id === selectedGameType) || GAMES_CATALOG[0];
                  return (
                    <div className="fw-modal-backdrop" role="dialog" aria-modal="true" aria-label="Tạo phòng nâng cao">
                      <div className="fw-room-modal">
                        <div className="fw-room-modal-head">
                          <div className="fw-room-modal-title">
                            {def.art && <img src={def.art} alt="" className="fw-modal-game-art" />}
                            <div><h3>Tạo phòng · {def.name}</h3><small>Điều chỉnh theo luật game. Giới hạn server: {def.minPlayers}–{def.maxPlayers} người.</small></div>
                          </div>
                          <button type="button" className="fw-icon-btn" onClick={() => setRoomModalOpen(false)} aria-label="Đóng"><X size={16} /></button>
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
                </div>

                <aside className="fw-preview-panel">
                  <div className="fw-preview-card">
                    <div className="fw-preview-label"><Eye size={13} /> Xem trước trò chơi</div>
                    {(() => {
                      const def = GAMES_CATALOG.find((g) => g.id === selectedGameType) || GAMES_CATALOG[0];
                      const openRooms = publicRooms.filter((r) => r.gameType === def.id);
                      return (
                        <>
                          {def.art && <img src={def.art} alt={def.name} className="fw-preview-art" />}
                          <h3>{def.name}</h3>
                          <p>{def.desc}</p>
                          <div className="fw-preview-stats">
                            <span><Users size={12} /> {def.players}</span>
                            <span><Clock size={12} /> {def.duration}</span>
                            <span><Flame size={12} /> {def.difficulty}</span>
                          </div>
                          <div className="fw-preview-rooms">
                            <div className="fw-preview-rooms-head">Phòng đang mở ({openRooms.length})</div>
                            {openRooms.length === 0 ? (
                              <p className="fw-muted fw-preview-empty">Chưa có phòng nào cho trò này — tạo phòng đầu tiên!</p>
                            ) : openRooms.slice(0, 4).map((r) => (
                              <div key={r.id} className="fw-preview-room-row">
                                <div><strong>{r.name}</strong><small>{r.playerCount}/{r.maxPlayers} người</small></div>
                                <button type="button" className="fw-btn-ghost sm" onClick={() => clientRef.current?.send({ type: 'join_room', roomId: r.id })}>Vào</button>
                              </div>
                            ))}
                          </div>
                          <button type="button" className="fw-btn-primary" onClick={() => {
                            setRoomDraft((draft) => ({ ...draft, minPlayers: def.minPlayers, maxPlayers: def.maxPlayers, name: '', description: '', visibility: 'public', password: '' }));
                            setRoomModalOpen(true);
                          }}>
                            Tạo phòng {def.name}
                          </button>
                        </>
                      );
                    })()}
                  </div>

                  <div className="fw-rooms-section">
                    <div className="fw-rooms-head">
                      <h3>Phòng đang mở ({publicRooms.length})</h3>
                    </div>
                    <form className="fw-join-code" onSubmit={(e) => {
                      e.preventDefault();
                      if (joinCode.trim()) clientRef.current?.send({ type: 'join_room', roomId: joinCode.trim() });
                    }}>
                      <input value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} placeholder="Nhập mã phòng…" maxLength={8} />
                      <button type="submit" className="fw-btn-ghost sm">Vào phòng</button>
                    </form>
                    {publicRooms.length === 0 ? (
                      <div className="fw-empty-state">
                        <img src={EMPTY_ART.rooms} alt="" className="fw-empty-art" />
                        <p>Chưa có phòng công khai nào.<br />Hãy tạo phòng đầu tiên hoặc mời bạn bè!</p>
                      </div>
                    ) : (
                      <div className="fw-room-list">
                        {publicRooms.map((r) => {
                          const gd = GAMES_CATALOG.find((g) => g.id === r.gameType);
                          return (
                            <div key={r.id} className="fw-room-item">
                              <div className="fw-room-item-main">
                                {gd?.art && <img src={gd.art} alt="" className="fw-room-thumb" />}
                                <div>
                                  <strong>{r.name}</strong>
                                  <small>{r.gameType} · {r.playerCount}/{r.maxPlayers} người · {r.id}</small>
                                </div>
                              </div>
                              <button type="button" className="fw-btn-primary sm" onClick={() => clientRef.current?.send({ type: 'join_room', roomId: r.id })}>
                                Tham gia
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </aside>
                </div>
              </>
            )}
          </div>
        )}

        {/* Community Hub: Friends & Online Players */}
        {panel === 'friends' && (
          <div className="fw-panel-page" key={panelFadeKey}>
            <div className="fw-panel-header">
              <div>
                <h2><Users size={22} className="fw-h2-icon" /> Cộng đồng &amp; Bạn bè</h2>
                <p>Kết bạn, mời vào phòng và gặp gỡ người chơi khắp FitWorld.</p>
              </div>
              <div className="fw-community-stats">
                <span className="fw-stat-chip"><Wifi size={12} /> {onlineList.length} online</span>
                <span className="fw-stat-chip"><Heart size={12} /> {friendCount} bạn bè</span>
                {pendingInvites.length > 0 && <span className="fw-stat-chip is-warm"><Bell size={12} /> {pendingInvites.length} lời mời</span>}
              </div>
            </div>
            <div className="fw-two-col">
              <section className="fw-card">
                <h3><Wifi size={15} className="fw-h3-icon" /> Người chơi đang Online</h3>
                {onlineList.length === 0 ? (
                  <div className="fw-empty-state">
                    <img src={EMPTY_ART.friends} alt="" className="fw-empty-art" />
                    <p>Chưa có người chơi khác kết nối tới server realtime.<br />Vào Thế giới 3D để gặp gỡ mọi người!</p>
                  </div>
                ) : onlineList.map((p) => {
                  const zone = FITWORLD_ZONES.find((z) => z.id === p.zoneId);
                  return (
                    <div key={p.userId} className="fw-player-row">
                      <span className="fw-player-avatar">
                        <img src={avatarBust(p.avatar || {}, 40)} alt="" width={40} height={40} />
                        <span className="fw-status-dot on" />
                      </span>
                      <div className="fw-player-info">
                        <strong>{p.displayName}</strong>
                        <small>{zone?.name || p.zoneId} · {p.instanceId}</small>
                      </div>
                      {p.userId !== currentUser.id && (
                        <div className="fw-row-actions">
                          <button type="button" className="fw-btn-ghost sm" title="Kết bạn" onClick={async () => {
                            await apiRequest('/fitworld/friends/request', { method: 'POST', body: { targetUserId: p.userId } }).catch(() => {});
                            showNotice('Đã gửi lời mời kết bạn!');
                          }}><UserPlus size={13} /></button>
                          {activeRoom && (
                            <button type="button" className="fw-btn-primary sm" onClick={() => {
                              clientRef.current?.send({ type: 'invite_room', targetUserId: p.userId });
                              showNotice('Đã mời vào phòng!');
                            }}>Mời</button>
                          )}
                          <button type="button" className="fw-btn-ghost sm" title="Chặn tin nhắn" onClick={() => {
                            clientRef.current?.send({ type: 'block_user', targetUserId: p.userId });
                            showNotice('Đã chặn tin nhắn từ người chơi này.');
                          }}><Shield size={13} /></button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>

              <section className="fw-card">
                <h3><Heart size={15} className="fw-h3-icon" /> Bạn bè &amp; Lời mời</h3>
                {friends.length === 0 ? (
                  <div className="fw-empty-state">
                    <img src={EMPTY_ART.friends} alt="" className="fw-empty-art" />
                    <p>Chưa có bạn bè. Kết bạn ngay từ danh sách online!</p>
                  </div>
                ) : friends.map((f) => {
                  const isInvite = f.status === 'pending' && f.addresseeId === currentUser.id;
                  return (
                    <div key={f.userId} className={`fw-player-row ${isInvite ? 'is-invite' : ''}`}>
                      <span className="fw-player-avatar">
                        <img src={avatarBust(f.avatar || {}, 40)} alt="" width={40} height={40} />
                        <span className={`fw-status-dot ${f.status === 'accepted' ? 'on' : 'idle'}`} />
                      </span>
                      <div className="fw-player-info">
                        <strong>{f.displayName}</strong>
                        <small>
                          {isInvite ? 'Đang chờ bạn phản hồi lời mời kết bạn' : `Lv.${f.level} · ${f.status === 'accepted' ? 'Bạn bè' : f.status}`}
                        </small>
                      </div>
                      {isInvite && (
                        <div className="fw-row-actions">
                          <button type="button" className="fw-btn-primary sm" onClick={async () => {
                            await apiRequest('/fitworld/friends/respond', { method: 'POST', body: { requesterId: f.requesterId, accept: true } });
                            const r = await apiRequest('/fitworld/friends');
                            setFriends(r.relations || []);
                          }}><BadgeCheck size={13} /> Đồng ý</button>
                          <button type="button" className="fw-btn-ghost sm" onClick={async () => {
                            await apiRequest('/fitworld/friends/respond', { method: 'POST', body: { requesterId: f.requesterId, accept: false } });
                            const r = await apiRequest('/fitworld/friends');
                            setFriends(r.relations || []);
                          }}>Từ chối</button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            </div>
          </div>
        )}

        {/* Avatar Shop & Character Creator */}
        {panel === 'shop' && (
          <div className="fw-panel-page" key={panelFadeKey}>
            <div className="fw-panel-header">
              <div>
                <h2><ShoppingBag size={22} className="fw-h2-icon" /> Nhân vật &amp; Avatar Shop</h2>
                <p>Mở khóa phụ kiện &amp; màu áo bằng XP từ trò chơi và thử thách tự nguyện. Không có loot box trả tiền.</p>
              </div>
              <span className="fw-xp-pill"><Gift size={13} /> XP hiện có: {myXp}</span>
            </div>
            <div className="fw-shop-layout">
              <div className="fw-card fw-shop-stage">
                <AvatarPreview3D avatar={avatarDraft} height={360} />
                <label className="fw-shop-name">
                  <span>Tên hiển thị FitWorld (không lộ email)</span>
                  <input value={displayNameDraft} onChange={(e) => setDisplayNameDraft(e.target.value)} maxLength={32} />
                </label>
                <button type="button" className="fw-btn-primary fw-shop-save" onClick={saveAvatarProfile}>
                  Lưu &amp; Áp dụng nhân vật
                </button>
              </div>

              <div className="fw-shop-options">
                <div className="fw-card fw-shop-card">
                  <div className="fw-cat-chips" role="group" aria-label="Danh mục">
                    {[{ id: 'hair', label: 'Kiểu tóc' }, { id: 'face', label: 'Khuôn mặt' }, { id: 'color', label: 'Màu sắc' }, { id: 'items', label: 'Vật phẩm' }].map((c) => (
                      <button key={c.id} type="button" className={shopCategory === c.id ? 'active' : ''} onClick={() => setShopCategory(c.id)}>{c.label}</button>
                    ))}
                  </div>

                  {shopCategory === 'hair' && (
                    <div className="fw-option-grid">
                      {AVATAR_OPTIONS.hairStyles.map((h) => (
                        <button key={h.id} type="button" className={`fw-option-tile ${avatarDraft.hairStyle === h.id ? 'active' : ''}`} onClick={() => setAvatarDraft((a) => ({ ...a, hairStyle: h.id }))}>
                          <img src={avatarBust({ ...avatarDraft, hairStyle: h.id }, 52)} alt="" width={52} height={52} />
                          <span>{h.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {shopCategory === 'face' && (
                    <div className="fw-option-grid">
                      {AVATAR_OPTIONS.faceStyles.map((f) => (
                        <button key={f.id} type="button" className={`fw-option-tile ${avatarDraft.faceStyle === f.id ? 'active' : ''}`} onClick={() => setAvatarDraft((a) => ({ ...a, faceStyle: f.id }))}>
                          <img src={avatarBust({ ...avatarDraft, faceStyle: f.id }, 52)} alt="" width={52} height={52} />
                          <span>{f.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {shopCategory === 'color' && (
                    <>
                      <div className="fw-option-group">
                        <span>Màu da</span>
                        <div className="fw-swatch-row">
                          {AVATAR_OPTIONS.skinColors.map((c) => (
                            <button key={c} type="button" style={{ background: c }} className={avatarDraft.skinColor === c ? 'active' : ''} aria-label="Màu da" onClick={() => setAvatarDraft((a) => ({ ...a, skinColor: c }))} />
                          ))}
                        </div>
                      </div>
                      <div className="fw-option-group">
                        <span>Màu tóc</span>
                        <div className="fw-swatch-row">
                          {AVATAR_OPTIONS.hairColors.map((c) => (
                            <button key={c} type="button" style={{ background: c }} className={avatarDraft.hairColor === c ? 'active' : ''} aria-label="Màu tóc" onClick={() => setAvatarDraft((a) => ({ ...a, hairColor: c }))} />
                          ))}
                        </div>
                      </div>
                      <div className="fw-option-group">
                        <span>Màu áo</span>
                        <div className="fw-swatch-row">
                          {AVATAR_OPTIONS.topColors.map((c) => (
                            <button key={c} type="button" style={{ background: c }} className={avatarDraft.topColor === c ? 'active' : ''} aria-label="Màu áo" onClick={() => setAvatarDraft((a) => ({ ...a, topColor: c }))} />
                          ))}
                        </div>
                      </div>
                      <div className="fw-option-group">
                        <span>Màu quần</span>
                        <div className="fw-swatch-row">
                          {AVATAR_OPTIONS.bottomColors.map((c) => (
                            <button key={c} type="button" style={{ background: c }} className={avatarDraft.bottomColor === c ? 'active' : ''} aria-label="Màu quần" onClick={() => setAvatarDraft((a) => ({ ...a, bottomColor: c }))} />
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {shopCategory === 'items' && (
                    <div className="fw-item-grid">
                      {SHOP_ITEMS.map((item) => {
                        const locked = myXp < item.unlockXp;
                        const owned = locked === false;
                        const active = avatarDraft[item.slot] === item.value;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            disabled={locked}
                            className={`fw-item-card ${active ? 'active' : ''}`}
                            onClick={() => setAvatarDraft((a) => ({ ...a, [item.slot]: item.value }))}
                          >
                            <span className="fw-item-art-wrap">
                              {item.art && <img src={item.art} alt={item.name} loading="lazy" />}
                              {locked && <span className="fw-item-lock"><Lock size={14} /> {item.unlockXp} XP</span>}
                            </span>
                            <span className="fw-item-name">{item.name}</span>
                            <span className="fw-item-state">
                              {active ? <><BadgeCheck size={12} /> Đang dùng</> : owned ? 'Sẵn sàng' : `Cần ${item.unlockXp} XP`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Voluntary Fitness Arena */}
        {panel === 'fitness' && (
          <div className="fw-panel-page" key={panelFadeKey}>
            {activeChallenge ? (
              <div className="fw-challenge-stage">
                <div className="fw-challenge-head">
                  <strong>{activeChallenge.label} · Mục tiêu {activeChallenge.target} {activeChallenge.unit}</strong>
                  <div className="fw-row-actions">
                    <span className="fw-challenge-progress">
                      {activeChallenge.id === 'plank' ? `${Math.floor(challengeHoldSec)}s` : `${challengeReps}`}
                      {' / '}{activeChallenge.target}
                      <span className="fw-challenge-bar">
                        <span style={{ width: `${Math.min(100, ((activeChallenge.id === 'plank' ? challengeHoldSec : challengeReps) / activeChallenge.target) * 100)}%` }} />
                      </span>
                    </span>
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
                  <button type="button" className={challengeDone ? 'fw-btn-primary is-celebrate' : 'fw-btn-primary'} onClick={handleSaveChallengeResult}>
                    {challengeDone ? <><Gift size={15} /> Hoàn thành &amp; Nhận XP</> : 'Kết thúc'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="fw-panel-header">
                  <div>
                    <h2><Dumbbell size={22} className="fw-h2-icon" /> Fitness Arena</h2>
                    <p>Hoàn toàn tự nguyện — bỏ qua hoặc dừng bất cứ lúc nào. Không khóa tính năng hay trò chơi nào của FitWorld.</p>
                  </div>
                  <span className="fw-stat-chip is-calm"><Heart size={12} /> Tập vì sức khỏe, không áp lực thành tích</span>
                </div>
                <div className="fw-game-catalog">
                  {VOLUNTARY_CHALLENGES.map((ch) => (
                    <article key={ch.id} className="fw-fitness-card">
                      {ch.art && <img className="fw-fitness-art" src={ch.art} alt={ch.label} loading="lazy" />}
                      <div className="fw-fitness-body">
                        <h3>{ch.label}</h3>
                        <small>Mục tiêu gợi ý: {ch.target} {ch.unit}</small>
                        <p>{ch.desc}</p>
                        <p className="fw-fitness-how"><Camera size={12} /> {ch.how}</p>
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
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Leaderboard */}
        {panel === 'leaderboard' && (
          <div className="fw-panel-page" key={panelFadeKey}>
            <div className="fw-panel-header">
              <div>
                <h2><Trophy size={22} className="fw-h2-icon" /> Bảng xếp hạng FitWorld</h2>
                <p>Xếp hạng dựa trên XP thật kiếm được từ trận đấu và thử thách tự nguyện.</p>
              </div>
            </div>
            {leaderboard.length === 0 ? (
              <div className="fw-card">
                <div className="fw-empty-state">
                  <img src={EMPTY_ART.leaderboard} alt="" className="fw-empty-art" />
                  <p>Chưa có dữ liệu bảng xếp hạng.<br />Chơi trận đấu đầu tiên để xuất hiện tại đây!</p>
                </div>
              </div>
            ) : (
              <>
                {leaderboard.length >= 3 && (
                  <div className="fw-podium">
                    {[leaderboard[1], leaderboard[0], leaderboard[2]].map((row, i) => {
                      const place = i === 1 ? 1 : i === 0 ? 2 : 3;
                      const isMe = row.userId === currentUser.id;
                      return (
                        <div key={row.userId} className={`fw-podium-step place-${place} ${isMe ? 'is-me' : ''}`}>
                          <span className="fw-podium-medal">
                            {place === 1 ? <Crown size={20} /> : <Medal size={18} />}
                          </span>
                          <img className="fw-podium-avatar" src={avatarBust(row.avatar || {}, 64)} alt="" width={64} height={64} />
                          <strong className="fw-podium-name">{row.displayName}</strong>
                          <small>Lv.{row.level} · {row.xp} XP</small>
                          <span className="fw-podium-rank">#{place}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="fw-card fw-lb-list">
                  {leaderboard.map((row, idx) => {
                    const isMe = row.userId === currentUser.id;
                    return (
                      <div key={row.userId} className={`fw-lb-row ${isMe ? 'is-me' : ''}`}>
                        <span className="fw-lb-rank">{idx < 3 ? <Medal size={16} className={`fw-medal-${idx + 1}`} /> : `#${idx + 1}`}</span>
                        <img className="fw-lb-avatar" src={avatarBust(row.avatar || {}, 34)} alt="" width={34} height={34} />
                        <span className="fw-lb-name">
                          <strong>{row.displayName}</strong>
                          {isMe && <em className="fw-lb-me">Bạn</em>}
                        </span>
                        <span className="fw-lb-level">Lv.{row.level}</span>
                        <span className="fw-lb-xp"><strong>{row.xp} XP</strong></span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* Settings */}
        {panel === 'settings' && (
          <div className="fw-panel-page" key={panelFadeKey}>
            <div className="fw-panel-header">
              <div>
                <h2><Settings size={22} className="fw-h2-icon" /> Cài đặt FitWorld</h2>
                <p>Điều chỉnh đồ họa, âm thanh, chuyển động và an toàn tài khoản.</p>
              </div>
            </div>
            <div className="fw-settings-grid">
              <section className="fw-card fw-settings-card">
                <h3><Monitor size={15} className="fw-h3-icon" /> Đồ họa</h3>
                <div className="fw-setting-row">
                  <div>
                    <strong>Bản đồ 3D</strong>
                    <small>Chọn giữa bản đồ thành phố GLB 3D chi tiết hoặc Plaza nhẹ.</small>
                  </div>
                  <div className="fw-chip-row">
                    <button type="button" className={worldMode === 'glb' ? 'active' : ''} onClick={() => setWorldMode('glb')}>GLB 3D City</button>
                    <button type="button" className={worldMode === 'procedural' ? 'active' : ''} onClick={() => setWorldMode('procedural')}>Plaza Nhẹ</button>
                  </div>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Chất lượng 3D</strong>
                    <small>Ảnh hưởng shadow, Độ nét và số lượng chi tiết môi trường.</small>
                  </div>
                  <div className="fw-chip-row">
                    {QUALITY_OPTIONS.map((q) => (
                      <button key={q.id} type="button" className={quality === q.id ? 'active' : ''} onClick={() => setQuality(q.id)}>
                        {q.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Chế độ hiệu năng (Low)</strong>
                    <small>Tắt particle, screen-shake, tilt 3D và hiệu ứng ánh sáng — tự bật khi thiết bị yếu hoặc WebGL lỗi. Giữ nguyên gameplay &amp; logic server.</small>
                  </div>
                  <label className="fw-toggle"><input type="checkbox" checked={performanceMode} onChange={(e) => setPerformanceMode(e.target.checked)} /><span /></label>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Giảm chuyển động</strong>
                    <small>Tắt animation UI nhẹ nhàng — phù hợp khi bạn nhạy cảm với hiệu ứng.</small>
                  </div>
                  <label className="fw-toggle"><input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} /><span /></label>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Thanh điều hướng gọn</strong>
                    <small>Ẩn nhãn tab để dành nhiều chỗ cho thế giới 3D trên màn nhỏ.</small>
                  </div>
                  <label className="fw-toggle"><input type="checkbox" checked={compactNav} onChange={(e) => setCompactNav(e.target.checked)} /><span /></label>
                </div>
              </section>

              <section className="fw-card fw-settings-card">
                <h3><Volume2 size={15} className="fw-h3-icon" /> Âm thanh</h3>
                <div className="fw-setting-row">
                  <div>
                    <strong>Hiệu ứng âm thanh</strong>
                    <small>Bật/tắt phản hồi âm thanh trong game.</small>
                  </div>
                  <label className="fw-toggle"><input type="checkbox" checked={sfx} onChange={(e) => setSfx(e.target.checked)} /><span /></label>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Âm lượng ({volume}%)</strong>
                    <small>Kéo để điều chỉnh; nhạc FitBody phát ở trang chủ.</small>
                  </div>
                  <input type="range" min={0} max={100} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="fw-range" aria-label="Âm lượng" />
                </div>
              </section>

              <section className="fw-card fw-settings-card">
                <h3><Shield size={15} className="fw-h3-icon" /> An toàn &amp; Tài khoản</h3>
                <div className="fw-setting-row">
                  <div>
                    <strong>Trạng thái kết nối</strong>
                    <small>{wsStatus === 'connected' ? 'Đã kết nối máy chủ realtime.' : 'Chưa kết nối realtime — REST fallback vẫn hoạt động.'}</small>
                  </div>
                  <span className={`fw-stat-chip ${wsStatus === 'connected' ? 'is-calm' : 'is-warm'}`}>{wsStatus === 'connected' ? 'Online' : 'Offline'}</span>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Sức chứa mỗi khu vực</strong>
                    <small>Tối đa {MAX_INSTANCE_CAPACITY} người chơi mỗi instance để giữ trải nghiệm mượt.</small>
                  </div>
                  <span className="fw-stat-chip">{MAX_INSTANCE_CAPACITY}</span>
                </div>
                <div className="fw-setting-row">
                  <div>
                    <strong>Người đã chặn ({blockedIds.length})</strong>
                    <small>Tin nhắn từ những người này sẽ không hiển thị với bạn.</small>
                  </div>
                  <span className="fw-stat-chip">{blockedIds.length}</span>
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
