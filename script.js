/* ================= Dados ================= */
var SCROLLBARS = [
  {name:"Degradê Roxo e Azul", cat:"Degradê", tags:"degrade roxo azul violeta", desc:"A queridinha: degradê vertical moderno.", width:10, thumb:"linear-gradient(180deg,#7c3aed,#06b6d4)", solid:"#7c3aed", track:"#eceef8", radius:99},
  {name:"Fina Elegante", cat:"Fina", tags:"fina discreta roxa minimalista", desc:"Barrinha fina, quase invisível, bem chique.", width:6, thumb:"#8b5cf6", solid:"#8b5cf6", track:"transparent", radius:99},
  {name:"Neon Ciano", cat:"Neon", tags:"neon ciano escuro gamer", desc:"Brilha em sites de fundo escuro.", width:10, thumb:"#22d3ee", solid:"#22d3ee", track:"#0f172a", radius:99},
  {name:"Rosa Chiclete", cat:"Degradê", tags:"degrade rosa laranja sunset", desc:"Degradê rosa para laranja, bem alegre.", width:11, thumb:"linear-gradient(180deg,#ec4899,#f59e0b)", solid:"#ec4899", track:"#fdf2f8", radius:99},
  {name:"Verde Menta", cat:"Fina", tags:"fina verde menta saude", desc:"Suave, ótima para clínica e bem-estar.", width:8, thumb:"#10b981", solid:"#10b981", track:"#ecfdf5", radius:99},
  {name:"Dourada Luxo", cat:"Degradê", tags:"degrade dourado ouro luxo preto barbearia", desc:"Ouro sobre fundo escuro, cara de premium.", width:11, thumb:"linear-gradient(180deg,#f6d365,#b8860b)", solid:"#d4af37", track:"#1a1a1a", radius:99},
  {name:"Invisível no Repouso", cat:"Fina", tags:"fina invisivel hover discreta aparece", desc:"Some e só aparece quando passa o mouse.", width:8, thumb:"#9ca3af", solid:"#9ca3af", track:"transparent", radius:99, hoverOnly:true},
  {name:"Quadrada Retrô", cat:"Retrô", tags:"quadrada retro preto vintage", desc:"Sem arredondar, estilo antigo e marcante.", width:12, thumb:"#17182e", solid:"#17182e", track:"#e5e7eb", radius:0},
  {name:"Gordinha Arredondada", cat:"Arredondada", tags:"grossa arredondada indigo espacosa", desc:"Larga, com respiro em volta da barrinha.", width:16, thumb:"#6366f1", solid:"#6366f1", track:"#eef2ff", radius:99, border:4},
  {name:"Listrada Divertida", cat:"Listrada", tags:"listrada roxo rosa divertida", desc:"Listras diagonais, para sites descontraídos.", width:12, thumb:"repeating-linear-gradient(45deg,#7c3aed 0 8px,#db2777 8px 16px)", solid:"#7c3aed", track:"#f5f3ff", radius:99},
  {name:"Vermelha Vibrante", cat:"Sólida", tags:"vermelha solida video pizzaria", desc:"Vermelho forte, impossível não ver.", width:10, thumb:"#dc2626", solid:"#dc2626", track:"#fef2f2", radius:99},
  {name:"Oceano Profundo", cat:"Degradê", tags:"degrade azul oceano mar teal", desc:"Do azul-marinho ao verde-água.", width:10, thumb:"linear-gradient(180deg,#1e3a8a,#14b8a6)", solid:"#1e40af", track:"#eff6ff", radius:99},
  {name:"Cinza Minimalista", cat:"Fina", tags:"fina cinza minimalista neutra", desc:"Neutro total, combina com qualquer site.", width:8, thumb:"#b6b9cc", solid:"#b6b9cc", track:"transparent", radius:99},
  {name:"Preta Fosca", cat:"Sólida", tags:"preta escura fosca dark", desc:"Para temas escuros, sem chamar atenção.", width:10, thumb:"#3f3f46", solid:"#3f3f46", track:"#18181b", radius:99},
  {name:"Arco-Íris", cat:"Degradê", tags:"degrade arco iris colorida festa", desc:"Todas as cores numa barrinha só.", width:12, thumb:"linear-gradient(180deg,#ef4444,#f59e0b,#84cc16,#06b6d4,#8b5cf6)", solid:"#8b5cf6", track:"#fafafa", radius:99},
  {name:"Pastel Suave", cat:"Degradê", tags:"degrade pastel suave rosa azul bebe", desc:"Tons clarinhos, delicado e leve.", width:10, thumb:"linear-gradient(180deg,#f9a8d4,#93c5fd)", solid:"#f9a8d4", track:"#fdf4ff", radius:99},
  {name:"Café Cremoso", cat:"Sólida", tags:"marrom cafe cafeteria quente", desc:"Marrom quente, feito para cafeteria.", width:10, thumb:"#92400e", solid:"#92400e", track:"#fff7ed", radius:99},
  {name:"Borda Neon", cat:"Neon", tags:"neon borda escuro verde gamer", desc:"Barrinha escura com contorno verde neon.", width:12, thumb:"#052e16", solid:"#052e16", track:"#0a0a0a", radius:99, border:2, borderColor:"#22c55e"}
];

