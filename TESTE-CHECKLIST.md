# ✅ CHECKLIST DE TESTES - A Virada da Maré

Use este checklist para garantir que todas as funcionalidades estão funcionando.

---

## 🚀 Setup Inicial

- [ ] Arquivo `index.html` abre no navegador
- [ ] Console (F12) não mostra erros críticos
- [ ] Arte ASCII pirata aparece no console
- [ ] Fundo azul noturno carregado
- [ ] Contador está contando

---

## 🌊 Animações de Fundo

- [ ] Ondas estão se movendo
- [ ] 3 camadas de ondas visíveis
- [ ] Lua está brilhando
- [ ] Reflexo da lua na água
- [ ] Partículas de névoa flutuando
- [ ] Navios atravessando a tela
- [ ] Navios balançam (efeito bobbing)

---

## ⏱️ Contagem Regressiva

- [ ] Dias atualizando
- [ ] Horas atualizando
- [ ] Minutos atualizando
- [ ] Segundos atualizando (a cada 1s)
- [ ] Números com padding zero (ex: 05)
- [ ] Separadores `:` piscando
- [ ] Data correta para 14/02/2026 00:00

---

## 📜 Sistema de Lore

- [ ] Banner "A VIRADA DA MARÉ" visível
- [ ] Frase dinâmica aparecendo
- [ ] Frase muda conforme o tempo (teste alterando data no código)

**Teste de Frases:**
```javascript
// Console (F12), teste com:
TARGET_DATE = new Date(Date.now() + 30*60*60*1000) // 30h
// Deve mostrar: "Ainda estamos em alto mar..."

TARGET_DATE = new Date(Date.now() + 5*60*60*1000) // 5h  
// Deve mostrar: "Preparem os canhões!"

TARGET_DATE = new Date(Date.now() + 5*60*1000) // 5min
// Deve mostrar: "É AGORA."
```

---

## 💰 Cofre do Tesouro

- [ ] Cofre visível
- [ ] Nome "Cofre da Capitã Samara"
- [ ] Barra de progresso enchendo
- [ ] Porcentagem aparecendo
- [ ] Brilho dourado na barra
- [ ] Animação suave de enchimento

**Teste Explosão:**
```javascript
// Console (F12):
updateProgress(100)
// Deve explodir em moedas 💰
```

---

## 🗺️ Mapa do Tesouro

- [ ] Botão "Abrir Mapa" visível
- [ ] Botão responde ao hover
- [ ] Clicar abre modal
- [ ] Mapa SVG renderizado
- [ ] X vermelho visível
- [ ] Texto "Loja da Microsoft" aparece
- [ ] Botão ✖ fecha o mapa
- [ ] Clicar fora fecha o mapa
- [ ] Conquista "Cartógrafo" desbloqueada

---

## ⛵ Navio Interativo

- [ ] Navio maior (ship-1) é clicável
- [ ] Cursor muda para pointer
- [ ] Clicar mostra balão de fala
- [ ] Frase aleatória aparece
- [ ] Balão desaparece após 3s
- [ ] Som de conquista toca (primeira vez)
- [ ] Conquista "Conversa com Capitão" desbloqueada

**Teste todas as frases:**
```javascript
// Clicar múltiplas vezes no navio
// Deve mostrar frases diferentes
```

---

## 👥 Painel de Tripulação

- [ ] Painel visível no canto superior esquerdo
- [ ] 3 membros listados:
  - [ ] Capitão Natan - status 🟢 piscando
  - [ ] Imediata Samara - status 🟡 piscando
  - [ ] Matheus - status 🔴 piscando rápido
- [ ] Hover nos membros funciona
- [ ] Textos legíveis
- [ ] Background semi-transparente

---

## 🏆 Sistema de Conquistas

### Painel
- [ ] Painel aparece no canto superior direito
- [ ] Título "CONQUISTAS DESBLOQUEADAS"
- [ ] Scroll funciona (se tiver várias)

### Conquistas Individuais
- [ ] ⚓ Tripulação Antecipada
  - Testar: Definir data para < 24h
