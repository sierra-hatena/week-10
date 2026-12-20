// =========================================================================
// 1. PIECE DEFINITIONS & COSMETIC SVG ARTWORK
// =========================================================================
const PIECE_INFO = {
  L: { name: 'Leader (Crown)', short: 'Leader', dirs: ['n','s','e','w','nw','ne','sw','se'], val: 0 },
  G: { name: 'Dolphin (Giraffe)', short: 'Dolphin', dirs: ['n','s','e','w'], val: 320 },
  E: { name: 'Whale (Elephant)', short: 'Whale', dirs: ['nw','ne','sw','se'], val: 280 },
  C: { name: 'Turtle (Chick)', short: 'Turtle', dirs: ['n'], val: 100 },
  '+C': { name: 'Golden Turtle (Hen)', short: 'Golden Turtle', dirs: ['n','s','e','w','nw','ne'], val: 420 }
};

function getPieceSVG(type) {
  switch (type) {
    case 'L':
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M10 46L6 20L20 30L32 14L44 30L58 20L54 46H10Z" fill="#f59e0b" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
        <rect x="10" y="46" width="44" height="7" rx="3" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
        <circle cx="32" cy="12" r="3.5" fill="#fef08a" stroke="#92400e" stroke-width="2"/>
        <circle cx="6" cy="18" r="3" fill="#fef08a" stroke="#92400e" stroke-width="2"/>
        <circle cx="58" cy="18" r="3" fill="#fef08a" stroke="#92400e" stroke-width="2"/>
        <circle cx="32" cy="36" r="3.5" fill="#ef4444"/>
      </svg>`;
    case 'G':
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M14 42C14 26 26 14 40 16C48 17 54 24 55 29C52 30 48 31 46 33C48 37 51 40 54 42C47 44 41 42 37 39C31 42 22 44 16 50C15 47 14 45 14 42Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M29 17L33 9L38 16" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="45" cy="24" r="2.3" fill="#0f172a"/>
        <path d="M24 34C28 33 33 33 37 35" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'E':
      return `<svg viewBox="0 0 64 64" fill="none">
        <path d="M10 38C10 25 22 18 35 18C47 18 54 26 54 36C54 43 47 46 35 46C24 46 16 44 10 38Z" fill="#4f46e5" stroke="#312e81" stroke-width="2.8"/>
        <path d="M12 37C8 33 5 29 7 25C10 26 12 29 14 33" fill="#6366f1" stroke="#312e81" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M25 45C31 41 42 41 50 43" stroke="#c7d2fe" stroke-width="3" stroke-linecap="round"/>
        <circle cx="44" cy="31" r="2.4" fill="#fff"/>
        <circle cx="44" cy="31" r="1.2" fill="#0f172a"/>
        <path d="M33 18C33 13 30 10 27 10M35 18C36 13 39 10 42 10" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    case 'C':
      return `<svg viewBox="0 0 64 64" fill="none">
        <ellipse cx="17" cy="24" rx="5" ry="3.5" transform="rotate(-30 17 24)" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <ellipse cx="47" cy="24" rx="5" ry="3.5" transform="rotate(30 47 24)" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <ellipse cx="19" cy="46" rx="5" ry="3.5" transform="rotate(30 19 46)" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <ellipse cx="45" cy="46" rx="5" ry="3.5" transform="rotate(-30 45 46)" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <circle cx="32" cy="15" r="6" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>
        <circle cx="30" cy="13.5" r="1.2" fill="#0f172a"/>
        <circle cx="34" cy="13.5" r="1.2" fill="#0f172a"/>
        <ellipse cx="32" cy="35" rx="14" ry="16" fill="#16a34a" stroke="#14532d" stroke-width="2.8"/>
        <path d="M32 23V47M21 35H43M24 27L40 43M40 27L24 43" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    case '+C':
      return `<svg viewBox="0 0 64 64" fill="none">
        <ellipse cx="17" cy="24" rx="5" ry="3.5" transform="rotate(-30 17 24)" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
        <ellipse cx="47" cy="24" rx="5" ry="3.5" transform="rotate(30 47 24)" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
        <ellipse cx="19" cy="46" rx="5" ry="3.5" transform="rotate(30 19 46)" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
        <ellipse cx="45" cy="46" rx="5" ry="3.5" transform="rotate(-30 45 46)" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
        <circle cx="32" cy="15" r="6" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <circle cx="30" cy="13.5" r="1.2" fill="#0f172a"/>
        <circle cx="34" cy="13.5" r="1.2" fill="#0f172a"/>
        <ellipse cx="32" cy="35" rx="14" ry="16" fill="#eab308" stroke="#713f12" stroke-width="2.8"/>
        <path d="M25 38L27 29L32 33L37 29L39 38H25Z" fill="#ef4444" stroke="#713f12" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
  }
  return '';
}