function svgCursor(svg, size, hx, hy, fallback){
  var full = "<svg xmlns='http://www.w3.org/2000/svg' width='"+size+"' height='"+size+"' viewBox='0 0 32 32'>"+svg+"</svg>";
  return "url(\"data:image/svg+xml,"+encodeURIComponent(full)+"\") "+hx+" "+hy+", "+(fallback||"auto");
}
function shapeSvg(shape, color){
  switch(shape){
    case "anel": return "<circle cx='16' cy='16' r='11' fill='none' stroke='"+color+"' stroke-width='3'/>";
    case "ponto-anel": return "<circle cx='16' cy='16' r='11' fill='none' stroke='"+color+"' stroke-width='2.5'/><circle cx='16' cy='16' r='3.5' fill='"+color+"'/>";
    case "mira": return "<circle cx='16' cy='16' r='9' fill='none' stroke='"+color+"' stroke-width='2.5'/><path d='M16 1v9M16 22v9M1 16h9M22 16h9' stroke='"+color+"' stroke-width='2.5' stroke-linecap='round'/><circle cx='16' cy='16' r='2' fill='"+color+"'/>";
    case "coracao": return "<path d='M16 28S4 20 4 11.5C4 7 7.5 4 11 4c2.2 0 4 1.2 5 3 1-1.8 2.8-3 5-3 3.5 0 7 3 7 7.5C28 20 16 28 16 28z' fill='"+color+"' stroke='white' stroke-width='1.6'/>";
    case "estrela": return "<path d='M16 2l4.2 8.8L30 12l-7 6.8 1.7 9.7L16 23.8 7.3 28.5 9 18.8 2 12l9.8-1.2z' fill='"+color+"' stroke='white' stroke-width='1.4' stroke-linejoin='round'/>";
    case "seta": return "<path d='M7 3l19 9.5-8.5 2L14 24z' fill='"+color+"' stroke='white' stroke-width='1.8' stroke-linejoin='round'/>";
    case "diamante": return "<rect x='8' y='8' width='16' height='16' rx='3' transform='rotate(45 16 16)' fill='"+color+"' stroke='white' stroke-width='1.6'/>";
  }
  return "";
}
function customCursor(shape, color, size, fallback){
  var hot = (shape==="seta") ? [Math.round(size*7/32), Math.round(size*3/32)] : [Math.round(size/2), Math.round(size/2)];
  return svgCursor(shapeSvg(shape,color), size, hot[0], hot[1], fallback);
}

