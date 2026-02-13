# 🚀 GUIA RÁPIDO - A VIRADA DA MARÉ

## Início Rápido (3 passos)

### 1️⃣ Abrir o Site

**Mais Fácil:**
- Duplo clique no `index.html`

**Recomendado (evita problemas):**
```bash
python -m http.server 8000
```
Depois: http://localhost:8000

### 2️⃣ Explorar Features

✅ **Clique no navio** → Ouça o capitão  
✅ **Abra o mapa** → Conquista desbloqueada  
✅ **Mova o mouse** → Veja o parallax  
✅ **Ative o som** 🔊 → Ouça o oceano  

### 3️⃣ Aguarde a Virada!

⏰ **14/02/2026 00:00** (meia-noite)

---

## 🏆 Como Desbloquear Todas as Conquistas

| # | Conquista | Como Fazer |
|---|-----------|------------|
| 1 | ⚓ Tripulação Antecipada | Entrar antes de 24h da data |
| 2 | ⏰ Última Hora | Ficar online na última hora |
| 3 | 🏴‍☠️ Testemunhou a Virada | Estar presente quando zerar |
| 4 | 🗺️ Cartógrafo | Clicar em "Abrir Mapa" |
| 5 | ⛵ Conversa com Capitão | Clicar no navio |

**Dica:** As conquistas ficam salvas no navegador!

---

## 🎮 Controles

| Ação | Efeito |
|------|--------|
| 🖱️ Mover mouse | Parallax (lua, navios) |
| 🖱️ Clicar no navio | Fala do capitão |
| 🖱️ Clicar no título | Easter egg + som |
| 🗺️ Botão de mapa | Abre mapa SVG |
| 🔊 Botão de som | Liga/desliga áudio |
| 📱 Girar celular | Parallax por giroscópio |

---

## 📲 Mobile

**Funciona perfeitamente!**
- Giroscópio move a câmera
- Touch substitui mouse
- Responsivo completo

---

## 🐛 Problemas Comuns

### "Áudio não toca"
→ Navegadores bloqueiam autoplay  
→ **Solução:** Clique no 🔊

### "Conquistas sumiram"
→ LocalStorage foi limpo  
→ **Solução:** Normal, desbloqueie novamente

### "Giroscópio não funciona (iPhone)"
→ iOS requer permissão manual  
→ **Solução:** Aparecerá um alerta pedindo permissão

### "Partículas lentas"
→ Device antigo  
→ **Solução:** Reduza partículas no código (linha 96 do script.js)

---

## 🎨 Personalizações Rápidas

### Mudar Data
```javascript
// script.js linha 7
const TARGET_DATE = new Date('2026-02-14T00:00:00-03:00');
```

### Mudar Nome do Cofre
```html
<!-- index.html -->
<div class="chest-label">⚱️ Cofre da Capitã Samara</div>
```

### Adicionar Frase do Capitão
```javascript
// script.js linha ~370
const captainPhrases = [
    "Sua frase aqui",
    // ...
];
```

---

## 📦 Deploy Rápido

### Vercel (mais rápido)
1. https://vercel.com
2. Conectar GitHub
3. Pronto!

### Netlify (mais fácil)
1. https://netlify.com
2. Arrasta pasta
3. Pronto!

---

## 📊 Ver Estatísticas

Abra o **Console (F12)** e digite:

```javascript
// Ver conquistas
window.achievements

// Ver data alvo
window.TARGET_DATE

// Resetar conquistas (CUIDADO!)
localStorage.removeItem('seaOfThievesAchievements')
```

---

## 🎯 Timeline das Frases

```
> 24h    → "Ainda estamos em alto mar..."
24h-6h   → "Avistamos terra no horizonte..."
6h-1h    → "Preparem os canhões!"
1h-10min → "Tripulação em posição!"
< 10min  → "É AGORA."
```

---

## 💡 Dicas Pro

✨ **Easter Eggs:**
- Clique várias vezes no título
- Abra o console e veja a arte ASCII
- Espere relâmpagos na última hora

⚡ **Performance:**
- Site leve: ~2MB total
- 60 FPS em mobile
- Não usa bibliotecas externas

🎵 **Áudio:**
- Sons gerados com Web Audio API
- Sem arquivos MP3 pesados
- Volume automático ajustado

---

**Bora aguardar a virada! 🏴‍☠️**

*Mantenha esta página aberta até 14/02/2026 00:00!*
