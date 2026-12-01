# MOVI — novo site

Projeto criado do zero em HTML, CSS e JavaScript, com identidade visual inspirada na logo MOVI.

## Estrutura
- `index.html` — conteúdo e estrutura
- `style.css` — identidade visual e responsividade
- `script.js` — menu mobile e ano automático
- `assets/` — logo e fotografias da equipe (quando disponíveis)

## Paleta
A composição usa a lógica aproximada 60/30/10:
- 60% azul-marinho (base)
- 30% azul e ciano (áreas de destaque)
- 10% roxo e verde-limão (acentos pontuais)

## Como visualizar
Abra `index.html` no navegador.

## Publicar no GitHub Pages
Envie o conteúdo desta pasta para a raiz do repositório e mantenha a estrutura de pastas.


## Página de documentos
A página `documentos.html` está ligada pelo botão **Documentos** na navegação.
Os PDFs ficam em `documentos/arquivos/` e são listados por `documentos/manifest.json`.

Exemplo de entrada no manifesto:
```json
{
  "documents": [
    {
      "title": "Relatório do Projeto",
      "description": "Relatório de acompanhamento.",
      "category": "Relatórios",
      "date": "Novembro de 2026",
      "type": "PDF",
      "file": "documentos/arquivos/relatorio.pdf"
    }
  ]
}
```
As categorias aceitas nos filtros são: Relatórios, Apresentações, Registros e Outros.