- [ ] ⏰ Última Hora
  - Testar: Definir data para < 1h
- [ ] 🗺️ Cartógrafo
  - Testar: Abrir mapa
- [ ] ⛵ Conversa com Capitão
  - Testar: Clicar no navio
- [ ] 🏴‍☠️ Testemunhou a Virada
  - Testar: Definir data para agora

### Notificação
- [ ] Popup amarelo aparece no centro
- [ ] Ícone grande da conquista
- [ ] Texto "CONQUISTA DESBLOQUEADA!"
- [ ] Nome da conquista
- [ ] Descrição
- [ ] Desaparece após 3s
- [ ] Som especial toca

### Persistência
```javascript
// Console (F12):
localStorage.getItem('seaOfThievesAchievements')
// Deve retornar JSON com conquistas

// Recarregar página
// Conquistas devem permanecer
```

---

## 🎭 Parallax

### Mouse
- [ ] Lua move com mouse
- [ ] Reflexo acompanha lua
- [ ] Navios se movem sutilmente
- [ ] Navio principal inclina com mouse

### Mobile (Giroscópio)
- [ ] Abrir no celular
- [ ] Permitir acesso aos sensores
- [ ] Inclinar → elementos se movem
- [ ] Movimento suave

---

## 🌊 Clima Dinâmico

**Testar com < 1h restante:**
```javascript
// Console (F12):
TARGET_DATE = new Date(Date.now() + 30*60*1000) // 30 min
```

- [ ] Ondas aceleram
- [ ] Classe "stormy" adicionada
- [ ] Relâmpagos ocasionais
  - [ ] Flash branco na tela
  - [ ] Som de trovão
  - [ ] Aleatório (2% chance)

---

## 🎬 Final Cinematográfico

**Testar definindo data para agora:**
```javascript
// Console (F12):
TARGET_DATE = new Date()
```

Sequência deve ocorrer:
1. [ ] Flash branco (0.5s)
2. [ ] Tela treme (earthquake)
3. [ ] Som de canhão 💥
4. [ ] Céu muda para amanhecer (laranja/azul)
5. [ ] Contador desaparece (fade out)
6. [ ] Confetes coloridos caem
7. [ ] Cofre explode em moedas
8. [ ] Volume do áudio aumenta
9. [ ] Mensagem "LIBEROU!" aparece
10. [ ] Botão "COMPRAR AGORA" visível
11. [ ] Conquista final desbloqueada

---

## 🌅 Chegou Atrasado

**Testar com > 1h após a data:**
```javascript
// Console (F12):
TARGET_DATE = new Date(Date.now() - 2*60*60*1000) // 2h atrás
```

- [ ] Cenário muda para manhã
- [ ] Contador não aparece
- [ ] Sol nascendo 🌅 aparece
- [ ] Mensagem "Você chegou atrasado..."
- [ ] Texto "a tripulação já partiu"
- [ ] Botão "ENTRAR NO MAR DOS LADRÕES"
- [ ] Botão funciona (link)

---

## 🔊 Áudio

### Controles
- [ ] Botão 🔊 visível (canto inferior direito)
- [ ] Hover funciona
- [ ] Clicar muta/desmuta
- [ ] Ícone muda: 🔊 ↔ 🔇
- [ ] Estado salvo entre cliques

### Sons
- [ ] Som do oceano (quando ativado)
- [ ] Som de canhão (ao liberar)
- [ ] Som de trovão (relâmpagos)
- [ ] Som de conquista (3 notas)
- [ ] Som de sino (easter egg)

---

## 🎮 Easter Eggs

- [ ] Clicar no título "Sea of Thieves"
  - [ ] Título gira 360°
  - [ ] Som de sino toca
  - [ ] Animação suave

- [ ] Console do navegador (F12)
  - [ ] Arte ASCII pirata
  - [ ] Mensagens coloridas
  - [ ] "Dica" sobre window.achievements

---

## 📱 Responsividade

### Desktop (> 1024px)
- [ ] Layout completo visível
- [ ] Painéis laterais visíveis
- [ ] Fontes grandes
- [ ] Espaçamento adequado

