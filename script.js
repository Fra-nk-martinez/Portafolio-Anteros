// ===== CONTENIDO =====
// Para usar tus imágenes reales: pon la ruta o data URI en "src" de cada pieza.
const EMAIL = "FRANKSEB00@GMAIL.COM".toLowerCase();
const P = {"editorial": {"t": "Editorial", "h": 25, "tile": "tile_t", "desc": "Proyecto editorial enfocado en la vida, trayectoria y legado musical de Totó la Momposina, una de las grandes representantes de la música tradicional colombiana. A través del diseño, la composición tipográfica y los recursos visuales, se busca destacar su aporte a la identidad cultural del Caribe, la riqueza de sus ritmos y la importancia de preservar las tradiciones musicales que siguen vivas a través de nuevas generaciones.", "items": [{"n": "Zenúes", "desc": "Proyecto editorial dedicado al pueblo Zenú. A través de la tipografía, la diagramación y los patrones visuales recorre su territorio, el papel de la mujer, el sistema de canales y el tejido como forma de memoria y cosmovisión.", "th": "zen1", "im": ["zen1", "zen2", "zen3", "zen4"]}, {"n": "Totó La Momposina", "th": "toto1", "im": ["toto1", "toto4", "toto5", "toto6", "toto8"], "meta": ["Revista digital", "Tema: Totó la Momposina", "Diseño y diagramación editorial", "Adobe InDesign", "Proyecto universitario", "2026"]}, {"n": "Lumenfall", "desc": "Proyecto editorial de diseño para un videojuego de fantasía. Reúne en una guía de arte y mecánicas la historia, los personajes, los mapas y las reglas del mundo de Lumenfall, con ilustración, tipografía y diagramación propias.", "th": "lum1", "im": ["lum1", "lum2", "lum4", "lum5"], "meta": ["Guía de arte y mecánicas del juego"]}]}, "experimentacion": {"t": "Experimentación artística", "h": 200, "tile": "tile_e", "desc": "Aquí reúno exploraciones personales de pintura, escultura y técnicas mixtas, donde experimento con diferentes posibilidades plásticas y doy vida a ideas que nacen de la curiosidad, la emoción y el deseo de crear.", "items": [{"n": "Mascotas", "th": "e1", "im": ["e1"]}, {"n": "Escultura", "th": "e0", "im": ["e0", "e4", "e6", "e5"]}, {"n": "Técnica mixta", "th": "e3", "im": ["e3"]}, {"n": "Guacamaya", "th": "e2", "im": ["e2"]}]}, "branding": {"t": "Branding", "h": 350, "tile": "tile_b", "desc": "La identidad visual de MAVASU Estudio Creativo está diseñada para adaptarse con versatilidad a medios impresos y digitales. Su versión principal sobre fondo Crema Marfil se aplica en papelería corporativa, empaques y etiquetas, mientras que la versión invertida sobre fondo Borgoña garantiza legibilidad y presencia en fondos oscuros o piezas destacadas.", "items": [{"n": "Atenea Group", "desc": "Proyecto de branding para Atenea Group. Se trabajó el rediseño del logo, la fotografía, la paleta de color y su aplicación en mockups, flyers y redes sociales.", "th": "b3", "im": ["b3", "b5", "a0", "a14", "a15", "a17", "a1", "n10", "n11", "n12", "n13", "b8"]}, {"n": "MAVASU Estudio Creativo", "th": "b6", "im": ["b6", "info", "b9", "b2"]}]}, "ilustracion": {"t": "Ilustración", "h": 170, "tile": "tile_i", "desc": "Proyecto de ilustración digital y diseño de personaje inspirado en la estética y los universos visuales de los videojuegos. Una exploración creativa de formas, color y personalidad para construir un personaje original que cobra vida dentro de un mundo fantástico.", "items": [{"n": "Personaje con báculo", "th": "i8", "im": ["i8"]}, {"n": "Ethereal Beats", "desc": "Proyecto de ilustración utilizando técnica de collage y creación de personaje. Se realizaron mockups sobre productos para ver su uso comercial.", "th": "i5", "im": ["i5", "i11", "i1"]}, {"n": "Criatura alada", "th": "i0", "im": ["i0"]}, {"n": "Hada azul", "th": "i6", "im": ["i6"]}, {"n": "Hongo", "th": "i9", "im": ["i9"]}, {"n": "Objetos isekai", "th": "i4", "im": ["i4", "i7", "i10"]}, {"n": "Armafillo", "th": "i3", "im": ["i3"]}, {"n": "Bufón", "th": "i2", "im": ["i2"]}]}};
const ph=(label,h,cls="",src="")=>`<div class="ph ${cls}" style="--h:${h}" role="img" aria-label="${label}">${src?`<img src="${src}" alt="${label}">`:""}<span>${label}</span></div>`;
const arrow='<span class="arr">→</span>';
let ci=1,gi=0,ck="";
const IMG={"e4": "img/e4.jpg", "a1": "img/a1.jpg", "e5": "img/e5.jpg", "e6": "img/e6.jpg", "tile_b": "img/tile_b.jpg", "lum5": "img/lum5.jpg", "zen4": "img/zen4.jpg", "b8": "img/b8.jpg", "a15": "img/a15.jpg", "n12": "img/n12.jpg", "info": "img/info.jpg", "b5": "img/b5.jpg", "toto1": "img/toto1.jpg", "n11": "img/n11.jpg", "i9": "img/i9.jpg", "i5": "img/i5.jpg", "toto8": "img/toto8.jpg", "hero": "img/hero.jpg", "i6": "img/i6.jpg", "i1": "img/i1.jpg", "a14": "img/a14.jpg", "e3": "img/e3.jpg", "b3": "img/b3.jpg", "i7": "img/i7.jpg", "i0": "img/i0.jpg", "zen1": "img/zen1.jpg", "i2": "img/i2.jpg", "i3": "img/i3.jpg", "zen2": "img/zen2.jpg", "n10": "img/n10.jpg", "b9": "img/b9.jpg", "tile_t": "img/tile_t.jpg", "i10": "img/i10.jpg", "zen3": "img/zen3.jpg", "tile_i": "img/tile_i.jpg", "a17": "img/a17.jpg", "b6": "img/b6.jpg", "n13": "img/n13.jpg", "i4": "img/i4.jpg", "b2": "img/b2.jpg", "lum4": "img/lum4.jpg", "e1": "img/e1.jpg", "toto6": "img/toto6.jpg", "toto5": "img/toto5.jpg", "a0": "img/a0.jpg", "e2": "img/e2.jpg", "toto4": "img/toto4.jpg", "lum2": "img/lum2.jpg", "lum1": "img/lum1.jpg", "e0": "img/e0.jpg", "i8": "img/i8.jpg", "tile_e": "img/tile_e.jpg", "i11": "img/i11.jpg", "about": "img/about.jpg"};
const BG={"e4": "#535353", "a1": "#382f2c", "e5": "#928f8b", "e6": "#21211f", "lum5": "#31332e", "zen4": "#c1aa98", "b8": "#372c27", "a15": "#312823", "n12": "#b89ab3", "info": "#a47771", "b5": "#dad2c8", "toto1": "#c49984", "n11": "#8dbbce", "i9": "#909f95", "i5": "#090e0b", "toto8": "#aa7970", "hero": "#069c11", "i6": "#e2c897", "i1": "#445265", "a14": "#544746", "e3": "#adaca6", "b3": "#000000", "i7": "#dec595", "i0": "#b09f93", "zen1": "#c7a08c", "i2": "#927597", "i3": "#dac091", "zen2": "#dac3b3", "n10": "#878382", "b9": "#a9988c", "i10": "#d6bd8f", "zen3": "#a97456", "a17": "#020102", "b6": "#fdfdfd", "n13": "#1a1a1a", "i4": "#cab388", "b2": "#dccdbb", "lum4": "#373931", "e1": "#d1d0c7", "toto6": "#e7e2de", "toto5": "#e3dad1", "a0": "#64706d", "e2": "#9c979b", "toto4": "#dec8b9", "lum2": "#3e3227", "lum1": "#3a312b", "e0": "#000000", "i8": "#37392d", "i11": "#727376", "about": "#395038"};