// =========================================================================
// 2. DOBUTSU SHOGI GAME STATE & RULES (3x4 & 4x4)
// =========================================================================
const START_FEN_3X4 = 'gle/1c1/1C1/ELG[-] w 0 1';
const START_FEN_4X4 = 'cgle/4/4/ELGC[-] w 0 1';
const RANKS = ['4', '3', '2', '1'];

let boardCols = 3;

function getFiles() {
  return boardCols === 4 ? ['a', 'b', 'c', 'd'] : ['a', 'b', 'c'];
}

function createEmptyState(cols = boardCols) {
  return {
    rows: 4,
    cols,
    board: Array.from({ length: 4 }, () => Array(cols).fill(null)),
    hand: { w: { G: 0, E: 0, C: 0 }, b: { G: 0, E: 0, C: 0 } },
    turn: 'w',
    ply: 0
  };
}

function cloneState(s) {
  return {
    rows: s.rows,
    cols: s.cols,
    board: s.board.map(row => row.map(cell => cell ? { ...cell } : null)),
    hand: { w: { ...s.hand.w }, b: { ...s.hand.b } },
    turn: s.turn,
    ply: s.ply
  };
}

function parseFen(fen) {
  const parts = fen.trim().split(/\s+/);
  const boardAndHand = parts[0];
  const match = boardAndHand.match(/^([^[]+)\[([^\]]*)\]$/);
  const boardStr = match ? match[1] : boardAndHand;
  const handStr = match ? match[2] : '';

  const rows = boardStr.split('/');
  if (rows.length !== 4) throw new Error('Invalid FEN: expected 4 ranks');

  let detectedCols = 0;
  for (let i = 0; i < rows[0].length; i++) {
    const ch = rows[0][i];
    if (ch >= '1' && ch <= '4') detectedCols += parseInt(ch, 10);
    else if (ch !== '+') detectedCols++;
  }
  if (detectedCols !== 3 && detectedCols !== 4) {
    throw new Error('Invalid FEN: expected 3 or 4 columns');
  }

  const s = createEmptyState(detectedCols);
  for (let r = 0; r < 4; r++) {
    let c = 0;
    const rowStr = rows[r];
    for (let i = 0; i < rowStr.length; i++) {
      const ch = rowStr[i];
      if (ch >= '1' && ch <= '4') {
        c += parseInt(ch, 10);
      } else if (ch === '+') {
        const next = rowStr[++i];
        const color = next === next.toUpperCase() ? 'w' : 'b';
        s.board[r][c++] = { color, type: '+' + next.toUpperCase() };
      } else {
        const color = ch === ch.toUpperCase() ? 'w' : 'b';
        s.board[r][c++] = { color, type: ch.toUpperCase() };
      }
    }
  }

  if (handStr && handStr !== '-') {
    for (const ch of handStr) {
      const color = ch === ch.toUpperCase() ? 'w' : 'b';
      const type = ch.toUpperCase();
      if (s.hand[color][type] !== undefined) s.hand[color][type]++;
    }
  }

  s.turn = parts[1] === 'b' ? 'b' : 'w';
  return s;
}

function toFen(s) {
  const rows = [];
  for (let r = 0; r < s.rows; r++) {
    let rowStr = '';
    let empty = 0;
    for (let c = 0; c < s.cols; c++) {
      const p = s.board[r][c];
      if (!p) {
        empty++;
      } else {
        if (empty > 0) { rowStr += empty; empty = 0; }
        const sym = p.color === 'w' ? p.type : p.type.toLowerCase();
        rowStr += sym;
      }
    }
    if (empty > 0) rowStr += empty;
    rows.push(rowStr);
  }

  let handStr = '';
  for (const color of ['w', 'b']) {
    for (const t of ['G', 'E', 'C']) {
      const cnt = s.hand[color][t];
      const ch = color === 'w' ? t : t.toLowerCase();
      handStr += ch.repeat(cnt);
    }
  }
  if (!handStr) handStr = '-';
  return `${rows.join('/')}[${handStr}] ${s.turn} 0 ${Math.floor(s.ply / 2) + 1}`;
}

function sqName(r, c) {
  return getFiles()[c] + RANKS[r];
}