var CURSORS = [
  {name:"Anel Roxo", cat:"Personalizado", tags:"personalizado anel circulo roxo", desc:"Círculo vazado, estilo site premiado.", icon:"◎", value:customCursor("anel","#7c3aed",32)},
  {name:"Ponto com Anel", cat:"Personalizado", tags:"personalizado ponto anel rosa", desc:"Ponto no centro com anel em volta.", icon:"◉", value:customCursor("ponto-anel","#db2777",32)},
  {name:"Mira", cat:"Personalizado", tags:"personalizado mira alvo jogo", desc:"Mira de alvo, ótima para jogos e portfólio.", icon:"⌖", value:customCursor("mira","#0891b2",32,"crosshair")},
  {name:"Coração", cat:"Personalizado", tags:"personalizado coracao rosa amor convite", desc:"Perfeito para convite e site romântico.", icon:"♥", value:customCursor("coracao","#e11d48",30)},
  {name:"Estrela", cat:"Personalizado", tags:"personalizado estrela dourada", desc:"Estrelinha dourada seguindo o mouse.", icon:"★", value:customCursor("estrela","#f59e0b",30)},
  {name:"Seta Colorida", cat:"Personalizado", tags:"personalizado seta roxa colorida", desc:"A seta clássica, só que roxa.", icon:"➤", value:customCursor("seta","#7c3aed",30)},
  {name:"Diamante", cat:"Personalizado", tags:"personalizado diamante azul losango", desc:"Losango azul, bem diferente.", icon:"◆", value:customCursor("diamante","#2563eb",26)},
  {name:"Mãozinha", cat:"Interação", tags:"maozinha pointer clique link botao", desc:"A mão de clicar, para links e botões.", icon:"☝", value:"pointer"},
  {name:"Agarrar", cat:"Interação", tags:"agarrar grab arrastar mao", desc:"Para elementos que dá para arrastar.", icon:"✋", value:"grab"},
  {name:"Zoom", cat:"Interação", tags:"zoom lupa ampliar foto", desc:"Lupa de ampliar, para fotos de produto.", icon:"🔍", value:"zoom-in"},
  {name:"Texto", cat:"Interação", tags:"texto selecionar escrever", desc:"O I de selecionar e escrever texto.", icon:"I", value:"text"},
  {name:"Mover", cat:"Interação", tags:"mover move arrastar setas", desc:"Setas para todos os lados.", icon:"✥", value:"move"},
  {name:"Ajuda", cat:"Interação", tags:"ajuda help duvida interrogacao", desc:"Seta com interrogação, para dicas.", icon:"?", value:"help"},
  {name:"Proibido", cat:"Interação", tags:"proibido bloqueado nao permitido", desc:"Para botão desativado ou área bloqueada.", icon:"⊘", value:"not-allowed"},
  {name:"Carregando", cat:"Interação", tags:"carregando espera loading relogio", desc:"Mostra que algo está carregando.", icon:"◌", value:"wait"},
  {name:"Copiar", cat:"Interação", tags:"copiar copy duplicar", desc:"Indica que clicar copia o conteúdo.", icon:"⧉", value:"copy"},
  {name:"Redimensionar", cat:"Interação", tags:"redimensionar resize largura seta dupla", desc:"Seta dupla de ajustar largura.", icon:"↔", value:"ew-resize"},
  {name:"Cruz Precisa", cat:"Interação", tags:"cruz crosshair precisao desenho", desc:"Cruz fina para desenho e edição.", icon:"+", value:"crosshair"}
];