// ===== VISTAS =====
const V={
inicio:()=>`<section class="hero"><div class="l">
<span class="pill"><i></i>Portafolio de Diseño Gráfico</span>
<h1 class="dot">ANTEROS</h1>
<q>Crear es explorar lo que todavía no tiene forma.</q>
<p>Soy Frank Sebastián Martínez Cardona. Este es mi archivo vivo de diseño gráfico y artes visuales: un espacio donde las piezas terminadas conviven con los bocetos, las pruebas de color y los procesos que las hicieron posibles.</p>
<div class="btns"><a class="btn" href="#portafolio">Explorar proyectos ${arrow}</a><a class="btn" href="#sobre-mi">Conoce mi trabajo ${arrow}</a></div></div>
<div class="photo ph" style="--h:125" role="img" aria-label="Foto de Frank Martínez Cardona"><img src="${IMG.hero}" alt="" style="object-position:center top"><div class="cap"><span>Estudiante de Diseño Gráfico</span>Frank Martinez Cardona</div></div></section>`,

"sobre-mi":()=>`<section class="about"><div>
<div class="photo ph" style="--h:140" role="img" aria-label="Retrato de Frank"><img src="${IMG.about}" alt=""><span class="pill"><i></i>Estudiante de Diseño Gráfico</span></div>
<h2 class="name">Frank Sebastián Martínez Cardona</h2></div>
<div><p>Soy Frank Sebastián Martínez Cardona, estudiante de Diseño Gráfico y artista autodidacta. Me apasiona explorar diferentes formas de expresión a través del arte y el diseño.</p>
<p>Disfruto experimentar con técnicas, materiales, colores y texturas para transformar ideas en propuestas visuales con identidad propia. Creo que cada creación es una oportunidad para descubrir nuevas posibilidades, expresar emociones y comunicar algo diferente.</p>
<h3>Herramientas</h3>
<div class="tools"><b style="background:#4a0f2a;color:#f0507a" aria-label="InDesign">Id</b><b style="background:#3a0a05;color:#ff9a00" aria-label="Illustrator">Ai</b><b style="background:#06233f;color:#31a8ff" aria-label="Photoshop">Ps</b></div>
<div class="r2"><p>En ANTEROS ART reúno mis proyectos académicos y personales, mis exploraciones artísticas y todo aquello que representa mi manera de entender y vivir la creatividad. Busco conectar con empresas, emprendimientos, agencias, docentes y personas que valoren la originalidad y el carácter visual detrás de cada proyecto.</p>
<a class="btn" href="#portafolio">Explorar proyectos ${arrow}</a></div></div></section>`,

portafolio:()=>`<section class="pf"><h1 class="dot" aria-label="Portafolio">PORTAFOLIO</h1><div class="g"><div class="pt">
<p>Cada proyecto es una oportunidad para explorar, crear y encontrar nuevas formas de comunicar. Disfruto experimentar con técnicas, materiales, colores y texturas para desarrollar propuestas visuales con identidad propia. Creo que cada creación permite descubrir nuevas posibilidades, expresar emociones y transmitir mensajes desde diferentes perspectivas.</p>
<p>En este espacio reúno una selección de mis trabajos de diseño gráfico, ilustración y experimentación artística. Cada proyecto refleja mi curiosidad, mi proceso creativo y mi interés por explorar el diseño más allá de lo convencional.</p></div>
<div class="tiles">${["ilustracion","experimentacion","branding","editorial"].map(k=>`<a class="tile" href="#${k}">${ph(P[k].t,P[k].h,"tile",IMG[P[k].tile])}<span class="tag">${P[k].t}</span></a>`).join("")}</div></div></section>`,

contacto:()=>`<section class="ct"><div><h1>Hablemos de nuevas ideas.</h1>
<p>Si buscas desarrollar o renovar una identidad visual, colaborar en un proyecto creativo o conocer más sobre mis procesos en diseño gráfico y arte, estaré encantado de conversar contigo.</p></div>
<form id="f"><h2>Envíame un mensaje</h2>
<label>Tu nombre<input name="n" required placeholder="Tu nombre"></label>
<label>Tu correo<input name="c" type="email" required placeholder="hola@ejemplo.com"></label>
<label>Motivo de contacto<select name="m"><option>Identidad visual</option><option>Proyecto editorial</option><option>Ilustración</option><option>Otro</option></select></label>
<label>Mensaje<textarea name="t" required placeholder="Describe brevemente tu idea o propuesta..."></textarea></label>
<button>Enviar propuesta creativa</button><p class="ok" role="status"></p></form></section>`
};

