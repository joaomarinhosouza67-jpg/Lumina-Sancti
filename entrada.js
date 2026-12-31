function somDaEntradaLumina(ctx, destino, t0, apartirDe) {
  const desde = apartirDe || 0;
  const em = (t) => Math.max(ctx.currentTime, t0 + t);
  const mestre = ctx.createGain();
  mestre.gain.value = 0.9;
  mestre.connect(destino);
  const seco = ctx.createGain();
  const eco = ctx.createDelay(1.0);
  eco.delayTime.value = 0.27;
  const volta = ctx.createGain();
  volta.gain.value = 0.36;
  const molhado = ctx.createGain();
  molhado.gain.value = 0.3;
  seco.connect(mestre);
  seco.connect(eco);
  eco.connect(volta);
  volta.connect(eco);
  eco.connect(molhado);
  molhado.connect(mestre);
  let bufferDeRuido = null;
  function ruido() {
    if (bufferDeRuido) return bufferDeRuido;
    bufferDeRuido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = bufferDeRuido.getChannelData(0);
    for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
    return bufferDeRuido;
  }
  function tom(freq, t, dur, vol, tipo, ataque) {
    if (t < desde) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tipo || 'sine';
    o.frequency.value = freq;
    const a = em(t);
    g.gain.setValueAtTime(0.0001, a);
    g.gain.exponentialRampToValueAtTime(vol, a + (ataque || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, a + dur);
    o.connect(g);
    g.connect(seco);
    o.start(a);
    o.stop(a + dur + 0.05);
  }
  function acorde(freqs, t, dur, vol, ataque, soltura) {
    if (t + dur < desde) return;
    freqs.forEach((f, i) => {
      [0, 1].forEach((k) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = k ? 'triangle' : 'sine';
        o.frequency.value = f * (k ? 1.003 : 1);
        const a = em(Math.max(t, desde));
        const fim = t0 + t + dur;
        const pico = vol * (k ? 0.35 : 1) / Math.sqrt(freqs.length) * (1 - i * 0.06);
        g.gain.setValueAtTime(0.0001, a);
        g.gain.linearRampToValueAtTime(pico, Math.min(fim - 0.05, a + ataque));
        g.gain.setValueAtTime(pico, Math.max(a + ataque, fim - soltura));
        g.gain.linearRampToValueAtTime(0.0001, fim);
        o.connect(g);
        g.connect(seco);
        o.start(a);
        o.stop(fim + 0.05);
      });
    });
  }
  function vento(t, dur, de, ate, vol, corte) {
    if (t + dur < desde) return;
    const fonte = ctx.createBufferSource();
    fonte.buffer = ruido();
    fonte.loop = true;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.Q.value = 1.4;
    const g = ctx.createGain();
    const a = em(Math.max(t, desde));
    const fim = t0 + t + dur;
    filtro.frequency.setValueAtTime(de, a);
    filtro.frequency.exponentialRampToValueAtTime(ate, fim);
    g.gain.setValueAtTime(0.0001, a);
    g.gain.exponentialRampToValueAtTime(vol, corte ? fim - 0.04 : a + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, corte ? fim : fim + 0.4);
    fonte.connect(filtro);
    filtro.connect(g);
    g.connect(corte ? mestre : seco);
    fonte.start(a);
    fonte.stop(fim + 0.5);
  }
  function grave(t, dur, de, ate, vol) {
    if (t < desde) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const a = em(t);
    o.frequency.setValueAtTime(de, a);
    o.frequency.exponentialRampToValueAtTime(ate, a + dur);
    g.gain.setValueAtTime(0.0001, a);
    g.gain.exponentialRampToValueAtTime(vol, a + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, a + dur);
    o.connect(g);
    g.connect(mestre);
    o.start(a);
    o.stop(a + dur + 0.05);
  }
  acorde([220, 329.6, 440, 554.4], 0.05, 2.6, 0.04, 0.9, 1.0);
  [0.85, 1.5].forEach((t, i) => {
    grave(t - 0.16, 0.34, 190, 62, 0.16);
    tom([392, 523.25][i], t, 0.32, 0.07, 'triangle', 0.008);
    tom([587.3, 784][i], t + 0.09, 0.3, 0.045, 'triangle', 0.008);
  });
  vento(1.0, 0.45, 500, 3400, 0.09, true);
  [1760, 1480, 1175, 988].forEach((f, i) => tom(f, 1.9 + i * 0.1, 0.16, 0.022, 'sine', 0.01));
  [784, 1046.5, 1568].forEach((f, i) => tom(f, 2.35 + i * 0.07, 0.9, 0.055 - i * 0.008, 'sine', 0.01));
  tom(1318.5, 2.9, 0.3, 0.035, 'triangle', 0.008);
  [1318.5, 1568, 1760, 2093, 2637].forEach((f, i) => tom(f, 2.75 + i * 0.09, 0.7, 0.026, 'sine', 0.01));
  acorde([261.6, 392.0, 523.3, 659.3, 784.0], 3.2, 2.0, 0.06, 0.8, 1.0);
  return mestre;
}


