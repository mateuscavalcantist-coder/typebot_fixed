# 📊 Guia Completo: Google Analytics e Facebook Pixel

## 🔧 PARTE 1: CONFIGURAÇÃO INICIAL

### Google Analytics

#### Passo 1: Criar conta no Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com/)

1. Clique em **Começar** (ou **Get Started**)

1. Preencha os dados:
  - **Nome da conta**: "Typebot Vendas" (ou seu nome)
  - **Propriedade**: "Typebot - Produtos Virais"
  - **Fuso horário**: Brasil (UTC-3)
  - **Moeda**: BRL

#### Passo 2: Obter ID de Rastreamento

1. Após criar, você receberá um **ID de Rastreamento** (formato: `G-XXXXXXXXXX`)

1. **Copie este ID** - você precisará dele

#### Passo 3: Adicionar ao seu Typebot

1. Abra o arquivo: `.h/tindeclientxml`

1. Procure por `G-XXXXXXXXXX` (aparece 2 vezes)

1. Substitua por seu ID real

1. **Salve o arquivo**

**Exemplo:**

```html
<!-- Antes -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>

<!-- Depois -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC123DEF45"></script>
```

---

### Facebook Pixel

#### Passo 1: Criar Pixel no Facebook

1. Acesse [Facebook Business Manager](https://business.facebook.com/)

1. Clique em **Ferramentas** (canto inferior esquerdo)

1. Procure por **Pixels** (em Dados e Privacidade)

1. Clique em **Criar um Pixel**

1. Preencha:
  - **Nome do Pixel**: "Typebot Vendas"
  - **URL do site**: sua URL do Typebot

1. Clique em **Criar Pixel**

#### Passo 2: Obter ID do Pixel

1. Após criar, você receberá um **ID do Pixel** (números, ex: `123456789`)

1. **Copie este ID** - você precisará dele

#### Passo 3: Adicionar ao seu Typebot

1. Abra o arquivo: `client/index.html`

1. Procure por `XXXXXXXXXX` (aparece 3 vezes na seção Facebook Pixel)

1. Substitua por seu ID real

1. **Salve o arquivo**

**Exemplo:**

```html
<!-- Antes -->
fbq('init', 'XXXXXXXXXX');

<!-- Depois -->
fbq('init', '123456789');
```

---

## 📈 PARTE 2: VISUALIZAR DADOS EM TEMPO REAL

### Google Analytics - Tempo Real

#### Como acessar:

1. Abra [Google Analytics](https://analytics.google.com/)

1. Selecione sua **Propriedade** (Typebot)

1. No menu esquerdo, clique em **Tempo real**

1. Selecione **Eventos**

#### O que você verá:

- **Eventos em tempo real** conforme os usuários interagem

- Cada clique, resposta e ação aparece imediatamente

- Mostra o nome do evento e dados associados

#### Eventos que você rastreará:

- `page_view` - Usuário entra na página

- `form_start` - Usuário começa o formulário

- `name_entered` - Nome inserido

- `ai_question_answered` - Resposta sobre IA

- `money_question_answered` - Resposta sobre ganhos

- `conversion_completed` - Fluxo completado ✅

- `whatsapp_clicked` - Clique em "acessar" 🎯

**Dica:** Abra seu Typebot em outra aba e veja os eventos aparecendo em tempo real!

---

### Facebook Pixel - Teste em Tempo Real

#### Como acessar:

1. Acesse [Facebook Business Manager](https://business.facebook.com/)

1. Vá para **Ferramentas** → **Pixels**

1. Selecione seu **Pixel**

1. Clique em **Testes** (ou **Testing**)

1. Clique em **Teste seu Pixel**

#### O que você verá:

- **Eventos sendo registrados** conforme você interage

- Mostra se o Pixel está funcionando corretamente

- Lista todos os eventos enviados

#### Como testar:

1. Abra seu Typebot em outra aba

1. Preencha o fluxo completo (nome, respostas, etc.)

1. Volte para o Facebook e veja os eventos sendo registrados

**Dica:** Procure por eventos como:

- `PageView` - Visualização de página

- `Lead` - Conversão (quando completa o fluxo)

- `Purchase` - Clique em "acessar"

---

## 📊 PARTE 3: VISUALIZAR RELATÓRIOS DETALHADOS

### Google Analytics - Relatórios

#### Acessar Relatórios:

1. No menu esquerdo, clique em **Relatórios**

1. Selecione **Aquisição** → **Visão geral**

#### Métricas importantes:

- **Usuários**: Quantas pessoas visitaram

- **Sessões**: Quantas vezes visitaram

- **Taxa de rejeição**: % que saíram sem interagir

- **Duração média da sessão**: Tempo médio gasto

#### Ver Eventos Específicos:

1. Vá para **Relatórios** → **Engajamento** → **Eventos**

1. Você verá:
  - Cada evento rastreado
  - Quantas vezes foi acionado
  - Dados associados (nome do usuário, resposta, etc.)

---

### Facebook Pixel - Relatórios

#### Acessar Relatórios:

1. Vá para **Ferramentas** → **Pixels**

1. Selecione seu **Pixel**

1. Clique em **Análise**

#### Métricas importantes:

- **Eventos**: Quantos eventos foram registrados

- **Conversões**: Quantas pessoas completaram o fluxo

- **Valor de conversão**: Valor total (se configurado)

- **Taxa de conversão**: % de visitantes que converteram

---

## 🎯 PARTE 4: CONFIGURAR METAS E CONVERSÕES

### Google Analytics - Criar Metas

#### Passo 1: Acessar Metas

1. Vá para **Administração** (engrenagem no canto inferior esquerdo)

1. Selecione sua **Propriedade**

1. Clique em **Metas**

1. Clique em **Criar Meta**

#### Passo 2: Configurar Meta de Conversão

1. **Nome da meta**: "Conversão Completa"

1. **Tipo**: Selecione **Evento**

1. **Nome do evento**: `conversion_completed`

1. **Valor**: 1 (ou deixe em branco)

1. Clique em **Criar**

#### Passo 3: Criar Meta de Clique WhatsApp

1. Repita o processo

1. **Nome da meta**: "Clique WhatsApp"

1. **Nome do evento**: `whatsapp_clicked`

1. Clique em **Criar**

**Resultado:** Agora você verá quantas pessoas completaram o fluxo e clicaram em "acessar"!

---

### Facebook Pixel - Configurar Conversões

#### Passo 1: Acessar Conversões

1. Vá para **Ferramentas** → **Pixels**

1. Selecione seu **Pixel**

1. Clique em **Conversões**

1. Clique em **Criar Conversão**

#### Passo 2: Configurar Conversão

1. **Nome**: "Lead - Typebot"

1. **Tipo de evento**: Selecione **Lead**

1. **Evento de origem**: `Lead`

1. Clique em **Criar**

#### Passo 3: Criar Conversão de Compra

1. Repita o processo

1. **Nome**: "Acesso WhatsApp"

1. **Tipo de evento**: Selecione **Purchase**

1. **Evento de origem**: `Purchase`

1. Clique em **Criar**

---

## 💡 PARTE 5: DICAS E BOAS PRÁTICAS

### Como Interpretar os Dados

#### Taxa de Conversão

```
Taxa de Conversão = (Conversões / Visitantes) × 100

Exemplo:
- 100 visitantes
- 25 conversões
- Taxa = 25%
```

#### Funil de Conversão

```
Visitantes: 100
↓
Iniciam formulário: 80 (80%)
↓
Inserem nome: 70 (70%)
↓
Respondem IA: 60 (60%)
↓
Respondem dinheiro: 55 (55%)
↓
Clicam WhatsApp: 45 (45%)
```

### Otimizar Conversão

1. **Identificar queda**: Onde as pessoas saem?

1. **Testar mudanças**: Mude mensagens, cores, ordem

1. **Medir impacto**: Compare antes e depois

1. **Repetir**: Teste continuamente

---

## 🔗 PARTE 6: INTEGRAÇÃO COM ANÚNCIOS

### Google Ads

1. Vá para [Google Ads](https://ads.google.com/)

1. Clique em **Ferramentas** → **Conversões**

1. Importe suas metas do Google Analytics

1. Use para otimizar seus anúncios

### Facebook Ads

1. Vá para [Facebook Ads Manager](https://business.facebook.com/adsmanager/)

1. Clique em **Ferramentas** → **Pixels**

1. Selecione seu Pixel

1. Use para criar audiências customizadas

1. Crie anúncios para pessoas que visitaram seu Typebot

---

## 🚀 PARTE 7: CHECKLIST DE CONFIGURAÇÃO

- [ ] Criar conta Google Analytics

- [ ] Obter ID de Rastreamento (G-XXXXXXXXXX)

- [ ] Adicionar ID ao arquivo `client/index.html`

- [ ] Criar Pixel no Facebook

- [ ] Obter ID do Pixel

- [ ] Adicionar ID do Pixel ao arquivo `client/index.html`

- [ ] Fazer deploy/publicar o Typebot

- [ ] Testar Google Analytics em tempo real

- [ ] Testar Facebook Pixel em tempo real

- [ ] Criar metas no Google Analytics

- [ ] Criar conversões no Facebook Pixel

- [ ] Monitorar dados por 24-48 horas

- [ ] Analisar resultados

- [ ] Otimizar baseado em dados

---

## 📞 SUPORTE

Se tiver dúvidas:

- **Google Analytics**: [Google Analytics Help](https://support.google.com/analytics)

- **Facebook Pixel**: [Facebook Pixel Documentation](https://developers.facebook.com/docs/facebook-pixel)

- **Seu projeto**: Consulte o arquivo `ANALYTICS_SETUP.md`

---

## 🎓 EXEMPLO PRÁTICO

### Cenário: Você quer saber quantas pessoas completaram o fluxo

#### No Google Analytics:

1. Vá para **Relatórios** → **Engajamento** → **Eventos**

1. Procure pelo evento `conversion_completed`

1. Veja quantas vezes foi acionado

1. Divida pelo número total de visitantes para obter taxa

#### No Facebook Pixel:

1. Vá para **Ferramentas** → **Pixels** → **Análise**

1. Procure pela conversão "Lead - Typebot"

1. Veja quantas conversões foram registradas

1. Compare com o número de visualizações de página

---

**Pronto! Agora você sabe como rastrear e analisar seus dados! 🎉**