/* ================= CSS das scrollbars ================= */
function sbRules(sb, selector){
  /* selector: "" = página inteira, ".caixa" = só numa caixa */
  var lines = [];
  lines.push(selector+"::-webkit-scrollbar {");
  lines.push("  width: "+sb.width+"px;");
  lines.push("}");
  lines.push(selector+"::-webkit-scrollbar-track {");
  lines.push("  background: "+sb.track+";");
  lines.push("}");
  lines.push(selector+"::-webkit-scrollbar-thumb {");
  if(sb.hoverOnly){
    lines.push("  background: transparent;");
  }else{
    lines.push("  background: "+sb.thumb+";");
  }
  lines.push("  border-radius: "+sb.radius+"px;");
  if(sb.border){
    lines.push("  border: "+sb.border+"px solid "+(sb.borderColor||sb.track)+";");
  }
  lines.push("}");
  if(sb.hoverOnly){
    lines.push(selector+":hover::-webkit-scrollbar-thumb {");
    lines.push("  background: "+sb.thumb+";");
    lines.push("}");
  }
  return lines.join("\n");
}
function sbCodePage(sb){
  var ffWidth = sb.width<=8 ? "thin" : "auto";
  return "/* Scrollbar: "+sb.name+" (página inteira) */\n"
    + sbRules(sb,"") + "\n\n"
    + "/* Firefox (sem anular o degradê no Chrome) */\n"
    + "@supports not selector(::-webkit-scrollbar) {\n"
    + "  html {\n    scrollbar-width: "+ffWidth+";\n    scrollbar-color: "+sb.solid+" "+(sb.track==="transparent"?"transparent":sb.track)+";\n  }\n}";
}
function sbCodeBox(sb){
  var ffWidth = sb.width<=8 ? "thin" : "auto";
  return "/* Scrollbar: "+sb.name+" (só numa caixa) */\n"
    + "/* No HTML: <div class=\"caixa-com-scroll\"> ... </div> */\n"
    + ".caixa-com-scroll {\n  overflow-y: auto;\n}\n"
    + sbRules(sb,".caixa-com-scroll") + "\n\n"
    + "/* Firefox (sem anular o degradê no Chrome) */\n"
    + "@supports not selector(::-webkit-scrollbar) {\n"
    + "  .caixa-com-scroll {\n    scrollbar-width: "+ffWidth+";\n    scrollbar-color: "+sb.solid+" "+(sb.track==="transparent"?"transparent":sb.track)+";\n  }\n}";
}
function cursorCodePage(cur){
  return "/* Cursor: "+cur.name+" (site inteiro) */\n"
    + "body {\n  cursor: "+cur.value+";\n}\n\n"
    + "/* Links e botões continuam com a mãozinha */\n"
    + "a, button {\n  cursor: pointer;\n}";
}
function cursorCodeBox(cur){
  return "/* Cursor: "+cur.name+" (só num elemento) */\n"
    + "/* No HTML: <div class=\"area-especial\"> ... </div> */\n"
    + ".area-especial {\n  cursor: "+cur.value+";\n}";
}

/* Prévia desenhada: trilha + polegar que acompanha a rolagem real,
   para a barrinha aparecer igual no computador e no celular. */
function attachFake(scrollEl, trackEl, thumbEl){
  function upd(){
    if(!trackEl.clientHeight) return;
    var ratio = scrollEl.clientHeight / scrollEl.scrollHeight;
    var th = Math.max(26, trackEl.clientHeight * ratio);
    thumbEl.style.height = th + "px";
    var maxTop = trackEl.clientHeight - th;
    var denom = (scrollEl.scrollHeight - scrollEl.clientHeight) || 1;
    thumbEl.style.top = (maxTop * (scrollEl.scrollTop / denom)) + "px";
  }
  scrollEl.addEventListener("scroll", upd);
  requestAnimationFrame(upd);
  setTimeout(upd, 400);
  return upd;
}
function buildSbPreview(sb){
  var wrap = document.createElement("div");
  wrap.className = "preview";
  var scroll = document.createElement("div");
  scroll.className = "preview-scroll";
  scroll.tabIndex = 0;
  scroll.setAttribute("aria-label", "Prévia rolável da scrollbar " + sb.name);
  scroll.innerHTML = scrollContent();
  var track = document.createElement("span");
  track.className = "fake-track";
  track.style.width = sb.width + "px";
  track.style.background = sb.track;
  if(sb.radius === 0) track.style.borderRadius = "0";
  var thumb = document.createElement("span");
  thumb.className = "fake-thumb";
  thumb.style.background = sb.thumb;
  thumb.style.borderRadius = sb.radius + "px";
  if(sb.border) thumb.style.border = sb.border + "px solid " + (sb.borderColor || sb.track);
  if(sb.hoverOnly){
    thumb.style.opacity = "0";
    wrap.addEventListener("mouseenter", function(){ thumb.style.opacity = "1"; });
    wrap.addEventListener("mouseleave", function(){ thumb.style.opacity = "0"; });
    scroll.addEventListener("scroll", function(){ thumb.style.opacity = "1"; });
  }
  track.appendChild(thumb);
  wrap.appendChild(scroll);
  wrap.appendChild(track);
  attachFake(scroll, track, thumb);
  return wrap;
}

