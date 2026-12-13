/**
 * js/canvas.js
 * Persistent 60fps HTML5 Canvas Engine with 5 Tab-Mapped Mathematical Dynamics:
 *   1. nonconvex — Nonconvex optimization landscape (Home)
 *   2. gmm       — Gaussian Mixture Model sampling & Langevin flow (News)
 *   3. minds     — 10-node, 19-edge MINDS network logo with signal pulses (MINDS Group)
 *   4. wave      — Drifting topographic contours + amber algorithm trajectory (Teaching)
 *   5. markov    — Nonconvex Markov game phase portrait with dual agents (Contact)
 */
(function () {
  'use strict';

  var canvas = document.getElementById('math-canvas');
  if (!canvas) {
    window.SiteCanvas = { setMode: function () {}, init: function () {} };
    return;
  }
  var ctx = canvas.getContext('2d');

  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var frameTime = 0;
  var activeMode = 'nonconvex';
  var started = false;

  var targetTiltX = 0;
  var targetTiltY = 0;
  var tiltX = 0;
  var tiltY = 0;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', function (e) {
    targetTiltX = (e.clientX / window.innerWidth - 0.5) * 0.24;
    targetTiltY = (e.clientY / window.innerHeight - 0.5) * 0.14;
  });

  function project(x, y, z) {
    var yaw = -0.55 + tiltX;
    var pitch = 0.66 + tiltY;
    var cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    var rx = x * cosY - y * sinY;
    var ry = x * sinY + y * cosY;
    var cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    var py = ry * cosP - z * sinP;
    var pz = ry * sinP + z * cosP;
    var scale = Math.min(width, height) * (width > 1024 ? 0.185 : 0.145);
    var perspective = 1 / (1 + pz * 0.062);
    var cx = width > 1024 ? width * 0.58 : width * 0.5;
    var cy = height * 0.54;
    return { sx: cx + rx * scale * perspective, sy: cy + py * scale * perspective };
  }

  function drawTrajectory(path, strokeColor, glowColor, lineWidth) {
    if (!path || path.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    for (var i = 0; i < path.length; i++) {
      var p = project(path[i].x, path[i].y, path[i].z);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();
    var head = path[path.length - 1];
    var hp = project(head.x, head.y, head.z);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(hp.sx, hp.sy, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- MODE 1: NONCONVEX OPTIMIZATION LANDSCAPE (HOME) ---------- */
  function nonconvexZ(x, y) {
    var peak1 = 1.45 * Math.exp(-(Math.pow(x + 1.35, 2) + Math.pow(y + 1.15, 2)) / 1.4);
    var peak2 = 1.05 * Math.exp(-(Math.pow(x - 1.5, 2) + Math.pow(y + 0.9, 2)) / 1.3);
    var basinGlobal = -1.65 * Math.exp(-(Math.pow(x - 0.95, 2) + Math.pow(y - 1.05, 2)) / 1.65);
    var basinLocal = -0.85 * Math.exp(-(Math.pow(x + 1.45, 2) + Math.pow(y - 1.1, 2)) / 1.1);
    var ripple = 0.14 * Math.sin(x * 1.4) * Math.cos(y * 1.4);
    return peak1 + peak2 + basinGlobal + basinLocal + ripple;
  }

  function nonconvexGrad(x, y) {
    var h = 0.005;
    return {
      gx: (nonconvexZ(x + h, y) - nonconvexZ(x - h, y)) / (2 * h),
      gy: (nonconvexZ(x, y + h) - nonconvexZ(x, y - h)) / (2 * h)
    };
  }

  var sgdPath = [], momPath = [], sgdState = {}, momState = {};
  function resetNonconvex() {
    sgdState = { x: -1.25, y: -1.05, step: 0 };
    momState = { x: -1.25, y: -1.05, vx: 0, vy: 0, step: 0 };
    sgdPath = [{ x: sgdState.x, y: sgdState.y, z: nonconvexZ(sgdState.x, sgdState.y) }];
    momPath = [{ x: momState.x, y: momState.y, z: nonconvexZ(momState.x, momState.y) }];
  }

  function stepNonconvex() {
    if (sgdState.step > 260) { resetNonconvex(); return; }
    var g1 = nonconvexGrad(sgdState.x, sgdState.y);
    var noiseScale = Math.max(0.015, 0.085 * (1 - sgdState.step / 260));
    var nx = (Math.sin(sgdState.step * 1.9) + Math.cos(sgdState.step * 4.3)) * 0.5 * noiseScale;
    var ny = (Math.cos(sgdState.step * 2.7) - Math.sin(sgdState.step * 3.1)) * 0.5 * noiseScale;
    sgdState.x -= 0.032 * g1.gx + nx;
    sgdState.y -= 0.032 * g1.gy + ny;
    sgdState.step++;
    sgdPath.push({ x: sgdState.x, y: sgdState.y, z: nonconvexZ(sgdState.x, sgdState.y) + 0.03 });
    if (sgdPath.length > 210) sgdPath.shift();

    var g2 = nonconvexGrad(momState.x, momState.y);
    momState.vx = 0.84 * momState.vx - 0.014 * g2.gx;
    momState.vy = 0.84 * momState.vy - 0.014 * g2.gy;
    momState.x += momState.vx;
    momState.y += momState.vy;
    momState.step++;
    momPath.push({ x: momState.x, y: momState.y, z: nonconvexZ(momState.x, momState.y) + 0.03 });
    if (momPath.length > 210) momPath.shift();
  }

  function drawNonconvex() {
    var range = 2.85, steps = 30, dt = (range * 2) / steps;
    ctx.lineWidth = 0.9;
    for (var i = 0; i <= steps; i++) {
      var v = -range + i * dt;
      ctx.beginPath();
      for (var j = 0; j <= steps; j++) {
        var u = -range + j * dt;
        var p = project(u, v, nonconvexZ(u, v));
        if (j === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(255, 255, 255, 0.28)' : 'rgba(255, 255, 255, 0.11)';
      ctx.stroke();

      ctx.beginPath();
      for (var k = 0; k <= steps; k++) {
        var u2 = -range + k * dt;
        var p2 = project(v, u2, nonconvexZ(v, u2));
        if (k === 0) ctx.moveTo(p2.sx, p2.sy); else ctx.lineTo(p2.sx, p2.sy);
      }
      ctx.strokeStyle = i % 4 === 0 ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.10)';
      ctx.stroke();
    }
    for (var r = 0.25; r <= 1.5; r += 0.25) {
      ctx.beginPath();
      for (var a = 0; a <= Math.PI * 2 + 0.1; a += 0.14) {
        var cx = 0.95 + Math.cos(a) * r, cy = 1.05 + Math.sin(a) * r;
        var pr = project(cx, cy, nonconvexZ(cx, cy) + 0.01);
        if (a === 0) ctx.moveTo(pr.sx, pr.sy); else ctx.lineTo(pr.sx, pr.sy);
      }
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }
    drawTrajectory(momPath, 'rgba(125, 211, 252, 0.95)', '#7DD3FC', 2.0);
    drawTrajectory(sgdPath, 'rgba(245, 185, 113, 0.98)', '#F5B971', 2.4);
  }

  /* ---------- MODE 2: GMM SAMPLING / GENERATIVE FLOW (NEWS) ---------- */
  var gmmModes = [
    { x: -1.3, y: 0.85, w: 1.45, s: 0.72 },
    { x: 1.2, y: 0.95, w: 1.55, s: 0.78 },
    { x: 0.05, y: -1.2, w: 1.35, s: 0.75 }
  ];

  function gmmZ(x, y) {
    var z = 0.12 * (x * x + y * y) * 0.18;
    for (var i = 0; i < gmmModes.length; i++) {
      var m = gmmModes[i];
      var d2 = Math.pow(x - m.x, 2) + Math.pow(y - m.y, 2);
      z -= m.w * Math.exp(-d2 / (2 * m.s * m.s));
    }
    return z;
  }

  function gmmGrad(x, y) {
    var h = 0.005;
    return {
      gx: (gmmZ(x + h, y) - gmmZ(x - h, y)) / (2 * h),
      gy: (gmmZ(x, y + h) - gmmZ(x, y - h)) / (2 * h)
    };
  }

  var gmmParticles = [], langevinPath = [], langevinState = {};
  function spawnGMMParticle() {
    return {
      x: (Math.random() - 0.5) * 4.4,
      y: (Math.random() - 0.5) * 4.4,
      zOff: 1.4 + Math.random() * 1.4,
      life: 0,
      maxLife: 150 + Math.floor(Math.random() * 110)
    };
  }

  function resetGMM() {
    gmmParticles = [];
    for (var i = 0; i < 95; i++) {
      var p = spawnGMMParticle();
      p.life = Math.floor(Math.random() * p.maxLife);
      p.zOff *= 1 - p.life / p.maxLife;
      gmmParticles.push(p);
    }
    langevinState = { x: -1.3, y: 0.85, step: 0 };
    langevinPath = [{ x: langevinState.x, y: langevinState.y, z: gmmZ(langevinState.x, langevinState.y) + 0.04 }];
  }

  function stepGMM() {
    for (var i = 0; i < gmmParticles.length; i++) {
      var p = gmmParticles[i];
      var g = gmmGrad(p.x, p.y);
      p.x -= 0.022 * g.gx + (Math.random() - 0.5) * 0.035;
      p.y -= 0.022 * g.gy + (Math.random() - 0.5) * 0.035;
      p.zOff *= 0.972;
      p.life++;
      if (p.life > p.maxLife) gmmParticles[i] = spawnGMMParticle();
    }
    langevinState.step++;
    if (langevinState.step > 300) {
      langevinState = { x: -1.3, y: 0.85, step: 0 };
      langevinPath = [];
    }
    var target = gmmModes[Math.floor((langevinState.step / 100) % gmmModes.length)];
    var gl = gmmGrad(langevinState.x, langevinState.y);
    langevinState.x += -0.02 * gl.gx + (target.x - langevinState.x) * 0.025 + (Math.random() - 0.5) * 0.09;
    langevinState.y += -0.02 * gl.gy + (target.y - langevinState.y) * 0.025 + (Math.random() - 0.5) * 0.09;
    langevinPath.push({ x: langevinState.x, y: langevinState.y, z: gmmZ(langevinState.x, langevinState.y) + 0.05 });
    if (langevinPath.length > 160) langevinPath.shift();
  }

  function drawGMM() {
    for (var m = 0; m < gmmModes.length; m++) {
      var mode = gmmModes[m];
      for (var r = 0.24; r <= 1.65; r += 0.24) {
        ctx.beginPath();
        for (var a = 0; a <= Math.PI * 2 + 0.12; a += 0.14) {
          var cx = mode.x + Math.cos(a) * r, cy = mode.y + Math.sin(a) * r;
          var p = project(cx, cy, gmmZ(cx, cy));
          if (a === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = r < 0.75 ? 'rgba(125, 211, 252, 0.34)' : 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }
    }
    ctx.save();
    for (var i = 0; i < gmmParticles.length; i++) {
      var pt = gmmParticles[i];
      var baseZ = gmmZ(pt.x, pt.y);
      var pTop = project(pt.x, pt.y, baseZ + pt.zOff);
      var pTrail = project(pt.x, pt.y, baseZ + pt.zOff + 0.28);
      var alpha = Math.sin((pt.life / pt.maxLife) * Math.PI) * 0.85;
      ctx.strokeStyle = 'rgba(125, 211, 252, ' + (alpha * 0.48).toFixed(2) + ')';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(pTrail.sx, pTrail.sy);
      ctx.lineTo(pTop.sx, pTop.sy);
      ctx.stroke();
      ctx.fillStyle = 'rgba(224, 242, 254, ' + alpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(pTop.sx, pTop.sy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    drawTrajectory(langevinPath, 'rgba(245, 185, 113, 0.95)', '#F5B971', 2.2);
  }

  /* ---------- MODE 3: NONCONVEX MARKOV GAME (CONTACT) ---------- */
  function markovZ(x, y) {
    return 0.42 * Math.sin(x * 1.15) * Math.cos(y * 1.15) - 0.14 * (x * x - y * y) * 0.28;
  }

  var agentAPath = [], agentBPath = [], markovT = 0;
  function resetMarkov() { markovT = 0; agentAPath = []; agentBPath = []; }

  function stepMarkov() {
    markovT += 0.032;
    if (markovT > 18) { markovT = 0; agentAPath = []; agentBPath = []; }
    var decay = Math.exp(-markovT * 0.11);
    var ax = 0.9 + Math.cos(markovT * 1.45) * 1.65 * decay;
    var ay = 0.1 + Math.sin(markovT * 1.45) * 1.35 * decay;
    agentAPath.push({ x: ax, y: ay, z: markovZ(ax, ay) + 0.05 });
    if (agentAPath.length > 170) agentAPath.shift();
    var bx = -0.9 - Math.cos(markovT * 1.35 + 0.7) * 1.55 * decay;
    var by = -0.15 + Math.sin(markovT * 1.35 + 0.7) * 1.3 * decay;
    agentBPath.push({ x: bx, y: by, z: markovZ(bx, by) + 0.05 });
    if (agentBPath.length > 170) agentBPath.shift();
  }

  function drawMarkov() {
    var range = 2.75, steps = 26, dt = (range * 2) / steps;
    ctx.lineWidth = 0.85;
    for (var i = 0; i <= steps; i++) {
      var v = -range + i * dt;
      ctx.beginPath();
      for (var j = 0; j <= steps; j++) {
        var u = -range + j * dt;
        var p = project(u, v, markovZ(u, v));
        if (j === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.stroke();
    }
    var centers = [
      { cx: 0.9, cy: 0.1, color: 'rgba(245, 185, 113, 0.25)' },
      { cx: -0.9, cy: -0.15, color: 'rgba(125, 211, 252, 0.25)' }
    ];
    for (var c = 0; c < centers.length; c++) {
      var ctr = centers[c];
      for (var r = 0.3; r <= 1.35; r += 0.26) {
        ctx.beginPath();
        for (var a = 0; a <= Math.PI * 2 + 0.1; a += 0.14) {
          var ox = ctr.cx + Math.cos(a) * r * (1 + 0.12 * Math.sin(3 * a));
          var oy = ctr.cy + Math.sin(a) * r * 0.85;
          var pr = project(ox, oy, markovZ(ox, oy) + 0.01);
          if (a === 0) ctx.moveTo(pr.sx, pr.sy); else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = ctr.color;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
    }
    drawTrajectory(agentBPath, 'rgba(125, 211, 252, 0.95)', '#7DD3FC', 2.2);
    drawTrajectory(agentAPath, 'rgba(245, 185, 113, 0.98)', '#F5B971', 2.4);
  }

  /* ---------- MODE 4: ANIMATED MINDS NETWORK LOGO GRAPH (MINDS GROUP) ---------- */
  var mindsBaseNodes = [
    [0.05, 0.50], [0.22, 0.25], [0.48, 0.14], [0.74, 0.19], [0.93, 0.39],
    [0.38, 0.39], [0.62, 0.35], [0.26, 0.59], [0.65, 0.54], [0.29, 0.83]
  ];
  var mindsEdges = [
    [0,1],[0,7],[0,9],[1,2],[1,5],[2,3],[2,5],[2,6],[3,4],[3,6],
    [4,6],[4,8],[5,6],[5,7],[5,8],[6,8],[7,8],[7,9],[8,9]
  ];
  var mindsAdj = [], mindsPackets = [], mindsRings = [], mindsNodeGlow = [];

  function initMindsGraph() {
    mindsAdj = mindsBaseNodes.map(function () { return []; });
    for (var i = 0; i < mindsEdges.length; i++) {
      var a = mindsEdges[i][0], b = mindsEdges[i][1];
      mindsAdj[a].push(b);
      mindsAdj[b].push(a);
    }
  }

  function spawnMindsPacket(startNode) {
    var from = typeof startNode === 'number' ? startNode : Math.floor(Math.random() * mindsBaseNodes.length);
    var neighbors = mindsAdj[from];
    var to = neighbors[Math.floor(Math.random() * neighbors.length)];
    return { from: from, to: to, t: Math.random() * 0.2, speed: 0.011 + Math.random() * 0.012, isCyan: Math.random() < 0.35 };
  }

  function resetMinds() {
    if (!mindsAdj.length) initMindsGraph();
    mindsPackets = [];
    mindsRings = [];
    mindsNodeGlow = mindsBaseNodes.map(function () { return 0; });
    for (var i = 0; i < 10; i++) {
      var p = spawnMindsPacket();
      p.t = Math.random();
      mindsPackets.push(p);
    }
  }

  function getMindsScreenPos(idx) {
    var n = mindsBaseNodes[idx];
    var breathe = Math.sin(frameTime * 0.018 + idx * 0.85);
    var nx = (n[0] - 0.5) * 2, ny = (n[1] - 0.5) * 2;
    var nz = 0.25 * Math.sin(idx * 1.4 + frameTime * 0.014) + breathe * 0.06;
    var span = Math.min(width, height) * (width > 960 ? 0.34 : 0.30);
    var cx = width > 960 ? width * 0.60 : width * 0.50;
    var cy = height * 0.52;
    return {
      x: cx + nx * span + tiltX * (120 + nz * 70) + Math.cos(frameTime * 0.012 + idx) * 4,
      y: cy + ny * span * 0.86 + tiltY * (100 + nz * 60) + Math.sin(frameTime * 0.015 + idx) * 4,
      z: nz
    };
  }

  function stepMinds() {
    for (var i = 0; i < mindsNodeGlow.length; i++) mindsNodeGlow[i] *= 0.94;
    for (var j = 0; j < mindsPackets.length; j++) {
      var p = mindsPackets[j];
      p.t += p.speed;
      if (p.t >= 1) {
        mindsNodeGlow[p.to] = 1.0;
        mindsRings.push({ node: p.to, r: 6, alpha: 0.78, isCyan: p.isCyan });
        var neighbors = mindsAdj[p.to];
        p.from = p.to;
        p.to = neighbors[Math.floor(Math.random() * neighbors.length)];
        p.t = 0;
        p.speed = 0.011 + Math.random() * 0.012;
      }
    }
    for (var k = mindsRings.length - 1; k >= 0; k--) {
      mindsRings[k].r += 0.75;
      mindsRings[k].alpha *= 0.955;
      if (mindsRings[k].alpha < 0.02) mindsRings.splice(k, 1);
    }
  }

  function drawMinds() {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    var gridStep = 72, offX = (tiltX * 40) % gridStep, offY = (tiltY * 40) % gridStep;
    for (var gx = offX; gx < width; gx += gridStep) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, height); ctx.stroke(); }
    for (var gy = offY; gy < height; gy += gridStep) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(width, gy); ctx.stroke(); }
    ctx.restore();

    var pts = mindsBaseNodes.map(function (_, idx) { return getMindsScreenPos(idx); });
    ctx.save();
    ctx.lineCap = 'round';
    for (var i = 0; i < mindsEdges.length; i++) {
      var a = pts[mindsEdges[i][0]], b = pts[mindsEdges[i][1]];
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.restore();

    for (var r = 0; r < mindsRings.length; r++) {
      var ring = mindsRings[r], rpos = pts[ring.node];
      ctx.beginPath(); ctx.arc(rpos.x, rpos.y, ring.r, 0, Math.PI * 2);
      ctx.strokeStyle = ring.isCyan
        ? 'rgba(125, 211, 252, ' + ring.alpha.toFixed(3) + ')'
        : 'rgba(251, 191, 36, ' + ring.alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.3; ctx.stroke();
    }

    ctx.save();
    for (var m = 0; m < mindsPackets.length; m++) {
      var pk = mindsPackets[m], pa = pts[pk.from], pb = pts[pk.to];
      var x = pa.x + (pb.x - pa.x) * pk.t, y = pa.y + (pb.y - pa.y) * pk.t;
      var tailT = Math.max(0, pk.t - 0.16);
      var tx = pa.x + (pb.x - pa.x) * tailT, ty = pa.y + (pb.y - pa.y) * tailT;
      var grad = ctx.createLinearGradient(tx, ty, x, y);
      if (pk.isCyan) {
        grad.addColorStop(0, 'rgba(125, 211, 252, 0)');
        grad.addColorStop(1, 'rgba(125, 211, 252, 0.96)');
      } else {
        grad.addColorStop(0, 'rgba(245, 158, 11, 0)');
        grad.addColorStop(1, 'rgba(251, 191, 36, 0.98)');
      }
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y);
      ctx.strokeStyle = grad; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.shadowColor = pk.isCyan ? '#7DD3FC' : '#FBBF24';
      ctx.shadowBlur = 14;
      ctx.fillStyle = pk.isCyan ? '#E0F2FE' : '#FDE68A';
      ctx.beginPath(); ctx.arc(x, y, 3.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    for (var n = 0; n < pts.length; n++) {
      var npos = pts[n], glow = mindsNodeGlow[n];
      ctx.save();
      if (glow > 0.08) { ctx.shadowColor = '#FBBF24'; ctx.shadowBlur = 18 * glow; }
      ctx.beginPath(); ctx.arc(npos.x, npos.y, 6.2 + glow * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#0B1426'; ctx.fill();
      ctx.lineWidth = 2.0;
      ctx.strokeStyle = glow > 0.15
        ? 'rgba(251, 191, 36, ' + (0.55 + glow * 0.45).toFixed(2) + ')'
        : 'rgba(255, 255, 255, 0.72)';
      ctx.stroke();
      ctx.beginPath(); ctx.arc(npos.x, npos.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = glow > 0.15 ? '#FBBF24' : '#FAFAFA'; ctx.fill();
      ctx.restore();
    }
  }

  /* ---------- MODE 5: CONTOUR WAVE DRIFT + ALGORITHM LINE (TEACHING) ---------- */
  var wavePath = [], waveT = 0;
  function waveZ(u, v, t) {
    return 0.55 * Math.sin(u * 0.9 + t) * Math.cos(v * 0.85 - t * 0.6) + 0.25 * Math.cos((u + v) * 0.7 - t * 0.4);
  }
  function resetWave() { waveT = 0; wavePath = []; }

  function stepWave() {
    var t = frameTime * 0.012;
    waveT += 0.028;
    if (waveT > 14.5) { waveT = 0; wavePath = []; }
    var progress = waveT / 14.5;
    var u = -2.35 + progress * 4.5 + Math.sin(waveT * 1.45) * 0.28;
    var v = -1.65 + progress * 3.1 + Math.cos(waveT * 1.15) * 0.48 * (1 - progress * 0.45);
    wavePath.push({ x: u, y: v, z: waveZ(u, v, t) + 0.05 });
    if (wavePath.length > 150) wavePath.shift();
  }

  function drawWave() {
    var t = frameTime * 0.012, range = 2.8, steps = 28, dt = (range * 2) / steps;
    ctx.lineWidth = 0.95;
    for (var i = 0; i <= steps; i++) {
      var v = -range + i * dt;
      ctx.beginPath();
      for (var j = 0; j <= steps; j++) {
        var u = -range + j * dt;
        var p = project(u, v, waveZ(u, v, t));
        if (j === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(255, 255, 255, 0.34)' : 'rgba(255, 255, 255, 0.14)';
      ctx.stroke();
    }
    drawTrajectory(wavePath, 'rgba(251, 191, 36, 0.96)', '#FBBF24', 2.4);
    if (wavePath.length > 10) {
      ctx.save();
      for (var k = 10; k < wavePath.length - 4; k += 14) {
        var alpha = Math.pow(k / wavePath.length, 1.3) * 0.85;
        var pt = project(wavePath[k].x, wavePath[k].y, wavePath[k].z);
        ctx.fillStyle = 'rgba(254, 240, 138, ' + alpha.toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(pt.sx, pt.sy, 2.1, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    tiltX += (targetTiltX - tiltX) * 0.06;
    tiltY += (targetTiltY - tiltY) * 0.06;
    frameTime++;

    if (activeMode === 'nonconvex') { stepNonconvex(); drawNonconvex(); }
    else if (activeMode === 'gmm') { stepGMM(); drawGMM(); }
    else if (activeMode === 'minds') { stepMinds(); drawMinds(); }
    else if (activeMode === 'markov') { stepMarkov(); drawMarkov(); }
    else if (activeMode === 'wave') { stepWave(); drawWave(); }

    requestAnimationFrame(animate);
  }

  window.SiteCanvas = {
    setMode: function (mode) { activeMode = mode; },
    init: function () {
      if (started) return;
      started = true;
      resizeCanvas();
      resetNonconvex();
      resetGMM();
      resetMinds();
      resetWave();
      resetMarkov();
      animate();
    }
  };
})();