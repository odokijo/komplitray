// <!--GAMFC-->version base on commit 841ed4e9ff121dde0ed6a56ae800c2e6c4f66056, time is 2024-04-16 18:02:37 UTC<!--GAMFC-END-->.
// @ts-ignore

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

/* ====== CEK STATUS PROXY NATIVE CLOUDFLARE (BEBAS ERROR 1001) ====== */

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

    return {
      ip: ip,
      port: port,
      proxyip: true,
      delay: delay,
      asOrganization: 'Cloudflare Direct Socket',
      colo: { iata: 'CF-EDGE' },
    };
  } catch (err) {
    return {
      ip: ip,
      port: port,
      proxyip: false,
      delay: null,
    };
  }
}

async function getActiveProxy() {
  const maxAttempts = Math.min(listProxy.length, 10);
  const tried = new Set();

  for (let i = 0; i < maxAttempts; i++) {
    if (tried.size >= listProxy.length) break;

    let idx;
    do {
      idx = Math.floor(Math.random() * listProxy.length);
    } while (tried.has(idx));
    tried.add(idx);

    const entry = listProxy[idx];
    const data = await checkProxyStatus(entry.proxy, entry.port);
    if (data && data.proxyip === true) {
      return entry;
    }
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



/* ---------- MAIN WORKER ---------- */

export default {
  async fetch(request, ctx) {
    try {
      const url = new URL(request.url);
      const upgradeHeader = request.headers.get('Upgrade');
      let currentProxyIP = undefined;
      let currentProxyPort = undefined;

      if (url.pathname === '/') {
        try {
          const hostName = request.headers.get('Host') || url.hostname;
          const allConfig = await getAllConfigVless(hostName);
          return new Response(allConfig, {
            status: 200,
            headers: { 'Content-Type': 'text/html;charset=utf-8' },
          });
        } catch (e) {
          return new Response(
            '<h1>Error generating configs</h1><pre>' +
              escapeHtml(String(e && e.stack ? e.stack : e)) +
              '</pre>',
            { status: 500, headers: { 'Content-Type': 'text/html;charset=utf-8' } }
          );
        }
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
        currentProxyIP = randomProxy;
        currentProxyPort = randomProxyPort;
        return await vlessOverWSHandler(request, currentProxyIP, currentProxyPort);
      }

      for (const entry of listProxy) {
        if (url.pathname === entry.path || url.pathname.startsWith(entry.path + '/')) {
          currentProxyIP = entry.proxy;
          currentProxyPort = entry.port;
          break;
        }
      }

      if (upgradeHeader === 'websocket' && currentProxyIP) {
        return await vlessOverWSHandler(request, currentProxyIP, currentProxyPort);
      }

      const contentType = request.headers.get('content-type') || '';
      if (contentType.startsWith('application/grpc') && currentProxyIP) {
        return await vlessOverGRPCHandler(request, currentProxyIP, currentProxyPort);
      }

      if (url.pathname === '/allstatus') {
        const results = {};
        await Promise.all(
          listProxy.map(async (entry) => {
            const data = await checkProxyStatus(entry.proxy, entry.port);
            results[entry.path] = {
              isp: entry.isp,
              country: entry.country,
              ip: entry.proxy,
              port: entry.port,
              proxyStatus: data && data.proxyip === true ? 'ACTIVE' : 'INACTIVE',
              delay: data && data.delay ? data.delay : null,
              asOrganization: data && data.asOrganization ? data.asOrganization : null,
              colo: data && data.colo ? data.colo.iata : null,
            };
          })
        );
        return new Response(JSON.stringify(results, null, 2), {
          status: 200,
          headers: { 'Content-Type': 'application/json;charset=utf-8' },
        });
      }

      if (url.pathname === '/checkcustom' && request.method === 'POST') {
        try {
          const body = await request.json();
          const proxies = Array.isArray(body.proxies) ? body.proxies.slice(0, 10) : [];
          const results = await Promise.all(
            proxies.map(async (item) => {
              const data = await checkProxyStatus(item.ip, item.port);
              return {
                ip: item.ip,
                port: item.port,
                proxyStatus: data && data.proxyip === true ? 'ACTIVE' : 'INACTIVE',
                delay: data && data.delay ? data.delay : null,
              };
            })
          );
          return new Response(JSON.stringify(results, null, 2), {
            status: 200,
            headers: { 'Content-Type': 'application/json;charset=utf-8' },
          });
        } catch (err) {
          return new Response(JSON.stringify({ error: String(err) }), {
            status: 400,
            headers: { 'Content-Type': 'application/json;charset=utf-8' },
          });
        }
      }

      if (currentProxyIP) {
        const data = await checkProxyStatus(currentProxyIP, currentProxyPort);
        if (data) {
          const result = {
            ip: data.ip || currentProxyIP,
            port: data.port || currentProxyPort,
            proxyStatus: data.proxyip === true ? 'ACTIVE' : 'INACTIVE',
            delay: data.delay || null,
            asOrganization: data.asOrganization || null,
            colo: data.colo || null,
          };
          return new Response(JSON.stringify(result, null, 2), {
            status: 200,
            headers: { 'Content-Type': 'application/json;charset=utf-8' },
          });
        }
      }

      return fetch(request);
    } catch (err) {
      const msg = err && err.stack ? err.stack : String(err);
      return new Response('Worker error: ' + msg, { status: 500 });
    }
  },
};




function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

/* ---------- CONFIG PAGE ---------- */

async function getAllConfigVless(hostName) {
  try {
    let vlessConfigs = '';
    let vmessConfigs = '';
    let trojanConfigs = '';
    let clashConfigs = '';
    let grpcConfigs = '';
    const defaultBug = listBugs[0];

    for (const entry of listProxy) {
      const { path, port, country, isp } = entry;
      const pathFixed = encodeURIComponent(path);
      const label = `${isp} (${country})-p${port}`;
      const uuidTls = generateUUIDv4();
      const uuidNtls = generateUUIDv4();

      // 1. VLESS
      const vlessTls = `vless://${uuidTls}\u0040${hostName}:443?encryption=none&security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=${pathFixed}#${label}`;
      const vlessNtls = `vless://${uuidNtls}\u0040${hostName}:80?path=${pathFixed}&security=none&encryption=none&host=${hostName}&fp=randomized&type=ws&sni=${hostName}#${label}`;
      const vlessTlsFixed = vlessTls.replace(/ /g, '+');
      const vlessNtlsFixed = vlessNtls.replace(/ /g, '+');

      // 2. VMESS (memakai CONFIG_UUID)
      const vmessTlsObj = { v: "2", ps: `${label}-VMESS`, add: hostName, port: "443", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: path, tls: "tls", sni: hostName, fp: "randomized" };
      const vmessNtlsObj = { v: "2", ps: `${label}-VMESS-NTLS`, add: hostName, port: "80", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: path, tls: "", sni: "" };
      const vmessTls = 'vmess://' + toBase64(JSON.stringify(vmessTlsObj));
      const vmessNtls = 'vmess://' + toBase64(JSON.stringify(vmessNtlsObj));

      // 3. TROJAN (memakai CONFIG_UUID)
      const trojanTls = `trojan://${CONFIG_UUID}\u0040${hostName}:443?security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=${pathFixed}#${label}-TROJAN`.replace(/ /g, '+');

      // 4. CLASH
      const clashConfTls = [
        `- name: ${label}`,
        `  server: ${hostName}`,
        `  port: 443`,
        `  type: vless`,
        `  uuid: ${uuidTls}`,
        `  cipher: auto`,
        `  tls: true`,
        `  udp: true`,
        `  skip-cert-verify: true`,
        `  network: ws`,
        `  servername: ${hostName}`,
        `  ws-opts:`,
        `    path: ${path}`,
        `    headers:`,
        `      Host: ${hostName}`
      ].join('\n');

      const clashConfNtls = [
        `- name: ${label}`,
        `  server: ${hostName}`,
        `  port: 80`,
        `  type: vless`,
        `  uuid: ${uuidNtls}`,
        `  cipher: auto`,
        `  tls: false`,
        `  udp: true`,
        `  skip-cert-verify: true`,
        `  network: ws`,
        `  ws-opts:`,
        `    path: ${path}`,
        `    headers:`,
        `      Host: ${hostName}`
      ].join('\n');

      clashConfigs += `
<div style="display: none;">
   <textarea class="clash-textarea" id="clashTls${path}">${clashConfTls}</textarea>
</div>
<div style="display: none;">
   <textarea class="clash-textarea" id="clashNtls${path}">${clashConfNtls}</textarea>
</div>
<div class="config-section">
    <p><strong>ISP:</strong> ${label}</p>
    <hr />
    <div class="config-toggle">
       <button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button>
       <button class="button" onclick="toggleConfig(this, 'show clash', 'hide clash')">Show Clash</button>
       <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config" id="clashDisplayTls${path}">${clashConfTls}</p>
                <button class="button" onclick='copyClash("clashTls${path}")'><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config" id="clashDisplayNtls${path}">${clashConfNtls}</p>
                <button class="button" onclick='copyClash("clashNtls${path}")'><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

      vlessConfigs += `
<div class="config-section">
    <p><strong>ISP:</strong> ${label}</p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button>
        <button class="button" onclick="toggleConfig(this, 'show vless', 'hide vless')">Show Vless</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vless-item" data-template="${vlessTlsFixed}">${vlessTlsFixed}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config vless-item" data-template="${vlessNtlsFixed}">${vlessNtlsFixed}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

      vmessConfigs += `
<div class="config-section">
    <p><strong>ISP:</strong> ${label}</p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button>
        <button class="button" onclick="toggleConfig(this, 'show vmess', 'hide vmess')">Show VMess</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessTlsObj))}">${vmessTls}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessNtlsObj))}">${vmessNtls}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

      trojanConfigs += `
<div class="config-section">
    <p><strong>ISP:</strong> ${label}</p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button>
        <button class="button" onclick="toggleConfig(this, 'show trojan', 'hide trojan')">Show Trojan</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vless-item" data-template="${trojanTls}">${trojanTls}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

      const uuidGrpc = generateUUIDv4();
      const serviceNameClean = path.replace(/^\//, '');
      const vlessGrpcWildcard = `vless://${uuidGrpc}\u0040${defaultBug}:443?encryption=none&security=tls&sni=${defaultBug}.${hostName}&fp=randomized&type=grpc&serviceName=${serviceNameClean}#${label}-gRPC`.replace(/ /g, '+');

      grpcConfigs += `
<div class="config-section">
    <p><strong>ISP:</strong> ${label} (gRPC Wildcard)</p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="fetchAndDisplayAlert('${path}')">Proxy Status</button>
        <button class="button" onclick="toggleConfig(this, 'show grpc', 'hide grpc')">Show gRPC</button>
        <div class="config-content">
            <div class="config-block">
                <h3>VLESS gRPC (TLS + Wildcard):</h3>
                <p class="config grpc-item" data-host="${hostName}" data-template="${vlessGrpcWildcard}">${vlessGrpcWildcard}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;
    }

    const uuidRotTls = generateUUIDv4();
    const uuidRotNtls = generateUUIDv4();
    const vlessTlsRotate = `vless://${uuidRotTls}\u0040${hostName}:443?encryption=none&security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=%2Frotate#ROTATE+PROXY`;
    const vlessNtlsRotate = `vless://${uuidRotNtls}\u0040${hostName}:80?path=%2Frotate&security=none&encryption=none&host=${hostName}&fp=randomized&type=ws&sni=${hostName}#ROTATE+PROXY`;

    const vmessTlsRotateObj = { v: "2", ps: "ROTATE PROXY-VMESS", add: hostName, port: "443", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: "/rotate", tls: "tls", sni: hostName, fp: "randomized" };
    const vmessNtlsRotateObj = { v: "2", ps: "ROTATE PROXY-VMESS-NTLS", add: hostName, port: "80", id: CONFIG_UUID, aid: "0", scy: "zero", net: "ws", type: "none", host: hostName, path: "/rotate", tls: "", sni: "" };
    const vmessTlsRotate = 'vmess://' + toBase64(JSON.stringify(vmessTlsRotateObj));
    const vmessNtlsRotate = 'vmess://' + toBase64(JSON.stringify(vmessNtlsRotateObj));
    const trojanTlsRotate = `trojan://${CONFIG_UUID}\u0040${hostName}:443?security=tls&sni=${hostName}&fp=randomized&type=ws&host=${hostName}&path=%2Frotate#ROTATE+PROXY-TROJAN`;

    const clashConfTlsRotate = [
      `- name: ROTATE PROXY`,
      `  server: ${hostName}`,
      `  port: 443`,
      `  type: vless`,
      `  uuid: ${uuidRotTls}`,
      `  cipher: auto`,
      `  tls: true`,
      `  udp: true`,
      `  skip-cert-verify: true`,
      `  network: ws`,
      `  servername: ${hostName}`,
      `  ws-opts:`,
      `    path: /rotate`,
      `    headers:`,
      `      Host: ${hostName}`
    ].join('\n');

    const clashConfNtlsRotate = [
      `- name: ROTATE PROXY`,
      `  server: ${hostName}`,
      `  port: 80`,
      `  type: vless`,
      `  uuid: ${uuidRotNtls}`,
      `  cipher: auto`,
      `  tls: false`,
      `  udp: true`,
      `  skip-cert-verify: true`,
      `  network: ws`,
      `  ws-opts:`,
      `    path: /rotate`,
      `    headers:`,
      `      Host: ${hostName}`
    ].join('\n');

    const clashConfigsRotate = `
<div style="display: none;">
   <textarea class="clash-textarea" id="clashTls/rotate">${clashConfTlsRotate}</textarea>
</div>
<div style="display: none;">
   <textarea class="clash-textarea" id="clashNtls/rotate">${clashConfNtlsRotate}</textarea>
</div>
<div class="config-section">
    <p><strong>ISP:</strong> ROTATE PROXY (5min) </p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="toggleConfig(this, 'show clash', 'hide clash')">Show Clash</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config" id="clashDisplayTls/rotate">${clashConfTlsRotate}</p>
                <button class="button" onclick='copyClash("clashTls/rotate")'><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config" id="clashDisplayNtls/rotate">${clashConfNtlsRotate}</p>
                <button class="button" onclick='copyClash("clashNtls/rotate")'><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

    const vlessConfigsRotate = `
<div class="config-section">
    <p><strong>ISP:</strong> ROTATE PROXY (5min) </p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="toggleConfig(this, 'show vless', 'hide vless')">Show Vless</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vless-item" data-template="${vlessTlsRotate}">${vlessTlsRotate}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config vless-item" data-template="${vlessNtlsRotate}">${vlessNtlsRotate}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

    const vmessConfigsRotate = `
<div class="config-section">
    <p><strong>ISP:</strong> ROTATE PROXY (5min) </p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="toggleConfig(this, 'show vmess', 'hide vmess')">Show VMess</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessTlsRotateObj))}">${vmessTlsRotate}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
            <hr />
            <div class="config-block">
                <h3>NTLS:</h3>
                <p class="config vmess-item" data-raw="${escapeHtml(JSON.stringify(vmessNtlsRotateObj))}">${vmessNtlsRotate}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

    const trojanConfigsRotate = `
<div class="config-section">
    <p><strong>ISP:</strong> ROTATE PROXY (5min) </p>
    <hr />
    <div class="config-toggle">
        <button class="button" onclick="toggleConfig(this, 'show trojan', 'hide trojan')">Show Trojan</button>
        <div class="config-content">
            <div class="config-block">
                <h3>TLS:</h3>
                <p class="config vless-item" data-template="${trojanTlsRotate}">${trojanTlsRotate}</p>
                <button class="button" onclick="copyFromPrevP(this)"><i class="fa fa-clipboard"></i>Copy</button>
            </div>
        </div>
    </div>
</div>
<hr class="config-divider" />
`;

    const bugList = listBugs
      .map(
        (bug, index) =>
          `<li><span><span class="domain-number">${index + 1}</span> ${bug}</span> <button class="button" onclick='applyAndCopyBug("${bug}")'><i class="fa fa-clipboard"></i>Copy & Apply</button></li>`
      )
      .join('');

    const htmlConfigs = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>|| VLESS | VMESS | TROJAN | CLASH | GRPC ||</title>
    <style>
        * {
            box-sizing: border-box;
        }
        html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            overflow-x: hidden;
            font-family: 'Poppins', sans-serif;
            background: #0f172a;
            color: #f5f5f5;
            display: flex;
            align-items: center;
            flex-direction: column;
            min-height: 100vh;
        }
        .container {
            max-width: 1200px;
            width: 92%;
            margin: 20px auto;
            background: rgba(0, 0, 0, 0.6);
            border-radius: 15px;
            padding: 20px;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        .overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(15, 15, 15, 0.45);
            z-index: -1;
        }
        .header {
            text-align: center;
            margin-bottom: 20px;
        }
        .header h1 {
            font-size: 24px;
            color: #00a8ff;
            margin: 0;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            word-wrap: break-word;
        }
        .bug-indicator {
            text-align: center;
            margin-bottom: 20px;
            padding: 10px;
            background: rgba(0, 168, 255, 0.15);
            border: 1px solid #00a8ff;
            border-radius: 8px;
            font-size: 13px;
            word-break: break-all;
        }
        .nav-buttons {
            display: flex;
            justify-content: center;
            margin-bottom: 25px;
            gap: 8px;
            flex-wrap: wrap;
        }
        .nav-buttons .button {
            background-color: transparent;
            border: 2px solid #00a8ff;
            color: #00a8ff;
            padding: 8px 12px;
            font-size: 11px;
            border-radius: 5px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .nav-buttons .button:hover {
            background-color: #00a8ff;
            color: #fff;
        }
        .content {
            display: none;
            width: 100%;
        }
        .content.active {
            display: block;
        }
        .config-section {
            background: rgba(255, 255, 255, 0.08);
            padding: 15px;
            border-radius: 12px;
            margin-bottom: 18px;
            width: 100%;
        }
        .config-section h3 {
            margin-top: 0;
            color: #e1b12c;
            font-size: 16px;
        }
        .config-section p {
            color: #f5f5f5;
            font-size: 14px;
            word-wrap: break-word;
        }
        .config-content {
            display: none;
            margin-top: 15px;
            width: 100%;
        }
        .config-content.active {
            display: block;
        }
        .config-block {
            margin-bottom: 15px;
            padding: 12px;
            border-radius: 10px;
            background-color: rgba(0, 0, 0, 0.3);
            width: 100%;
        }
        .config {
            background-color: rgba(0, 0, 0, 0.35);
            padding: 12px;
            border-radius: 5px;
            border: 1px solid #00a8ff;
            color: #f5f5f5;
            word-break: break-all;
            overflow-wrap: anywhere;
            white-space: pre-wrap;
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
            max-width: 100%;
        }
        .button {
            background-color: transparent;
            border: 1.5px solid #00a8ff;
            color: #00a8ff;
            padding: 6px 12px;
            font-size: 11px;
            border-radius: 4px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-right: 6px;
            margin-top: 4px;
        }
        .button i {
            margin-right: 5px;
        }
        .button:hover {
            background-color: #00a8ff;
            color: #fff;
        }
        .config-divider {
            border: none;
            height: 1px;
            background: linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent);
            margin: 20px 0;
        }
        .domain-list {
            color: #f5f5f5;
            font-size: 13px;
            list-style: none;
            padding-left: 0;
        }
        .domain-list li {
            background: rgba(255, 255, 255, 0.08);
            padding: 10px 12px;
            border-radius: 8px;
            margin-bottom: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            word-break: break-all;
        }
        .domain-number {
            font-weight: bold;
            color: #00a8ff;
            margin-right: 8px;
        }
        .footer-checker {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.2);
            text-align: center;
        }
        .status-box {
            display: none;
            margin-top: 20px;
            text-align: left;
            background: rgba(0, 0, 0, 0.75);
            border: 1.5px solid #00a8ff;
            border-radius: 10px;
            padding: 15px;
            max-height: 400px;
            overflow-y: auto;
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
        }
        .status-row {
            display: flex;
            justify-content: space-between;
            padding: 6px 0;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            gap: 8px;
            word-break: break-word;
        }
        .badge-active {
            color: #2ecc71;
            font-weight: bold;
            white-space: nowrap;
        }
        .badge-inactive {
            color: #e74c3c;
            font-weight: bold;
            white-space: nowrap;
        }
        .watermark {
            margin-top: 15px;
            font-size: 0.85rem;
            color: rgba(255, 255, 255, 0.6);
            font-weight: bold;
            text-align: center;
        }
        .watermark a {
            color: #ffa500;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="overlay"></div>
    <div class="container">
        <div class="header">
            <h1>VLESS VMESS TROJAN CLASH GRPC</h1>
        </div>
        <div class="bug-indicator">
            <strong>Active Server/Bug:</strong> <span id="currentBugLabel">${hostName} (Default)</span>
            <button class="button" style="margin-left: 8px;" onclick="resetBug()">Reset Default</button>
        </div>
        
        <div class="nav-buttons">
            <button class="button" onclick="showContent('vless')">List Vless</button>
            <button class="button" onclick="showContent('vmess')">List VMess</button>
            <button class="button" onclick="showContent('trojan')">List Trojan</button>
            <button class="button" onclick="showContent('clash')">List Clash</button>
            <button class="button" onclick="showContent('grpc')">List gRPC</button>
            <button class="button" onclick="showContent('domains')">List BUG or Wildcard</button>
        </div>

        <div id="vless" class="content active">
            ${vlessConfigs}
            ${vlessConfigsRotate}
        </div>
        <div id="vmess" class="content">
            ${vmessConfigs}
            ${vmessConfigsRotate}
        </div>
        <div id="trojan" class="content">
            ${trojanConfigs}
            ${trojanConfigsRotate}
        </div>
        <div id="clash" class="content">
            ${clashConfigs}
            ${clashConfigsRotate}
        </div>
        <div id="grpc" class="content">
            <div style="background: rgba(0, 168, 255, 0.15); border: 1px solid #00a8ff; border-radius: 8px; padding: 12px; margin-bottom: 20px; font-size: 13px; text-align: center;">
                <strong>Info gRPC:</strong> Konfigurasi gRPC di bawah ini otomatis menggunakan mode <strong>Wildcard</strong> (pilih bug di tab <em>List BUG or Wildcard</em> untuk mengganti subdomainnya).
            </div>
            ${grpcConfigs}
        </div>
        <div id="domains" class="content">
            <ul class="domain-list">
                ${bugList}
            </ul>
        </div>

        <div class="footer-checker">
            <button id="btnCheckAll" class="button" style="padding: 10px 20px; font-size: 13px;" onclick="checkAllProxies()">
                <i class="fa fa-server"></i> Check All Status
            </button>
            <div id="allStatusBox" class="status-box"></div>

            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px dashed rgba(255,255,255,0.2);">
                <h3 style="color: #00a8ff; margin-bottom: 10px; font-size: 16px;">Cek Manual Proxy (Maksimal 10 Proxy)</h3>
                <textarea id="manualProxyInput" rows="5" placeholder="Masukkan IP:PORT (1 per baris, maks. 10)&#10;Contoh:&#10;103.150.192.28:443&#10;103.169.206.90:2053" style="width: 100%; max-width: 500px; box-sizing: border-box; background: rgba(0, 0, 0, 0.5); border: 1px solid #00a8ff; border-radius: 8px; color: #f5f5f5; padding: 12px; font-family: 'Courier New', monospace; font-size: 13px; resize: vertical;"></textarea>
                <br />
                <button id="btnCheckManual" class="button" style="margin-top: 10px; padding: 10px 20px; font-size: 13px;" onclick="checkManualProxies()">
                    <i class="fa fa-search"></i> Check Manual Proxy
                </button>
                <div id="manualStatusBox" class="status-box"></div>
            </div>
        </div>
    </div>

    <div style="background: rgba(0, 0, 0, 0.85); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 10px; padding: 15px 25px; margin: 20px auto; max-width: 500px; text-align: center;">
      <div class="watermark" style="margin-top: 0;">Link telegram © <a href="https://t.me" target="_blank">kuncung</a></div>

      <div class="watermark" style="margin-top: 12px;">
        Link CONVERT to Clash
        <a href="https://netq.me" target="_blank" style="display: block; margin-top: 6px; line-height: 1.6;">
          convert to singbox bfr/bfm<br />
          singbox nekoclash<br />
          proxy-openclash<br />
          openclash config
        </a>
      </div>
    </div>
    <br /><br />

    <` + `script>
        const WORKER_HOST = "${hostName}";

        function showToast(msg, bg = '#00a8ff') {
            const alertBox = document.createElement('div');
            alertBox.textContent = msg;
            alertBox.style.position = 'fixed';
            alertBox.style.bottom = '20px';
            alertBox.style.right = '20px';
            alertBox.style.backgroundColor = bg;
            alertBox.style.color = '#fff';
            alertBox.style.padding = '10px 20px';
            alertBox.style.borderRadius = '6px';
            alertBox.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
            alertBox.style.zIndex = '9999';
            alertBox.style.opacity = '0';
            alertBox.style.transition = 'opacity 0.3s ease-in-out';
            document.body.appendChild(alertBox);
            setTimeout(() => { alertBox.style.opacity = '1'; }, 50);
            setTimeout(() => {
                alertBox.style.opacity = '0';
                setTimeout(() => { document.body.removeChild(alertBox); }, 400);
            }, 2500);
        }

        function showContent(contentId) {
            const contents = document.querySelectorAll('.content');
            contents.forEach(content => content.classList.remove('active'));
            document.getElementById(contentId).classList.add('active');
        }

        function copyFromPrevP(button) {
            const text = button.previousElementSibling.textContent.trim();
            navigator.clipboard.writeText(text).then(() => {
                showToast("Config copied to clipboard!");
            });
        }

        function copyClash(elementId) {
            const text = document.getElementById(elementId).value;
            navigator.clipboard.writeText(text).then(() => {
                showToast("Clash config copied to clipboard!");
            });
        }

        function applyAndCopyBug(bugDomain) {
            const cleanBug = bugDomain.trim();

            navigator.clipboard.writeText(cleanBug).then(() => {
                showToast("Bug '" + cleanBug + "' disalin & diterapkan ke semua config!");
            });

            document.getElementById('currentBugLabel').textContent = cleanBug;

            document.querySelectorAll('.vless-item').forEach(el => {
                const original = el.getAttribute('data-template');
                let updated = original.replace('@' + WORKER_HOST + ':', '@' + cleanBug + ':');
                updated = updated.replace('sni=' + WORKER_HOST, 'sni=' + cleanBug);
                el.textContent = updated;
            });

            document.querySelectorAll('.vmess-item').forEach(el => {
                const obj = JSON.parse(el.getAttribute('data-raw'));
                obj.add = cleanBug;
                if (obj.tls === 'tls') obj.sni = cleanBug;
                el.textContent = 'vmess://' + btoa(JSON.stringify(obj));
            });

            document.querySelectorAll('.grpc-item').forEach(el => {
                const original = el.getAttribute('data-template');
                const workerHost = el.getAttribute('data-host');
                let updated = original.replace(/@[^:]+:/, '@' + cleanBug + ':');
                updated = updated.replace(/sni=[^&]+/, 'sni=' + cleanBug + '.' + workerHost);
                el.textContent = updated;
            });

            document.querySelectorAll('.clash-textarea').forEach(ta => {
                if (!ta.getAttribute('data-original')) {
                    ta.setAttribute('data-original', ta.value);
                }
                let updated = ta.getAttribute('data-original');
                updated = updated.replace('server: ' + WORKER_HOST, 'server: ' + cleanBug);
                updated = updated.replace('servername: ' + WORKER_HOST, 'servername: ' + cleanBug);
                ta.value = updated;

                const displayId = ta.id.replace('clashTls', 'clashDisplayTls').replace('clashNtls', 'clashDisplayNtls');
                const displayEl = document.getElementById(displayId);
                if (displayEl) displayEl.textContent = updated;
            });
        }

        function resetBug() {
            applyAndCopyBug(WORKER_HOST);
            document.getElementById('currentBugLabel').textContent = WORKER_HOST + " (Default)";
            showToast("Konfigurasi dikembalikan ke default!");
        }

        function fetchAndDisplayAlert(path) {
            showToast("Checking " + path + "...", "#f39c12");
            fetch(path).then(response => {
                if (!response.ok) throw new Error('HTTP error! Status: ' + response.status);
                return response.json();
            }).then(data => {
                const proxyStatus = data.proxyStatus || "Unknown";
                const delay = data.delay ? ' (' + data.delay + ')' : '';
                const bg = proxyStatus === 'ACTIVE' ? '#27ae60' : '#c0392b';
                showToast(path + ' -> ' + proxyStatus + delay, bg);
            }).catch(() => {
                showToast("Failed to check status.", "#c0392b");
            });
        }

        function checkAllProxies() {
            const btn = document.getElementById('btnCheckAll');
            const box = document.getElementById('allStatusBox');
            btn.disabled = true;
            btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Checking All Proxies...';
            box.style.display = 'block';
            box.innerHTML = 'Sedang mengecek seluruh 30 server proxy, mohon tunggu sekitar 4 detik...';

            fetch('/allstatus')
                .then(res => {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.json();
                })
                .then(data => {
                    let html = '';
                    let activeCount = 0;
                    const entries = Object.entries(data);

                    entries.forEach(([path, info]) => {
                        const isActive = info.proxyStatus === 'ACTIVE';
                        if (isActive) activeCount++;
                        const badgeClass = isActive ? 'badge-active' : 'badge-inactive';
                        const delayText = info.delay ? info.delay : 'Timeout';
                        html += '<div class="status-row">' +
                            '<span><strong>[' + path + ']</strong> ' + info.isp + ' (' + info.ip + ':' + info.port + ')</span>' +
                            '<span class="' + badgeClass + '">' + info.proxyStatus + ' - ' + delayText + '</span>' +
                            '</div>';
                    });

                    const summary = '<div style="margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #00a8ff; color: #00a8ff; font-weight: bold;">' +
                        'Total Proxy: ' + entries.length + ' | Active: ' + activeCount + ' | Inactive: ' + (entries.length - activeCount) +
                        '</div>';

                    box.innerHTML = summary + html;
                })
                .catch(err => {
                    box.innerHTML = '<div style="color: #e74c3c;">Gagal memuat status: ' + err.message + '</div>';
                })
                .finally(() => {
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa fa-server"></i> Check All Status';
                });
        }

        function checkManualProxies() {
            const input = document.getElementById('manualProxyInput').value.trim();
            const btn = document.getElementById('btnCheckManual');
            const box = document.getElementById('manualStatusBox');

            if (!input) {
                showToast("Masukkan minimal 1 IP:PORT!", "#c0392b");
                return;
            }

            const lines = input.split('\\n').map(l => l.trim()).filter(l => l !== '');
            if (lines.length > 10) {
                showToast("Maksimal 10 proxy sekaligus!", "#c0392b");
                return;
            }

            const parsedProxies = [];
            for (const line of lines) {
                const parts = line.split(':');
                if (parts.length !== 2 || !parts[0] || isNaN(Number(parts[1]))) {
                    showToast("Format salah pada: " + line + " (Gunakan IP:PORT)", "#c0392b");
                    return;
                }
                parsedProxies.push({ ip: parts[0].trim(), port: Number(parts[1].trim()) });
            }

            btn.disabled = true;
            btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Checking...';
            box.style.display = 'block';
            box.innerHTML = 'Sedang mengecek ' + parsedProxies.length + ' proxy manual...';

            fetch('/checkcustom', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ proxies: parsedProxies })
            })
            .then(res => {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(data => {
                let html = '';
                let activeCount = 0;

                data.forEach((info, index) => {
                    const isActive = info.proxyStatus === 'ACTIVE';
                    if (isActive) activeCount++;
                    const badgeClass = isActive ? 'badge-active' : 'badge-inactive';
                    const statusText = isActive ? 'AKTIF' : 'PROXY MATI';
                    const delayText = info.delay ? ' (' + info.delay + ')' : '';

                    html += '<div class="status-row">' +
                        '<span><strong>#' + (index + 1) + '</strong> ' + info.ip + ':' + info.port + '</span>' +
                        '<span class="' + badgeClass + '">' + statusText + delayText + '</span>' +
                        '</div>';
                });

                const summary = '<div style="margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #00a8ff; color: #00a8ff; font-weight: bold;">' +
                    'Dicek: ' + data.length + ' | Aktif: ' + activeCount + ' | Mati: ' + (data.length - activeCount) +
                    '</div>';

                box.innerHTML = summary + html;
            })
            .catch(err => {
                box.innerHTML = '<div style="color: #e74c3c;">Gagal mengecek proxy: ' + err.message + '</div>';
            })
            .finally(() => {
                btn.disabled = false;
                btn.innerHTML = '<i class="fa fa-search"></i> Check Manual Proxy';
            });
        }

        function toggleConfig(button, show, hide) {
            const configContent = button.nextElementSibling;
            if (configContent.classList.contains('active')) {
                configContent.classList.remove('active');
                button.textContent = show;
            } else {
                configContent.classList.add('active');
                button.textContent = hide;
            }
        }
    </` + `script>
</body>
</html>`;

    return htmlConfigs;
  } catch (error) {
    return `<!DOCTYPE html><html><body><h1>Error</h1><pre>${escapeHtml(
      String(error && error.stack ? error.stack : error)
    )}</pre></body></html>`;
  }
}

function generateUUIDv4() {
  const randomValues = crypto.getRandomValues(new Uint8Array(16));
  randomValues[6] = (randomValues[6] & 0x0f) | 0x40;
  randomValues[8] = (randomValues[8] & 0x3f) | 0x80;
  return [
    randomValues[0].toString(16).padStart(2, '0'),
    randomValues[1].toString(16).padStart(2, '0'),
    randomValues[2].toString(16).padStart(2, '0'),
    randomValues[3].toString(16).padStart(2, '0'),
    randomValues[4].toString(16).padStart(2, '0'),
    randomValues[5].toString(16).padStart(2, '0'),
    randomValues[6].toString(16).padStart(2, '0'),
    randomValues[7].toString(16).padStart(2, '0'),
    randomValues[8].toString(16).padStart(2, '0'),
    randomValues[9].toString(16).padStart(2, '0'),
    randomValues[10].toString(16).padStart(2, '0'),
    randomValues[11].toString(16).padStart(2, '0'),
    randomValues[12].toString(16).padStart(2, '0'),
    randomValues[13].toString(16).padStart(2, '0'),
    randomValues[14].toString(16).padStart(2, '0'),
    randomValues[15].toString(16).padStart(2, '0'),
  ].join('').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

/* ---------- VMESS & TROJAN PARSER HELPERS ---------- */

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


/* ---------- MULTI-PROTOCOL WEBSOCKET (VLESS + VMESS + TROJAN) ---------- */

async function vlessOverWSHandler(request, proxyIP, proxyPort) {
  try {
    const webSocketPair = new WebSocketPair();
    const [client, webSocket] = Object.values(webSocketPair);

    webSocket.accept();

    let address = '';
    let portWithRandomLog = '';
    const log = (info, event) => {
      console.log(`[${address}:${portWithRandomLog}] ${info}`, event || '');
    };
    const earlyDataHeader = request.headers.get('sec-websocket-protocol') || '';

    const readableWebSocketStream = makeReadableWebSocketStream(webSocket, earlyDataHeader, log);

    let remoteSocketWapper = { value: null };
    let udpStreamWrite = null;
    let isDns = false;

    readableWebSocketStream
      .pipeTo(
        new WritableStream({
          async write(chunk, controller) {
            if (isDns && udpStreamWrite) return udpStreamWrite(chunk);
            if (remoteSocketWapper.value) {
              const writer = remoteSocketWapper.value.writable.getWriter();
              await writer.write(chunk);
              writer.releaseLock();
              return;
            }

            const rawBuffer = chunk instanceof ArrayBuffer
              ? chunk
              : chunk.buffer.slice(chunk.byteOffset, chunk.byteOffset + chunk.byteLength);
            const buf = new Uint8Array(rawBuffer);

            let parsed = null;

            // 1. Cek VLESS
            if (buf.byteLength >= 24 && buf[0] === 0x00) {
              const vlessRes = processVlessHeader(rawBuffer);
              if (!vlessRes.hasError) {
                parsed = {
                  hasError: false,
                  addressRemote: vlessRes.addressRemote,
                  portRemote: vlessRes.portRemote,
                  rawClientData: rawBuffer.slice(vlessRes.rawDataIndex),
                  responseHeader: new Uint8Array([vlessRes.vlessVersion[0], 0]),
                  isUDP: vlessRes.isUDP,
                };
              }
            }

            // 2. Cek Trojan
            if (!parsed && buf.byteLength >= 62 && buf[56] === 0x0d && buf[57] === 0x0a) {
              parsed = parseTrojanHeader(buf);
            }

            // 3. Cek VMess
            if (!parsed) {
              parsed = await tryParseVMess(buf);
            }

            if (!parsed || parsed.hasError) {
              throw new Error(parsed ? parsed.message : 'Unsupported protocol');
            }

            address = parsed.addressRemote;
            portWithRandomLog = `${parsed.portRemote}--${Math.random()} ${parsed.isUDP ? 'udp ' : 'tcp '}`;

            if (parsed.isUDP) {
              if (parsed.portRemote === 53) {
                isDns = true;
              } else {
                throw new Error('UDP proxy only enable for DNS which is port 53');
              }
            }

            if (isDns) {
              const { write } = await handleUDPOutBound(webSocket, parsed.responseHeader, log);
              udpStreamWrite = write;
              udpStreamWrite(parsed.rawClientData);
              return;
            }

            handleTCPOutBound(
              remoteSocketWapper,
              parsed.addressRemote,
              parsed.portRemote,
              parsed.rawClientData,
              webSocket,
              parsed.responseHeader,
              log,
              proxyIP,
              proxyPort
            );
          },
          close() { log(`readableWebSocketStream is close`); },
          abort(reason) { log(`readableWebSocketStream is abort`, JSON.stringify(reason)); },
        })
      )
      .catch((err) => {
        log('readableWebSocketStream pipeTo error', err);
        safeCloseWebSocket(webSocket);
      });

    return new Response(null, { status: 101, webSocket: client });
  } catch (err) {
    return new Response('WebSocket error: ' + String(err), { status: 500 });
  }
}

async function handleTCPOutBound(
  remoteSocket, addressRemote, portRemote,
  rawClientData, webSocket, responseHeader, log,
  proxyIP, proxyPort
) {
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
      const targetAddress = proxyIP || addressRemote;
      const targetPort = proxyPort || portRemote;
      const tcpSocket = await connectAndWrite(targetAddress, targetPort);
      tcpSocket.closed
        .catch((error) => { console.log('retry tcpSocket closed error', error); })
        .finally(() => { safeCloseWebSocket(webSocket); });
      remoteSocketToWS(tcpSocket, webSocket, responseHeader, null, log).catch((err) => {
        log('retry remoteSocketToWS error', err);
        safeCloseWebSocket(webSocket);
      });
    } catch (err) {
      log('retry connect error', err);
      safeCloseWebSocket(webSocket);
    }
  }

  try {
    const tcpSocket = await connectAndWrite(addressRemote, portRemote);
    remoteSocketToWS(tcpSocket, webSocket, responseHeader, retry, log).catch((err) => {
      log('remoteSocketToWS error', err);
      safeCloseWebSocket(webSocket);
    });
  } catch (err) {
    log('initial connect error', err);
    await retry();
  }
}



function makeReadableWebSocketStream(webSocketServer, earlyDataHeader, log) {
  let readableStreamCancel = false;
  const stream = new ReadableStream({
    start(controller) {
      webSocketServer.addEventListener('message', (event) => {
        if (readableStreamCancel) return;
        controller.enqueue(event.data);
      });
      webSocketServer.addEventListener('close', () => {
        safeCloseWebSocket(webSocketServer);
        if (readableStreamCancel) return;
        try { controller.close(); } catch (_) {}
      });
      webSocketServer.addEventListener('error', (err) => {
        log('webSocketServer has error');
        try { controller.error(err); } catch (_) {}
      });
      const { earlyData, error } = base64ToArrayBuffer(earlyDataHeader);
      if (error) {
        try { controller.error(error); } catch (_) {}
      } else if (earlyData) {
        controller.enqueue(earlyData);
      }
    },
    pull(controller) {},
    cancel(reason) {
      if (readableStreamCancel) return;
      log(`ReadableStream was canceled, due to ${reason}`);
      readableStreamCancel = true;
      safeCloseWebSocket(webSocketServer);
    },
  });
  return stream;
}

function processVlessHeader(vlessBuffer) {
  if (vlessBuffer.byteLength < 24) {
    return { hasError: true, message: 'invalid data' };
  }
  const version = new Uint8Array(vlessBuffer.slice(0, 1));
  let isValidUser = true;
  let isUDP = false;
  if (!isValidUser) return { hasError: true, message: 'invalid user' };

  const optLength = new Uint8Array(vlessBuffer.slice(17, 18)).at(0);

  const command = new Uint8Array(vlessBuffer.slice(18 + optLength, 18 + optLength + 1)).at(0);
  if (command === 1) {
    // tcp
  } else if (command === 2) {
    isUDP = true;
  } else {
    return {
      hasError: true,
      message: `command ${command} is not support, command 01-tcp,02-udp,03-mux`,
    };
  }
  const portIndex = 18 + optLength + 1;
  const portBuffer = vlessBuffer.slice(portIndex, portIndex + 2);
  const portRemote = new DataView(portBuffer).getUint16(0);

  let addressIndex = portIndex + 2;
  const addressBuffer = new Uint8Array(vlessBuffer.slice(addressIndex, addressIndex + 1));

  const addressType = addressBuffer.at(0);
  let addressLength = 0;
  let addressValueIndex = addressIndex + 1;
  let addressValue = '';
  switch (addressType) {
    case 1:
      addressLength = 4;
      addressValue = new Uint8Array(
        vlessBuffer.slice(addressValueIndex, addressValueIndex + addressLength)
      ).join('.');
      break;
    case 2:
      addressLength = new Uint8Array(
        vlessBuffer.slice(addressValueIndex, addressValueIndex + 1)
      ).at(0);
      addressValueIndex += 1;
      addressValue = new TextDecoder().decode(
        vlessBuffer.slice(addressValueIndex, addressValueIndex + addressLength)
      );
      break;
    case 3:
      addressLength = 16;
      const dataView = new DataView(
        vlessBuffer.slice(addressValueIndex, addressValueIndex + addressLength)
      );
      const ipv6 = new Array();
      for (let i = 0; i < 8; i++) {
        ipv6.push(dataView.getUint16(i * 2).toString(16));
      }
      addressValue = ipv6.join(':');
      break;
    default:
      return { hasError: true, message: `invild  addressType is ${addressType}` };
  }
  if (!addressValue) {
    return {
      hasError: true,
      message: `addressValue is empty, addressType is ${addressType}`,
    };
  }

  return {
    hasError: false,
    addressRemote: addressValue,
    addressType,
    portRemote,
    rawDataIndex: addressValueIndex + addressLength,
    vlessVersion: version,
    isUDP,
  };
}

async function remoteSocketToWS(remoteSocket, webSocket, responseHeader, retry, log) {
  let hasIncomingData = false;
  let hdr = responseHeader;

  await remoteSocket.readable
    .pipeTo(
      new WritableStream({
        start() {},
        async write(chunk, controller) {
          hasIncomingData = true;
          if (webSocket.readyState !== WS_READY_STATE_OPEN) {
            controller.error('webSocket.readyState is not open, maybe close');
            return;
          }
          if (hdr) {
            webSocket.send(await new Blob([hdr, chunk]).arrayBuffer());
            hdr = null;
          } else {
            webSocket.send(chunk);
          }
        },
        close() {
          log(`remoteConnection!.readable is close with hasIncomingData is ${hasIncomingData}`);
        },
        abort(reason) {
          console.error(`remoteConnection!.readable abort`, reason);
        },
      })
    )
    .catch((error) => {
      console.error(`remoteSocketToWS has exception `, error.stack || error);
      safeCloseWebSocket(webSocket);
    });

  if (hasIncomingData === false && retry) {
    log(`retry`);
    try { retry(); } catch (e) { log('retry invoke error', e); }
  }
}

function base64ToArrayBuffer(base64Str) {
  if (!base64Str) return { error: null };
  try {
    base64Str = base64Str.replace(/-/g, '+').replace(/_/g, '/');
    const decode = atob(base64Str);
    const arryBuffer = Uint8Array.from(decode, (c) => c.charCodeAt(0));
    return { earlyData: arryBuffer.buffer, error: null };
  } catch (error) {
    return { error };
  }
}

const WS_READY_STATE_OPEN = 1;
const WS_READY_STATE_CLOSING = 2;

function safeCloseWebSocket(socket) {
  try {
    if (
      socket.readyState === WS_READY_STATE_OPEN ||
      socket.readyState === WS_READY_STATE_CLOSING
    ) {
      socket.close();
    }
  } catch (error) {
    console.error('safeCloseWebSocket error', error);
  }
}

async function handleUDPOutBound(webSocket, responseHeader, log) {
  let isHeaderSent = false;
  const transformStream = new TransformStream({
    start(controller) {},
    transform(chunk, controller) {
      for (let index = 0; index < chunk.byteLength; ) {
        const lengthBuffer = chunk.slice(index, index + 2);
        const udpPakcetLength = new DataView(lengthBuffer).getUint16(0);
        const udpData = new Uint8Array(
          chunk.slice(index + 2, index + 2 + udpPakcetLength)
        );
        index = index + 2 + udpPakcetLength;
        controller.enqueue(udpData);
      }
    },
    flush(controller) {},
  });

  transformStream.readable
    .pipeTo(
      new WritableStream({
        async write(chunk) {
          try {
            const dnsUrl = 'https://' + '1.1.1.1' + '/dns-query';
            const resp = await fetch(dnsUrl, {
              method: 'POST',
              headers: {
                'content-type': 'application/dns-message',
              },
              body: chunk,
            });
            const dnsQueryResult = await resp.arrayBuffer();
            const udpSize = dnsQueryResult.byteLength;
            const udpSizeBuffer = new Uint8Array([(udpSize >> 8) & 0xff, udpSize & 0xff]);

            if (webSocket.readyState === WS_READY_STATE_OPEN) {
              log(`doh success and dns message length is ${udpSize}`);
              if (isHeaderSent || !responseHeader) {
                webSocket.send(await new Blob([udpSizeBuffer, dnsQueryResult]).arrayBuffer());
              } else {
                webSocket.send(
                  await new Blob([responseHeader, udpSizeBuffer, dnsQueryResult]).arrayBuffer()
                );
                isHeaderSent = true;
              }
            }
          } catch (err) {
            log('dns udp error', err);
          }
        },
      })
    )
    .catch((error) => {
      log('dns udp has error' + error);
    });

  const writer = transformStream.writable.getWriter();

  return {
    write(chunk) {
      writer.write(chunk).catch((e) => log('udp write error', e));
    },
  };
}

/* ---------- VLESS OVER gRPC (HTTP/2) ---------- */

async function vlessOverGRPCHandler(request) {
  try {
    if (!request.body) {
      return new Response('Missing gRPC request body', { status: 400 });
    }

    const log = (info, event) => {
      console.log(`[gRPC] ${info}`, event || '');
    };

    const { readable, writable } = new TransformStream();
    const grpcWriter = writable.getWriter();

    let remoteSocketWrapper = { value: null };
    let udpStreamWrite = null;
    let isDns = false;
    let grpcBuffer = new Uint8Array(0);
    let vlessResponseHeader = null;

    const sendGrpcFrame = async (payloadBytes) => {
      const varintLen = encodeVarint(payloadBytes.byteLength);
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

          const merged = new Uint8Array(grpcBuffer.length + value.length);
          merged.set(grpcBuffer);
          merged.set(value, grpcBuffer.length);
          grpcBuffer = merged;

          while (grpcBuffer.length >= 5) {
            const msgLen = new DataView(
              grpcBuffer.buffer,
              grpcBuffer.byteOffset + 1,
              4
            ).getUint32(0, false);

            if (grpcBuffer.length < 5 + msgLen) break;

            const protoFrame = grpcBuffer.slice(5, 5 + msgLen);
            grpcBuffer = grpcBuffer.slice(5 + msgLen);

            const rawChunk = decodeProtobufPayload(protoFrame);
            if (!rawChunk || rawChunk.byteLength === 0) continue;

            if (isDns && udpStreamWrite) {
              udpStreamWrite(rawChunk);
              continue;
            }

            if (remoteSocketWrapper.value) {
              const writer = remoteSocketWrapper.value.writable.getWriter();
              await writer.write(rawChunk);
              writer.releaseLock();
              continue;
            }

            const ab = rawChunk.buffer.slice(rawChunk.byteOffset, rawChunk.byteOffset + rawChunk.byteLength);
            const {
              hasError,
              message,
              portRemote = 443,
              addressRemote = '',
              rawDataIndex,
              vlessVersion = new Uint8Array([0, 0]),
              isUDP,
            } = processVlessHeader(ab);

            if (hasError) throw new Error(message);

            if (isUDP) {
              if (portRemote === 53) {
                isDns = true;
              } else {
                throw new Error('UDP proxy only enable for DNS port 53');
              }
            }

            vlessResponseHeader = new Uint8Array([vlessVersion.at(0), 0]);
            const rawClientData = rawChunk.slice(rawDataIndex);

            if (isDns) {
              const pseudoWS = {
                readyState: WS_READY_STATE_OPEN,
                send: async (data) => {
                  const buf = data instanceof ArrayBuffer ? new Uint8Array(data) : new Uint8Array(data.buffer || data);
                  await sendGrpcFrame(buf);
                },
              };
              const { write } = await handleUDPOutBound(pseudoWS, vlessResponseHeader, log);
              udpStreamWrite = write;
              udpStreamWrite(rawClientData);
              continue;
            }

            await handleTCPOutBoundGRPC(
              remoteSocketWrapper,
              addressRemote,
              portRemote,
              rawClientData,
              vlessResponseHeader,
              sendGrpcFrame,
              grpcWriter,
              log
            );
          }
        }
      } catch (err) {
        log('gRPC stream error', err);
      } finally {
        try {
          await grpcWriter.close();
        } catch (_) {}
      }
    })();

    return new Response(readable, {
      status: 200,
      headers: {
        'Content-Type': 'application/grpc',
        'grpc-status': '0',
      },
    });
  } catch (err) {
    return new Response('gRPC handler error: ' + String(err), { status: 500 });
  }
}

