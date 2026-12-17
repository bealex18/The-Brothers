// Imagem do topo (só o hero do site): lida da config, com srcset, preload e prioridade alta.
// Carregado no <head> para pedir a imagem antes do resto do site.
import { CASA } from './casa.config.js';

const H = CASA.heroImagem;
const alvo = document.getElementById('hero-media');
if (H && alvo) {
  const lista = (ext) => H.larguras.map((w) => `${H.base}-${w}.${ext} ${w}w`).join(', ');
  // Tamanho real desenhado: no desktop a foto passa um pouco do quadro de 62% (até ~86vw);
  // no celular e tablet ela cobre a seção inteira, atrás do texto (fica ~2,5× a largura da tela).
  const sizes = '(min-width: 900px) 86vw, 250vw';
  const pre = document.createElement('link');
  Object.assign(pre, { rel: 'preload', as: 'image', type: 'image/webp', fetchPriority: 'high' });
  pre.setAttribute('imagesrcset', lista('webp'));
  pre.setAttribute('imagesizes', sizes);
  document.head.append(pre);

  const picture = document.createElement('picture');
  const webp = document.createElement('source');
  webp.type = 'image/webp';
  webp.srcset = lista('webp');
  webp.sizes = sizes;
  const img = document.createElement('img');
  img.className = 'hero__img';
  img.src = `${H.base}-${H.larguras[H.larguras.length - 1]}.jpg`;
  img.srcset = lista('jpg');
  img.sizes = sizes;
  img.width = H.width;
  img.height = H.height;
  img.alt = H.alt;
  img.decoding = 'async';
  img.fetchPriority = 'high';
  img.setAttribute('fetchpriority', 'high');
  picture.append(webp, img);
  alvo.style.setProperty('--foco-x', String(H.focoX ?? 0.5));
  alvo.style.setProperty('--img-ratio', String(H.width / H.height));
  const rot = document.createElement('span');
  rot.className = 'hero__media-tag';
  rot.textContent = H.rotulo || 'Imagem ilustrativa';
  alvo.replaceChildren(picture, rot);
  alvo.hidden = false;
}

// Foto da equipe numa janela em arco, com dois cartões de vidro e a logo (lidos da config).
const E = CASA.heroEquipe;
const arco = document.getElementById('hero-arco');
if (E && arco) {
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt) n.textContent = txt;
    return n;
  };
  // '19:30' -> '19h30'; '07:30' -> '7h30'; '09:00' -> '9h'
  const hora = (hhmm) => {
    const [hh, mm] = hhmm.split(':').map(Number);
    return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
  };
  const cartao = (cls, titulo, sub) => {
    const c = el('p', `hero-arco__card ${cls}`);
    c.append(el('strong', '', titulo), el('span', '', sub));
    return c;
  };

  const janela = el('div', 'hero-arco__janela');
  const img = el('img', 'hero-arco__img');
  Object.assign(img, { src: E.src, width: E.width, height: E.height, alt: E.alt, decoding: 'async' });
  janela.append(img);
  arco.style.setProperty('--arco-ratio', String(E.width / E.height));
  const filhos = [janela, cartao('hero-arco__card--desde', `Desde ${CASA.desde}`, `no ${CASA.bairro} de ${CASA.cidade}`)];

  // Horário: fechamento de seg a sex (se for igual nos cinco dias) e abertura de sábado.
  const sem = CASA.horario.semana;
  const uteis = sem.slice(1, 6);
  const fecha = uteis.every((d) => d && d.fecha === uteis[0]?.fecha) ? uteis[0].fecha : null;
  if (fecha && sem[6]) filhos.push(cartao('hero-arco__card--horario', `Seg a sex até ${hora(fecha)}`, `sábado a partir das ${hora(sem[6].abre)}`));

  const selo = el('span', 'hero-arco__logo');
  selo.dataset.logo = '60';
  filhos.push(selo);
  arco.replaceChildren(...filhos);
  arco.hidden = false;
}