function project(k){const p=P[k],it=p.items,n=it.length,cur=it[ci];
const idx=n>=3?[-1,0,1]:n==2?[0,1]:[0];
const car=idx.map(o=>{const j=((ci+o)%n+n)%n,x=it[j];return `<button class="thumb" data-j="${j}" aria-label="${x.n}"${o?"":' aria-current="true"'}>${ph(x.n,p.h,o?"it":"it c",IMG[x.th]).replace("--h:","--bg:"+BG[x.th]+";--h:")}</button>`}).join("");
return `<section class="proj"><div class="left">
<div class="ttl"><a class="arr" href="#portafolio" aria-label="Volver al portafolio">←</a><h1 class="dot">${p.t}</h1></div>
<div class="car">${n>1?'<button class="arr big" data-d="-1" aria-label="Anterior">←</button>':""}${car}${n>1?'<button class="arr big" data-d="1" aria-label="Siguiente">→</button>':""}</div>
<div class="desc">${cur.desc||p.desc}</div></div>
<div class="right">${cur.meta?`<p class="meta">${cur.meta.join("<br>")}</p>`:""}
<img class="bigimg" src="${IMG[cur.im[gi]]}" alt="${cur.n}">
${cur.im.length>1?`<div class="row">${cur.im.map((s,i)=>`<button class="mini${i==gi?" on":""}" data-g="${i}" aria-label="Ver imagen ${i+1} de ${cur.n}"><img src="${IMG[s]}" alt=""></button>`).join("")}</div>`:""}
<p class="pn">${cur.n}</p></div></section>`}

