/**
 * Gera a imagem de prévia do link da página Clube Tangará (1200x630),
 * a que aparece no WhatsApp, Facebook e LinkedIn ao compartilhar
 * sindibes.com.br/associados/clube-tangara.
 *
 * Foto da piscina do clube de fundo, mensagem no quadrado central (o WhatsApp
 * às vezes mostra só o recorte quadrado do meio), preço do Plano Familiar e
 * chamada para responder.
 *
 * Uso: node material/gerar-og-tangara.js
 * Saída: public/images/og/clube-tangara.jpg
 */
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const sharp = require('sharp')

const RAIZ = path.join(__dirname, '..')
const b64 = (arq) => `data:image/jpeg;base64,${fs.readFileSync(path.join(RAIZ, 'public', arq)).toString('base64')}`

const ICONE_SOL = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/></svg>`
const ICONE_WHATS = `<svg viewBox="0 0 32 32" width="36" height="36" fill="#fff"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26 16 26zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>`
const CHECK = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#FFE27A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`

const HTML = `<!doctype html><html><head><meta charset="utf-8"><style>
* { margin:0; padding:0; box-sizing:border-box; }
body { width:1200px; height:630px; overflow:hidden; font-family:"Segoe UI",system-ui,sans-serif; }
.tela { position:relative; width:1200px; height:630px; overflow:hidden; }
.foto { position:absolute; inset:0; background:url('${b64('videos/tangara/hero.jpg')}') center 62%/cover; filter:saturate(1.15); }
/* Laterais com a foto viva; centro escurecido para a mensagem */
.veu { position:absolute; inset:0; background:
  linear-gradient(90deg, rgba(14,40,60,.15) 0%, rgba(14,40,60,.78) 26%, rgba(14,40,60,.9) 50%, rgba(14,40,60,.78) 74%, rgba(14,40,60,.15) 100%); }
.brilho { position:absolute; inset:0; background:radial-gradient(ellipse 40% 60% at 50% 0%, rgba(46,158,141,.55), transparent 70%); }
.faixa { position:absolute; left:0; right:0; top:0; height:12px; background:linear-gradient(90deg,#2E9E8D,#FFC94D 50%,#6E5A97); z-index:3; }
.marca { position:absolute; left:34px; top:40px; z-index:3; background:#fff; border-radius:14px; padding:8px 14px; box-shadow:0 10px 26px rgba(0,0,0,.35); }
.marca img { height:44px; display:block; }
.centro { position:absolute; left:285px; width:630px; top:0; height:630px; z-index:2; display:flex; flex-direction:column;
  align-items:center; justify-content:center; text-align:center; color:#fff; padding:0 22px; }
.selo { display:inline-flex; align-items:center; gap:10px; background:#6E5A97; color:#fff; font-size:19px; font-weight:800;
  letter-spacing:.1em; text-transform:uppercase; border-radius:40px; padding:8px 20px 8px 10px; box-shadow:0 10px 30px rgba(110,90,151,.6); }
.selo i { width:36px; height:36px; border-radius:50%; background:#FFC94D; display:flex; align-items:center; justify-content:center; }
h1 { margin-top:18px; font-size:60px; line-height:1; font-weight:900; letter-spacing:-1.5px; text-shadow:0 6px 24px rgba(0,0,0,.55); }
h1 em { font-style:normal; color:#FFE27A; }
.preco { margin-top:18px; display:flex; align-items:center; gap:16px; background:#fff; color:#1B2444; border-radius:20px; padding:12px 22px; box-shadow:0 14px 34px rgba(0,0,0,.4); }
.preco .rot { text-align:left; font-size:15px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; color:#6E5A97; line-height:1.2; }
.preco .rot span { display:block; font-size:14px; letter-spacing:0; text-transform:none; color:#5c6680; font-weight:600; margin-top:3px; }
.preco .v { font-size:56px; font-weight:900; color:#2E9E8D; line-height:1; white-space:nowrap; }
.preco .v small { font-size:22px; color:#1B2444; vertical-align:top; margin-right:2px; }
.preco .v sub { font-size:18px; color:#5c6680; font-weight:700; vertical-align:baseline; }
.itens { margin-top:16px; display:flex; gap:18px; font-size:19px; font-weight:700; }
.itens b { display:inline-flex; align-items:center; gap:6px; font-weight:700; text-shadow:0 2px 8px rgba(0,0,0,.5); }
.cta { margin-top:20px; display:flex; align-items:center; gap:12px; background:#25D366; color:#fff; border-radius:18px;
  padding:13px 26px 13px 16px; box-shadow:0 16px 36px rgba(0,0,0,.45), 0 0 0 6px rgba(37,211,102,.28); text-align:left; }
.cta .t1 { font-size:27px; font-weight:800; line-height:1.05; }
.cta .t2 { font-size:17px; font-weight:600; margin-top:3px; }
.tag { position:absolute; right:32px; bottom:34px; z-index:3; text-align:right; color:#fff; text-shadow:0 2px 10px rgba(0,0,0,.6); }
.tag b { display:block; font-size:26px; font-weight:900; }
.tag span { display:inline-block; margin-top:6px; font-size:15px; font-weight:800; background:#FFC94D; color:#1B2444; border-radius:20px; padding:5px 13px; text-shadow:none; }
</style></head><body>
<div class="tela">
  <div class="foto"></div><div class="veu"></div><div class="brilho"></div><div class="faixa"></div>
  <div class="marca"><img src="${b64('images/logo.jpg')}"></div>
  <div class="centro">
    <div class="selo"><i>${ICONE_SOL}</i>Exclusivo para associados</div>
    <h1>Verão no <em>Tangará</em><br>Park Club</h1>
    <div class="preco">
      <div class="rot">Plano Familiar<span>filhos até 18 anos inclusos</span></div>
      <div class="v"><small>R$</small>103,90<sub>/mês</sub></div>
    </div>
    <div class="itens"><b>${CHECK}Piscinas</b><b>${CHECK}Toboáguas</b><b>${CHECK}Lazer completo</b></div>
    <div class="cta">${ICONE_WHATS}<div><div class="t1">Responda esta mensagem</div><div class="t2">e garanta o plano da sua família</div></div></div>
  </div>
  <div class="tag"><b>Uberlândia</b><span>Associados e colaboradores</span></div>
</div></body></html>`

async function main() {
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'og-tangara-'))
  const h = path.join(tmp, 'og.html')
  const png = path.join(tmp, 'og.png')
  fs.writeFileSync(h, HTML, 'utf8')
  execFileSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=1200,630', '--screenshot=' + png, 'file:///' + h.replace(/\\/g, '/'),
  ], { stdio: 'ignore' })
  const saida = path.join(RAIZ, 'public/images/og/clube-tangara.jpg')
  const info = await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(saida)
  fs.rmSync(tmp, { recursive: true, force: true })
  console.log(`clube-tangara.jpg: ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB`)
}
main()
