# App Inatel • Módulo Mercado de Trabalho (Carreiras)

> **Projeto Acadêmico — IHC & Desenvolvimento Front-End**  
> **Instituição:** Instituto Nacional de Telecomunicações (Inatel)  
> **Aluno:** Felipe Fróes Pereira  
> **Matrícula:** 566  
> **Curso:** Engenharia de Software (GES) — 4º Período  
> **Tema:** Mercado de Trabalho (Busca e Candidatura a Vagas de Estágio)

---

## 1. Visão Geral da Funcionalidade

Este projeto implementa uma nova funcionalidade central para o ecossistema móvel do Inatel: a **Central de Carreiras e Estágios (Mercado de Trabalho)**. 

A solução integra o aluno autenticado no portal acadêmico (Felipe Fróes, Matrícula 566) diretamente às oportunidades conveniadas e validadas pelo **Núcleo de Estágios e Serviços Profissionais (NESP)** e centros de P&D do campus (como o **ICC - Centro de Competência Inatel**).

### Principais Destaques:
- **Tecnologias:** React 19, CSS Modules, Lucide React (ícones vetoriais lineares sem excesso de emojis), Vite.
- **Identidade Visual Inatel:** Aplicação da paleta azul institucional (`#003865`, `#005696`, `#0088CC`), tipografia sem serifa, selos de convênio e estados de sistema.
- **Simulação Ponta a Ponta:** Decomposição fiel às 4 fases da Análise Hierárquica de Tarefas (HTA), com input de busca em tempo real, seleção de currículo salvo no perfil e pipeline de acompanhamento visual (Stepper horizontal).
- **Modo Avaliador:** Permite alternar entre a moldura mobile (390px) e o modo fluido responsivo, com atalhos diretos para cada fase do HTA e visualizador integrado da documentação técnica.

---

## 2. Estrutura das 5 Telas Implementadas

1. **Tela 1: Home / Menu Principal do Estudante**
   - Cabeçalho institucional com matrícula e curso.
   - Grade 2x2 dos serviços do aluno (Notas/Faltas, Horário Aulas, Financeiro, Biblioteca).
   - Card em destaque com selo `NOVO` do Mercado de Trabalho e atalho para acompanhamento.
2. **Tela 2: Mural de Vagas com Filtros Interativos**
   - Barra de busca dinâmica por cargo ou tecnologia com botão de limpeza.
   - Chips de filtros ativos: `Modalidade: Estágio ✕`, `Curso: GES ✕` e painel expansível `+ Mais Filtros`.
   - Cards com selos oficiais (`Inatel Selo ✓` / `Parceira ✓`), bolsa-auxílio, carga horária e localidade.
3. **Tela 3: Detalhes da Vaga Selecionada**
   - Informações completas sobre o convênio NESP ativo e unidade de P&D (ICC).
   - Seção de Bolsa-Auxílio e Benefícios (R$ 1.800,00, VT, seguro).
   - Requisitos técnicos formatados e tags de conhecimentos chave (HTML5, CSS3, JS, React, IHC).
   - Botão fixo no rodapé: `CANDIDATAR-SE AGORA`.
4. **Tela 4: Modal de Confirmação de Candidatura**
   - Seleção de currículo: opção pré-selecionada com o arquivo salvo no perfil (`Curriculo_FelipeFroes_2026.pdf`) ou upload alternativo de novo PDF.
   - Alerta de segurança com vinculação automática de histórico escolar e matrícula 566 via SIGA.
   - Botões `CANCELAR` e `CONFIRMAR ENVIO` com animação de processamento assíncrono.
5. **Tela 5: Minhas Candidaturas & Status do Processo**
   - Abas seletoras: `EM ANDAMENTO (X)` e `CONCLUÍDAS (Y)`.
   - Stepper horizontal de 4 etapas: `[Enviado] ➔ [Em Análise] ➔ [Entrevista] ➔ [Resultado]`.
   - Inclusão em tempo real da nova vaga submetida no topo da lista.

---

## 3. Como Executar Localmente

### Pré-requisitos:
- Node.js instalado (v18 ou superior)
- Gerenciador de pacotes `npm`

### Passos:
```bash
# 1. Entrar na pasta do projeto
cd inatel-app-carreiras

# 2. Instalar as dependências (caso ainda não tenha instalado)
npm install

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse o endereço exibido no terminal (geralmente `http://localhost:3000` ou `http://localhost:5173`) no seu navegador.

---

## 4. Como Publicar no GitHub Pages

O projeto já está configurado com `base: './'` no `vite.config.js` e com o pacote `gh-pages` instalado.

Para publicar:
```bash
# 1. Crie um repositório no seu GitHub chamado app-inatel-carreiras
git init
git add .
git commit -m "feat: implementacao completa app inatel mercado de trabalho"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/app-inatel-carreiras.git
git push -u origin main

# 2. Publicar diretamente no branch gh-pages
npm run deploy
```

O comando executará o build de produção e criará a branch `gh-pages` automaticamente. A interface estará acessível publicamente em:
`https://SEU_USUARIO.github.io/app-inatel-carreiras/`

---

## 5. Documentação em PDF Gerada

O arquivo PDF oficial exigido para submissão encontra-se pronto e formatado na raiz do projeto:
- `Documentacao_App_Inatel_FelipeFroes.pdf`

Caso deseje atualizar qualquer texto e recompilar o PDF automaticamente:
```bash
npm run build:pdf
```
O script utiliza o Chrome headless do sistema para compilar o HTML diagramado (`documentacao/documento_entrega.html`) em um PDF A4 vetorial idêntico ao modelo de entrega do Inatel.
