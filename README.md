# Portfólio — Guilherme Narde da Lapa

Site estático (HTML + CSS + JS, sem build). Tudo o que aparece vem de `data.js`.

## Registrar um projeto novo
1. Abra `data.js` e copie um bloco dentro de `projetos: [ ... ]`.
2. Edite `titulo`, `ano`, `tipo`, `areas` (`seguranca`, `cloud`, `fullstack`, `ia`), `resumo`, `pontos`, `stack` e `links`.
3. `destaque: true` deixa o cartão com largura dupla. Use em no máximo 2 ou 3 projetos.
4. Sem `links`, o cartão não mostra links; com `privado: true`, mostra "Código privado".
5. Para usar um print no lugar da capa gerada, salve em `img/` e coloque `imagem: "img/nome.png"` (formato 16:9).
6. `premio: "1º lugar"` põe um selo dourado na capa.
7. `video: "img/x.webm"` deixa a capa animada (toca só quando aparece na tela); `galeria` mostra imagens e vídeos ao abrir o projeto.

## Categorias
Ficam em `categorias` no `data.js` (id, nome, cor). Viram os filtros e as paradas do mapa do topo; clicar numa parada filtra os projetos.
Um projeto entra numa categoria pelo id dela em `areas`.

## Idiomas
Português (`data.js`), espanhol (`data.es.js`) e inglês (`data.en.js`). Ao criar um projeto, adicione a tradução em `projetos` nos dois arquivos com o mesmo id; o que faltar aparece em português.

A escolha segue esta ordem:
1. `?lang=pt`, `?lang=es` ou `?lang=en` no endereço (é o que o seletor do topo usa); fica salvo no navegador.
2. A última escolha salva.
3. O país do IP do visitante: país de língua espanhola abre em espanhol, de língua portuguesa em português.
4. Outros países, ou se a consulta falhar ou passar de 1,5 s: o idioma do navegador, se for um dos três; senão, inglês.

A consulta do país usa o serviço externo `api.country.is`, que recebe o IP do visitante. O site guarda só o país, até a aba ser fechada.

## Tema
Claro ou escuro automaticamente, conforme a preferência do aparelho. Não há botão.

## Ver localmente
    python3 -m http.server 8000   # depois abra http://localhost:8000

## Publicar (GitHub Pages)
Repositório público → Settings → Pages → Branch `main`, pasta `/ (root)`.
