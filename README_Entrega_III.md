# 🌎 ONG Esperança Viva — Entrega III  
### *Interatividade e Funcionalidades (Desenvolvimento Front-End Para Web – Turma 005)*

---

## 🎯 Objetivo da Entrega

Esta terceira entrega complementa as Atividades I e II, com foco na **implementação de JavaScript avançado** para transformar a interface estática da ONG Esperança Viva em uma aplicação web mais **dinâmica, interativa e funcional**.  

O projeto demonstra domínio de:
- Manipulação do **DOM**;
- Tratamento de **eventos**;
- **Validação de formulários** via JavaScript;
- Criação de **funções interativas** (como botão “Voltar ao Topo”);
- Organização modular do código com **pasta JS separada**.

---

## 🧩 Estrutura de Pastas

```
ong-esperanca-viva-entrega3/
│
├── index.html
├── projetos.html
├── cadastro.html
│
├── css/
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   └── main.css
│
├── js/
│   ├── main.js
│   ├── formValidation.js
│   ├── router.js
│   ├── templates.js
│   └── mascaras.js
│
└── imagens2/
    ├── logo_ong.jpeg
    ├── logo1.jpg
    ├── adolencentes_platando.jpg
    ├── educação_fisica.jpg
    ├── crianças_aprendendo.jpg
    ├── volutariado_reciclagem.jpg
    └── alimentando_criança.jpg
```

---

## ⚙️ Funcionalidades Implementadas

### 1️⃣ **Manipulação do DOM**
- Sistema de exibição dinâmica com uso de JavaScript modular.  
- SPA (Single Page Application) básico por meio de `router.js` e `templates.js`.

### 2️⃣ **Eventos Interativos**
- **Botão “Voltar ao Topo”**:
  - Aparece automaticamente quando o usuário rola a página.
  - Suave rolagem até o topo com `window.scrollTo({ behavior: "smooth" })`.

### 3️⃣ **Validação de Formulário**
- Implementada no arquivo `formValidation.js` com mensagens de erro amigáveis e alertas visuais em campos obrigatórios.

### 4️⃣ **Design Responsivo**
- Menu hamburguer funcional (`menu-toggle`) para dispositivos móveis.  
- Layout adaptável com `flex` e `grid` definidos nos arquivos CSS.

### 5️⃣ **Animações e Transições**
- Efeitos sutis aplicados em cards, botões e seções usando `transition` e `@keyframes`.

---

## 🧠 Tecnologias Utilizadas

- **HTML5**
- **CSS3 (modularizado)**
- **JavaScript (puro e modular)**
- **Validação W3C** – Todos os arquivos HTML foram testados e aprovados:
  - ✅ `index.html` — sem erros.
  - ✅ `projetos.html` — sem erros.
  - ✅ `cadastro.html` — sem erros.

---

## 🧾 Testes de Validação W3C


## 🧱 Organização do Projeto

| Tipo de Arquivo | Descrição |
|------------------|------------|
| `.html` | Estrutura de cada página (Home, Projetos, Cadastro) |
| `.css` | Estilos visuais separados por componentes |
| `.js` | Lógica e interatividade (DOM, eventos e validações) |
| `/imagens2` | Banco de imagens do site da ONG |

---

## 👩‍💻 Autora

**Cleonice Mariana de Souza (Nice Mariana)**  
📧 lssolutionssolutions@gmail.com  
📱 (11) 97332-6476  
📍 Mogi das Cruzes – SP  

---

## 🔗 Repositório Público

➡️ [Acesse o repositório da Entrega III aqui](https://github.com/lssolutionssolutions-dot/ong-esperanca-viva-entrega3)

---

## 📚 Observações Finais

Este projeto reflete a evolução das entregas anteriores, com foco na **interatividade**, **organização modular** e **boas práticas de acessibilidade** e padronização HTML.  
A implementação foi validada visualmente e tecnicamente para garantir a usabilidade e conformidade com os requisitos da atividade.

---

✳️ *Desenvolvido como parte da disciplina de Desenvolvimento Front-End para Web (ADS – Turma 005).*