/* ================= Montar cards ================= */
var LINES = ["Produto em destaque","Novidade da semana","Item mais vendido","Promoção relâmpago","Avaliação 5 estrelas","Entrega rápida","Estoque limitado","Favorito dos clientes","Lançamento exclusivo","Oferta do dia","Mais procurado","Edição especial"];
function scrollContent(){
  return LINES.map(function(t,i){
    return "<div class='row'><b>"+(i+1)+"</b><span>"+t+"</span></div>";
  }).join("");
}

var sbGrid = document.getElementById("sbGrid");
var curGrid = document.getElementById("curGrid");

SCROLLBARS.forEach(function(sb,i){
  var card = document.createElement("article");
  card.className = "card";
  card.dataset.type = "scrollbar";
  card.dataset.search = (sb.name+" "+sb.cat+" "+sb.tags+" scrollbar barra rolagem").toLowerCase();
  card.dataset.tags = sb.tags+" "+sb.cat.toLowerCase();
  card.innerHTML =
    "<div class='card-top'><div><h3>"+sb.name+"</h3><p class='desc'>"+sb.desc+"</p></div><span class='tag'>"+sb.cat+"</span></div>"
    + "<div class='preview-slot'></div>"
    + "<div class='card-actions'><button class='btn primary' type='button' data-act='copy'>Copiar CSS</button>"
    + "<button class='btn' type='button' data-act='view'>Ver código</button></div>";
  card.querySelector(".preview-slot").replaceWith(buildSbPreview(sb));
  card.querySelector("[data-act='copy']").addEventListener("click",function(){ copyText(sbCodePage(sb), "CSS da scrollbar "+sb.name+" copiado!"); });
  card.querySelector("[data-act='view']").addEventListener("click",function(){ openSb(i); });
  sbGrid.appendChild(card);
});

CURSORS.forEach(function(cur,i){
  var card = document.createElement("article");
  card.className = "card";
  card.dataset.type = "cursor";
  card.dataset.search = (cur.name+" "+cur.cat+" "+cur.tags+" cursor mouse").toLowerCase();
  card.dataset.tags = cur.tags+" "+cur.cat.toLowerCase();
  card.innerHTML =
    "<div class='card-top'><div><h3>"+cur.name+"</h3><p class='desc'>"+cur.desc+"</p></div><span class='tag'>"+cur.cat+"</span></div>"
    + "<div class='preview cursor-preview'><div class='big'>"+cur.icon+"</div><span>Passe o mouse aqui dentro</span></div>"
    + "<div class='card-actions'><button class='btn primary' type='button' data-act='copy'>Copiar CSS</button>"
    + "<button class='btn' type='button' data-act='view'>Ver código</button></div>";
  card.querySelector(".cursor-preview").style.cursor = cur.value;
  card.querySelector("[data-act='copy']").addEventListener("click",function(){ copyText(cursorCodePage(cur), "CSS do cursor "+cur.name+" copiado!"); });
  card.querySelector("[data-act='view']").addEventListener("click",function(){ openCur(i); });
  curGrid.appendChild(card);
});

document.getElementById("statSb").textContent = SCROLLBARS.length;
document.getElementById("statCur").textContent = CURSORS.length;
document.getElementById("genScroll").innerHTML = scrollContent();
attachFake(document.querySelector(".mock-body"), document.getElementById("mockTrack"), document.getElementById("mockThumb"));
var genFakeUpd = attachFake(document.getElementById("genScroll"), document.getElementById("genTrack"), document.getElementById("genThumbFake"));

