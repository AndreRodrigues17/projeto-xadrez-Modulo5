# projeto-xadrez-Modulo5

## O projeto

Coleção de peças de xadrez (brancas e pretas), com um server Express e uma app React.

- André: Feature A (POST /api/pecas e Formulario.jsx), mais o filtro por cor, a pesquisa por nome e o contador "A mostrar X de Y"
- Rafa: Feature B (DELETE /api/pecas/:id e o botão Apagar no Item.jsx)

## Como correr a app

```
git clone https://github.com/AndreRodrigues17/projeto-xadrez-Modulo5.git
cd projeto-xadrez-Modulo5
npm install
cd client
npm install
```

São precisos dois terminais abertos ao mesmo tempo.

Terminal 1, na pasta `projeto-xadrez-Modulo5`:

```
node server.js
```

Terminal 2, na pasta `projeto-xadrez-Modulo5/client`:

```
npm run dev
```

Abrir `http://localhost:5173` no browser. O server fica em `http://localhost:3001`.

## API

### Item de exemplo

```json
{ "id": 1, "name": "Cavalo", "value": 3, "color": "Branca" }
```

- `id`: número, criado pelo server (maior id existente + 1)
- `name`: texto, obrigatório
- `value`: número, 0 ou mais (o Rei tem 0)
- `color`: "Branca" ou "Preta", obrigatório

### GET /api/pecas

- Recebe: nada
- Responde: 200 com a lista de itens (array)

### POST /api/pecas

- Recebe: `{ "name": "...", "value": 0, "color": "Branca" }` (sem id)
- Se faltar o nome ou a cor, ou o valor for menor que 0: 400 com `{ "error": "mensagem" }` e não guarda
- Se estiver bem: 201 com o item criado, já com id

### DELETE /api/pecas/:id

- Recebe: o id no endereço
- Se existe: 204, sem corpo
- Se não existe: 404 com `{ "error": "mensagem" }`

## Revisão do colega

### André sobre a feature B do Rafa

A feature do Rafa apaga uma peça. O botão Apagar do Item.jsx chama o onDelete com o id, e o App.jsx manda um DELETE ao server. A rota procura a peça pelo id: se não existe responde 404, e se existe tira-a do array, grava no pecas.json e responde 204. Está bem feito que a peça só saia da lista depois de o server confirmar. O que eu mudava era pedir confirmação antes de apagar, para não se perder uma peça por engano.

### Rafa sobre a feature A do André

A feature do André serve para acrescentar uma peça. No client, o Formulario.jsx tem três campos (nome, valor e cor), e ao enviar manda um POST ao server com esses dados em JSON. Enquanto espera, o botão fica desligado. No server, a rota valida o pedido: o nome tem de ser texto e não pode estar vazio, a cor tem de ser Branca ou Preta, e o valor tem de ser um número igual ou maior que 0. Se alguma coisa falhar, responde 400 com uma mensagem e não guarda nada. Se estiver tudo bem, cria um id novo (o maior id mais 1), grava a peça no pecas.json e responde 201. De volta ao client, uma peça nova entra na lista sem recarregar a página e, se houver erro, a mensagem aparece junto ao formulário. Uma coisa bem feita: o botão fica desligado enquanto envia, por isso não se envia a mesma peça duas vezes. Uma coisa que eu mudava: validava também no client antes de enviar, para o erro aparecer sem ir ao server.

## Registo da semana

- 26/11: escolhemos o tema peças de xadrez, criámos o repositório e escrevemos o contrato da API. O André fez o server base, o pecas.json, o GET, o POST e o Formulario.jsx. O Rafa fez o client base, o componente Item, a rota DELETE e o botão Apagar.
- 27/11: acrescentar o filtro por cor, a pesquisa por nome e o "A mostrar X de Y", e escrever no README as instruções para correr a app.
- 30/11: corrigir o POST para responder 400 quando o nome não é texto.
- 02/12: o Rafa mudou a pesquisa para procurar pelo início do nome.

## Uso de IA

Usamos IA para fazer e perceber partes do codigo que não conseguisse fazer assim como para aprender.

## Funcionamento Limpo em outra PASTA
