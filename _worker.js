import { connect } from 'cloudflare:sockets';

// ==================== KONFIGURASI UTAMA ====================
const CONFIG_UUID = '07f73505-a0c1-59a8-a2cf-849ebbeb5c96';
// ===========================================================

const listBugs = [
  'investor.fb.com',
  'help.twitter.com',
  'poe.garena.com',
  'www.udemy.com',
  'graph.facebook.com',
  'suporte.garena.com',
  'live.iflix.com',
  'io.ruangguru.com',
  'data.mt',
  'ava.game.naver.com',
  'graph.instagram.com',
  'investors.spotify.com',
  'zaintest.vuclip.com',
  'quiz.int.vidio.com',
  'support.zoom.us',
  'https://t.me/CFVPN_Kuncung',
];

const listProxy = [
  { path: '/id1',  proxy: '103.150.192.28',  port: 443,   country: 'ID', isp: 'PT Biznet Gio Nusantara' },
  { path: '/id2',  proxy: '103.169.206.90',  port: 2053,  country: 'ID', isp: 'CV Pajar Utama Sejahtera' },
  { path: '/id3',  proxy: '103.169.207.189', port: 443,   country: 'ID', isp: 'CV Pajar Utama Sejahtera' },
  { path: '/id4',  proxy: '103.193.179.158', port: 443,   country: 'ID', isp: 'PT Cloud Hosting Indonesia' },
  { path: '/id5',  proxy: '103.196.155.151', port: 443,   country: 'ID', isp: 'PT Biznet Gio Nusantara' },
  { path: '/id6',  proxy: '103.54.217.41',   port: 10688, country: 'ID', isp: 'PT. Mora Telematika Indonesia' },
  { path: '/id7',  proxy: '110.232.84.159',  port: 2053,  country: 'ID', isp: 'PT. Media Antar Nusa' },
  { path: '/id8',  proxy: '116.212.73.46',   port: 443,   country: 'ID', isp: 'PT Deneva' },
  { path: '/id9',  proxy: '117.54.231.228',  port: 27949, country: 'ID', isp: 'IndoInternet Network' },
  { path: '/id10', proxy: '118.151.222.66',  port: 17317, country: 'ID', isp: 'PT Centrin Online Prima' },
  { path: '/id11', proxy: '119.235.252.35',  port: 46260, country: 'ID', isp: 'PT. Raja Sepadan Abadi' },
  { path: '/id12', proxy: '130.94.92.91',    port: 80,    country: 'ID', isp: 'LIGHT NODE LIMITED' },
  { path: '/id13', proxy: '139.190.97.223',  port: 443,   country: 'ID', isp: 'PT Biznet Gio Nusantara' },
  { path: '/id14', proxy: '147.139.139.151', port: 587,   country: 'ID', isp: 'Alibaba Cloud - ID' },
  { path: '/id15', proxy: '147.139.181.84',  port: 14918, country: 'ID', isp: 'Alibaba Cloud - ID' },
  { path: '/id16', proxy: '147.139.189.225', port: 443,   country: 'ID', isp: 'Alibaba Cloud - ID' },
  { path: '/id17', proxy: '149.129.218.213', port: 443,   country: 'ID', isp: 'DBS Tower Jakarta' },
  { path: '/id18', proxy: '16.79.55.124',    port: 443,   country: 'ID', isp: 'Amazon Data Services Jakarta' },
  { path: '/id19', proxy: '162.128.66.235',  port: 24443, country: 'ID', isp: 'Zenlayer Singapore PTE. LTD' },
  { path: '/id20', proxy: '168.110.200.146', port: 443,   country: 'ID', isp: 'Oracle Corporation' },
  { path: '/id21', proxy: '172.232.236.252', port: 443,   country: 'ID', isp: 'Linode' },
  { path: '/id22', proxy: '172.232.240.6',   port: 443,   country: 'ID', isp: 'Linode' },
  { path: '/id23', proxy: '202.155.95.132',  port: 443,   country: 'ID', isp: 'PT Deneva' },
  { path: '/id24', proxy: '202.74.74.137',   port: 443,   country: 'ID', isp: 'PT Global Port Binekatara' },
  { path: '/id25', proxy: '203.175.11.90',   port: 9443,  country: 'ID', isp: 'CV. Rumahweb Indonesia' },
  { path: '/id26', proxy: '36.95.152.58',    port: 12137, country: 'ID', isp: 'PT Telekomunikasi Indonesia' },
  { path: '/id27', proxy: '43.173.1.153',    port: 8443,  country: 'ID', isp: 'PT Telekomunikasi Indonesia' },
  { path: '/id28', proxy: '43.229.254.182',  port: 443,   country: 'ID', isp: 'PT. Media Antar Nusa' },
  { path: '/id29', proxy: '43.229.254.71',   port: 443,   country: 'ID', isp: 'PT. Media Antar Nusa' },
  { path: '/id30', proxy: '8.215.62.115',    port: 4443,  country: 'ID', isp: 'Alibaba Cloud Singapore' },
];

const ROTATE_INTERVAL_MS = 300000;
let proxyIP;
let proxyPort;
let randomProxy;
let randomProxyPort;
let lastRandomProxyUpdate = 0;

async function checkProxyStatus(ip, port) {
  const startTime = Date.now();
  try {
    const tcpSocket = connect({ hostname: ip, port: Number(port) });
    await Promise.race([
      tcpSocket.opened,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 4000)),
    ]);
    const delay = `${Date.now() - startTime} ms`;
    tcpSocket.close();
    return { ip, port, proxyip: true, delay, asOrganization: 'Cloudflare Direct Socket', colo: { iata: 'CF-EDGE' } };
  } catch (err) {
    return { ip, port, proxyip: false, delay: null };
  }
}

