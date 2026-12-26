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
