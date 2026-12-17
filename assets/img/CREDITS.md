# Créditos das imagens

Fotos e logo da The Brothers Barbershop (Campinas - SP), enviadas pela casa para esta demonstração. A única exceção é o fundo do topo (cadeiras), que é ilustrativo.
Agenda, clientes e preços do site e do painel são de exemplo.

| Arquivo | Onde aparece | Origem |
|---|---|---|
| `hero/cadeiras-1536` e `-768` (`.webp` e `.jpg`, 1536×1024) | Topo do site (hero), atrás do texto | Imagem ilustrativa enviada pelo dono do projeto (duas cadeiras diante do espelho). Não é foto da casa: aparece com o rótulo "Imagem ilustrativa". |
| `hero/equipe-fachada.webp` (900×1205) | Topo do site, na janela em arco | Foto da casa (os quatro barbeiros em frente à barbearia), convertida para WebP, sem EXIF. |
| `equipe/equipe-naldo.webp`, `equipe-val.webp`, `equipe-victor.webp` (460×575, 4:5) e `*-avatar.webp` (160×160) | "Nossa equipe", agendamento e painel | Recortes de `galeria/equipe-em-acao.webp` (Naldo à esquerda, Victor no meio, Val à direita). |
| `equipe/equipe-michel.webp` (500×625, 4:5) e `equipe-michel-avatar.webp` | "Nossa equipe", agendamento e painel | Recorte de `galeria/michel-cadeira.webp`. |
| `galeria/ambiente-bancada.webp` (685×857) | Galeria | Foto da casa. |
| `galeria/equipe-em-acao.webp` (1536×1024) | Faixa entre Serviços e Equipe, e galeria | Foto da casa. |
| `galeria/michel-cadeira.webp`, `ambiente-quadro-boxe.webp`, `ambiente-quadros-f1.webp` | Galeria | Fotos da casa. |
| `galeria/ambiente-sala-espera.webp` (900×1596), `ambiente-lavatorios.webp`, `ambiente-salao-hexagonal.webp`, `ambiente-salao-bicicleta.webp` (756×1344) | Galeria | Fotos da casa, convertidas para WebP (até 900 px de largura, sem EXIF). |
| `marca/logo.png` (150×150) | Logo no topo, painel e rodapé | Logo da casa, usada como veio (sem redesenho). |
| `marca/logo-32.png`, `logo-180.png`, `logo-512.png` | Ícone da aba, do celular e do painel instalado | Gerados a partir de `marca/logo.png`. |

**Pendente:** a logo recebida tem só 150×150 px, então `logo-180.png` e `logo-512.png` são ampliações e ficam borradas. Peça à casa a logo em alta resolução (PNG de 1024 px ou SVG) e refaça os três ícones.

A logo e os ícones vêm de `logo` em `js/casa.config.js`. Com `logo.arquivo` vazio, o site desenha o monograma provisório (TB).

## Fontes

| Fonte | Uso | Licença |
|---|---|---|
| Anton (The Anton Project Authors) | Títulos | SIL Open Font License 1.1 (`assets/fonts/OFL-Anton.txt`) |
| Inter (The Inter Project Authors) | Texto | SIL Open Font License 1.1 (`assets/fonts/OFL-Inter.txt`) |
