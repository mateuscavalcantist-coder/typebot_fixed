# Configuração de Analytics - Typebot de Vendas

Este documento descreve como configurar o Google Analytics e Facebook Pixel para rastreamento de conversão.

## Google Analytics

### Passo 1: Criar conta no Google Analytics
1. Acesse [Google Analytics](https://analytics.google.com/)
2. Crie uma nova propriedade
3. Copie o ID de rastreamento (formato: `G-XXXXXXXXXX`)

### Passo 2: Adicionar ID ao projeto
1. Abra o arquivo `client/index.html`
2. Procure por `G-XXXXXXXXXX` (aparece 2 vezes)
3. Substitua por seu ID real do Google Analytics

### Eventos rastreados:
- `page_view` - Quando o usuário entra na página
- `form_start` - Quando o formulário começa
- `name_entered` - Quando o usuário insere o nome
- `ai_question_answered` - Resposta sobre IA
- `money_question_answered` - Resposta sobre ganhos
- `conversion_completed` - Quando o fluxo é completado
- `whatsapp_clicked` - Quando clica em "acessar"

---

## Facebook Pixel

### Passo 1: Criar Pixel no Facebook
1. Acesse [Facebook Business Manager](https://business.facebook.com/)
2. Vá para **Ferramentas** → **Pixels**
3. Crie um novo Pixel
4. Copie o ID do Pixel (formato: números)

### Passo 2: Adicionar ID ao projeto
1. Abra o arquivo `client/index.html`
2. Procure por `XXXXXXXXXX` (aparece 3 vezes na seção Facebook Pixel)
3. Substitua por seu ID do Pixel

### Eventos rastreados:
- `PageView` - Visualização de página
- `Lead` - Quando o fluxo é completado (conversão)
- `Purchase` - Quando clica em "acessar" (ação final)

---

## Verificar se está funcionando

### Google Analytics
1. Acesse sua propriedade no Google Analytics
2. Vá para **Tempo real** → **Eventos**
3. Abra o Typebot e veja os eventos aparecendo em tempo real

### Facebook Pixel
1. Abra o Pixel no Facebook Business Manager
2. Vá para **Testes** → **Teste seu Pixel**
3. Abra o Typebot em outra aba
4. Veja os eventos sendo registrados

---

## Estrutura de Rastreamento

O arquivo `client/src/lib/analytics.ts` contém todas as funções de rastreamento:

```typescript
// Exemplo de uso:
import { analytics } from "@/lib/analytics";

// Rastrear entrada de nome
analytics.nameEntered("João Silva");

// Rastrear conversão
analytics.conversionCompleted("João Silva");

// Rastrear clique em WhatsApp
analytics.whatsappClicked("João Silva");
```

---

## Dados coletados

Cada evento inclui:
- **timestamp**: Data e hora do evento
- **user_name**: Nome do usuário (quando disponível)
- **answer**: Resposta do usuário (em perguntas)
- **value**: Valor de conversão (padrão: 1)
- **currency**: Moeda (BRL)

---

## Dicas de Otimização

1. **Configurar conversão no Google Analytics**: Defina `conversion_completed` como meta
2. **Criar audiência no Facebook**: Use os eventos para criar audiências customizadas
3. **Rastrear ROI**: Compare custo de anúncios com conversões rastreadas
4. **A/B Testing**: Use os dados para testar diferentes mensagens

---

## Suporte

Para mais informações:
- [Google Analytics Help](https://support.google.com/analytics)
- [Facebook Pixel Documentation](https://developers.facebook.com/docs/facebook-pixel)
