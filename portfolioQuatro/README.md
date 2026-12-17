# Portfólio do 4º semestre

Página do quarto semestre do curso Técnico em Desenvolvimento de Sistemas (SENAI), com foco em Python e Dados.

**[Ver a página publicada](https://guilhermejaraujo15.github.io/PortfolioExpositivo/portfolioQuatro/)**

## O que a página apresenta

1. **Contexto:** o percurso do semestre em lógica de programação com Python.
2. **Prática:** exercícios de sete temas (`.format`, condicionais, listas, laços, tuplas, dicionários e bibliotecas), com notebooks no Google Colab.
3. **Projetos:**

   | Projeto | Tecnologias | Links |
   |---|---|---|
   | Análise de vendas - Agência de Viagens | Python, Flask, Pandas, NumPy, Matplotlib, Seaborn, MySQL | [Repositório](https://github.com/GuilhermeJaraujo15/Data_Analysis_With_Python) |
   | Dashboards utilizando Business Intelligence | Power BI, Excel, Google Analytics, CSV | [Vídeo](https://drive.google.com/file/d/1SAR4fGWIIRNRaIT6ARZWzK8KrZbSkSWl/view?usp=sharing) |
   | Instituto Socrático - Plataforma de Gestão Acadêmica (projeto final, em grupo) | Python, Django, PostgreSQL, scikit-learn, OpenCV, Celery, Tailwind CSS | [Repositório](https://github.com/takathecode/colegio-socratico) · [Vídeo](https://drive.google.com/file/d/1TnxmN9t6b1vLL5BbuKjCOqV9ub71zKoz/view?usp=sharing) |

4. **Formação:** certificados de Python Essentials (Cisco), Criação de Agentes de IA com o Microsoft Foundry (SENAI) e Power BI e Análise de Dados com IA (SENAI).

## Como funciona

- **Navegação:** em computadores, a rolagem da página move os painéis na horizontal. Em tablets, os painéis deslizam com o dedo. No celular, a página é vertical.
- **Idiomas:** o botão PT/EN fica fixo durante a rolagem, e a escolha é salva no navegador.
- **Acessibilidade:** navegação por teclado, textos para leitores de tela e respeito à preferência do sistema por menos animações.

## Tecnologias e organização

HTML, CSS e JavaScript puros, sem bibliotecas nem etapa de build. O único recurso externo carregado é a fonte Montserrat, do Google Fonts.

- `index.html`: estrutura, textos e certificados.
- `styles.css`: estilos e adaptação a cada tamanho de tela.
- `main.js`: dados dos exercícios e projetos, navegação entre painéis e interações.
- `i18n4.js`: traduções para o inglês e troca de idioma.

O símbolo do Python é desenhado com CSS e SVG no próprio `index.html`, sem arquivo de imagem.

## Como ver localmente

Abra a pasta raiz do repositório no VS Code e inicie a extensão Live Server. Depois, acesse `http://127.0.0.1:5500/portfolioQuatro/`.

Use a raiz, e não só esta pasta, porque a página depende de arquivos de fora dela, como o ícone e a página de introdução.

## Como atualizar o conteúdo

- **Exercícios:** lista `projectAreas`, em `main.js`.
- **Projetos:** lista `semesterProjects`, em `main.js`.
- **Certificados:** painel `#certificacoes`, em `index.html`.
- **Traduções:** cada texto em português é uma chave em `i18n4.js` e precisa ser idêntico ao da página. Ao mudar um texto, atualize a chave e a tradução; sem correspondência, ele continua em português na versão em inglês. Ao renomear um projeto, atualize também as chaves dos textos para leitores de tela, como `Tecnologias de <projeto>` e `<link>: <projeto> (abre em nova aba)`.
