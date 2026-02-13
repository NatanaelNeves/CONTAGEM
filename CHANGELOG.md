# 📜 Changelog - A Virada da Maré

Todas as mudanças notáveis neste projeto serão documentadas aqui.

---

## [2.0.0] - 2026-02-13 - A VIRADA DA MARÉ 🏴‍☠️

### 🎉 EVENTO HISTÓRICO - Atualização Épica!

Transformação completa do site em uma experiência imersiva de evento histórico.

### ✨ Adicionado

#### 🌊 Sistema de Lore Dinâmico
- Frases mudam baseadas no tempo restante
- 6 frases diferentes dependendo de quanto tempo falta
- Banner "A VIRADA DA MARÉ" no topo
- Contexto narrativo para a espera

#### ⛵ Navio Interativo
- Navio principal clicável
- 8 falas aleatórias do Capitão
- Reação visual ao mouse (inclinação)
- Easter egg desbloqueável

#### 💰 Cofre do Tesouro
- Barra de progresso de 0-100%
- Nome: "Cofre da Capitã Samara"
- Animação de enchimento suave
- **Explosão de moedas** quando completa (30 moedas animadas)
- Física de gravidade nas moedas

#### 🗺️ Mapa do Tesouro
- Botão "Abrir Mapa do Tesouro"
- Modal com mapa SVG desenhado à mão
- Rosa dos ventos, ilhas, ondas
- X marca o local → "Loja da Microsoft"
- Animação de desdobrar ao abrir
- Botão de compra quando libera

#### 👥 Sistema de Tripulação
- Painel lateral com tripulação online
- 3 membros com status diferentes:
  - 🟢 Capitão Natan (acordado)
  - 🟡 Imediata Samara (guardando o ouro)
  - 🔴 Matheus (caindo às vezes - status pisca)
- Animações de status piscando

#### 🏆 Sistema de Conquistas
- 5 conquistas desbloqueáveis
- Persistência no LocalStorage
- Painel lateral direito
- Notificação popup ao desbloquear
- Som especial de sucesso
- Sistema de badges:
  - ⚓ Tripulação Antecipada (< 24h)
  - ⏰ Última Hora (< 1h)
  - 🏴‍☠️ Testemunhou a Virada (no momento exato)
  - 🗺️ Cartógrafo (abrir mapa)
  - ⛵ Conversa com Capitão (clicar navio)

#### 🌊 Clima Dinâmico
- Ondas aceleram quando falta < 1h
- Tempo "tempestuoso" na reta final
- Relâmpagos ocasionais (flash + som de trovão)
- Sons de trovão com Web Audio API

#### 🌅 Estado "Chegou Atrasado"
- Detecta se acessou > 1h depois
- Cenário muda para manhã (nascer do sol)
- Mensagem especial: "Você chegou atrasado..."
- Botão "Entrar no Mar dos Ladrões"
- Animação de sol nascendo

#### 🎬 Final Cinematográfico Melhorado
1. Flash de relâmpago (tela branca)
2. Earthquake effect (tela treme)
3. Som de canhão disparando
4. Amanhecer (gradiente de cores)
5. Música aumenta volume (0.3 → 0.5)
6. Cofre explode em moedas
7. Confetes coloridos
8. Mensagem "LIBEROU!"
9. Botão direto para compra
10. Conquista final desbloqueada

#### 🎮 Interatividade Mobile
- Suporte a giroscópio (DeviceOrientation API)
- Parallax funciona com inclinação do celular
- Touch events otimizados
- Responsividade completa

#### 🎵 Sistema de Áudio Expandido
- Som de canhão ao liberar
- Som de trovão nos relâmpagos
- Som de sino (easter egg no título)
- Som de sucesso nas conquistas
- Todos gerados com Web Audio API (sem MP3)

### 🎨 Melhorado

#### Visual
- Animações mais suaves (transitions)
- Efeitos de brilho melhorados
- Parallax mais responsivo
- Navio inclina com o mouse
- Lua mais imersiva

#### Performance
- Partículas otimizadas
- Animações usando requestAnimationFrame
- Detecção de chegada atrasada
- LocalStorage para conquistas

#### UX
- Feedback visual em todos cliques
- Sons para todas ações
- Hover states melhorados
- Transições suaves entre estados

### 🔧 Corrigido
- Parallax funcionando em todos navegadores
- Áudio não travando
- Conquistas persistindo corretamente
- Responsividade em telas pequenas

### 📱 Mobile
- Giroscópio funcionando
- Touch otimizado
- Layout responsivo melhorado
- Painéis colapsáveis em telas pequenas

---

## [1.0.0] - 2026-01-15 - Lançamento Inicial

### ✨ Adicionado

#### 🌊 Oceano Animado
- 3 camadas de ondas em movimento
- Gradiente de cores noturno
- Efeito de profundidade

#### ⏱️ Contagem Regressiva
- Timer em tempo real
- 4 unidades: Dias, Horas, Minutos, Segundos
- Atualização a cada segundo
- Fuso horário correto (UTC-3)

#### 🚢 Navios Piratas
- 2 navios em SVG
- Movimento de travessia horizontal
- Efeito "bobbing" (balanço)
- Direções opostas

#### 🌙 Lua e Reflexo
- Lua com brilho pulsante
- Reflexo animado na água
- Gradiente realista

#### ✨ Partículas
- 80 partículas de névoa
- Canvas animado
- Física simples de movimento
- Opacidade variável

#### 🎭 Parallax Básico
- Lua move com mouse
- Navios respondem ao cursor
- Reflexo acompanha lua

#### 🎉 Celebração
- Confetes coloridos ao liberar
- Flash de luz
- Mensagem "LIBEROU!"
- Som de canhão

#### 🔊 Áudio
- Som ambiente do oceano
- Botão de mute/unmute
- Volume ajustável (0.3)

#### 📱 Responsivo
- Layout adaptativo
- Mobile friendly
- Tamanhos de fonte escaláveis

---

## Próximas Versões (Planejado)

### [3.0.0] - Futuro
- [ ] Música tema original
- [ ] Chat simulado da tripulação
- [ ] Minigame de esquiva
- [ ] PWA (Progressive Web App)
- [ ] Modo dark/light opcional
- [ ] Compartilhar conquistas (Twitter/Discord)
- [ ] Placar global de tempo de espera
- [ ] WebSocket para multiplayer

---

## Notas de Versão

### Versão 2.0.0
**Tamanho:** ~3 MB  
**Linhas de Código:** ~1400 linhas total  
**Conquistas:** 5 disponíveis  
**Animações CSS:** 30+  
**Sons:** 4 tipos diferentes  

### Versão 1.0.0
**Tamanho:** ~1.5 MB  
**Linhas de Código:** ~500 linhas total  
**Animações CSS:** 15  
**Sons:** 1 tipo  

---

**Desenvolvido com 💙 pela tripulação pirata**

🏴‍☠️ Bora zarpar! ⚓
