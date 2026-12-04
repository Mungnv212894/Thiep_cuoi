/**
 * Phát nhạc nền từ một video YouTube (chỉ lấy tiếng, khung video ẩn).
 * Repo không chứa file nhạc nào: bản quyền do YouTube xử lý qua trình phát nhúng chính thức.
 *
 * Trình phát được tạo sẵn ngay khi mở trang, để lúc khách bấm mở phong bì
 * lệnh phát chạy ngay trong thao tác chạm (trình duyệt chỉ cho phát nhạc khi có thao tác).
 * play() trả về Promise: lỗi (video bị gỡ, cấm nhúng, mất mạng, trình duyệt chặn)
 * → reject để music.js chuyển sang nhạc piano tự tạo.
 */
const API_SRC = 'https://www.youtube.com/iframe_api';
const START_TIMEOUT = 6000;   // quá thời gian này mà chưa phát được thì coi là lỗi
const VOLUME = 80;

/** Lấy mã video từ link YouTube (watch?v=, youtu.be/, shorts/, embed/) hoặc mã 11 ký tự. */
export function youtubeId(input) {
  const s = String(input || '').trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const u = new URL(s);
    if (u.hostname.endsWith('youtu.be')) return u.pathname.slice(1, 12) || null;
    const v = u.searchParams.get('v');
    if (v) return v.slice(0, 11);
    const m = u.pathname.match(/\/(?:shorts|embed|live|v)\/([\w-]{11})/);
    return m ? m[1] : null;
  } catch { return null; }
}

let apiPromise;
function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return apiPromise ||= new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    const s = document.createElement('script');
    s.src = API_SRC; s.async = true;
    s.onerror = () => reject(new Error('Không tải được YouTube (mất mạng hoặc bị chặn)'));
    document.head.append(s);
  });
}

export function createYouTubePlayer(id) {
  // Khung ẩn nhưng vẫn "hiển thị" về mặt kỹ thuật (display:none sẽ khiến một số trình duyệt không phát)
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;left:-9999px;top:0;width:200px;height:200px;opacity:0;pointer-events:none';
  const mount = document.createElement('div');
  host.append(mount);
  document.body.append(host);

  let player, ready = false, failed = null, wantPlay = false, fadeTimer, everPlayed = false;
  let waiters = [];
  const settle = err => { const w = waiters; waiters = []; w.forEach(([ok, ko]) => (err ? ko(err) : ok())); };

  const readyPromise = loadApi().then(YT => new Promise((resolve, reject) => {
    player = new YT.Player(mount, {
      videoId: id,
      host: 'https://www.youtube-nocookie.com',
      playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, loop: 1, playlist: id, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { ready = true; player.setVolume(0); resolve(); if (wantPlay) player.playVideo(); },
        onStateChange: e => {
          if (e.data === YT.PlayerState.PLAYING) {
            everPlayed = true;
            if (wantPlay) fadeTo(VOLUME);
            settle();
          } else if (e.data === YT.PlayerState.ENDED && wantPlay) {
            // Phòng khi tham số loop không có tác dụng (một số trình duyệt di động): tự quay về đầu bài
            player.seekTo(0, true); player.playVideo();
          }
        },
        // 2: mã sai · 5: lỗi HTML5 · 100: video bị gỡ · 101/150: chủ video cấm nhúng
        onError: e => { failed = new Error(`YouTube báo lỗi ${e.data}`); reject(failed); settle(failed); }
      }
    });
  })).catch(err => { failed = err; settle(err); });

  function fadeTo(target, done) {
    clearInterval(fadeTimer);
    if (!player?.getVolume) return done?.();
    let v = player.getVolume();
    fadeTimer = setInterval(() => {
      v += Math.sign(target - v) * 4;
      if (Math.abs(target - v) <= 4) { v = target; clearInterval(fadeTimer); fadeTimer = null; player.setVolume(v); done?.(); return; }
      player.setVolume(v);
    }, 60);
  }

  // Tự canh: khách đang muốn nghe mà nhạc bị dừng ngoài ý muốn (trình duyệt tạm dừng,
  // hết bài, âm lượng kẹt ở 0) → phát lại. Không can thiệp khi khách đã bấm tắt.
  setInterval(() => {
    if (!wantPlay || !ready || !everPlayed || document.hidden) return;
    const st = player.getPlayerState();
    if (st === 0) { player.seekTo(0, true); player.playVideo(); }
    else if (st === 2 || st === 5 || st === -1) player.playVideo();
    else if (st === 1 && !fadeTimer && player.getVolume() < VOLUME) fadeTo(VOLUME);
  }, 3000);

  return {
    get playing() { return ready && player.getPlayerState?.() === 1; },
    play() {
      if (failed) return Promise.reject(failed);
      wantPlay = true;
      if (ready) {
        player.playVideo();   // gọi đồng bộ ngay trong thao tác chạm của khách
        // Đang phát sẵn (vd quay lại tab khi nhạc chưa kịp tắt hẳn) → đưa âm lượng về như cũ
        if (player.getPlayerState() === 1) fadeTo(VOLUME);
      }
      return new Promise((resolve, reject) => {
        waiters.push([resolve, reject]);
        if (ready && player.getPlayerState() === 1) settle();
        setTimeout(() => {
          if (!waiters.length) return;
          if (everPlayed) {
            // Đã từng phát được → chỉ là trình duyệt tạm chặn (vd vừa quay lại từ nền), không bỏ YouTube
            settle(new Error('Trình duyệt tạm chặn phát lại'));
          } else {
            failed = failed || new Error('Trình duyệt không cho phát YouTube');
            player?.stopVideo?.(); settle(failed);
          }
        }, START_TIMEOUT);
      });
    },
    pause() {
      wantPlay = false;
      if (ready) fadeTo(0, () => { if (!wantPlay) player.pauseVideo(); });
    },
    progress() {
      if (!ready || !player.getDuration) return 0;
      const d = player.getDuration();
      return d ? player.getCurrentTime() / d : 0;
    },
    /**
     * Thử tự phát khi vừa mở trang (chưa có thao tác của khách).
     * Trình duyệt cho phép → phát và trả true. Bị chặn → im lặng trả false (không coi là lỗi),
     * nhạc sẽ phát ở lần chạm đầu tiên.
     */
    tryAutoplay() {
      return readyPromise.then(() => new Promise(resolve => {
        if (failed || !ready || wantPlay) return resolve(false);
        player.playVideo();
        const t0 = Date.now();
        const iv = setInterval(() => {
          if (player.getPlayerState() === 1) {
            clearInterval(iv); wantPlay = true; everPlayed = true; fadeTo(VOLUME); resolve(true);
          } else if (Date.now() - t0 > 3500) {
            clearInterval(iv); if (!wantPlay) player.pauseVideo(); resolve(false);
          }
        }, 200);
      })).catch(() => false);
    },
    /** true nếu nguồn đã hỏng hẳn (nên chuyển sang nhạc dự phòng) */
    get failed() { return !!failed; },
    ready: readyPromise,
    get player() { return player; }   // để debug trong Console
  };
}