/* ================= Modal ================= */
var overlay = document.getElementById("overlay");
function codeBlock(title, code){
  var wrap = document.createElement("div");
  wrap.className = "code-block";
  var head = document.createElement("div"); head.className = "code-head";
  var span = document.createElement("span"); span.textContent = title;
  var btn = document.createElement("button"); btn.className = "copy-btn"; btn.type = "button"; btn.textContent = "Copiar";
  btn.addEventListener("click",function(){ copyText(code, "Código copiado! É só colar no style.css."); });
  head.appendChild(span); head.appendChild(btn);
  var pre = document.createElement("pre"); pre.textContent = code;
  wrap.appendChild(head); wrap.appendChild(pre);
  return wrap;
}
function openSheet(title, desc, previewEl, blocks, note){
  document.getElementById("sheetTitle").textContent = title;
  document.getElementById("sheetDesc").textContent = desc;
  var pv = document.getElementById("sheetPreview"); pv.innerHTML = ""; pv.appendChild(previewEl);
  var codes = document.getElementById("sheetCodes"); codes.innerHTML = "";
  blocks.forEach(function(b){ codes.appendChild(codeBlock(b[0], b[1])); });
  document.getElementById("sheetNote").textContent = note;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeSheet(){ overlay.classList.remove("open"); document.body.style.overflow = ""; }
document.getElementById("closeBtn").addEventListener("click", closeSheet);
overlay.addEventListener("click",function(e){ if(e.target===overlay) closeSheet(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeSheet(); });

function openSb(i){
  var sb = SCROLLBARS[i];
  var pv = buildSbPreview(sb);
  pv.style.height = "190px";
  openSheet(sb.name, sb.desc+" Role dentro da caixa para testar.", pv,
    [["CSS — página inteira", sbCodePage(sb)], ["CSS — só numa caixa", sbCodeBox(sb)]],
    "Dica: para mudar a cor, troque os códigos como "+sb.solid+" pelas cores do seu site. A largura está em width: "+sb.width+"px.");
}
function openCur(i){
  var cur = CURSORS[i];
  var pv = document.createElement("div");
  pv.className = "gen-cursor-area";
  pv.textContent = "Passe o mouse aqui dentro para ver o cursor "+cur.name;
  pv.style.cursor = cur.value;
  var note = cur.cat==="Personalizado"
    ? "O desenho vai embutido no próprio CSS (SVG codificado), então não precisa baixar nenhuma imagem. Para mudar a cor, use o gerador de cursor abaixo."
    : "Este é um cursor que já vem no navegador: basta o nome dele no CSS, sem imagem nenhuma.";
  openSheet("Cursor "+cur.name, cur.desc, pv,
    [["CSS — site inteiro", cursorCodePage(cur)], ["CSS — só num elemento", cursorCodeBox(cur)]],
    note);
}

/* ================= Copiar + toast ================= */
var toastTimer = null;
function showToast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2600);
}
function copyText(text, msg){
  function done(){ showToast(msg); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  }else{ fallback(); }
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); done(); }
    catch(e){ showToast("Não consegui copiar — selecione o código e copie manualmente."); }
    document.body.removeChild(ta);
  }
}
document.querySelectorAll("[data-copy-target]").forEach(function(btn){
  btn.addEventListener("click",function(){
    copyText(document.getElementById(btn.dataset.copyTarget).textContent, "Código copiado! É só colar no style.css.");
  });
});

