# Clássicos do Brasil — Totem

Jogo interativo para **totem touchscreen** (TV de 43" na vertical), com temática musical e nostálgica.
Aplicação **Electron** com HTML, CSS e JavaScript puros, que roda **100% offline** e em tela cheia.

> **Status:** etapa 1 — tela de seleção de décadas ("Qual década é o seu clássico?").
> A escolha fica guardada no estado da aplicação para as próximas etapas, que ainda não foram implementadas.

## Requisitos

- [Node.js](https://nodejs.org/) 18 ou superior (com npm)
- Windows 10/11 (ambiente do totem). Também roda em macOS e Linux.

## Instalação

```bash
npm install
```

Se o Electron não abrir depois da instalação (o binário não foi baixado), rode:

```bash
node node_modules/electron/install.js
```

## Como executar

| Comando               | Uso                                                                         |
| --------------------- | --------------------------------------------------------------------------- |
| `npm start`           | **Totem:** tela cheia em modo quiosque, na tela vertical conectada (ou na principal) |
| `npm run dev`         | Desenvolvimento: janela 9:16 que simula a TV em pé, com DevTools            |
| `npm run dev:desktop` | Desenvolvimento: janela horizontal 16:9 (layout desktop), com DevTools      |

No modo quiosque, feche com **Alt+F4**. Os atalhos de recarregar, de zoom e de DevTools ficam bloqueados.

## Configurar a TV do totem

1. No Windows, ajuste a orientação da tela da TV para **Retrato** (Configurações → Sistema → Tela).
2. Na TV, use o modo de imagem **"Ajustar à tela" / "Just Scan"** para ela não cortar as bordas.
3. Se mesmo assim as bordas aparecerem cortadas, ajuste `--tv-safe-margin` em `css/base.css` (ex.: `2vmin`).

## Layout adaptativo

| Tela                           | Organização dos cards |
| ------------------------------ | --------------------- |
| Vertical (TV em pé, Full HD ou 4K) | 3 + 2             |
| Horizontal (desktop)           | 5 em uma linha        |
| Vertical muito estreito        | 2 + 2 + 1             |

Os tamanhos são proporcionais à tela, sem limites fixos em px. O visual é o mesmo em Full HD e 4K.

## Estrutura

```
├── electron/main.js              # Processo principal: janela, quiosque, escolha da tela, segurança
├── index.html                    # Página do jogo e fundo decorativo
├── css/
│   ├── base.css                  # Fontes, paleta, reset para totem, margem de TV
│   ├── background.css            # Fundo animado (luzes, fitas neon, piso)
│   └── decade-selection.css      # Tela de seleção e layout adaptativo
├── js/
│   ├── config/decades.js         # Lista dos cards (id, nome, imagem)
│   ├── core/store.js             # Estado central (selectedDecadeId)
│   ├── ui/                       # Elementos decorativos (equalizador, onda sonora)
│   ├── screens/decade-selection.js
│   └── main.js                   # Entrada do renderer
├── images/                       # Artes dos cards
└── assets/fonts/                 # Fontes locais + licenças
```

### Trocar ou atualizar um card

Substitua o arquivo em `images/` ou altere o caminho em `js/config/decades.js`.
As artes devem ter proporção **3:4** (retrato).

### Ler a seleção nas próximas etapas

```js
ClassicosApp.store.getState().selectedDecadeId;   // ex.: "anos-80"
ClassicosApp.store.selectors.selectedDecade();    // { id, label, image }
ClassicosApp.store.subscribe((state, prev) => { /* ... */ });
```

## Fontes

- **Unbounded**: SIL Open Font License 1.1 (`assets/fonts/OFL-Unbounded.txt`)
- **Yellowtail**: Apache License 2.0 (`assets/fonts/LICENSE-Yellowtail.txt`)