// ===== RUTAS =====
const app=document.getElementById("app");
function route(){
 const k=(location.hash||"#inicio").slice(1);const proj=P[k];
 const view=proj?project(k):(V[k]?V[k]():V.inicio());
 app.innerHTML=view;
 document.body.className=(["sobre-mi"].includes(k)||proj)?"dark":"";
 const sec=proj?"portafolio":(V[k]?k:"inicio");
 document.querySelectorAll("nav a").forEach(a=>{a.classList.toggle("on",a.dataset.n===sec);a.toggleAttribute("aria-current",a.dataset.n===sec)});
 window.scrollTo(0,0);
 ck=P[k]?k:"";
 const f=document.getElementById("f");
 if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(d.get("m")+" – "+d.get("n"))}&body=${encodeURIComponent(d.get("t")+"\n\n"+d.get("n")+" ("+d.get("c")+")")}`;
  f.querySelector(".ok").textContent="Se abrió tu correo para enviar el mensaje."};
}
app.addEventListener("click",e=>{const b=e.target.closest("[data-d],[data-j],[data-g]");if(!b||!ck)return;const n=P[ck].items.length;
 if(b.dataset.g!==undefined)gi=+b.dataset.g;else{ci=b.dataset.d?((ci+ +b.dataset.d)%n+n)%n:+b.dataset.j;gi=0}
 app.innerHTML=project(ck);
 const q=b.dataset.g!==undefined?`[data-g="${gi}"]`:b.dataset.d?`[data-d="${b.dataset.d}"]`:".thumb[aria-current]";const f=app.querySelector(q);if(f)f.focus()});
addEventListener("hashchange",()=>{ci=1;gi=0;route()});route();