(function iniciarEntrada() {
  const tela = document.getElementById('intro-screen');
  if (!tela) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tela.style.display = 'none';
    return;
  }
  document.body.classList.add('intro-ativa');

  const T = { lumina: 0.35, sancti: 1.0, lumi: 1.85, brilho: 2.75, sai: 4.6, fim: 5.3 };
  const QUEDA = 0.5;
  const RITMO = navigator.webdriver ? 3 : 1;
  const LETRA = '"Bricolage Grotesque", "Trebuchet MS", sans-serif';
  let inicio = null;
  let salto = 0;
  let encerrada = false;
  let revelada = false;
  let quadroId = null;
  let carregou = document.readyState !== 'loading';
  document.addEventListener('DOMContentLoaded', () => { carregou = true; });

  let somCtx = null;
  let somMestre = null;

  function tempo(agora) {
    if (inicio === null) return 0;
    let t = ((agora - inicio) / 1000) * RITMO + salto;
    const limite = T.sai - 0.02;
    if (!carregou && t > limite) { salto -= t - limite; t = limite; }
    return Math.max(0, t);
  }

  function revelar() {
    if (revelada) return;
    revelada = true;
    document.body.classList.remove('intro-ativa');
    tela.classList.add('intro-saindo');
    document.removeEventListener('keydown', teclaDaEntrada, true);
  }

  function encerrar() {
    if (encerrada) return;
    encerrada = true;
    revelar();
    tela.style.display = 'none';
    if (quadroId) cancelAnimationFrame(quadroId);
    quadroId = null;
    if (somCtx) setTimeout(() => { try { somCtx.close(); } catch (e) { somCtx = null; } }, 3500);
  }

  function somLigado() {
    try { return localStorage.getItem('lumina-sancti-sem-som-abertura') !== '1'; } catch (e) { return true; }
  }
  function agendarSons() {
    if (!somCtx || somCtx.state !== 'running' || revelada) return;
    if (somMestre) { try { somMestre.gain.setTargetAtTime(0, somCtx.currentTime, 0.04); } catch (e) { somMestre = null; } }
    const agora = tempo(performance.now());
    try { somMestre = somDaEntradaLumina(somCtx, somCtx.destination, somCtx.currentTime - agora, agora); } catch (e) { somMestre = null; }
  }
  function acordarSom() {
    if (!somCtx || revelada) return;
    if (somCtx.state === 'running') return;
    somCtx.resume().then(agendarSons).catch(() => {});
  }

  function pular() {
    if (revelada || inicio === null) return;
    const t = tempo(performance.now());
    const alvo = T.sai - 0.02;
    if (t < alvo) {
      salto += alvo - t;
      setTimeout(agendarSons, 30);
    }
  }
  function teclaDaEntrada(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.keyCode === 13) { e.preventDefault(); pular(); }
  }
  tela.addEventListener('click', pular);
  document.addEventListener('keydown', teclaDaEntrada, true);
  setTimeout(encerrar, 30000);

  const principal = document.getElementById('intro-canvas');
  const p = principal && principal.getContext ? principal.getContext('2d') : null;
  if (!p || typeof Path2D === 'undefined') { setTimeout(encerrar, 800); return; }
  const dica = tela.querySelector('.intro-dica');
  const cena = document.createElement('canvas');
  const x = cena.getContext('2d');
  const letreiro = document.createElement('canvas');
  const l = letreiro.getContext('2d');
  const lago = document.createElement('canvas');
  const CORPO = new Path2D('M60 5 C71 34 89 52 115 64 C89 76 71 92 60 115 C49 92 31 76 5 64 C31 52 49 34 60 5 Z');
  const NEVA = (() => { const d = new Date(); const mes = d.getMonth(); const dia = d.getDate(); return (mes === 10 && dia >= 20) || mes === 11 || (mes === 0 && dia <= 6); })();
  const m = {};

  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const entre = (a, b, v) => lim((v - a) / (b - a));
  const suave = (a, b, v) => { const q = entre(a, b, v); return q * q * (3 - 2 * q); };

  function gel(s, forca) {
    if (s < 0) return { sx: 1, sy: 1, cis: 0, a: 0 };
    const a = Math.exp(-s * 5) * forca;
    return { sx: 1 + 0.25 * a * Math.cos(s * 23), sy: 1 - 0.3 * a * Math.cos(s * 23), cis: 0.15 * a * Math.sin(s * 18), a };
  }

  function montar() {
    const w = Math.max(1, window.innerWidth || 0);
    const h = Math.max(1, window.innerHeight || 0);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const emPe = h > w * 1.15;
    const hz = Math.max(1, Math.round(h * (emPe ? 0.64 : 0.7)));
    principal.width = Math.max(1, Math.round(w * dpr));
    principal.height = Math.max(2, Math.round(h * dpr));
    cena.width = letreiro.width = principal.width;
    cena.height = letreiro.height = Math.max(1, Math.round(hz * dpr));
    lago.width = principal.width;
    lago.height = Math.max(1, principal.height - cena.height);
    const largura = Math.min(w * 0.86, h * 1.05);
    const alto = Math.min(largura * 0.3, h * (emPe ? 0.12 : 0.18));
    const base2 = hz - Math.max(14, h * 0.035);
    const base1 = base2 - alto - Math.max(8, h * 0.018);
    const tam = Math.min(w * 0.34, h * 0.24);
    Object.assign(m, { w, h, dpr, hz, largura, alto, base1, base2, tam, lumiX: w / 2 + largura * 0.3, lumiY: base1 - alto - tam * 0.34 });
    m.estrelas = Array.from({ length: Math.round(lim(w * h / 16000, 24, 64)) }, () => ({ x: Math.random() * w, y: Math.random() * hz, r: 2 + Math.random() * Math.random() * 6, f: Math.random() * 6.28, v: 0.6 + Math.random() * 1.6 }));
    m.flocos = NEVA ? Array.from({ length: Math.round(lim(w * h / 7000, 40, 130)) }, () => ({ x: Math.random() * w, y: Math.random() * hz, r: 0.8 + Math.random() * 2.2, v: 16 + Math.random() * 34, f: Math.random() * 6.28 })) : [];
    m.faiscas = Array.from({ length: 30 }, (_, i) => ({ a: (i / 30) * 6.283 + Math.random() * 0.3, v: 0.5 + Math.random() * 0.9, r: 3 + Math.random() * 6 }));
  }

  function estrela(ctx, cx, cy, tam, cor) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(tam / 110, tam / 110);
    ctx.translate(-60, -62);
    ctx.fillStyle = cor;
    ctx.fill(CORPO);
    ctx.restore();
  }

  function lumi(cx, pe, tam, o) {
    x.save();
    x.translate(cx, pe);
    x.rotate(o.gira);
    x.scale((o.sx * tam) / 110, (o.sy * tam) / 110);
    x.translate(-60, -115);
    const halo = x.createRadialGradient(60, 62, 20, 60, 62, 108);
    halo.addColorStop(0, `rgba(255,214,120,${0.5 + 0.2 * o.brilho})`);
    halo.addColorStop(1, 'rgba(255,208,104,0)');
    x.fillStyle = halo;
    x.fillRect(-60, -58, 240, 240);
    const tinta = x.createRadialGradient(46, 42, 4, 60, 66, 66);
    tinta.addColorStop(0, '#fff1bd');
    tinta.addColorStop(0.36, '#f2cc62');
    tinta.addColorStop(0.72, '#d49d32');
    tinta.addColorStop(1, '#9a6712');
    x.lineJoin = 'round';
    x.strokeStyle = '#a5741c';
    x.lineWidth = 7;
    x.stroke(CORPO);
    x.fillStyle = tinta;
    x.fill(CORPO);
    x.save();
    x.translate(60, 60);
    x.scale(0.7, 0.7);
    x.translate(-60, -60);
    const volume = x.createRadialGradient(46, 40, 2, 52, 50, 56);
    volume.addColorStop(0, 'rgba(255,255,255,0.8)');
    volume.addColorStop(1, 'rgba(255,243,196,0)');
    x.fillStyle = volume;
    x.fill(CORPO);
    x.restore();
    x.lineCap = 'round';
    x.strokeStyle = 'rgba(255,251,232,0.75)';
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(58, 17);
    x.bezierCurveTo(61, 34, 69, 45, 84, 54);
    x.stroke();
    x.fillStyle = 'rgba(228,128,120,0.7)';
    [40, 80].forEach((px) => { x.beginPath(); x.ellipse(px, 71, 6, 3.5, 0, 0, 6.29); x.fill(); });
    const escuro = '#2a1a06';
    const arco = (px) => {
      x.strokeStyle = escuro;
      x.lineWidth = 3.8;
      x.beginPath();
      x.moveTo(px - 5, 61.5);
      x.quadraticCurveTo(px, 53, px + 5, 61.5);
      x.stroke();
    };
    const aberto = (px, grande) => {
      x.fillStyle = escuro;
      x.beginPath();
      x.ellipse(px, 59.5, 4.8 * grande, 6.6 * grande, 0, 0, 6.29);
      x.fill();
      x.fillStyle = '#7a4a12';
      x.beginPath();
      x.ellipse(px + 0.3, 62, 2.9 * grande, 2.7 * grande, 0, 0, 6.29);
      x.fill();
      x.fillStyle = '#fff';
      x.beginPath();
      x.arc(px + 1.8, 56.6, 1.9 * grande, 0, 6.29);
      x.arc(px - 1.4, 62.6, 0.9 * grande, 0, 6.29);
      x.fill();
    };
    [50, 70].forEach((px) => {
      if (o.olhos === 'felizes' || (o.olhos === 'piscada' && px === 70)) { arco(px); return; }
      aberto(px, o.olhos === 'susto' ? 1.18 : 1);
    });
    x.strokeStyle = escuro;
    x.fillStyle = '#5a2410';
    x.lineWidth = 3.4;
    if (o.boca === 'susto') {
      x.beginPath();
      x.ellipse(60, 75, 3.6, 4.4, 0, 0, 6.29);
      x.fill();
    } else if (o.boca === 'grande') {
      x.beginPath();
      x.moveTo(51, 70.5);
      x.quadraticCurveTo(60, 86, 69, 70.5);
      x.closePath();
      x.fill();
      x.fillStyle = '#ef8f8f';
      x.beginPath();
      x.ellipse(60, 77.5, 4.2, 2.2, 0, 0, 6.29);
      x.fill();
    } else {
      x.beginPath();
      x.moveTo(53.5, 72);
      x.quadraticCurveTo(60, 79, 66.5, 72);
      x.stroke();
    }
    x.restore();
  }

  function atoDaLumi(t) {
    const { tam, lumiX, lumiY } = m;
    const chao = lumiY + tam * 0.48;
    const inicioDaQueda = -tam * 0.4;
    const q = entre(T.lumi, T.lumi + QUEDA, t);
    const s = t - T.lumi - QUEDA;
    const o = { gira: 0, sx: 1, sy: 1, olhos: 'abertos', boca: 'sorriso', brilho: 0 };
    if (s < 0) {
      for (let i = 7; i >= 1; i -= 1) {
        const antes = entre(T.lumi, T.lumi + QUEDA, t - i * 0.03);
        if (antes <= 0) continue;
        x.globalAlpha = 0.3 * (1 - i / 8);
        estrela(x, lumiX, inicioDaQueda + (chao - inicioDaQueda) * antes * antes - tam * 0.5, tam * (0.8 - i * 0.07), '#ffdf8a');
      }
      x.globalAlpha = 1;
      Object.assign(o, { gira: (1 - q) * (1 - q) * -6.283, sx: 1 - 0.14 * q, sy: 1 + 0.2 * q, olhos: 'susto', boca: 'susto' });
      lumi(lumiX, inicioDaQueda + (chao - inicioDaQueda) * q * q, tam, o);
      return;
    }
    let pe = chao;
    if (s < 0.16) {
      const p = Math.sin((s / 0.16) * Math.PI);
      Object.assign(o, { sx: 1 + 0.42 * p + 0.04, sy: 1 - 0.38 * p - 0.02, olhos: 'felizes', boca: 'grande', brilho: p });
    } else if (s < 0.56) {
      const p = (s - 0.16) / 0.4;
      pe = chao - Math.sin(p * Math.PI) * tam * 0.34;
      const estica = Math.abs(Math.cos(p * Math.PI)) * 0.14;
      Object.assign(o, { sx: 1 - estica * 0.8, sy: 1 + estica, gira: Math.sin(p * Math.PI) * 0.16, olhos: 'felizes', boca: 'grande' });
    } else {
      const d = s - 0.56;
      const mola = Math.exp(-d * 7) * Math.cos(d * 22);
      Object.assign(o, { sx: 1 + 0.24 * mola, sy: 1 - 0.24 * mola, gira: Math.sin(d * 3.2) * 0.09 * suave(0.2, 0.6, d) });
      if (d < 0.22) Object.assign(o, { olhos: 'felizes', boca: 'grande' });
      else if (t > 3.45 && t < 3.85) Object.assign(o, { olhos: 'piscada', boca: 'grande', gira: 0.14 });
      else if (Math.abs(t - 4.2) < 0.07) o.olhos = 'felizes';
    }
    lumi(lumiX, pe, tam, o);
  }

  function palavra(texto, base, dx, dy, forma) {
    l.save();
    l.font = `800 100px ${LETRA}`;
    const letras = texto.split('');
    const larguras = letras.map((c) => l.measureText(c).width);
    const sx = m.largura / (larguras.reduce((a, c) => a + c, 0) || 1);
    const sy = m.alto / (l.measureText('H').actualBoundingBoxAscent || 72);
    l.translate(m.w / 2 + dx, base + dy);
    l.transform(forma.sx, 0, -forma.cis, forma.sy, 0, 0);
    let cursor = -m.largura / 2;
    letras.forEach((letra, i) => {
      const mexe = 1 + 0.09 * forma.a * Math.sin(forma.a * 9 - i * 1.1);
      l.save();
      l.translate(cursor + (larguras[i] * sx) / 2, 0);
      l.scale(sx, sy * mexe);
      const g = l.createLinearGradient(0, -72, 0, 0);
      g.addColorStop(0, '#fff3d0');
      g.addColorStop(0.55, '#e3bd68');
      g.addColorStop(1, '#a97a2a');
      l.fillStyle = g;
      l.textAlign = 'center';
      l.textBaseline = 'alphabetic';
      l.fillText(letra, 0, 0);
      l.restore();
      cursor += larguras[i] * sx;
    });
    l.restore();
  }

  function nome(t) {
    l.setTransform(m.dpr, 0, 0, m.dpr, 0, 0);
    l.clearRect(0, 0, m.w, m.hz);
    const cai = entre(T.lumina, T.lumina + QUEDA, t);
    if (cai > 0) {
      let forma = { sx: 0.86, sy: 1.18, cis: 0, a: 0 };
      if (cai >= 1) {
        const um = gel(t - T.lumina - QUEDA, 1);
        const dois = gel(t - T.lumi - QUEDA, 0.7);
        forma = { sx: um.sx + dois.sx - 1, sy: um.sy + dois.sy - 1, cis: um.cis + dois.cis, a: um.a + dois.a };
      }
      palavra('LUMINA', m.base1, 0, -(1 - cai * cai) * m.base1 * 1.4, forma);
    }
    const vem = entre(T.sancti, T.sancti + QUEDA, t);
    if (vem > 0) {
      let forma = { sx: 1.16, sy: 0.9, cis: -0.24, a: 0 };
      if (vem >= 1) {
        const um = gel(t - T.sancti - QUEDA, 1);
        forma = { sx: 2 - um.sx, sy: 2 - um.sy, cis: um.cis * 1.6, a: um.a };
      }
      palavra('SANCTI', m.base2, Math.pow(1 - vem, 3) * m.w, 0, forma);
    }
    const q = entre(T.brilho, T.brilho + 0.75, t);
    if (q > 0 && q < 1) {
      const cx = m.w / 2 - m.largura + q * m.largura * 2;
      l.save();
      l.globalCompositeOperation = 'source-atop';
      const g = l.createLinearGradient(cx - m.alto * 0.6, m.base1 - m.alto * 0.4, cx + m.alto * 0.6, m.base1);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      l.fillStyle = g;
      l.fillRect(0, 0, m.w, m.hz);
      l.restore();
    }
  }

  function cintilo(cx, cy, r, forca) {
    if (r <= 1 || forca <= 0) return;
    x.save();
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = lim(forca);
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,233,180,0.5)');
    g.addColorStop(1, 'rgba(255,215,130,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(cx, cy, r, 0, 6.29);
    x.fill();
    x.fillStyle = '#fff6dc';
    [[1.7, 0.08], [0.08, 1.7]].forEach(([ax, ay]) => {
      x.beginPath();
      x.ellipse(cx, cy, r * ax, r * ay, 0, 0, 6.29);
      x.fill();
    });
    x.restore();
  }

  function fundo(t) {
    const { w, h, hz, base1, alto } = m;
    x.fillStyle = '#050407';
    x.fillRect(0, 0, w, hz);
    const abre = suave(0, 0.7, t);
    const cx = w / 2;
    const cy = base1 - alto * 0.4;
    const alcance = Math.max(w, h) * 0.62;
    const luz = x.createRadialGradient(cx, cy, 10, cx, cy, alcance);
    luz.addColorStop(0, `rgba(176,124,40,${0.4 * abre})`);
    luz.addColorStop(1, 'rgba(176,124,40,0)');
    x.fillStyle = luz;
    x.fillRect(0, 0, w, hz);
    x.save();
    x.translate(cx, cy);
    x.rotate(t * 0.22);
    const raio = x.createRadialGradient(0, 0, 20, 0, 0, alcance * 1.4);
    raio.addColorStop(0, `rgba(214,164,70,${0.14 * abre})`);
    raio.addColorStop(1, 'rgba(214,164,70,0)');
    x.fillStyle = raio;
    const longe = alcance * 1.6;
    for (let k = 0; k < 14; k += 1) {
      x.rotate(6.283 / 14);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(longe, -longe * 0.08);
      x.lineTo(longe, longe * 0.08);
      x.fill();
    }
    x.restore();
    x.save();
    m.estrelas.forEach((e) => {
      x.globalAlpha = (0.1 + 0.34 * (0.5 + 0.5 * Math.sin(t * e.v * 2 + e.f))) * abre;
      estrela(x, e.x, (e.y + t * 10 * e.v) % hz, e.r * 2.4, '#d5a03a');
    });
    x.restore();
  }

  function frente(t) {
    const { w, hz, tam, lumiX, lumiY, largura, base1, base2, alto } = m;
    const pontos = [[-0.56, base1 - alto * 0.9, 2.0], [0.55, base2 - alto * 0.5, 2.35], [-0.36, base2 + 4, 2.75], [0.2, base1 - alto, 3.1], [-0.5, base2 - alto * 0.3, 3.5], [0.46, base1 - alto * 0.6, 3.85]];
    pontos.forEach(([fx, py, ini]) => {
      const q = (t - ini) / 0.6;
      if (q > 0 && q < 1) cintilo(w / 2 + fx * largura, py, tam * 0.2 * Math.sin(q * Math.PI), Math.sin(q * Math.PI));
    });
    if (t >= T.lumi) {
      atoDaLumi(t);
      const s = t - T.lumi - QUEDA;
      if (s > 0 && s < 1.1) {
        const q = s / 1.1;
        x.save();
        x.globalAlpha = 1 - q;
        m.faiscas.forEach((f) => {
          const d = tam * (0.45 + (1 - Math.pow(1 - q, 3)) * f.v * 1.3);
          estrela(x, lumiX + Math.cos(f.a) * d, lumiY + Math.sin(f.a) * d + q * q * tam * 0.4, f.r * 2.2 * (1 - q * 0.6), '#f0c96a');
        });
        x.restore();
      }
    }
    x.fillStyle = '#fff';
    m.flocos.forEach((f) => {
      x.globalAlpha = 0.25 + f.r / 4.2;
      x.beginPath();
      x.arc(f.x + Math.sin(t * 0.9 + f.f) * 9, (f.y + t * f.v) % hz, f.r, 0, 6.29);
      x.fill();
    });
    x.globalAlpha = 1;
  }

  const ALTA = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
  const AGUA = ALTA + `
uniform sampler2D cena;
uniform float t;
uniform vec3 toques;
uniform vec2 tam;
uniform float alto;
uniform float k;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
}
float mar(vec2 p) {
  return n(p + vec2(t * 0.35, t * 0.7)) * 0.58
       + n(p * 2.1 + vec2(-t * 0.7, t * 1.3)) * 0.29
       + n(p * 4.3 + vec2(t * 1.1, -t * 1.9)) * 0.13;
}
void main() {
  float px = gl_FragCoord.x;
  float d = tam.y - gl_FragCoord.y;
  float ux = (px - tam.x * 0.5) / k;
  float ud = d / k;
  vec2 m = vec2(ux * (300.0 / (ud + 120.0)) * 0.014, log(ud + 34.0) * 8.0);
  float c = mar(m);
  float sx = mar(m + vec2(0.3, 0.0)) - c;
  float sz = mar(m + vec2(0.0, 0.3)) - c;
  float offX = sx * (5.0 + ud * 0.085);
  float offY = sz * (5.0 + ud * 0.17);
  float anel = 0.0;
  for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
      float q = (toques[i] - float(j) * 0.16) / 1.1;
      if (q > 0.0 && q < 1.0) {
        float r = length(vec2(ux, (ud - 64.0) * 6.0));
        float dist = r - (70.0 + q * 660.0);
        float onda = sin(dist * 0.1) * exp(-dist * dist / 2400.0) * (1.0 - q);
        offY += onda * 24.0;
        offX += onda * 7.0 * sign(ux);
        anel += max(0.0, onda);
      }
    }
  }
  float y = alto - d * 0.95 + offY * k;
  float espalha = (0.5 + ud * 0.016) * k;
  vec3 cor = vec3(0.0);
  float soma = 0.0;
  for (int i = -5; i <= 5; i++) {
    float peso = 1.0 - abs(float(i)) / 6.0;
    vec2 uv = vec2((px + offX * k) / tam.x, clamp(y + float(i) * espalha, 0.0, alto - 2.0) / alto);
    cor += texture2D(cena, uv).rgb * peso;
    soma += peso;
  }
  cor /= soma;
  float refl = mix(0.9, 0.34, smoothstep(0.0, 640.0, ud));
  refl *= clamp(0.92 + sz * 2.2, 0.45, 1.35);
  vec3 fundo = mix(vec3(0.05, 0.04, 0.062), vec3(0.008, 0.006, 0.014), smoothstep(0.0, 640.0, ud));
  vec3 saida = fundo + cor * refl * vec3(1.0, 0.93, 0.8);
  float luz = dot(cor, vec3(0.3, 0.6, 0.1));
  saida += vec3(1.0, 0.82, 0.46) * smoothstep(0.1, 0.23, sz) * (luz * 0.6 + 0.05 * (1.0 - d / tam.y));
  saida += vec3(1.0, 0.84, 0.5) * anel * 0.22;
  saida += vec3(1.0, 0.8, 0.42) * exp(-ud * ud / 14.0) * 0.55 * exp(-(ux / 400.0) * (ux / 400.0));
  gl_FragColor = vec4(saida, 1.0);
}`;

  const agua3d = (() => {
    try {
      const gl = lago.getContext('webgl', { preserveDrawingBuffer: true, antialias: false });
      if (!gl) return null;
      const compilar = (tipo, fonte) => {
        const s = gl.createShader(tipo);
        gl.shaderSource(s, fonte);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vertice = compilar(gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }');
      const pixel = compilar(gl.FRAGMENT_SHADER, AGUA);
      if (!vertice || !pixel) return null;
      const programa = gl.createProgram();
      gl.attachShader(programa, vertice);
      gl.attachShader(programa, pixel);
      gl.linkProgram(programa);
      if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null;
      gl.useProgram(programa);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const canto = gl.getAttribLocation(programa, 'p');
      gl.enableVertexAttribArray(canto);
      gl.vertexAttribPointer(canto, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([chave, valor]) => gl.texParameteri(gl.TEXTURE_2D, chave, valor));
      const onde = (chave) => gl.getUniformLocation(programa, chave);
      const u = { t: onde('t'), toques: onde('toques'), tam: onde('tam'), alto: onde('alto'), k: onde('k') };
      return (t) => {
        gl.viewport(0, 0, lago.width, lago.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cena);
        gl.uniform1f(u.t, t);
        gl.uniform3f(u.toques, t - T.lumina - QUEDA, t - T.sancti - QUEDA, t - T.lumi - QUEDA);
        gl.uniform2f(u.tam, lago.width, lago.height);
        gl.uniform1f(u.alto, cena.height);
        gl.uniform1f(u.k, Math.min(principal.width, principal.height) / 1080);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        p.drawImage(lago, 0, cena.height);
      };
    } catch (e) {
      return null;
    }
  })();

  function aguaSimples(t) {
    const base = cena.height;
    const alt = principal.height - base;
    const faixa = Math.max(2, Math.round(3 * m.dpr));
    p.fillStyle = '#050407';
    p.fillRect(0, base, principal.width, alt);
    for (let y = 0; y < alt; y += faixa) {
      const desloca = Math.sin(y * 0.09 / m.dpr + t * 3) * (1 + y * 0.02);
      p.globalAlpha = Math.max(0.08, 0.55 - (y / alt) * 0.5);
      p.drawImage(cena, 0, Math.max(0, base - y - faixa), cena.width, faixa, desloca, base + y, principal.width, faixa);
    }
    p.globalAlpha = 1;
  }

  function desenhar(t) {
    x.setTransform(m.dpr, 0, 0, m.dpr, 0, 0);
    fundo(t);
    nome(t);
    x.save();
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.shadowColor = 'rgba(214,160,60,0.6)';
    x.shadowBlur = (22 + 10 * Math.sin(t * 5)) * m.dpr;
    x.drawImage(letreiro, 0, 0);
    x.restore();
    frente(t);
    p.setTransform(1, 0, 0, 1, 0, 0);
    p.drawImage(cena, 0, 0);
    if (agua3d) agua3d(t); else aguaSimples(t);
  }

  function tipoDeAparelho() {
    const ua = navigator.userAgent || '';
    if (/SmartTV|SMART-TV|Tizen|Web0S|WebOS|NetCast|HbbTV|Android TV|GoogleTV|AFT[A-Z]|BRAVIA|CrKey/i.test(ua)) return 'tv';
    if ((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || /Android|iPhone|iPad/i.test(ua)) return 'celular';
    return 'computador';
  }
  const DICAS = {
    pt: { computador: 'Clique com o botão esquerdo para pular a animação', celular: 'Toque na tela para pular a animação', tv: 'Aperte OK no controle para pular a animação' },
    en: { computador: 'Left-click to skip the animation', celular: 'Tap the screen to skip the animation', tv: 'Press OK on the remote to skip the animation' },
    es: { computador: 'Haz clic con el botón izquierdo para saltar la animación', celular: 'Toca la pantalla para saltar la animación', tv: 'Pulsa OK en el control remoto para saltar la animación' },
  };
  const ICONES = {
    computador: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v7M6 10h6"/><path d="M6.6 10V9a5.4 5.4 0 0 1 5.4-6v7z" fill="currentColor" stroke="none"/></svg>',
    celular: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="5"/><circle cx="12" cy="8" r="2.4" fill="currentColor" stroke="none"/><path d="M10 14h4M10 17h4"/></svg>',
  };
  let temDica = false;
  try {
    if (dica && !localStorage.getItem('lumina-sancti-dica-da-entrada')) {
      const tipo = tipoDeAparelho();
      const idioma = localStorage.getItem('lumina-sancti-idioma') || 'pt';
      const frases = DICAS[idioma] || DICAS.pt;
      dica.className = `intro-dica ${tipo}`;
      dica.innerHTML = `${ICONES[tipo]}<span>${frases[tipo]}</span>`;
      localStorage.setItem('lumina-sancti-dica-da-entrada', '1');
      temDica = true;
    }
  } catch (e) {
    temDica = false;
  }

  function quadroDaEntrada(agora) {
    if (encerrada) return;
    const t = tempo(agora);
    if (tela.style.display !== 'none') desenhar(t);
    if (temDica) dica.style.opacity = String(suave(0.4, 0.9, t) * (1 - suave(T.sai - 0.6, T.sai, t)));
    if (t >= T.sai) revelar();
    if (t >= T.fim) { encerrar(); return; }
    quadroId = requestAnimationFrame(quadroDaEntrada);
  }

  function comecar() {
    if (inicio !== null || encerrada) return;
    montar();
    inicio = performance.now();
    if (somLigado() && !navigator.webdriver) {
      try {
        const Classe = window.AudioContext || window.webkitAudioContext;
        if (Classe) {
          somCtx = new Classe();
          if (somCtx.state === 'running') agendarSons();
          else somCtx.resume().then(agendarSons).catch(() => {});
          ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, acordarSom, { once: true, capture: true }));
        }
      } catch (e) {
        somCtx = null;
      }
    }
    quadroId = requestAnimationFrame(quadroDaEntrada);
  }

  window.addEventListener('resize', () => { if (!encerrada && inicio !== null) montar(); });
  const fontes = document.fonts && document.fonts.load ? document.fonts.load('800 100px "Bricolage Grotesque"') : Promise.resolve();
  Promise.race([fontes, new Promise((ok) => setTimeout(ok, 900))]).then(comecar, comecar);
})();
