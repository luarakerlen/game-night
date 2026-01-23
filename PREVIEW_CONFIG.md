# Configuração de Preview para Redes Sociais

## ✅ **O que já foi configurado:**

As metatags Open Graph já foram configuradas no `layout.tsx` com:

- **Imagem**: `/artes-investicacao/arte-principal.png` (1600x838px)
- **Título**: "Espírito Lúdico Game Night - Investigação"
- **Descrição**: "Uma noite de mistério e investigação. Reúna sua equipe e venha desvendar este caso! 7 de fevereiro, 18h30."
- **URL**: Configurado para `https://seu-dominio.com.br`

## 🚀 **Para publicar e funcionar:**

### 1. **Atualizar o domínio**
No arquivo `app/layout.tsx`, altere:
```typescript
metadataBase: new URL('https://seu-dominio.com.br'),
```
Substitua `https://seu-dominio.com.br` pelo seu domínio real.

### 2. **Ferramentas para testar**

Antes de publicar, teste o preview:

- **Facebook Debugger**: https://developers.facebook.com/tools/debug/
- **Twitter Card Validator**: https://cards-dev.twitter.com/validator
- **LinkedIn Post Inspector**: https://www.linkedin.com/post-inspector/

### 3. **Como funciona**

Quando alguém compartilhar o link, aparecerá:
- 🖼️ **Imagem principal** (arte-principal.png)
- 📝 **Título** do evento
- 📄 **Descrição** atraente
- 🌐 **Nome do site** (Espírito Lúdico)

### 4. **Dimensões da imagem**

A imagem atual tem **1600x838px** - ideal para:
- ✅ Facebook/Instagram: 1200x630px (recomendado)
- ✅ Twitter: 1200x600px (recomendado)
- ✅ LinkedIn: 1200x627px (recomendado)

### 5. **Após publicar**

1. **Publicar o site** no seu domínio
2. **Usar as ferramentas de debug** para limpar o cache
3. **Testar o compartilhamento** no WhatsApp, Facebook, etc.

## 🔧 **Se precisar ajustar:**

- Para mudar a imagem: substitua o arquivo em `/public/artes-investicacao/arte-principal.png`
- Para alterar texto: edite as metatags no `layout.tsx`
- Para testar local: use ngrok ou similar para ter um URL público
