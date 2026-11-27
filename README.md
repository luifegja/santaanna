# Santa Anna Importadora e Distribuidora — site

Site institucional + catálogo (versão aprovada: **opção A · Rota**, v6 de 26/11/2026).
HTML/CSS/JS estático: não tem build, banco de dados nem backend.

## Estrutura
```
index.html                  → redireciona para /opcao-A-rota/site/
opcao-A-rota/site/          → o site (index.html, styles.css, main.js)
opcao-A-rota/design-system/ → tokens.css (cores, fontes, espaçamentos) + página do design system
opcao-A-rota/logo/          → logos em SVG (horizontal, símbolo, mono, favicon)
opcao-A-rota/social/        → posts de Instagram prontos (PNG)
assets/                     → fotos e imagens usadas no site
```
O site usa caminhos relativos (`../design-system/tokens.css`, `../../assets/...`), então **publique a pasta inteira mantendo essa estrutura**.

## Como colocar no ar
1. **Hospedagem:** qualquer hospedagem de site estático (Cloudflare Pages, Netlify, Vercel, servidor próprio com Nginx/Apache). Aponte a raiz para a raiz deste repositório.
2. **Domínio (.com.br):** comprado e gerenciado no registro.br. Aponte o DNS para a hospedagem escolhida.
3. **HTTPS:** ativar o certificado (automático na maioria das hospedagens).
4. Opcional: mover o site para a raiz do domínio (tirar o redirecionamento). Para isso, ajuste os caminhos relativos `../` e `../../` no `opcao-A-rota/site/index.html`.

## Contatos (WhatsApp) já configurados no site
O formulário "Comprar no atacado" monta a mensagem e abre o WhatsApp do atendente escolhido:
- Anna: (13) 99633-7796
- Marcio: (13) 99705-3127
- Lucas: (13) 99808-1313

Os números estão em `opcao-A-rota/site/index.html` (procure por `wa.me`).

## Antes do lançamento
- [ ] Domínio definido e DNS apontado
- [ ] Trocar o `<title>` e as metatags, se quiserem o domínio final nelas
- [ ] Testar o formulário em celular (abre o WhatsApp)
- [ ] Logo: hoje a assinatura diz "IMPORTADORA". A troca para "Importadora e Distribuidora" está pendente de aprovação