async function getActiveProxy() {
  const maxAttempts = Math.min(listProxy.length, 10);
  const tried = new Set();
  for (let i = 0; i < maxAttempts; i++) {
    if (tried.size >= listProxy.length) break;
    let idx;
    do { idx = Math.floor(Math.random() * listProxy.length); } while (tried.has(idx));
    tried.add(idx);
    const entry = listProxy[idx];
    const data = await checkProxyStatus(entry.proxy, entry.port);
    if (data && data.proxyip === true) return entry;
  }
  return listProxy[0];
}

async function updateRandomProxy() {
  const now = Date.now();
  if (now - lastRandomProxyUpdate < ROTATE_INTERVAL_MS) return;
  lastRandomProxyUpdate = now;
  try {
    const entry = await getActiveProxy();
    randomProxy = entry.proxy;
    randomProxyPort = entry.port;
  } catch (_) {}
}

export default {
  async fetch(request, ctx) {
    try {
      const url = new URL(request.url);
      const upgradeHeader = request.headers.get('Upgrade');
      proxyIP = undefined;
      proxyPort = undefined;

      if (url.pathname === '/') {
        const hostName = request.headers.get('Host') || url.hostname;
        const allConfig = await getAllConfigPage(hostName);
        return new Response(allConfig, { status: 200, headers: { 'Content-Type': 'text/html;charset=utf-8' } });
      }

      if (upgradeHeader === 'websocket' && url.pathname === '/rotate') {
        if (!randomProxy) {
          const entry = await getActiveProxy();
          randomProxy = entry.proxy;
          randomProxyPort = entry.port;
          lastRandomProxyUpdate = Date.now();
        } else {
          updateRandomProxy();
        }
        proxyIP = randomProxy;
        proxyPort = randomProxyPort;
        return await multiProtocolWSHandler(request);
      }

      for (const entry of listProxy) {
        if (url.pathname === entry.path || url.pathname.startsWith(entry.path + '/')) {
          proxyIP = entry.proxy;
          proxyPort = entry.port;
          break;
        }
      }

      if (upgradeHeader === 'websocket' && proxyIP) {
        return await multiProtocolWSHandler(request);
      }

      const contentType = request.headers.get('content-type') || '';
      if (contentType.startsWith('application/grpc') && proxyIP) {
        return await vlessOverGRPCHandler(request);
      }

      if (url.pathname === '/allstatus') {
        const results = {};
        await Promise.all(listProxy.map(async (entry) => {
          const data = await checkProxyStatus(entry.proxy, entry.port);
          results[entry.path] = {
            isp: entry.isp, country: entry.country, ip: entry.proxy, port: entry.port,
            proxyStatus: data && data.proxyip === true ? 'ACTIVE' : 'INACTIVE',
            delay: data ? data.delay : null,
          };
        }));
        return new Response(JSON.stringify(results, null, 2), { status: 200, headers: { 'Content-Type': 'application/json;charset=utf-8' } });
      }

      if (url.pathname === '/checkcustom' && request.method === 'POST') {
        const body = await request.json();
        const proxies = Array.isArray(body.proxies) ? body.proxies.slice(0, 10) : [];
        const results = await Promise.all(proxies.map(async (item) => {
          const data = await checkProxyStatus(item.ip, item.port);
          return { ip: item.ip, port: item.port, proxyStatus: data && data.proxyip === true ? 'ACTIVE' : 'INACTIVE', delay: data ? data.delay : null };
        }));
        return new Response(JSON.stringify(results, null, 2), { status: 200, headers: { 'Content-Type': 'application/json;charset=utf-8' } });
      }

      if (proxyIP) {
        const data = await checkProxyStatus(proxyIP, proxyPort);
        return new Response(JSON.stringify({
          ip: data.ip || proxyIP, port: data.port || proxyPort,
          proxyStatus: data.proxyip === true ? 'ACTIVE' : 'INACTIVE', delay: data.delay || null
        }, null, 2), { status: 200, headers: { 'Content-Type': 'application/json;charset=utf-8' } });
      }

      return fetch(request);
    } catch (err) {
      return new Response('Worker error: ' + (err && err.stack ? err.stack : String(err)), { status: 500 });
    }
  },
};

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

/* ---------- CONFIG PAGE (VLESS + VMESS + TROJAN + CLASH + GRPC) ---------- */