/* ================= Busca e filtros ================= */
var currentFilter = "todos";
function applyFilter(){
  var q = document.getElementById("search").value.trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  var visible = {scrollbar:0, cursor:0};
  document.querySelectorAll(".card").forEach(function(card){
    var hay = card.dataset.search.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    var tags = card.dataset.tags.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    var okSearch = !q || hay.indexOf(q) !== -1;
    var okFilter = currentFilter==="todos"
      || (currentFilter==="scrollbar" && card.dataset.type==="scrollbar")
      || (currentFilter==="cursor" && card.dataset.type==="cursor")
      || tags.indexOf(currentFilter) !== -1;
    var show = okSearch && okFilter;
    card.style.display = show ? "" : "none";
    if(show) visible[card.dataset.type]++;
  });
  document.getElementById("sec-scrollbars").style.display = visible.scrollbar ? "" : "none";
  document.getElementById("sec-cursores").style.display = visible.cursor ? "" : "none";
  document.getElementById("emptyMsg").style.display = (visible.scrollbar+visible.cursor) ? "none" : "block";
}
document.getElementById("search").addEventListener("input", applyFilter);
document.querySelectorAll("#chips .chip").forEach(function(chip){
  chip.addEventListener("click",function(){
    document.querySelectorAll("#chips .chip").forEach(function(c){ c.setAttribute("aria-pressed","false"); });
    chip.setAttribute("aria-pressed","true");
    currentFilter = chip.dataset.filter;
    applyFilter();
  });
});

/* ================= Tema ================= */
var themeBtn = document.getElementById("themeBtn");
function setTheme(t){
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t==="dark" ? "☀️ Tema claro" : "🌙 Tema escuro";
}
setTheme(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
themeBtn.addEventListener("click",function(){
  setTheme(document.documentElement.dataset.theme==="dark" ? "light" : "dark");
});

/* ================= Gerador de scrollbar ================= */
var gradOn = true;
function updateGenSb(){
  var c1 = document.getElementById("gThumb").value;
  var c2 = document.getElementById("gThumb2").value;
  var track = document.getElementById("gTrack").value;
  var w = +document.getElementById("gWidth").value;
  var r = +document.getElementById("gRadius").value;
  document.getElementById("gWidthVal").textContent = w+"px";
  document.getElementById("gRadiusVal").textContent = r>=20 ? "total" : r+"px";
  var sb = {
    name:"Personalizada", width:w, track:track, radius:r>=20?99:r, solid:c1,
    thumb: gradOn ? "linear-gradient(180deg,"+c1+","+c2+")" : c1
  };
  var gTrack = document.getElementById("genTrack");
  var gThumb = document.getElementById("genThumbFake");
  gTrack.style.width = w + "px";
  gTrack.style.background = track;
  gThumb.style.background = sb.thumb;
  gThumb.style.borderRadius = sb.radius + "px";
  genFakeUpd();
  document.getElementById("genCode").textContent = sbCodePage(sb);
}
["gThumb","gThumb2","gTrack","gWidth","gRadius"].forEach(function(id){
  document.getElementById(id).addEventListener("input", updateGenSb);
});
document.getElementById("gGrad").addEventListener("click",function(){
  gradOn = !gradOn;
  this.setAttribute("aria-pressed", gradOn ? "true" : "false");
  this.textContent = gradOn ? "Ligado" : "Desligado";
  updateGenSb();
});
updateGenSb();

/* ================= Gerador de cursor ================= */
function updateGenCursor(){
  var shape = document.getElementById("cShape").value;
  var color = document.getElementById("cColor").value;
  var size = +document.getElementById("cSize").value;
  document.getElementById("cSizeVal").textContent = size+"px";
  var value = customCursor(shape, color, size);
  document.getElementById("genCursorArea").style.cursor = value;
  var names = {"anel":"Anel","ponto-anel":"Ponto com anel","mira":"Mira","coracao":"Coração","estrela":"Estrela","seta":"Seta colorida","diamante":"Diamante"};
  document.getElementById("genCursorCode").textContent =
    cursorCodePage({name:names[shape]+" "+color, value:value});
}
["cShape","cColor","cSize"].forEach(function(id){
  document.getElementById(id).addEventListener("input", updateGenCursor);
  document.getElementById(id).addEventListener("change", updateGenCursor);
});
updateGenCursor();
