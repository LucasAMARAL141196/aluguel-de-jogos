<h1 align="center">🎲 AluGames</h1>

<p align="center">
  Página de aluguel de jogos de tabuleiro com controle de status (alugar e devolver), feita com HTML, CSS e JavaScript puro.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Projeto-Acad%C3%AAmico-blue?style=for-the-badge" alt="Projeto acadêmico">
</p>

<p align="center">
  <a href="https://lucasamaral141196.github.io/aluguel-de-jogos/">🔗 <b>Acesse o projeto online</b></a>
</p>

---

## 📌 Sobre o projeto

O **AluGames** simula o painel de uma locadora de jogos de tabuleiro (*boardgames*). Cada jogo aparece em um card com capa, nome e um botão que permite **alugar** ou **devolver**. Ao alugar, a capa fica escurecida e o botão muda para "Devolver".

Foi desenvolvido durante o meu curso de **Análise e Desenvolvimento de Sistemas (ADS)** para praticar **manipulação do DOM**, **eventos** e **organização de CSS** com a metodologia **BEM**, sem frameworks ou bibliotecas.

## ✨ Funcionalidades

- 🕹️ **Listagem de jogos** em cards: Monopoly, Ticket to Ride e Takenoko
- 🔁 **Alternância de status**: o mesmo botão serve para alugar e devolver
- 🌑 **Feedback visual**: o jogo alugado fica com a capa escurecida e o botão com outra cor
- ❓ **Confirmação antes de alugar**, com opção de cancelar
- 💬 **Mensagens ao usuário** ao alugar, devolver ou cancelar
- 🔢 **Contador de jogos alugados**, exibido no console do navegador

## 🛠️ Tecnologias

- **HTML5**: estrutura semântica (`main`, `section`, `ul`, `li`)
- **CSS3**: Flexbox, gradientes, pseudo-elementos (`::after`), `@import` e media query
- **JavaScript (ES6)**: manipulação do DOM, eventos, `classList`, template strings e caixas de diálogo (`alert`, `confirm`, `prompt`)
- **Google Fonts**: tipografia (Chakra Petch e Inter)

## 📂 Estrutura do projeto

```
aluguel-de-jogos/
├── css/
│   ├── _reset.css
│   └── main.css
├── img/
├── js/
│   └── app.js
└── index.html
```

- `_reset.css`: remove margens e bordas padrão do navegador, padroniza o `box-sizing`, tira os marcadores das listas e o sublinhado dos links.
- `main.css`: estilos da página.
- `app.js`: lógica de alugar e devolver os jogos.

## 🚀 Como executar

Não é necessário instalar nada.

```bash
# 1. Clone o repositório
git clone https://github.com/LucasAMARAL141196/aluguel-de-jogos.git

# 2. Entre na pasta do projeto
cd aluguel-de-jogos
```

Depois, abra o arquivo `index.html` no navegador (clique duas vezes nele ou use a extensão *Live Server* do VS Code).

## 🧠 Como funciona

1. Cada card de jogo tem um `id` único (`game-1`, `game-2`, `game-3`).
2. Ao clicar no botão, a função `alterarStatus(id)` localiza o card correspondente.
3. Ela verifica se o jogo já está alugado, olhando se a imagem tem a classe `dashboard__item__img--rented`.
4. Se estiver alugado, as classes são removidas e o jogo volta a ficar disponível.
5. Se não estiver, o usuário confirma o aluguel, e as classes que escurecem a capa e trocam o botão são adicionadas.

## 📚 Conceitos praticados

- Manipulação do DOM (`getElementById`, `querySelector`, `textContent`)
- Manipulação de classes CSS com `classList` (`add`, `remove`, `contains`)
- Eventos com `onclick`
- Estruturas condicionais (`if / else`) e variável de controle (contador)
- Template strings
- Nomenclatura de classes com **BEM**
- Pseudo-elemento `::after` para criar a sobreposição escura
- Reset de CSS e fontes externas

## 🔮 Próximos passos

- [ ] Exibir o contador de jogos alugados na própria página, e não só no console
- [x] Corrigir o contador: começar contando o jogo que já inicia alugado e diminuir ao devolver
- [ ] Validar a resposta do `prompt` (aceitar só números)
- [ ] Guardar os jogos em um array de objetos e gerar os cards com JavaScript
- [ ] Trocar `alert`, `confirm` e `prompt` por mensagens na própria página
- [ ] Trocar `onclick` no HTML por `addEventListener` no JavaScript
- [ ] Usar `button` em vez de link (`href="#"`) nos botões de aluguel
- [ ] Melhorar o layout para celulares e tablets
- [ ] Salvar o status dos jogos no `localStorage`
- [ ] Publicar a versão online com GitHub Pages

## 👨‍💻 Autor

**Lucas Gilson Amaral Santos**
Estudante de Análise e Desenvolvimento de Sistemas (Cursando)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-amaral-08112b35a)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/LucasAMARAL141196)


---

<p align="center">Feito com 💙 e muito aprendizado durante a graduação.</p>
