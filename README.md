# Entre Letras

Jogo de palavras em HTML, CSS e JavaScript puro.

## Como jogar

- Leia cada definição e descubra a palavra.
- Cada número representa uma letra e mantém essa correspondência em todas as palavras e na frase.
- Ao preencher uma letra, todas as casas com o mesmo número são atualizadas.
- A partida termina quando todas as palavras e a frase forem descobertas.
- Cada nova partida embaralha a correspondência entre números e letras.

## Executar localmente

Abra `index.html` em um navegador. Não há dependências nem etapa de build.

## Publicar com GitHub Pages

No repositório, acesse **Settings → Pages** e configure **Deploy from a branch**, selecionando a branch `main` e a pasta `/(root)`. Depois de salvar, o GitHub Pages publicará o jogo.

## Conteúdo

As partidas e suas definições ficam no array `PUZZLES`, no próprio `index.html`. Novos desafios podem ser adicionados ali.
