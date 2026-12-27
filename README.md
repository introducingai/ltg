# luiza gueiros — portfólio

Site estático (HTML, CSS e JavaScript simples, sem build). Abre `index.html` num browser.

- `data.js` — projetos, textos (PT/EN), legendas e paletas
- `app.js` — interações (montagem fotográfica, índice, estudos de caso, idioma)
- `styles.css` — sistema visual
- `img/` — imagens dos projetos

## Publicação e manutenção

O portfólio é independente do ChatGPT. O código, as imagens e a versão de produção estão neste repositório. O arquivo world.js controla O Avesso.

1. Em Settings > Pages, escolha Deploy from a branch, main e / (root).
2. Confira se o domínio personalizado é luizagueiros.com, conforme o arquivo CNAME. Confirme a associação no GitHub antes de apontar o DNS.
3. Gerencie o DNS na Hostinger. Siga o [guia do GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) para o domínio raiz e www. Mantenha registros de e-mail e outros subdomínios separados. Evite DNS curinga.
4. Quando o certificado estiver disponível, ative Enforce HTTPS. Teste o domínio com e sem www, o seletor de idioma e O Avesso.

Após a ativação, alterações em main publicam o site. Para desfazer uma alteração, reverta o commit no GitHub. Preserve o CNAME. Para transferir o site, copie os arquivos estáticos e configure o novo serviço antes de alterar o DNS. Nunca inclua senhas ou chaves no repositório.

## Domínio, e-mail e pesquisa

O domínio raiz é o portfólio público. `www.luizagueiros.com` deve continuar a redirecionar para o domínio canónico. Não é necessário um subdomínio para este site estático.

| Endereço | Finalidade |
|---|---|
| `luizagueiros.com` | Portfólio público, GitHub Pages |
| `www.luizagueiros.com` | Redirecionamento para o portfólio |
| `app.luizagueiros.com` (reservado no plano, não configurado) | Futuro aplicativo ou área de clientes, apenas quando existir serviço |
| `oi@luizagueiros.com` (pendente) | Contacto profissional, encaminhamento para Gmail após ativar o ImprovMX |
| `mail.luizagueiros.com` / `news.luizagueiros.com` (opcionais, não configurados) | Futuros envios transacionais / newsletters, cada qual com autenticação do provedor |

A Hostinger continua a gerir o DNS; não alterar os nameservers, o CNAME do site nem os registros de GitHub Pages ao adicionar e-mail ou outros serviços. Não criar subdomínios apontados para serviços inexistentes. O encaminhamento gratuito do ImprovMX recebe mensagens; o envio como `oi@` requer configuração de saída separada. Antes de publicar o endereço, validar a conta, adicionar os MX/SPF recomendados pelo provedor sem duplicar SPF e testar uma mensagem de ponta a ponta. Ao ativar envio, configurar SPF, DKIM e DMARC do serviço correspondente.

### Google Search Console

1. Entrar no [Google Search Console](https://search.google.com/search-console/) com a conta da Luiza ou da pessoa responsável pelo domínio.
2. Adicionar propriedade **Domínio**: `luizagueiros.com`.
3. Copiar o TXT de verificação fornecido pelo Google e adicioná-lo no DNS da Hostinger, com nome `@`. Não substituir outros TXT. Verificar a propriedade e manter o TXT.
4. Em **Sitemaps**, enviar `https://luizagueiros.com/sitemap.xml`.
5. Em **Inspeção de URL**, testar `https://luizagueiros.com/` e solicitar indexação. A decisão e o prazo de indexação são do Google.
6. Adicionar outros responsáveis em **Configurações > Usuários e permissões** conforme necessário, para manter o controlo independente.

`robots.txt` permite rastreamento e anuncia o sitemap. O sitemap inclui apenas a página canónica e imagens dos projetos; estudos de caso são abertos por fragmentos (`#`) na mesma página, não URLs independentes. Ao adicionar ou remover projetos/imagens, atualizar os itens estáticos de `index.html` e `sitemap.xml`. O site não inventa versões de idioma como URLs separadas.

### Estado em 26/12/2026

A propriedade de domínio foi verificada no Google Search Console (conta Google do responsável pelo domínio), o sitemap foi enviado com estado **Success** e a indexação da página inicial foi solicitada. O Google confirmou a verificação através de CNAME. Preserve o CNAME de verificação do Google (e o TXT de verificação adicional) na Hostinger, além do CNAME de www. A indexação efetiva ainda depende do processamento do Google.
