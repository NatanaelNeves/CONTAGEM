# 🏴‍☠️ Sea of Thieves - A VIRADA DA MARÉ

**Experiência imersiva épica de contagem regressiva** com tema pirata para o lançamento de Sea of Thieves.

> **💳 "Aguardando o cartão da Samara virar..."**

![Preview](https://img.shields.io/badge/Status-Evento_Histórico-success?style=for-the-badge)
![Mobile](https://img.shields.io/badge/Mobile-Optimized-4ecdc4?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🎯 Sobre o Evento

**A VIRADA DA MARÉ** - A tripulação aguarda o momento em que o cartão da Samara virará...

- **Data alvo:** 14 de fevereiro de 2026 às 00:00
- **Timezone:** America/Fortaleza (UTC-3 Brasil)
- **Loja:** Steam (não Microsoft!)

---

## 📱 MOBILE FIRST!

**O site é TOTALMENTE OTIMIZADO para celular!**

✅ Touch otimizado  
✅ Giroscópio (incline o celular!)  
✅ Interface responsiva  
✅ Performance leve (60 FPS)  
✅ Conquistas salvas localmente  

👉 **[Ver GUIA MOBILE completo](GUIA-MOBILE.md)**

---

## ✨ Funcionalidades Épicas

### 🌊 **Imersão Visual Dinâmica**
- Oceano animado com 3 camadas de ondas
- 2 navios piratas navegando com efeito "bobbing"
- Lua com brilho pulsante + reflexo na água
- 80 partículas de névoa em canvas animado
- **Clima dinâmico** - ondas aceleram quando se aproxima da hora
- **Relâmpagos** ocasionais na última hora
- **Amanhecer cinematográfico** quando libera

### 📜 **Sistema de Lore Dinâmico**
Frases mudam baseadas no tempo restante:

| Tempo Restante | Frase                         |
|----------------|-------------------------------|
| > 24h          | "Aguardando o cartão virar..." |
| < 24h          | "Falta pouco para o limite aumentar..." |
| < 6h           | "O banco está processando..." |
| < 1h           | "A Samara autorizou a compra!" |
| < 10min        | "Cartão prestes a virar!"     |
| Zero           | "VIROU! COMPRA LIBERADA!"     |

### ⛵ **Navio Interativo**
- **Clique no navio** → Fala aleatória do capitão
  - *"Aguardando o cartão da Samara virar..."*
  - *"O banco ainda não liberou."*
  - *"A fatura fecha à meia-noite!"*
  - Mais 5 frases diferentes!
- **Movimento do mouse** → Navio balança e inclina
- **Giroscópio (mobile)** → Câmera se move com o celular

### 💰 **Cofre do Tesouro**
- Barra de progresso enchendo até 100%
- Nome: **"Cofre da Capitã Samara"**
- Quando completa → **explode em moedas animadas**

### 🗺️ **Mapa do Tesouro**
- Botão **"Abrir Mapa do Tesouro"**
- Modal com mapa desenhado em SVG
- **X marca o local** → "Loja da Steam"
- Quando libera → X vira botão de compra

### 👥 **Sistema de Tripulação Online**
Painel no canto superior esquerdo mostrando:
- 🟢 **Capitão Natan** — acordado
- 🟡 **Imediata Samara** — guardando o ouro  
- 🔴 **Matheus** — caindo às vezes (status pisca!)

### 🏆 **Sistema de Conquistas**
Painel de conquistas que aparecem conforme você interage:

| Conquista | Como Desbloquear |
|-----------|------------------|
| ⚓ **Tripulação Antecipada** | Entrar antes de 24h |
| ⏰ **Última Hora** | Testemunhar a última hora |
| 🏴‍☠️ **Testemunhou a Virada** | Estar presente no momento exato |
| 🗺️ **Cartógrafo** | Abrir o mapa do tesouro |
| ⛵ **Conversa com Capitão** | Clicar no navio |

**Conquistas são salvas no localStorage** e persistem entre sessões!

### 🎬 **Final Cinematográfico**
Quando zerar:

### 🎬 **Final Cinematográfico**
Quando zerar:
1. ⚡ **Relâmpago** - flash branco
2. 🌋 **Tela treme** (earthquake effect)
3. 💥 **Som de canhão** disparando
4. 🌅 **Amanhecer** - céu muda para nascer do sol
5. 🎵 **Música aumenta** de volume
6. 🎊 **Confetes** caem pela tela
7. 💰 **Cofre explode** em moedas
8. 🏴‍☠️ **Mensagem aparece** - "LIBEROU! O cartão da Samara virou!"
9. ⚔️ **Botão de compra** direto para a Steam

### 🌅 **Estado "Chegou Atrasado"**
Se abrir **mais de 1 hora depois** da liberação:
- Cenário muda para **manhã ensolarada**
- Aparece: *"Você chegou atrasado... a tripulação já partiu"*
- Botão: **"⛵ COMPRAR NA STEAM"**

### 🎭 **Efeitos Parallax**
- **Mouse** → Lua, navios e elementos se movem
- **Celular** → Giroscópio move a câmera
- Navio **inclina** baseado na posição do mouse

### 🔊 **Áudio Ambiente**
- Som do oceano (baixo volume)
- Sons sintéticos gerados com Web Audio API:
  - 💥 Canhão ao liberar
  - 🔔 Sino ao clicar no título (easter egg)
  - ⚡ Trovão nos relâmpagos
  - 🏆 Toque de sucesso nas conquistas

---

## 🚀 Como Executar

### Opção 1: Servidor Local (Recomendado)

**Python:**
```bash
python -m http.server 8000
```

**Node.js:**
```bash
npx http-server
```

**VS Code:**
1. Instalar extensão **Live Server**
2. Clicar com botão direito no `index.html`
3. **"Open with Live Server"**

### Opção 2: Direto no Navegador

Abra o `index.html` diretamente (duplo clique).

> ⚠️ Algumas funcionalidades podem ter limitação por CORS.

---

## 📂 Estrutura

```
CONTAGEM/
├── index.html       # HTML com estrutura completa
├── styles.css       # 600+ linhas de animações
├── script.js        # Lógica completa (~500 linhas)
└── README.md        # Documentação
```

---

## 🌐 Deploy

### **GitHub Pages**

```bash
git init
git add .
git commit -m "🏴‍☠️ A Virada da Maré - Evento Histórico"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/sea-of-thieves-countdown.git
git push -u origin main
```

Depois: **Settings** → **Pages** → **Source: main**

URL: `https://SEU_USUARIO.github.io/sea-of-thieves-countdown/`

### **Vercel** (1 clique)
1. [vercel.com](https://vercel.com)
2. Import do GitHub
3. Deploy automático

### **Netlify** (Drag & Drop)
1. [netlify.com](https://netlify.com)
2. Arraste a pasta
3. Link gerado

---

## 🎨 Personalização

### Mudar Data
`script.js` linha 7:
```javascript
const TARGET_DATE = new Date('2026-02-14T00:00:00-03:00');
```

### Mudar Mensagens
`index.html`:
```html
<h1 class="celebration-title">LIBEROU! 🏴‍☠️</h1>
<p class="celebration-message">Hora de comprar Sea of Thieves!</p>
```

### Adicionar Frases do Capitão
`script.js` linha ~370:
```javascript
const captainPhrases = [
    "Sua nova frase aqui",
    // ...
];
```

### Mudar Nomes da Tripulação
`index.html`:
```html
<span class="crew-name">Seu Nome</span>
```

---

## 🎮 Easter Eggs

- 🖱️ **Clique no título** → Animação de rotação + som de sino
- ⛵ **Clique no navio** → Fala do capitão
- 🗺️ **Abra o mapa** → Conquista desbloqueada
- 🏆 **F12 Console** → Digite `window.achievements`

---

## 💡 Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Keyframes, transforms, gradients, filters
- **JavaScript Vanilla** - ES6+
- **Canvas API** - Partículas animadas
- **Web Audio API** - Sons sintéticos
- **LocalStorage** - Persistência de conquistas
- **SVG** - Mapa do tesouro e navios
- **DeviceOrientation API** - Giroscópio mobile

---

## 📱 Compatibilidade

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  
✅ Mobile (iOS/Android)  
✅ Tablets

---

## 🐛 Troubleshooting

### Áudio não toca
- Navegadores bloqueiam autoplay
- **Solução:** Clique no botão 🔊

### Conquistas não salvam
- LocalStorage pode estar desabilitado
- **Solução:** Habilite cookies/armazenamento

### Giroscópio não funciona (iOS)
- iOS 13+ requer permissão
- **Solução:** Usuário precisa permitir sensores

### Data incorreta
- Código respeita UTC-3 (Brasil)
- Funciona em qualquer timezone

---

## 📊 Estatísticas do Projeto

- 📄 **~320 linhas** de HTML
- 🎨 **~850+ linhas** de CSS (mobile otimizado!)
- ⚙️ **~900+ linhas** de JavaScript
- 🏆 **5 conquistas** desbloqueáveis
- ✨ **35+ animações** CSS
- 🎵 **5 tipos** de sons dinâmicos
- 🌊 **80 partículas** animadas
- 📱 **100% mobile optimized**

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/melhoria`)
3. Commit (`git commit -m 'Adiciona melhoria'`)
4. Push (`git push origin feature/melhoria`)
5. Pull Request

---

## 📜 Changelog

### v2.0 - A VIRADA DA MARÉ (Evento Histórico)
- ✅ Sistema de lore com frases dinâmicas
- ✅ Navio interativo com falas do capitão
- ✅ Cofre do tesouro com barra de progresso
- ✅ Mapa do tesouro em SVG
- ✅ Sistema de tripulação online
- ✅ Sistema de conquistas persistentes
- ✅ Clima dinâmico (ondas, relâmpagos)
- ✅ Final cinematográfico épico
- ✅ Estado "chegou atrasado"
- ✅ Giroscópio para mobile
- ✅ Explosão de moedas no cofre

### v1.0 - Lançamento Inicial
- Contagem regressiva básica
- Oceano animado
- Navios e lua
- Partículas de névoa

---

## 📧 Créditos

Desenvolvido com 💙 para a comunidade de piratas.

**Tripulação:**
- 🧭 Capitão Natan
- 💰 Imediata Samara
- ⚓ Matheus

---

## 🎯 Roadmap Futuro

- [ ] Música tema original
- [ ] Mais animações de navios
- [ ] Chat ao vivo simulado da tripulação
- [ ] Minigame de esquiva de canhões
- [ ] PWA (instalar como app)
- [ ] Compartilhar conquistas no Twitter/Discord
- [ ] Modo multiplayer com WebSockets
- [ ] Placar de quem ficou mais tempo esperando

---

**Bora zarpar! 🏴‍☠️⚓**

*"A tripulação aguarda o virar da maré..."*

---

**Desenvolvido em 2026 - A Virada da Maré**