function parseSq(sq) {
  return { r: RANKS.indexOf(sq[1]), c: getFiles().indexOf(sq[0]) };
}

function getStepDeltas(type, color) {
  const f = color === 'w' ? -1 : 1;
  switch (type) {
    case 'L': return [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
    case 'G': return [[-1,0],[1,0],[0,-1],[0,1]];
    case 'E': return [[-1,-1],[-1,1],[1,-1],[1,1]];
    case 'C': return [[f, 0]];
    case '+C': return [[-1,0],[1,0],[0,-1],[0,1],[f,-1],[f,1]];
  }
  return [];
}

function isSquareAttackedBy(s, targetR, targetC, attackerColor) {
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const p = s.board[r][c];
      if (!p || p.color !== attackerColor) continue;
      const deltas = getStepDeltas(p.type, attackerColor);
      for (const [dr, dc] of deltas) {
        if (r + dr === targetR && c + dc === targetC) return true;
      }
    }
  }
  return false;
}

function getGameResult(s) {
  let wLion = null, bLion = null;
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const p = s.board[r][c];
      if (p && p.type === 'L') {
        if (p.color === 'w') wLion = { r, c };
        else bLion = { r, c };
      }
    }
  }
  if (!wLion) return { over: true, winner: 'b', reason: 'Leader captured' };
  if (!bLion) return { over: true, winner: 'w', reason: 'Leader captured' };

  if (s.turn === 'b' && wLion.r === 0 && !isSquareAttackedBy(s, 0, wLion.c, 'b')) {
    return { over: true, winner: 'w', reason: 'Leader reached the far rank (Try!)' };
  }
  if (s.turn === 'w' && bLion.r === s.rows - 1 && !isSquareAttackedBy(s, s.rows - 1, bLion.c, 'w')) {
    return { over: true, winner: 'b', reason: 'Leader reached the far rank (Try!)' };
  }

  return { over: false, winner: null, reason: '' };
}

function generateMoves(s) {
  const moves = [];
  const turn = s.turn;
  const lastRank = turn === 'w' ? 0 : s.rows - 1;

  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const p = s.board[r][c];
      if (!p || p.color !== turn) continue;
      const deltas = getStepDeltas(p.type, turn);
      for (const [dr, dc] of deltas) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= s.rows || nc < 0 || nc >= s.cols) continue;
        const target = s.board[nr][nc];
        if (target && target.color === turn) continue;

        const promotes = (p.type === 'C' && nr === lastRank);
        const uci = sqName(r, c) + sqName(nr, nc) + (promotes ? '+' : '');
        moves.push({
          uci,
          drop: false,
          fromR: r, fromC: c,
          toR: nr, toC: nc,
          piece: p.type,
          promotes,
          capture: target ? target.type : null
        });
      }
    }
  }

  for (const t of ['G', 'E', 'C']) {
    if (s.hand[turn][t] <= 0) continue;
    for (let r = 0; r < s.rows; r++) {
      for (let c = 0; c < s.cols; c++) {
        if (s.board[r][c] === null) {
          moves.push({
            uci: `${t}*${sqName(r, c)}`,
            drop: true,
            toR: r, toC: c,
            piece: t,
            promotes: false,
            capture: null
          });
        }
      }
    }
  }

  return moves;
}

function applyMove(s, m) {
  const next = cloneState(s);
  const turn = next.turn;
  if (m.drop) {
    next.hand[turn][m.piece]--;
    next.board[m.toR][m.toC] = { color: turn, type: m.piece };
  } else {
    const moving = next.board[m.fromR][m.fromC];
    const captured = next.board[m.toR][m.toC];
    if (captured && captured.type !== 'L') {
      const baseType = captured.type === '+C' ? 'C' : captured.type;
      next.hand[turn][baseType]++;
    }
    next.board[m.fromR][m.fromC] = null;
    next.board[m.toR][m.toC] = {
      color: turn,
      type: m.promotes ? '+C' : moving.type
    };
  }
  next.turn = turn === 'w' ? 'b' : 'w';
  next.ply++;
  return next;
}