async function handleTCPOutBoundGRPC(
  remoteSocket,
  addressRemote,
  portRemote,
  rawClientData,
  vlessResponseHeader,
  sendGrpcFrame,
  grpcWriter,
  log
) {
  async function connectAndWrite(address, port) {
    const tcpSocket = connect({ hostname: address, port });
    remoteSocket.value = tcpSocket;
    log(`gRPC connected to ${address}:${port}`);
    const writer = tcpSocket.writable.getWriter();
    await writer.write(rawClientData);
    writer.releaseLock();
    return tcpSocket;
  }

  async function pipeRemoteToGrpc(tcpSocket, allowRetry) {
    let hasIncomingData = false;
    let headerToSend = vlessResponseHeader;

    await tcpSocket.readable
      .pipeTo(
        new WritableStream({
          async write(chunk) {
            hasIncomingData = true;
            const dataBytes = chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk);
            if (headerToSend) {
              const combined = new Uint8Array(headerToSend.length + dataBytes.length);
              combined.set(headerToSend);
              combined.set(dataBytes, headerToSend.length);
              headerToSend = null;
              await sendGrpcFrame(combined);
            } else {
              await sendGrpcFrame(dataBytes);
            }
          },
          close() {
            try { grpcWriter.close(); } catch (_) {}
          },
          abort() {
            try { grpcWriter.close(); } catch (_) {}
          },
        })
      )
      .catch((err) => {
        log('pipeRemoteToGrpc error', err);
      });

    if (!hasIncomingData && allowRetry) {
      const targetAddress = proxyIP || addressRemote;
      const targetPort = proxyPort || portRemote;
      const retrySocket = await connectAndWrite(targetAddress, targetPort);
      await pipeRemoteToGrpc(retrySocket, false);
    }
  }

  try {
    const tcpSocket = await connectAndWrite(addressRemote, portRemote);
    pipeRemoteToGrpc(tcpSocket, true);
  } catch (err) {
    log('gRPC initial connect error', err);
    try {
      const targetAddress = proxyIP || addressRemote;
      const targetPort = proxyPort || portRemote;
      const retrySocket = await connectAndWrite(targetAddress, targetPort);
      await pipeRemoteToGrpc(retrySocket, false);
    } catch (_) {
      try { await grpcWriter.close(); } catch (__) {}
    }
  }
}

function encodeVarint(value) {
  const bytes = new Array();
  while (value > 0x7f) {
    bytes.push((value & 0x7f) | 0x80);
    value >>>= 7;
  }
  bytes.push(value & 0x7f);
  return new Uint8Array(bytes);
}

function decodeProtobufPayload(protoBytes) {
  if (!protoBytes || protoBytes.length < 2) return null;
  if (protoBytes.at(0) !== 0x0a) return protoBytes;
  let offset = 1;
  let length = 0;
  let shift = 0;
  while (offset < protoBytes.length) {
    const b = protoBytes.at(offset++);
    length |= (b & 0x7f) << shift;
    if ((b & 0x80) === 0) break;
    shift += 7;
  }
  return protoBytes.slice(offset, offset + length);
}
