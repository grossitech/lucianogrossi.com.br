# lucianogrossi.com.br

Site pessoal de **Luciano Grossi** — profissional sênior em Governança de Dados, entusiasta de Machine Learning & Web3.

🌐 **[lucianogrossi.com.br](https://lucianogrossi.com.br)**

---

## Sobre

Site estático hospedado via **GitHub Pages**, sem framework, sem bundler, sem dependências — HTML, CSS e JavaScript puros.

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Homepage / portfólio |
| `/gerador-link-whatsapp/` | Ferramenta: gerador de link direto para WhatsApp |
| `/contador-caracteres/` | Ferramenta: contador de caracteres por rede social |
| `/snake/` | Ferramenta: jogo da cobrinha estilo Nokia 3310/3320 |
| `/pizza-day/` | Ferramenta: contagem do Bitcoin Pizza Day com preço do BTC ao vivo |
| `/osint/` | Ferramenta: catálogo de ferramentas de OSINT com busca (dados em `osint/ferramentas.json`) |
| `/artigos/` | Índice dos artigos |
| `/artigos/osint/` | Série de 8 artigos sobre OSINT, com foco em privacidade e proteção |
| `/artigos/curtas-com-ia/` | Série de 9 artigos sobre curtas com IA, do roteiro à entrega |
| `/audiovisual/` | Curtas: índice dos filmes |
| `/audiovisual/agent-cookie/` | Página do curta Agent Cookie: vídeo, ficha técnica, prêmios e os bastidores com os prompts |
| `/venca-os-mitos-que-sabotam-sua-carreira/` | Landing page do livro |

## Design

A identidade visual (cores, tipografia, componentes e regras para páginas novas) está em [`DESIGN.md`](DESIGN.md). Toda mudança visual no site atualiza esse arquivo.

## Stack

- HTML5 · CSS3 · JavaScript (vanilla)
- Fontes: [DM Sans](https://fonts.google.com/specimen/DM+Sans) e [DM Mono](https://fonts.google.com/specimen/DM+Mono) via Google Fonts
- Hospedagem: GitHub Pages
- Domínio: Registro.br com DNS apontando para GitHub Pages

## Deploy

O deploy é automático a cada `git push` na branch `main`.

```bash
git add .
git commit -m "sua mensagem"
git push
```

---

© Luciano Grossi