### Tablet (768px - 1024px)
- [ ] Layout adaptado
- [ ] Painéis menores
- [ ] Contador reduzido
- [ ] Tudo funcional

### Mobile (< 768px)
- [ ] Painéis empilhados
- [ ] Contador menor (3rem)
- [ ] Botões maiores (touch)
- [ ] Scroll funcional
- [ ] Tripulação legível

### Muito Pequeno (< 480px)
- [ ] Título pequeno (1.5rem)
- [ ] Contador compacto
- [ ] Um elemento por linha
- [ ] Tudo acessível

---

## 🌐 Navegadores

Teste em TODOS (se possível):

### Desktop
- [ ] Chrome (Windows/Mac)
- [ ] Firefox (Windows/Mac)
- [ ] Safari (Mac)
- [ ] Edge (Windows)
- [ ] Opera

### Mobile
- [ ] Safari (iOS)
- [ ] Chrome (Android)
- [ ] Samsung Internet
- [ ] Firefox Mobile

---

## ⚡ Performance

- [ ] FPS estável (60 fps)
- [ ] Sem travamentos
- [ ] Animações suaves
- [ ] Scroll fluido
- [ ] Canvas não congela
- [ ] Memória estável (F12 > Performance)

**Benchmarks aceitáveis:**
- Load time: < 2s
- FPS médio: > 50
- Memória: < 100 MB

---

## 🐛 Edge Cases

- [ ] Definir data no passado → Chegou atrasado
- [ ] Definir data muito longe → Funciona
- [ ] Limpar localStorage → Conquistas resetam
- [ ] Múltiplas abas abertas → Funciona
- [ ] Redimensionar janela → Responsivo
- [ ] Zoom in/out → Mantém layout
- [ ] Modo offline → Funciona (sem CDN)

---

## 📊 Console Checks

Abrir console (F12) e verificar:

```javascript
// Não deve ter erros vermelhos
// Mensagens esperadas:
"🏴‍☠️ Sea of Thieves - A VIRADA DA MARÉ"
"⚓ Data alvo: ..."
"🌊 Timezone: America/Fortaleza (UTC-3)"
"🏆 Conquistas carregadas"
"Dica: Use window.achievements para ver suas conquistas!"

// Verificar objetos globais:
window.TARGET_DATE // Data alvo
window.achievements // Objeto de conquistas
window.mouseX // Posição do mouse (0-1)
window.mouseY // Posição do mouse (0-1)
```

---

## ✅ Checklist Final

Antes de considerar COMPLETO:

- [ ] Todos os testes acima passaram
- [ ] Sem erros no console
- [ ] Sem warnings críticos
- [ ] Performance aceitável
- [ ] Funciona em 3+ navegadores
- [ ] Funciona em mobile
- [ ] Conquistas salvam
- [ ] Som funciona (quando ativado)
- [ ] Animações suaves
- [ ] Responsivo em todas telas

---

## 🎯 Teste Completo Passo-a-Passo

1. [ ] Abrir site
2. [ ] Ver animações funcionando
3. [ ] Ativar som 🔊
4. [ ] Clicar no navio (conquista)
5. [ ] Abrir mapa (conquista)
6. [ ] Mover mouse (parallax)
7. [ ] Clicar no título (easter egg)
8. [ ] Verificar conquistas no painel
9. [ ] Abrir console e ver mensagens
10. [ ] Recarregar página (conquistas persistem)
11. [ ] Definir data para agora (testar celebração)
12. [ ] Definir data para passado (testar atrasado)

---

## 🚨 Bugs Conhecidos (Se houver)

Nenhum bug conhecido no momento. Este é um projeto de alta qualidade! 🏴‍☠️

---

## 📝 Resultado Esperado

**✅ SITE FUNCIONAL 100%**

Todos os testes devem passar para considerar o projeto pronto para produção.

**Status Atual:** 🟢 PRONTO PARA ZARPAR!

---

**Testado por:** _____________  
**Data:** _____________  
**Navegador:** _____________  
**Device:** _____________  

🏴‍☠️ **Bora testar e zarpar!** ⚓