function describeMoveAction(s, uci) {
  if (uci.includes('*')) {
    const [p, sq] = uci.split('*');
    return {
      title: `Drop ${PIECE_INFO[p].short} at ${sq}`,
      coords: `${p}*${sq}`
    };
  }
  const fromSq = uci.slice(0, 2);
  const toSq = uci.slice(2, 4);
  const from = parseSq(fromSq);
  const to = parseSq(toSq);
  const mover = s.board[from.r][from.c];
  const target = s.board[to.r][to.c];
  const prom = uci.endsWith('+');

  const moverName = mover ? PIECE_INFO[mover.type].short : 'Piece';
  let title = `Move ${moverName}`;
  if (target) {
    const targetName = PIECE_INFO[target.type].short;
    title = `${moverName} knocks ${targetName} into the water`;
    if (prom) title += ' & promotes';
  } else if (prom) {
    title = `${moverName} promotes to Golden Turtle`;
  }

  return {
    title,
    coords: `${fromSq} → ${toSq}`
  };
}

function describeEval(cp, mate) {
  if (mate !== null) {
    const n = Math.abs(mate);
    const plural = n === 1 ? 'move' : 'moves';
    return mate > 0
      ? { text: `You win in ${n} ${plural}`, cls: 'pos' }
      : { text: `Enemy wins in ${n} ${plural}`, cls: 'neg' };
  }
  if (cp >= 250) return { text: "You're way ahead", cls: 'pos' };
  if (cp >= 60)  return { text: "You're ahead", cls: 'pos' };
  if (cp <= -250) return { text: 'Enemy is way ahead', cls: 'neg' };
  if (cp <= -60)  return { text: 'Enemy is ahead', cls: 'neg' };
  return { text: 'Even', cls: 'even' };
}

// =========================================================================
// 3. BUILT-IN ALPHA-BETA ENGINE (3x4 & 4x4)
// =========================================================================
const MATE_SCORE = 100000;
let tt = new Map();

function evaluateStatic(s) {
  let score = 0;
  for (let r = 0; r < s.rows; r++) {
    for (let c = 0; c < s.cols; c++) {
      const p = s.board[r][c];
      if (!p) continue;
      const sign = p.color === 'w' ? 1 : -1;
      let v = PIECE_INFO[p.type].val;
      if (p.type === 'L') {
        const adv = p.color === 'w' ? (s.rows - 1 - r) : r;
        v += adv * 25;
        if (c >= 1 && c <= s.cols - 2) v += 10;
      } else if (p.type === 'C') {
        const adv = p.color === 'w' ? (s.rows - 1 - r) : r;
        v += adv * 15;
      } else if (r === 1 || r === 2) {
        v += 12;
      }
      score += sign * v;
    }
  }
  for (const color of ['w', 'b']) {
    const sign = color === 'w' ? 1 : -1;
    score += sign * (s.hand[color].G * 340 + s.hand[color].E * 295 + s.hand[color].C * 115);
  }
  return s.turn === 'w' ? score : -score;
}

function scoreMoveForOrder(m) {
  if (m.capture === 'L') return 10000;
  let sc = 0;
  if (m.capture) sc += 500 + PIECE_INFO[m.capture].val;
  if (m.promotes) sc += 350;
  if (m.piece === 'L') sc += 50;
  return sc;
}

function stateKey(s) {
  return toFen(s).split(' ').slice(0, 2).join(' ');
}

function alphaBeta(s, depth, alpha, beta, ply) {
  const res = getGameResult(s);
  if (res.over) {
    return res.winner === s.turn ? (MATE_SCORE - ply) : -(MATE_SCORE - ply);
  }
  if (depth <= 0) return evaluateStatic(s);

  const key = stateKey(s);
  const entry = tt.get(key);
  if (entry && entry.depth >= depth) {
    if (entry.flag === 'EXACT') return entry.score;
    if (entry.flag === 'LOWER' && entry.score > alpha) alpha = entry.score;
    else if (entry.flag === 'UPPER' && entry.score < beta) beta = entry.score;
    if (alpha >= beta) return entry.score;
  }

  const moves = generateMoves(s);
  if (moves.length === 0) return -(MATE_SCORE - ply);

  moves.sort((a, b) => {
    if (entry && entry.bestUci === a.uci) return -1;
    if (entry && entry.bestUci === b.uci) return 1;
    return scoreMoveForOrder(b) - scoreMoveForOrder(a);
  });

  let bestScore = -Infinity;
  let bestUci = moves[0].uci;
  const origAlpha = alpha;

  for (const m of moves) {
    const next = applyMove(s, m);
    const sc = -alphaBeta(next, depth - 1, -beta, -alpha, ply + 1);
    if (sc > bestScore) {
      bestScore = sc;
      bestUci = m.uci;
    }
    if (sc > alpha) alpha = sc;
    if (alpha >= beta) break;
  }

  let flag = 'EXACT';
  if (bestScore <= origAlpha) flag = 'UPPER';
  else if (bestScore >= beta) flag = 'LOWER';
  if (tt.size > 120000) tt.clear();
  tt.set(key, { depth, score: bestScore, flag, bestUci });

  return bestScore;
}

