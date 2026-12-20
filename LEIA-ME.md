# Site Bruno Omena Advocacia

A pasta `dist/` é o site pronto. Para publicar, envie **o conteúdo dela** à hospedagem.
Para ver no computador, abra `dist/index.html` no navegador.

## Antes de publicar

1. Abra `src/data/site.ts` e preencha `url` com o domínio definitivo (ex.: `https://www.seudominio.com.br`).
   Isso ativa a prévia com imagem no WhatsApp e nas redes, o endereço canônico e o `sitemap.xml`.
2. Rode `npm run build` para gerar a `dist/` novamente.

## Onde alterar

| O quê | Arquivo |
| --- | --- |
| Telefone, e-mail, OAB, mensagem do WhatsApp, descrição para buscadores | `src/data/site.ts` |
| Áreas de atuação e explicação curta de cada item | `src/data/areas.ts` |
| Conteúdo do "Conheça mais" | `src/temas/` (um arquivo por área) |
| Textos das demais seções | `src/components/` |
| Cores e fontes | `src/index.css` |

## Como alterar ou incluir um "Conheça mais"

Cada arquivo de `src/temas/` reúne os temas de uma área. Um tema começa com `# nome-do-tema`, e cada
parte dele com `## Título`. `- ` cria um item de lista e `**texto**` deixa em negrito.

- **Alterar:** edite o texto e rode `npm run build`.
- **Incluir:** acrescente o tema ao arquivo da área e um item com o mesmo `slug` em `src/data/areas.ts`.
  O nome vira o endereço da página: use letras minúsculas, sem acentos e com hífens.

As partes "Documentos úteis" e "Base legal" aparecem em destaque ao final da página.
A data da última revisão fica em `src/components/PaginaDoTema.tsx`.

## Comandos

- `npm install`: instala as dependências (primeira vez)
- `npm run dev`: abre o site em modo de edição
- `npm run build`: gera a versão final em `dist/`

Os arquivos originais da logomarca e da fotografia permanecem nesta pasta e não vão para o site publicado.