async function getAllConfigPage(hostName) {
  let vlessConfigs = '', vmessConfigs = '', trojanConfigs = '', clashConfigs = '', grpcConfigs = '';
  const defaultBug = listBugs[0];

  for (const entry of listProxy) {
    const { path, port, country, isp } = entry;
    const pathFixed = encodeURIComponent(path);
    const label = `${isp} (${country})-p${port}`;

    // 1. VLESS
    const vlessTls = `vless://${CONFIG_UUID}@${hostName}:443?encryption=none&security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=${pathFixed}#${encodeURIComponent(label + '-VLESS')}`;
    const vlessNtls = `vless://${CONFIG_UUID}@${hostName}:80?path=${pathFixed}&security=none&encryption=none&host=${hostName}&fp=randomized&type=ws&sni=${hostName}#${encodeURIComponent(label + '-VLESS-NTLS')}`;

    // 2. VMESS
    const vmessTlsObj = { v: "2", ps: `${label}-VMESS`, add: hostName, port: "443", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: path, tls: "tls", sni: hostName, fp: "randomized" };
    const vmessNtlsObj = { v: "2", ps: `${label}-VMESS-NTLS`, add: hostName, port: "80", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: path, tls: "", sni: "" };
    const vmessTls = 'vmess://' + toBase64(JSON.stringify(vmessTlsObj));
    const vmessNtls = 'vmess://' + toBase64(JSON.stringify(vmessNtlsObj));

    // 3. TROJAN
    const trojanTls = `trojan://${CONFIG_UUID}@${hostName}:443?security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=${pathFixed}#${encodeURIComponent(label + '-TROJAN')}`;

    // 4. CLASH
    const clashConfTls = `- name: ${label}\n  server: ${hostName}\n  port: 443\n  type: vless\n  uuid: ${CONFIG_UUID}\n  cipher: auto\n  tls: true\n  udp: true\n  skip-cert-verify: true\n  network: ws\n  servername: ${hostName}\n  ws-opts:\n    path: ${path}\n    headers:\n      Host: ${hostName}`;

    // 5. gRPC
    const serviceNameClean = path.replace(/^\//, '');
    const vlessGrpcWildcard = `vless://${CONFIG_UUID}@${defaultBug}:443?encryption=none&security=tls&sni=${defaultBug}.${hostName}&fp=randomized&type=grpc&serviceName=${serviceNameClean}#${encodeURIComponent(label + '-gRPC')}`;

    vlessConfigs += `<div class="config-section"><p><strong>ISP:</strong> ${label}</p><hr /><div class="config-toggle"><button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button><button class="button" onclick="toggleConfig(this, 'show vless', 'hide vless')">Show Vless</button><div class="config-content"><div class="config-block"><h3>TLS:</h3><p class="config ws-item" data-template="${vlessTls}">${vlessTls}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div><div class="config-block"><h3>NTLS:</h3><p class="config ws-item" data-template="${vlessNtls}">${vlessNtls}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div></div></div></div><hr class="config-divider" />`;

    vmessConfigs += `<div class="config-section"><p><strong>ISP:</strong> ${label}</p><hr /><div class="config-toggle"><button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button><button class="button" onclick="toggleConfig(this, 'show vmess', 'hide vmess')">Show VMess</button><div class="config-content"><div class="config-block"><h3>TLS:</h3><p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessTlsObj))}">${vmessTls}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div><div class="config-block"><h3>NTLS:</h3><p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessNtlsObj))}">${vmessNtls}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div></div></div></div><hr class="config-divider" />`;

    trojanConfigs += `<div class="config-section"><p><strong>ISP:</strong> ${label}</p><hr /><div class="config-toggle"><button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button><button class="button" onclick="toggleConfig(this, 'show trojan', 'hide trojan')">Show Trojan</button><div class="config-content"><div class="config-block"><h3>TLS:</h3><p class="config ws-item" data-template="${trojanTls}">${trojanTls}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div></div></div></div><hr class="config-divider" />`;

    clashConfigs += `<div style="display:none;"><textarea class="clash-textarea" id="clashTls${path}">${clashConfTls}</textarea></div><div class="config-section"><p><strong>ISP:</strong> ${label}</p><hr /><div class="config-toggle"><button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button><button class="button" onclick="toggleConfig(this, 'show clash', 'hide clash')">Show Clash</button><div class="config-content"><div class="config-block"><h3>TLS:</h3><p class="config" id="clashDisplayTls${path}">${clashConfTls}</p><button class="button" onclick='copyClash("clashTls${path}")'>Copy</button></div></div></div></div><hr class="config-divider" />`;

    grpcConfigs += `<div class="config-section"><p><strong>ISP:</strong> ${label} (gRPC Wildcard)</p><hr /><div class="config-toggle"><button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button><button class="button" onclick="toggleConfig(this, 'show grpc', 'hide grpc')">Show gRPC</button><div class="config-content"><div class="config-block"><h3>VLESS gRPC:</h3><p class="config grpc-item" data-host="${hostName}" data-template="${vlessGrpcWildcard}">${vlessGrpcWildcard}</p><button class="button" onclick="copyFromPrevP(this)">Copy</button></div></div></div></div><hr class="config-divider" />`;
  }

  const bugList = listBugs.map((bug, i) => `<li><span><span class="domain-number">${i + 1}</span> ${bug}</span> <button class="button" onclick='applyAndCopyBug("${bug}")'>Copy & Apply</button></li>`).join('');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>VLESS | VMESS | TROJAN | CLASH | GRPC</title>
  <style>
  body{margin:0;padding:0;font-family:sans-serif;background:#0f172a;color:#f5f5f5;display:flex;flex-direction:column;align-items:center;min-height:100vh}
  .container{max-width:1100px;width:90%;margin:25px auto;background:rgba(30,41,59,0.85);border-radius:15px;padding:25px;box-shadow:0 8px 32px rgba(0,0,0,0.4)}
  .header{text-align:center;margin-bottom:20px}.header h1{font-size:28px;color:#00a8ff;margin:0}
  .bug-indicator{text-align:center;margin-bottom:20px;padding:10px;background:rgba(0,168,255,0.15);border:1px solid #00a8ff;border-radius:8px;font-size:13px}
  .nav-buttons{display:flex;justify-content:center;margin-bottom:25px;gap:10px;flex-wrap:wrap}
  .button{background:transparent;border:1.5px solid #00a8ff;color:#00a8ff;padding:8px 14px;font-size:12px;border-radius:5px;cursor:pointer;text-transform:uppercase;margin-right:6px}
  .button:hover{background:#00a8ff;color:#fff}
  .content{display:none}.content.active{display:block}
  .config-section{background:rgba(255,255,255,0.06);padding:16px;border-radius:10px;margin-bottom:15px}
  .config-content{display:none;margin-top:12px}.config-content.active{display:block}
  .config-block{margin-bottom:12px;padding:12px;border-radius:8px;background:rgba(0,0,0,0.35)}
  .config{background:rgba(0,0,0,0.4);padding:10px;border-radius:5px;border:1px solid #00a8ff;word-wrap:break-word;white-space:pre-wrap;font-family:monospace;font-size:12px}
  .config-divider{border:none;height:1px;background:rgba(255,255,255,0.15);margin:18px 0}
  .domain-list{list-style:none;padding:0}.domain-list li{background:rgba(255,255,255,0.06);padding:10px 14px;border-radius:8px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
  .status-box{display:none;margin-top:15px;text-align:left;background:rgba(0,0,0,0.75);border:1px solid #00a8ff;border-radius:8px;padding:15px;max-height:350px;overflow-y:auto;font-family:monospace;font-size:12px}
  .status-row{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.1)}
  .badge-active{color:#2ecc71;font-weight:bold}.badge-inactive{color:#e74c3c;font-weight:bold}
  </style></head><body>
  <div class="container">
    <div class="header"><h1>VLESS • VMESS • TROJAN • CLASH • GRPC</h1></div>
    <div class="bug-indicator"><strong>Active Server/Bug:</strong> <span id="currentBugLabel">${hostName} (Default)</span> <button class="button" style="margin-left:10px" onclick="resetBug()">Reset Default</button></div>
    <div class="nav-buttons">
      <button class="button" onclick="showContent('vless')">List Vless</button>
      <button class="button" onclick="showContent('vmess')">List VMess</button>
      <button class="button" onclick="showContent('trojan')">List Trojan</button>
      <button class="button" onclick="showContent('clash')">List Clash</button>
      <button class="button" onclick="showContent('grpc')">List gRPC</button>
      <button class="button" onclick="showContent('domains')">List BUG / Wildcard</button>
    </div>
    <div id="vless" class="content active">${vlessConfigs}</div>
    <div id="vmess" class="content">${vmessConfigs}</div>
    <div id="trojan" class="content">${trojanConfigs}</div>
    <div id="clash" class="content">${clashConfigs}</div>
    <div id="grpc" class="content">${grpcConfigs}</div>
    <div id="domains" class="content"><ul class="domain-list">${bugList}</ul></div>
    <div style="margin-top:30px;text-align:center">
      <button id="btnCheckAll" class="button" onclick="checkAllProxies()">Check All Status</button>
      <div id="allStatusBox" class="status-box"></div>
    </div>
  </div>
  <script>
    const WORKER_HOST = "${hostName}";
    function showToast(msg, bg = '#00a8ff') {
      const b = document.createElement('div'); b.textContent = msg;
      Object.assign(b.style, {position:'fixed',bottom:'20px',right:'20px',backgroundColor:bg,color:'#fff',padding:'10px 18px',borderRadius:'6px',zIndex:'9999'});
      document.body.appendChild(b); setTimeout(() => b.remove(), 2500);
    }
    function showContent(id) { document.querySelectorAll('.content').forEach(c => c.classList.remove('active')); document.getElementById(id).classList.add('active'); }
    function copyFromPrevP(btn) { navigator.clipboard.writeText(btn.previousElementSibling.textContent.trim()).then(() => showToast("Config copied!")); }
    function copyClash(id) { navigator.clipboard.writeText(document.getElementById(id).value).then(() => showToast("Clash copied!")); }
    function toggleConfig(btn, show, hide) { const el = btn.nextElementSibling; el.classList.toggle('active'); btn.textContent = el.classList.contains('active') ? hide : show; }
    function applyAndCopyBug(bug) {
      const cleanBug = bug.trim();
      navigator.clipboard.writeText(cleanBug).then(() => showToast("Bug '" + cleanBug + "' diterapkan!"));
      document.getElementById('currentBugLabel').textContent = cleanBug;
      document.querySelectorAll('.ws-item').forEach(el => {
        el.textContent = el.getAttribute('data-template').replace('@' + WORKER_HOST + ':', '@' + cleanBug + ':').replace('sni=' + WORKER_HOST, 'sni=' + cleanBug);
      });
      document.querySelectorAll('.vmess-item').forEach(el => {
        const obj = JSON.parse(el.getAttribute('data-raw'));
        obj.add = cleanBug;
        if (obj.tls === 'tls') obj.sni = cleanBug;
        el.textContent = 'vmess://' + btoa(JSON.stringify(obj));
      });
      document.querySelectorAll('.grpc-item').forEach(el => {
        const h = el.getAttribute('data-host');
        el.textContent = el.getAttribute('data-template').replace(/@[^:]+:/, '@' + cleanBug + ':').replace(/sni=[^&]+/, 'sni=' + cleanBug + '.' + h);
      });
      document.querySelectorAll('.clash-textarea').forEach(ta => {
        if (!ta.getAttribute('data-orig')) ta.setAttribute('data-orig', ta.value);
        const upd = ta.getAttribute('data-orig').replace('server: ' + WORKER_HOST, 'server: ' + cleanBug).replace('servername: ' + WORKER_HOST, 'servername: ' + cleanBug);
        ta.value = upd;
        const disp = document.getElementById(ta.id.replace('clashTls', 'clashDisplayTls'));
        if (disp) disp.textContent = upd;
      });
    }
    function resetBug() { applyAndCopyBug(WORKER_HOST); document.getElementById('currentBugLabel').textContent = WORKER_HOST + " (Default)"; }
    function fetchAndDisplayAlert(path) {
      showToast("Checking " + path + "...", "#f39c12");
      fetch(path).then(r => r.json()).then(d => showToast(path + ' -> ' + d.proxyStatus + (d.delay ? ' (' + d.delay + ')' : ''), d.proxyStatus === 'ACTIVE' ? '#27ae60' : '#c0392b'));
    }
    function checkAllProxies() {
      const btn = document.getElementById('btnCheckAll'), box = document.getElementById('allStatusBox');
      btn.disabled = true; box.style.display = 'block'; box.innerHTML = 'Checking...';
      fetch('/allstatus').then(r => r.json()).then(data => {
        let html = '';
        Object.entries(data).forEach(([p, info]) => {
          html += '<div class="status-row"><span><strong>[' + p + ']</strong> ' + info.isp + '</span><span class="' + (info.proxyStatus === 'ACTIVE' ? 'badge-active' : 'badge-inactive') + '">' + info.proxyStatus + ' ' + (info.delay || '') + '</span></div>';
        });
        box.innerHTML = html;
      }).finally(() => { btn.disabled = false; });
    }
  </script></body></html>`;
}

/* ---------- MULTI-PROTOCOL WEBSOCKET HANDLER (VLESS + VMESS + TROJAN) ---------- */

const WS_READY_STATE_OPEN = 1;
const WS_READY_STATE_CLOSING = 2;

const str2arr = (s) => new TextEncoder().encode(s);
const arr2str = (a) => new TextDecoder().decode(a);
const concatArr = (...arrays) => {
  const res = new Uint8Array(arrays.reduce((sum, a) => sum + a.length, 0));
  let off = 0;
  for (const a of arrays) { res.set(a, off); off += a.length; }
  return res;
};

function sha256(message) {
  const msg = message instanceof Uint8Array ? message : str2arr(message);
  const K = new Uint32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ]);
  let H = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const len = msg.length;
  const padLen = ((56 - (len + 1) % 64) + 64) % 64;
  const padded = new Uint8Array(len + 1 + padLen + 8);
  padded.set(msg);
  padded.set([0x80], len);
  new DataView(padded.buffer).setUint32(padded.length - 4, len * 8, false);
  const W = new Uint32Array(64);
  for (let i = 0; i < padded.length; i += 64) {
    const b = new DataView(padded.buffer, i, 64);
    for (let t = 0; t < 16; t++) W.set([b.getUint32(t * 4, false)], t);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(W.at(t - 15), 7) ^ rotr(W.at(t - 15), 18) ^ (W.at(t - 15) >>> 3);
      const s1 = rotr(W.at(t - 2), 17) ^ rotr(W.at(t - 2), 19) ^ (W.at(t - 2) >>> 10);
      W.set([(W.at(t - 16) + s0 + W.at(t - 7) + s1) >>> 0], t);
    }
    let [a, b0, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const T1 = (h + S1 + ch + K.at(t) + W.at(t)) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b0) ^ (a & c) ^ (b0 & c);
      const T2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + T1) >>> 0; d = c; c = b0; b0 = a; a = (T1 + T2) >>> 0;
    }
    H.set([(H.at(0) + a) >>> 0, (H.at(1) + b0) >>> 0, (H.at(2) + c) >>> 0, (H.at(3) + d) >>> 0, (H.at(4) + e) >>> 0, (H.at(5) + f) >>> 0, (H.at(6) + g) >>> 0, (H.at(7) + h) >>> 0]);
  }
  const out = new Uint8Array(32), rv = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) rv.setUint32(i * 4, H.at(i), false);
  return out;
}

function md5(data, salt) {
  let msg = data instanceof Uint8Array ? data : str2arr(data);
  if (salt) msg = concatArr(msg, salt instanceof Uint8Array ? salt : str2arr(salt));
  const K = new Uint32Array([
    0xd76aa478,0xe8c7b756,0x242070db,0xc1bdceee,0xf57c0faf,0x4787c62a,0xa8304613,0xfd469501,
    0x698098d8,0x8b44f7af,0xffff5bb1,0x895cd7be,0x6b901122,0xfd987193,0xa679438e,0x49b40821,
    0xf61e2562,0xc040b340,0x265e5a51,0xe9b6c7aa,0xd62f105d,0x02441453,0xd8a1e681,0xe7d3fbc8,
    0x21e1cde6,0xc33707d6,0xf4d50d87,0x455a14ed,0xa9e3e905,0xfcefa3f8,0x676f02d9,0x8d2a4c8a,
    0xfffa3942,0x8771f681,0x6d9d6122,0xfde5380c,0xa4beea44,0x4bdecfa9,0xf6bb4b60,0xbebfbc70,
    0x289b7ec6,0xeaa127fa,0xd4ef3085,0x04881d05,0xd9d4d039,0xe6db99e5,0x1fa27cf8,0xc4ac5665,
    0xf4292244,0x432aff97,0xab9423a7,0xfc93a039,0x655b59c3,0x8f0ccc92,0xffeff47d,0x85845dd1,
    0x6fa87e4f,0xfe2ce6e0,0xa3014314,0x4e0811a1,0xf7537e82,0xbd3af235,0x2ad7d2bb,0xeb86d391
  ]);
  const S = new Uint8Array([
    7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
    5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
    4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
    6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21
  ]);
  let [a0, b0, c0, d0] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  const len = msg.length, padLen = ((56 - (len + 1) % 64) + 64) % 64;
  const padded = new Uint8Array(len + 1 + padLen + 8);
  padded.set(msg);
  padded.set([0x80], len);
  const v = new DataView(padded.buffer);
  v.setUint32(padded.length - 8, (len * 8) >>> 0, true);
  v.setUint32(padded.length - 4, (len * 8 / 0x100000000) >>> 0, true);
  const rotl = (x, n) => (x << n) | (x >>> (32 - n));
  for (let i = 0; i < padded.length; i += 64) {
    const M = new Uint32Array(16);
    for (let j = 0; j < 16; j++) M.set([v.getUint32(i + j * 4, true)], j);
    let [A, B, C, D] = [a0, b0, c0, d0];
    for (let j = 0; j < 64; j++) {
      let F, g;
      if (j < 16) { F = (B & C) | (~B & D); g = j; }
      else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
      else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * j) % 16; }
      F = (F + A + K.at(j) + M.at(g)) >>> 0;
      A = D; D = C; C = B; B = (B + rotl(F, S.at(j))) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const out = new Uint8Array(16), rv = new DataView(out.buffer);
  rv.setUint32(0, a0, true); rv.setUint32(4, b0, true); rv.setUint32(8, c0, true); rv.setUint32(12, d0, true);
  return out;
}

function hmacHash(key, fn) {
  const ipad = new Uint8Array(64).fill(0x36), opad = new Uint8Array(64).fill(0x5c);
  const kb = key instanceof Uint8Array ? key : str2arr(key);
  for (let i = 0; i < kb.length; i++) {
    ipad.set([ipad.at(i) ^ kb.at(i)], i);
    opad.set([opad.at(i) ^ kb.at(i)], i);
  }
  return (d) => fn(concatArr(opad, fn(concatArr(ipad, d))));
}

function kdf(key, path) {
  let fn = hmacHash(str2arr("VMess AEAD KDF"), sha256);
  for (const p of path) fn = hmacHash(p, fn);
  return fn(key);
}

function uuidToBytes(uuidStr) {
  const hex = uuidStr.replace(/-/g, '');
  const arr = new Uint8Array(16);
  for (let i = 0; i < 16; i++) arr.set([parseInt(hex.substr(i * 2, 2), 16)], i);
  return arr;
}

async function aesGcm(mode, key, iv, data, aad) {
  const ck = await crypto.subtle.importKey('raw', key, { name: 'AES-GCM' }, false, [mode]);
  const res = await crypto.subtle[mode]({ name: 'AES-GCM', iv, additionalData: aad || new Uint8Array(0), tagLength: 128 }, ck, data);
  return new Uint8Array(res);
}

async function tryParseVMess(buf) {
  if (buf.length < 42) return null;
  try {
    const authId = buf.subarray(0, 16);
    const lenEnc = buf.subarray(16, 34);
    const nonce = buf.subarray(34, 42);
    const rem = buf.subarray(42);
    const key = md5(uuidToBytes(CONFIG_UUID), str2arr("c48619fe-8f02-49e0-b9e9-edf763e17e21"));
    const lenKey = kdf(key, [str2arr("VMess Header AEAD Key_Length"), authId, nonce]).subarray(0, 16);
    const lenIv = kdf(key, [str2arr("VMess Header AEAD Nonce_Length"), authId, nonce]).subarray(0, 12);
    const decLen = await aesGcm('decrypt', lenKey, lenIv, lenEnc, authId);
    const hLen = (decLen.at(0) << 8) | decLen.at(1);
    if (hLen <= 0 || hLen >= 4096 || rem.length < hLen + 16) return null;
    const cmdEnc = rem.subarray(0, hLen + 16);
    const rawClientData = rem.subarray(hLen + 16);
    const pKey = kdf(key, [str2arr("VMess Header AEAD Key"), authId, nonce]).subarray(0, 16);
    const pIv = kdf(key, [str2arr("VMess Header AEAD Nonce"), authId, nonce]).subarray(0, 12);
    const cmd = await aesGcm('decrypt', pKey, pIv, cmdEnc, authId);
    if (cmd.at(0) !== 1) return null;
    const iv = cmd.subarray(1, 17), keyResp = cmd.subarray(17, 33), respAuth = cmd.at(33);
    const portRemote = (cmd.at(38) << 8) | cmd.at(39), addrType = cmd.at(40);
    let addressRemote = "";
    if (addrType === 1) addressRemote = `${cmd.at(41)}.${cmd.at(42)}.${cmd.at(43)}.${cmd.at(44)}`;
    else if (addrType === 2) addressRemote = arr2str(cmd.subarray(42, 42 + cmd.at(41)));
    else if (addrType === 3) {
      const p = new Array();
      for (let i = 0; i < 8; i++) p.push(((cmd.at(41 + i * 2) << 8) | cmd.at(41 + i * 2 + 1)).toString(16));
      addressRemote = p.join(':');
    }
    const rKeyBase = sha256(keyResp).subarray(0, 16), rIvBase = sha256(iv).subarray(0, 16);
    const encLen = await aesGcm('encrypt', kdf(rKeyBase, [str2arr("AEAD Resp Header Len Key")]).subarray(0, 16), kdf(rIvBase, [str2arr("AEAD Resp Header Len IV")]).subarray(0, 12), new Uint8Array([0, 4]));
    const encHdr = await aesGcm('encrypt', kdf(rKeyBase, [str2arr("AEAD Resp Header Key")]).subarray(0, 16), kdf(rIvBase, [str2arr("AEAD Resp Header IV")]).subarray(0, 12), new Uint8Array([respAuth, 0, 0, 0]));
    return { hasError: false, addressRemote, portRemote, rawClientData, responseHeader: concatArr(encLen, encHdr), isUDP: portRemote === 53 };
  } catch (_) { return null; }
}

function parseTrojanHeader(buf) {
  const data = buf.slice(58);
  if (data.byteLength < 6) return { hasError: true, message: 'Invalid Trojan data' };
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const cmd = view.getUint8(0);
  const isUDP = cmd === 3;
  if (cmd !== 1 && cmd !== 3) return { hasError: true, message: 'Unsupported Trojan cmd' };
  const addrType = view.getUint8(1);
  let addrLen = 0, addrIdx = 2, addressRemote = '';
  if (addrType === 1) { addrLen = 4; addressRemote = new Uint8Array(data.slice(addrIdx, addrIdx + 4)).join('.'); }
  else if (addrType === 3) { addrLen = data.at(addrIdx); addrIdx += 1; addressRemote = arr2str(data.slice(addrIdx, addrIdx + addrLen)); }
  else if (addrType === 4) {
    addrLen = 16;
    const s = data.slice(addrIdx, addrIdx + 16), dv = new DataView(s.buffer, s.byteOffset, 16), p = new Array();
    for (let i = 0; i < 8; i++) p.push(dv.getUint16(i * 2).toString(16));
    addressRemote = p.join(':');
  } else return { hasError: true, message: 'Invalid Trojan addrType' };
  const portIdx = addrIdx + addrLen;
  const portRemote = new DataView(data.buffer, data.byteOffset + portIdx, 2).getUint16(0);
  return { hasError: false, addressRemote, portRemote, rawClientData: data.slice(portIdx + 4), responseHeader: null, isUDP };
}

function processVlessHeader(vlessBuffer) {
  if (vlessBuffer.byteLength < 24) return { hasError: true, message: 'invalid data' };
  const version = new Uint8Array(vlessBuffer.slice(0, 1));
  const optLength = new Uint8Array(vlessBuffer.slice(17, 18)).at(0);
  const command = new Uint8Array(vlessBuffer.slice(18 + optLength, 18 + optLength + 1)).at(0);
  const isUDP = command === 2;
  if (command !== 1 && command !== 2) return { hasError: true, message: `command ${command} not supported` };
  const portIndex = 18 + optLength + 1;
  const portRemote = new DataView(vlessBuffer, portIndex, 2).getUint16(0);
  const addressIndex = portIndex + 2;
  const addressType = new Uint8Array(vlessBuffer.slice(addressIndex, addressIndex + 1)).at(0);
  let addressLength = 0, addressValueIndex = addressIndex + 1, addressValue = '';
  if (addressType === 1) { addressLength = 4; addressValue = new Uint8Array(vlessBuffer.slice(addressValueIndex, addressValueIndex + 4)).join('.'); }
  else if (addressType === 2) { addressLength = new Uint8Array(vlessBuffer.slice(addressValueIndex, addressValueIndex + 1)).at(0); addressValueIndex += 1; addressValue = arr2str(vlessBuffer.slice(addressValueIndex, addressValueIndex + addressLength)); }
  else if (addressType === 3) {
    addressLength = 16; const dv = new DataView(vlessBuffer, addressValueIndex, 16), ipv6 = new Array();
    for (let i = 0; i < 8; i++) ipv6.push(dv.getUint16(i * 2).toString(16));
    addressValue = ipv6.join(':');
  } else return { hasError: true, message: `invalid addressType ${addressType}` };
  return {
    hasError: false, addressRemote: addressValue, portRemote,
    rawClientData: vlessBuffer.slice(addressValueIndex + addressLength),
    responseHeader: new Uint8Array([version.at(0), 0]), isUDP
  };
}

async function multiProtocolWSHandler(request) {
  const webSocketPair = new WebSocketPair();
  const [client, webSocket] = Object.values(webSocketPair);
  webSocket.accept();

  let address = '', portLog = '';
  const log = (info, event) => console.log(`[${address}:${portLog}] ${info}`, event || '');
  const earlyDataHeader = request.headers.get('sec-websocket-protocol') || '';
  const readableWS = makeReadableWebSocketStream(webSocket, earlyDataHeader, log);

  let remoteSocketWapper = { value: null };
  let udpStreamWrite = null, isDns = false;

  readableWS.pipeTo(new WritableStream({
    async write(chunk) {
      if (isDns && udpStreamWrite) return udpStreamWrite(chunk);
      if (remoteSocketWapper.value) {
        const writer = remoteSocketWapper.value.writable.getWriter();
        await writer.write(chunk);
        writer.releaseLock();
        return;
      }

      const buf = new Uint8Array(chunk);
      let parsed = await tryParseVMess(buf);

      if (!parsed) {
        if (buf.byteLength >= 62 && buf.at(56) === 0x0d && buf.at(57) === 0x0a) {
          parsed = parseTrojanHeader(buf);
        } else {
          parsed = processVlessHeader(chunk);
        }
      }

      if (parsed.hasError) throw new Error(parsed.message);
      address = parsed.addressRemote;
      portLog = `${parsed.portRemote} ${parsed.isUDP ? 'udp' : 'tcp'}`;

      if (parsed.isUDP) {
        if (parsed.portRemote === 53) isDns = true;
        else throw new Error('UDP only support DNS port 53');
      }

      if (isDns) {
        const { write } = await handleUDPOutBound(webSocket, parsed.responseHeader, log);
        udpStreamWrite = write;
        udpStreamWrite(parsed.rawClientData);
        return;
      }

      handleTCPOutBound(remoteSocketWapper, parsed.addressRemote, parsed.portRemote, parsed.rawClientData, webSocket, parsed.responseHeader, log);
    },
    close() {},
    abort() {},
  })).catch(() => safeCloseWebSocket(webSocket));

  return new Response(null, { status: 101, webSocket: client });
}

async function handleTCPOutBound(remoteSocket, addressRemote, portRemote, rawClientData, webSocket, responseHeader, log) {
  async function connectAndWrite(address, port) {
    const tcpSocket = connect({ hostname: address, port: Number(port) });
    remoteSocket.value = tcpSocket;
    log(`connected to ${address}:${port}`);
    const writer = tcpSocket.writable.getWriter();
    await writer.write(rawClientData);
    writer.releaseLock();
    return tcpSocket;
  }

  async function retry() {
    try {
      const tcpSocket = await connectAndWrite(proxyIP || addressRemote, proxyPort || portRemote);
      tcpSocket.closed.catch(() => {}).finally(() => safeCloseWebSocket(webSocket));
      remoteSocketToWS(tcpSocket, webSocket, responseHeader, null, log);
    } catch (_) { safeCloseWebSocket(webSocket); }
  }

  try {
    const tcpSocket = await connectAndWrite(addressRemote, portRemote);
    remoteSocketToWS(tcpSocket, webSocket, responseHeader, retry, log);
  } catch (_) { safeCloseWebSocket(webSocket); }
}

function makeReadableWebSocketStream(ws, earlyDataHeader, log) {
  let canceled = false;
  return new ReadableStream({
    start(controller) {
      ws.addEventListener('message', (e) => { if (!canceled) controller.enqueue(e.data); });
      ws.addEventListener('close', () => { safeCloseWebSocket(ws); if (!canceled) try { controller.close(); } catch (_) {} });
      ws.addEventListener('error', (err) => { if (!canceled) try { controller.error(err); } catch (_) {} });
      const { earlyData, error } = base64ToArrayBuffer(earlyDataHeader);
      if (error) try { controller.error(error); } catch (_) {}
      else if (earlyData) controller.enqueue(earlyData);
    },
    cancel() { canceled = true; safeCloseWebSocket(ws); },
  });
}

async function remoteSocketToWS(remoteSocket, webSocket, responseHeader, retry, log) {
  let hasIncomingData = false, hdr = responseHeader;
  await remoteSocket.readable.pipeTo(new WritableStream({
    async write(chunk, controller) {
      hasIncomingData = true;
      if (webSocket.readyState !== WS_READY_STATE_OPEN) { controller.error('ws closed'); return; }
      if (hdr) {
        webSocket.send(await new Blob([hdr, chunk]).arrayBuffer());
        hdr = null;
      } else {
        webSocket.send(chunk);
      }
    },
    close() {},
    abort() {},
  })).catch(() => safeCloseWebSocket(webSocket));

  if (!hasIncomingData && retry) {
    try { retry(); } catch (_) {}
  }
}

function base64ToArrayBuffer(b64) {
  if (!b64) return { error: null };
  try {
    const dec = atob(b64.replace(/-/g, '+').replace(/_/g, '/'));
    return { earlyData: Uint8Array.from(dec, c => c.charCodeAt(0)).buffer, error: null };
  } catch (error) { return { error }; }
}

function safeCloseWebSocket(socket) {
  try {
    if (socket.readyState === WS_READY_STATE_OPEN || socket.readyState === WS_READY_STATE_CLOSING) socket.close();
  } catch (_) {}
}

async function handleUDPOutBound(webSocket, responseHeader, log) {
  let isHeaderSent = false;
  const ts = new TransformStream({
    transform(chunk, controller) {
      for (let i = 0; i < chunk.byteLength;) {
        const len = new DataView(chunk.slice(i, i + 2)).getUint16(0);
        controller.enqueue(new Uint8Array(chunk.slice(i + 2, i + 2 + len)));
        i += 2 + len;
      }
    },
  });
  ts.readable.pipeTo(new WritableStream({
    async write(chunk) {
      const resp = await fetch('https://' + '1.1.1.1' + '/dns-query', { method: 'POST', headers: { 'content-type': 'application/dns-message' }, body: chunk });
      const dnsRes = await resp.arrayBuffer();
      const sz = dnsRes.byteLength;
      const szBuf = new Uint8Array([(sz >> 8) & 0xff, sz & 0xff]);
      if (webSocket.readyState === WS_READY_STATE_OPEN) {
        if (isHeaderSent || !responseHeader) {
          webSocket.send(await new Blob([szBuf, dnsRes]).arrayBuffer());
        } else {
          webSocket.send(await new Blob([responseHeader, szBuf, dnsRes]).arrayBuffer());
          isHeaderSent = true;
        }
      }
    },
  })).catch(() => {});
  const writer = ts.writable.getWriter();
  return { write(chunk) { writer.write(chunk).catch(() => {}); } };
}

/* ---------- VLESS OVER gRPC ---------- */
async function vlessOverGRPCHandler(request) {
  if (!request.body) return new Response('Missing gRPC body', { status: 400 });
  const { readable, writable } = new TransformStream();
  const grpcWriter = writable.getWriter();
  let remoteSocketWrapper = { value: null }, udpStreamWrite = null, isDns = false, grpcBuffer = new Uint8Array(0);

  const sendGrpcFrame = async (payloadBytes) => {
    const varintLen = new Array(); let v = payloadBytes.byteLength;
    while (v > 0x7f) { varintLen.push((v & 0x7f) | 0x80); v >>>= 7; }
    varintLen.push(v & 0x7f);
    const protoPayload = new Uint8Array(1 + varintLen.length + payloadBytes.byteLength);
    protoPayload.set([0x0a], 0);
    protoPayload.set(varintLen, 1);
    protoPayload.set(payloadBytes, 1 + varintLen.length);
    const frame = new Uint8Array(5 + protoPayload.byteLength);
    frame.set([0x00], 0);
    new DataView(frame.buffer).setUint32(1, protoPayload.byteLength, false);
    frame.set(protoPayload, 5);
    await grpcWriter.write(frame);
  };

  (async () => {
    const reader = request.body.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        grpcBuffer = concatArr(grpcBuffer, value);
        while (grpcBuffer.length >= 5) {
          const msgLen = new DataView(grpcBuffer.buffer, grpcBuffer.byteOffset + 1, 4).getUint32(0, false);
          if (grpcBuffer.length < 5 + msgLen) break;
          const protoFrame = grpcBuffer.slice(5, 5 + msgLen);
          grpcBuffer = grpcBuffer.slice(5 + msgLen);
          let rawChunk = protoFrame;
          if (protoFrame.at(0) === 0x0a) {
            let off = 1, len = 0, shift = 0;
            while (off < protoFrame.length) { const b = protoFrame.at(off++); len |= (b & 0x7f) << shift; if ((b & 0x80) === 0) break; shift += 7; }
            rawChunk = protoFrame.slice(off, off + len);
          }
          if (!rawChunk || rawChunk.byteLength === 0) continue;
          if (isDns && udpStreamWrite) { udpStreamWrite(rawChunk); continue; }
          if (remoteSocketWrapper.value) {
            const w = remoteSocketWrapper.value.writable.getWriter(); await w.write(rawChunk); w.releaseLock(); continue;
          }
          const ab = rawChunk.buffer.slice(rawChunk.byteOffset, rawChunk.byteOffset + rawChunk.byteLength);
          const parsed = processVlessHeader(ab);
          if (parsed.hasError) throw new Error(parsed.message);
          if (parsed.isUDP) {
            isDns = true;
            const pseudoWS = { readyState: WS_READY_STATE_OPEN, send: async (d) => sendGrpcFrame(new Uint8Array(d instanceof ArrayBuffer ? d : d.buffer || d)) };
            const { write } = await handleUDPOutBound(pseudoWS, parsed.responseHeader, () => {});
            udpStreamWrite = write; udpStreamWrite(parsed.rawClientData); continue;
          }
          const tcpSocket = connect({ hostname: parsed.addressRemote, port: parsed.portRemote });
          remoteSocketWrapper.value = tcpSocket;
          const w = tcpSocket.writable.getWriter(); await w.write(parsed.rawClientData); w.releaseLock();
          let hdr = parsed.responseHeader;
          tcpSocket.readable.pipeTo(new WritableStream({
            async write(chunk) {
              const b = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
              if (hdr) { await sendGrpcFrame(concatArr(hdr, b)); hdr = null; } else { await sendGrpcFrame(b); }
            },
            close() { try { grpcWriter.close(); } catch (_) {} },
            abort() { try { grpcWriter.close(); } catch (_) {} },
          })).catch(() => {});
        }
      }
    } catch (_) {} finally { try { await grpcWriter.close(); } catch (_) {} }
  })();

  return new Response(readable, { status: 200, headers: { 'Content-Type': 'application/grpc', 'grpc-status': '0' } });
}