function analyzeWithBuiltInEngine(s, maxDepth = 6) {
  const res = getGameResult(s);
  if (res.over) return { pvs: [], depth: 0 };

  const moves = generateMoves(s);
  const startTime = performance.now();
  let scored = moves.map(m => ({ move: m, score: 0 }));
  let reachedDepth = 1;

  for (let d = 1; d <= maxDepth; d++) {
    for (const item of scored) {
      const next = applyMove(s, item.move);
      item.score = -alphaBeta(next, d - 1, -MATE_SCORE, MATE_SCORE, 1);
    }
    scored.sort((a, b) => b.score - a.score);
    reachedDepth = d;
    if (performance.now() - startTime > 380) break;
  }

  const sign = s.turn === 'w' ? 1 : -1;
  const pvs = scored.slice(0, 3).map(item => {
    const raw = item.score;
    let mate = null;
    if (Math.abs(raw) > MATE_SCORE - 100) {
      const plies = MATE_SCORE - Math.abs(raw);
      const movesToMate = Math.ceil(plies / 2);
      mate = (raw > 0 ? 1 : -1) * sign * movesToMate;
    }
    return { uci: item.move.uci, cp: raw * sign, mate };
  });
  return { pvs, depth: reachedDepth };
}

// =========================================================================
// 4. FAIRY-STOCKFISH WASM LOADER (3x4 ONLY, AUTOMATIC FALLBACK)
// =========================================================================
let ffishEngine = null;
let ffishReady = false;
let ffishCallbacks = [];

async function initFairyStockfish(onStatus) {
  if (onStatus) onStatus('loading');

  try {
    await new Promise((resolve, reject) => {
      if (typeof Stockfish === 'function') return resolve();
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/fairy-stockfish-nnue.wasm@1.1.1/stockfish.js';
      script.onload = resolve;
      script.onerror = () => reject(new Error('CDN blocked or offline'));
      document.head.appendChild(script);
      setTimeout(() => reject(new Error('Timeout')), 4500);
    });

    if (typeof Stockfish !== 'function') throw new Error('Stockfish factory unavailable');

    const engine = await Stockfish();
    ffishEngine = engine;

    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('UCI timeout')), 3500);
      engine.addMessageListener((line) => {
        if (line === 'uciok') {
          engine.postMessage('setoption name UCI_Variant value dobutsu');
          engine.postMessage('isready');
        } else if (line === 'readyok') {
          clearTimeout(timer);
          ffishReady = true;
          resolve();
        }
        for (const cb of ffishCallbacks) cb(line);
      });
      engine.postMessage('uci');
    });

    if (onStatus) onStatus('ready');
  } catch (err) {
    ffishReady = false;
    if (onStatus) onStatus('fallback', err.message);
  }
}

function analyzeWithFairyStockfish(fen, turn) {
  return new Promise((resolve) => {
    const lines = new Map();
    const sign = turn === 'w' ? 1 : -1;
    let maxDepth = 0;

    const listener = (line) => {
      if (line.startsWith('info ') && line.includes(' pv ')) {
        const dMatch = line.match(/depth (\d+)/);
        if (dMatch) maxDepth = Math.max(maxDepth, parseInt(dMatch[1], 10));
        const mpvMatch = line.match(/multipv (\d+)/);
        const idx = mpvMatch ? parseInt(mpvMatch[1], 10) : 1;
        const pvMatch = line.match(/ pv (\S+)/);
        const cpMatch = line.match(/score cp (-?\d+)/);
        const mateMatch = line.match(/score mate (-?\d+)/);
        if (pvMatch) {
          lines.set(idx, {
            uci: pvMatch[1],
            cp: cpMatch ? parseInt(cpMatch[1], 10) * sign : 0,
            mate: mateMatch ? parseInt(mateMatch[1], 10) * sign : null
          });
        }
      } else if (line.startsWith('bestmove')) {
        ffishCallbacks = ffishCallbacks.filter(fn => fn !== listener);
        const pvs = [1, 2, 3].map(i => lines.get(i)).filter(Boolean);
        resolve({ pvs, depth: maxDepth });
      }
    };

    ffishCallbacks.push(listener);
    ffishEngine.postMessage('stop');
    ffishEngine.postMessage('setoption name MultiPV value 3');
    ffishEngine.postMessage(`position fen ${fen}`);
    ffishEngine.postMessage('go movetime 500');
  });
}