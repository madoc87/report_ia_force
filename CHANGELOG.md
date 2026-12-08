# Histórico de Alterações do Projeto Report IA Force

Este documento detalha as etapas de configuração e desenvolvimento realizadas no projeto "Report IA Force" até o momento. Ele serve como um guia para retomar o trabalho ou para um novo desenvolvedor entender o estado atual do projeto.

## 1. Análise Inicial e Configuração do Backend

*   **Análise dos READMEs:** Foram lidos os arquivos `README.md` da raiz, `backend/README.md` e `frontend/README.md` para entender a visão geral do projeto e os requisitos iniciais.
*   **Configuração Inicial do Backend (`backend/`):**
    *   O arquivo `backend/package.json` foi verificado. As dependências `cors`, `dotenv`, `express`, `node-fetch` já estavam presentes.
    *   O arquivo `backend/index.js` foi refatorado para atuar como um proxy para a API da Hablla.
    *   **Funcionalidades Implementadas no Backend:**
        *   Rotas para `/api/cards`, `/api/tags`, `/api/sectors` para buscar dados da API da Hablla.
        *   Lógica de paginação implementada na função `fetchHabllaAPI` para garantir que todos os resultados sejam buscados.
        *   Tratamento de erros básico para requisições à API externa.
    *   **Depuração do Backend:**
        *   Adicionados `console.log` em `backend/index.js` para verificar o carregamento das variáveis de ambiente (`WORKSPACE_ID_HABLLA`, `API_TOKEN_HABLLA`) e para logar a URL exata das requisições feitas à API da Hablla.
        *   **Correção Importante:** Foi identificado e corrigido o problema onde o cabeçalho `Authorization` no backend estava enviando "Bearer " antes do token, quando a API da Hablla esperava apenas o token. O código foi ajustado para enviar somente o token.

## 2. Configuração e Desenvolvimento do Frontend

*   **Estrutura Inicial do Frontend (`frontend/`):**
    *   O diretório `frontend/` estava vazio, exceto pelo `README.md`.
    *   A estrutura de um projeto React com Vite e TypeScript foi criada manualmente (devido a restrições do ambiente CLI para `npm create vite`):
        *   `frontend/package.json` (com dependências básicas de React, Vite, TypeScript).
        *   `frontend/vite.config.ts`
        *   `frontend/tsconfig.json`
        *   `frontend/tsconfig.node.json`
        *   `frontend/index.html`
        *   `frontend/src/main.tsx`
        *   `frontend/src/App.tsx`
        *   `frontend/src/index.css`
        *   `frontend/src/App.css`
        *   `frontend/src/assets/react.svg`
*   **Configuração do Tailwind CSS:**
    *   Dependências `tailwindcss`, `postcss`, `autoprefixer` e `tailwindcss-animate` foram adicionadas ao `frontend/package.json`.
    *   Arquivos de configuração `frontend/tailwind.config.js` e `frontend/postcss.config.js` foram criados.
    *   Diretivas `@tailwind` foram adicionadas ao `frontend/src/index.css`.
*   **Configuração do shadcn/ui:**
    *   Dependências `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react` e várias bibliotecas `@radix-ui/*` (como `react-select`, `react-slot`, `react-label`, `react-popover`, `react-day-picker`, `date-fns`) foram adicionadas ao `frontend/package.json`.
    *   O arquivo `frontend/src/lib/utils.ts` foi criado.
    *   O `frontend/tailwind.config.js` foi atualizado com as configurações de tema e plugins do `shadcn/ui`.
    *   As variáveis CSS para o tema (dark/light) foram adicionadas ao `frontend/src/index.css`.
*   **Criação de Componentes UI (`frontend/src/components/` e `frontend/src/components/ui/`):**
    *   `theme-provider.tsx` (para gerenciar o tema).
    *   `mode-toggle.tsx` (botão para alternar tema).
    *   `ui/button.tsx`
    *   `ui/input.tsx`
    *   `ui/card.tsx`
    *   `ui/label.tsx`
    *   `ui/select.tsx`
    *   `ui/date-picker.tsx`
    *   `ui/calendar.tsx`
    *   `ui/popover.tsx`
    *   `ui/alert.tsx`
    *   `ui/table.tsx`
*   **Refatoração da Página Principal (`frontend/src/App.tsx`):**
    *   O `App.tsx` foi refatorado para incluir a estrutura principal da interface: cabeçalho, seletor de tema, formulário de filtros e área de resultados.
    *   **Lógica de Filtro Dinâmico:** Implementada para mostrar/ocultar campos de filtro com base na seleção do usuário.
    *   **Exibição de Dados:** Os resultados do relatório agora são exibidos em uma tabela formatada.
    *   **Tratamento de Erros:** Mensagens de erro do backend são capturadas e exibidas na interface usando o componente `Alert`.
    *   **Gerenciamento de Estado:** Estados React foram adicionados para controlar os valores dos filtros (data de início, data de fim, campanha, fonte, etiquetas).
    *   **Formatação de Data:** O `DatePicker` foi ajustado para exibir e formatar datas no padrão brasileiro (dd/MM/yyyy) e para diferenciar "Data de Início" e "Data de Fim".
    *   **Correção `tags.map is not a function`:** Adicionada verificação `Array.isArray(tags)` antes de usar `.map()` para evitar erros quando os dados ainda não foram carregados ou estão em formato incorreto.
    *   **Correção do Seletor de Tema:** Ajustado o `theme-provider.tsx` para garantir que a classe `dark` seja aplicada corretamente ao elemento `html`.
    *   **Construção da URL de Requisição:** A função `handleGenerateReport` foi atualizada para construir a URL da API de cards com os parâmetros de filtro corretos, incluindo o formato JSON para `created_at`.

## 3. Refatoração da Interface e Melhorias de UX (04/08/2025)

*   **Correção de Bugs no Backend:**
    *   Resolvido erro `400 Bad Request` na rota `/api/cards` ao forçar o uso do `BOARD_ID_HABLLA` a partir do arquivo `.env`, garantindo que a requisição para a API da Hablla seja sempre válida.
*   **Melhorias na Interface de Filtros:**
    *   A lógica de filtros foi completamente refatorada, removendo o seletor "Filtrar por" e permitindo que o usuário combine múltiplos filtros (data, campanha, fonte, etiquetas) simultaneamente.
*   **Melhorias de Experiência do Usuário (UX):**
    *   **Indicador de Carregamento:** Adicionado um estado de `isLoading` que desativa o botão "Gerar Relatório" e exibe uma mensagem "Carregando dados..." com uma animação de pontos para dar feedback visual durante a busca na API.
    *   **Exibição de Resultados:** A tabela de resultados foi substituída por um card de resumo, que mostra o total de cards, uma lista de campanhas únicas e o período (data mais antiga e mais recente) dos dados retornados.
    *   **Validação de Filtros:** Adicionada validação para o filtro de data, que agora exibe um erro se o usuário não preencher tanto a data de início quanto a de fim.
*   **Implementação do Filtro de Tags Avançado:**
    *   O seletor de tags simples foi substituído por um componente `MultiSelectCombobox` mais robusto.
    *   Foram adicionados os componentes `Command`, `Badge` e `Dialog` do `shadcn/ui` como dependências.
    *   A biblioteca `cmdk` foi instalada para gerenciar a funcionalidade de busca.
    *   O novo componente inclui busca por nome, exibição das cores das tags e uma interface para seleção múltipla.

## 4. Expansão de Funcionalidades e Correções de Bugs (04/08/2025)

*   **Seleção de Quadros:** Adicionado um seletor no formulário para permitir que o usuário escolha em qual quadro a busca será realizada. "IA Manutenção" permanece como o valor padrão.
*   **Busca por Campanhas Vazias:** Implementada a funcionalidade de buscar cards com o campo de campanha vazio através de um checkbox. A lógica foi ajustada para realizar a filtragem no frontend, garantindo a precisão do resultado.
*   **Visualização de IDs de Cartão:** Adicionado um botão "Buscar IDs" que exibe os resultados da busca em uma tabela detalhada, incluindo o ID de cada cartão, para fácil localização no sistema da Hablla.
*   **Melhorias de Usabilidade e UX:**
    *   **Resultados Vazios:** A interface agora exibe uma mensagem clara ("Nenhum card encontrado...") quando uma busca não retorna resultados, em vez de mostrar um resumo com dados inválidos.
    *   **Limpar Filtro de Data:** Adicionado um botão "X" ao componente `DatePicker` para permitir que o usuário remova facilmente o filtro de data sem precisar recarregar a página.
*   **Correções de Bugs Críticos:**
    *   Resolvido o erro `Table is not defined` que impedia a renderização da lista de IDs.
    *   Corrigido o bug que causava o envio automático do formulário ao selecionar uma data.
    *   Ajustado o layout do `DatePicker` para que ele seja responsivo e não quebre em diferentes tamanhos de tela.
*   **Qualidade de Código:**
    *   Adicionada tipagem TypeScript completa ao componente `App.tsx` para os estados e dados da API, eliminando erros de tipo e aumentando a robustez do código.

## 5. Refinamento do Relatório de Campanha e Correções Finais (04/08/2025)

*   **Correção do Filtro de Tags:** O problema que impedia a seleção de etiquetas no componente `MultiSelectCombobox` foi finalmente resolvido.
*   **Pré-seleção de Tags:** Implementada a funcionalidade para que as etiquetas "IA - Venda IA", "IA - Venda Manual" e "IA - Venda Operaodr" já venham selecionadas por padrão ao carregar a página.
*   **Novo Relatório "Resumo da Campanha":**
    *   Adicionado um novo botão para gerar um relatório com métricas específicas de campanha.
    *   A lógica de cálculo para este relatório foi refinada para ser mais precisa:
        *   `Total de clientes:` Calculado com base no número de nomes de cartões únicos.
        *   `Total de telefones:` Calculado como o número total de cartões.
        *   `Total de Respostas pelo Hablla:` Calculado com base no histórico de movimentação do cartão (`moves`).
        *   `Venda IA` e `Venda Manual`: A contagem foi ajustada para seguir as regras de negócio específicas para cada métrica.
*   **Melhorias de Usabilidade no Relatório:**
    *   O campo "Dt. Envio" agora exibe uma única data se as datas de início e fim forem iguais.
    *   Adicionado um botão "Copiar" que permite ao usuário copiar facilmente todo o texto do resumo para a área de transferência.
*   **Correção de Bug Crítico:** Resolvido o erro `Select is not defined` causado por uma importação incorreta, que impedia a aplicação de carregar.

## 6. Introduzindo um novo tipo de relatório e refinando a experiência do usuário (10/08/2025)
 
- **Novo Relatório "Resumo da Campanha":**
    - Adiciona um botão para gerar um relatório com métricas detalhadas.
    - Implementa cálculos precisos para "Total de clientes" (nomes únicos), "Total de telefones" (total de cards) e "Total de 
Respostas" (baseado no histórico de `moves`).
    - Ajusta a contagem de "Venda IA" e "Venda Manual" para seguir as regras de negócio corretas.
    
- **Melhorias de Usabilidade:**
    - O seletor de tags agora funciona corretamente e pré-seleciona as tags padrão na inicialização.
    - O relatório de resumo agora possui um botão para copiar os resultados para a área de transferência.
    - A exibição da data do relatório foi simplificada para mostrar uma única data quando o intervalo é de um só dia.

- **Correções de Bugs:**
    - Resolve um erro crítico de importação (`Select is not defined`) que impedia a aplicação de carregar.

## 7. Atualizações realizadas no Commit 7
- Nome do botão "Resumo Campanha" foi atualizado para "Resumo Campanha IA"

- O relatorio foi atualizado e o layout foi complementado com icones do Lucide React

- Adicionada uma função nova para realizar a normalizacao do texto que será recebido do banco de dados com o template de mensagem que estava perdendo a formatação.

- A função de copiar o resultado da campanha foi atualizado para retornar o novo formato do resumo e adicionado os emojis.

- Adicionado um botão de Webhook ao lado do botão de copiar na tela de resumo para que seja envidas as variaveis do resumo que foi gerado para um fluxo que envia essa mensagem pelo Telegram/WhatsApp.

## 8. Correçoes e ajustes (Commit 8)
- O tema light e dark estavam setados com as mesmas cores, fazendo com que ao clicar no botão de alterar tema nada ocorresse. As cores dos foram ajustadas para que o tema light tenha cores que façam sentido no arquivo index.css na pasta /frontend/src.

- Datapicker correcao visual e melhoria de usabilidade
    - A correção foi um ajuste no botão do X que remove a data que foi escolhida pelo usuario. O X estava em cima da data e com a cor branca, o que fazia que ficasse dificil de visualizar o botão e a data. Foi adicionado um padding-right de 1.75rem (28px) para que o X não fique em cima da data e foi alterada a cor para vermelho.
    - A melhoria de usabilidade foi um controle de estado de abertura do DatePicker. Quando o usuario escolher a data o DatePicker será fechado automaticamente.

- O botão de envio via webhook que estava com um emoji de foguete e o icone do lucide fora do botão.

- A biblioteca do lucide-react foi atualizada para a ultima versão.

- O nome do icone de barras do lucide foi corrido. (BarChartBig)

## 9. Próximos Passos e Instruções

### Pendências Atuais

*   Nenhuma pendência crítica. A aplicação está em um estado estável com as funcionalidades solicitadas implementadas.
*   Mas a proxíma melhoria prevista é adição de uma conexão com outro banco de dados para consulta das primeiras respostas dos clientes, para complementar o relatorio e avaliar quantos clicaram em cada um dos botoes (WhatsApp, Ligação, Não quero contato)

### Para o Próximo Agente/Sessão:

1.  **Verificar o Backend:**
    *   Certifique-se de que o arquivo `.env` no diretório `backend/` contém `WORKSPACE_ID_HABLLA` e `API_TOKEN_HABLLA` com os valores corretos.
    *   Inicie o servidor do backend (`cd backend && npm start`). Observe os logs no terminal para verificar se as variáveis de ambiente são carregadas e se as URLs das requisições à Hablla API estão corretas.
2.  **Verificar o Frontend:**
    *   Navegue até o diretório `frontend/`.
    *   Execute `npm install` para garantir que todas as dependências (incluindo as recém-adicionadas) estejam instaladas.
    *   Inicie o servidor de desenvolvimento do frontend (`npm run dev`).
    *   Acesse a aplicação no navegador (geralmente `http://localhost:5173`).
3.  **Testar Funcionalidades:**
    *   Verifique se o seletor de tema funciona.
    *   Teste os filtros de data, campanha, fonte e etiquetas.
    *   Tente gerar um relatório e observe os resultados na tabela e as mensagens de erro (se houver).
    *   O foco principal é garantir que a requisição de cards funcione corretamente com os filtros.

### Instruções para Enviar o Projeto para o GitHub:

Para criar um novo repositório no GitHub e enviar este projeto (frontend e backend juntos), siga estes passos no seu terminal, a partir da raiz do projeto (`C:\src\MF\report_ai_force\`):

1.  **Inicializar um novo repositório Git local:**
    ```bash
    git init
    ```

2.  **Adicionar todos os arquivos ao stage:**
    ```bash
    git add .
    ```

3.  **Fazer o primeiro commit:**
    ```bash
    git commit -m "Initial commit: Setup backend and frontend structure with basic features"
    ```

4.  **Criar um novo repositório no GitHub:**
    *   Vá para [github.com](https://github.com) e faça login.
    *   Clique no botão `+` no canto superior direito e selecione `New repository`.
    *   Dê um nome ao seu repositório (ex: `report-ia-force`).
    *   Escolha se ele será `Public` ou `Private`.
    *   **NÃO** marque as opções para adicionar `README`, `.gitignore` ou `license` (já temos esses arquivos).
    *   Clique em `Create repository`.

5.  **Conectar seu repositório local ao repositório remoto no GitHub:**
    *   Após criar o repositório no GitHub, você verá uma página com instruções. Copie a linha que começa com `git remote add origin ...`. Será algo parecido com:
        ```bash
        git remote add origin https://github.com/SEU_USUARIO/report-ia-force.git
        ```
    *   Cole e execute essa linha no seu terminal.

6.  **Enviar o código para o GitHub:**
    ```bash
    git push -u origin master
    # Ou, se o branch padrão do GitHub for 'main':
    # git push -u origin main
    ```
    (Verifique qual branch o GitHub sugere na página do seu novo repositório, geralmente é `main` hoje em dia).

Após esses passos, todo o seu código (backend e frontend) estará no repositório do GitHub.


## 10. Atualização de Lógica de Negócio (14/01/2026)

- **Correção no cálculo de mensagens não recebidas:**
    - A lógica para identificar mensagens não recebidas (`notReceivedMsg`) foi atualizada para ser mais robusta.
    - Agora busca diretamente pelo ID da coluna "Tentativa de contato [IA]" (`6852ca77894e7f357ac3ca09`).
    - Verifica se o status do cartão é 'lost' (perdido).
    - Verifica a presença da TAG específica "IA - Mgs não enviada" (ID `689214de8385d506466c22ff`), ao invés de buscar por motivos de perda/fechamento que não são retornados pela API.

## 11. Melhoria no Filtro de Campanhas (14/01/2026)

- **Novo componente MultiSelectCampaign:**
    - Substituído o campo de input simples de Campanha por um novo componente de seleção múltipla (`MultiSelectCampaign`).
    - O novo componente permite:
        - Selecionar múltiplas campanhas de uma lista pré-definida.
        - Buscar campanhas por nome, data ou mês.
        - Adicionar manualmente novas campanhas que não estão na lista (função "Creatable").
    - A lista de campanhas é alimentada pela constante `campaignsData` no arquivo `App.tsx`.
- **Lógica de Filtro:**
    - A filtragem de campanhas agora suporta múltiplas seleções, filtrando os resultados localmente para garantir que todos os cartões correspondentes a qualquer uma das campanhas selecionadas sejam exibidos.

## 12. Otimização de Performance na Busca (14/01/2026)

- **Envio de Campanha como Query Parameter:**
    - A função `performSearch` no frontend foi otimizada para enviar o nome da campanha como um parâmetro de busca para a API da Hablla quando apenas uma campanha está selecionada. Isso reduz drasticamente a quantidade de dados processados e páginas consultadas.
    - O filtro exato permanece no frontend para garantir a precisão, já que a API retorna resultados por semelhança.
- **Melhoria no Backend:**
    - A função `fetchHabllaAPI` no backend foi atualizada para lidar corretamente com arrays em `queryParams`, permitindo maior flexibilidade em futuras expansões.

## 13. Persistência de Dados e Cache de Relatórios (03/02/2026)

- **Integração com SQLite no Backend:**
    - Implementada a biblioteca `sqlite3` para armazenamento local de resumos de campanhas.
    - Criada a tabela `campaign_summaries` para cachear os cálculos de "Resumo Campanha IA".
    - A lógica de negócio para o cálculo do resumo foi migrada do frontend para o backend (`calculateSummary`), garantindo consistência e centralização das regras.
- **Estratégia de Cache "Cache-First":**
    - Ao gerar o "Resumo Campanha IA", o sistema agora verifica primeiro se os dados já existem no banco local.
    - Se existirem, os dados são retornados instantaneamente, melhorando significativamente a velocidade da aplicação.
    - Se não existirem, o backend realiza a consulta na API da Hablla, salva no banco e retorna os resultados.
- **Funcionalidade de Atualização (Refresh):**
    - Adicionado um botão de "Atualizar Campanha" (ícone `RotateCcw`) na interface de resumo.
    - Este botão força o backend a ignorar o cache, realizar uma nova consulta à API da Hablla e atualizar o registro no banco de dados SQLite.
- **Melhorias na Interface (UX):**
    - O cabeçalho do resumo agora exibe a data e hora da "Última atualização" dos dados salvos no banco.
    - Adicionados `tooltips` e títulos aos botões de ação (Copiar, Webhook, Atualizar) para melhor clareza.
- **Qualidade e Build:**
    - Corrigidos erros de TypeScript relacionados a variáveis não utilizadas (`defaultsSet`).
    - Adicionada a dependência `sqlite` para facilitar o uso de `async/await` com o banco de dados.

## 14. Estabilidade e Agregação de Campanhas (03/02/2026)

- **Resiliência de Conexão (Backend):**
    - Implementado um mecanismo de *retry* (3 tentativas) na comunicação com a API da Hablla.
    - Isso resolve falhas de rede intermitentes (como `socket hang up` ou `ECONNRESET`) que ocorriam durante atualizações em lote, garantindo maior estabilidade no processo de extração de dados.
- **Atualização em Lote (Frontend):**
    - Adicionado o botão "Atualizar Todas as Campanhas" (`RefreshCw`) na interface principal.
    - Permite que o usuário atualize o cache de todas as campanhas cadastradas (`campaignsData`) com um único clique.
    - Ao final, exibe um relatório detalhado informando o número de sucessos e listando nominalmente as campanhas que falharam, facilitando a correção manual.
- **Agregação de Múltiplas Campanhas:**
    - O relatório "Resumo Campanha IA" agora suporta a seleção de múltiplas campanhas simultaneamente.
    - **Lógica de Agregação:** O backend processa cada campanha individualmente (buscando do cache ou da API) e, em seguida, unifica os resultados.
    - Os valores absolutos (Total de Clientes, Telefones, Vendas, Custos) são somados, enquanto as taxas e porcentagens (Conversão, Resposta, Ticket Médio) são recalculadas com base nos totais consolidados, oferecendo uma visão analítica precisa do grupo de campanhas selecionado.
- **Refatoração de Endpoints:**
    - Os endpoints `/api/campaign-summary` e `/refresh` foram atualizados para aceitar listas de campanhas separadas por vírgula, viabilizando a funcionalidade de agregação.

## 15. Responsividade e Layout Dinâmico (11/02/2026)

- **Sidebar Adaptável:**
    - Refatoração da `Sidebar` para utilizar posicionamento `sticky` em desktops, garantindo que o menu acompanhe a rolagem sem sobrepor o conteúdo.
    - Implementação de comportamento "drawer" (menu lateral deslizante) para dispositivos móveis, controlado por um estado global e um overlay de fundo.
- **Layout Fluído e Dinâmico:**
    - Reestruturação do componente `App.tsx` para utilizar uma arquitetura de layout flexível que se ajusta automaticamente à presença ou ausência da sidebar.
    - Uso de `min-w-0` e `overflow-hidden` para garantir que gráficos e tabelas (especialmente no Dashboard) não quebrem o layout em telas menores.
- **Interface Mobile-First:**
    - Adicionado um cabeçalho fixo para dispositivos móveis com botão de menu ("hambúrguer") para facilitar a navegação em telas pequenas.
    - O `Dashboard` agora detecta o clique no menu e sincroniza a abertura da sidebar através de callbacks.
    - Ajustes de padding e tamanhos de fonte responsivos em toda a aplicação para melhor legibilidade no mobile.
- **Gestão de Menus na Sidebar:**
    - Adicionada a propriedade `enabled` ao array `menuItems` para facilitar a ativação/desativação de funcionalidades.
    - Menus inativos (Vendas, Produtos, Clientes, etc.) agora aparecem com estilo visual desabilitado (`opacity-50` e `cursor-not-allowed`) e têm seus cliques bloqueados.

## 16. Correções de Sintaxe e Estabilidade do Build (11/02/2026)

- **Correção de Erro de Sintaxe JSX:**
    - Resolvido o erro `Unterminated JSX contents` no arquivo `App.tsx` que impedia a aplicação de carregar. Foram adicionadas as tags de fechamento faltantes (`</main>` e `</div>`).
- **Resolução de Erros de Compilação (TypeScript):**
    - Corrigido erro de tipagem no componente `Checkbox` onde a propriedade `displayName` do `CheckboxPrimitive` não era reconhecida pelo TypeScript.
    - Removidas diversas variáveis e importações não utilizadas em múltiplos componentes (`Dashboard`, `Sidebar`, `ModeToggle`, `Calendar`, `MultiSelectCampaign`, `MultiSelectCombobox`) para satisfazer as regras de linting do `tsconfig.json` (`noUnusedLocals`).
- **Verificação de Build:**
    - O comando `npm run build` no frontend agora completa com sucesso, garantindo a integridade do código e permitindo a execução correta da aplicação.

## 17. Centralização de Dados e Melhorias no Dashboard (11/02/2026)

- **Compartilhamento de Dados:**
    - A constante `campaignsData` foi movida para um arquivo centralizado em `frontend/src/lib/campaigns.ts`, permitindo que tanto a tela de Relatórios quanto o Dashboard utilizem a mesma fonte de dados.
- **Refinamento de Filtros no Dashboard:**
    - Adicionado suporte para desconsiderar automaticamente campanhas marcadas como "Não enviado".
    - Implementado um sub-filtro de mês para o modo "Campanhas Individuais", permitindo filtrar as campanhas exibidas por um mês específico ou ver "Todas" (padrão).
- **Evolução de Vendas Cronológica:**
    - O gráfico de "Evolução de Vendas" foi ajustado para exibir um ponto para cada campanha selecionada.
    - Os dados agora são ordenados cronologicamente seguindo a lógica do mês e do número do disparo (ex: "D01-Jan" vem antes de "D02-Jan"), proporcionando uma visão real da evolução dos disparos.
- **Formatação de Moeda e Dados:**
    - Todos os valores de receita (`revenue`) e ticket médio no Dashboard agora são exibidos no formato de moeda brasileiro (R$) com duas casas decimais.
    - Melhorada a lógica de agrupamento para garantir que a ordem original das campanhas seja preservada ao consolidar os dados.

## 18. Correções de Referência e Interfaces (11/02/2026)

- **Restauração de Constantes:**
    - Corrigido o erro `ReferenceError: boards is not defined` no `App.tsx` através da restauração da constante `boards` que havia sido removida acidentalmente durante uma refatoração.
- **Ajuste de Tipagem:**
    - Corrigidas as interfaces `ReportCard` e `CampaignSummary` no `App.tsx` para garantir que todas as propriedades necessárias para a renderização da interface (como `id`, `name`, `tags`, etc.) estejam presentes, resolvendo falhas de carregamento da aplicação.

## 19. Ajuste de Cores da Sidebar (11/02/2026)

- **Compatibilidade de Temas:**
    - Substituídas as cores estáticas (como `text-zinc-200` e `text-zinc-600`) por variáveis semânticas do Tailwind (`text-foreground`, `text-muted-foreground`, `bg-accent`).
    - Isso corrige o problema de leitura no tema claro, onde os textos permaneciam brancos, e garante que a sidebar se adapte automaticamente às cores do tema ativo (Light/Dark mode).

## 20. Sistema de Notificações (11/02/2026)
    
- **Gestão Global de Notificações:**
    - Implementado um estado global de notificações no `App.tsx` com suporte a diferentes tipos (`info`, `success`, `warning`, `error`).
    - Criada a funcionalidade `addNotification` para permitir o disparo de alertas em qualquer parte da aplicação.
- **Notificação de Atualização:**
    - Ao finalizar o processo de "Atualizar Todas as Campanhas", o sistema agora gera automaticamente uma notificação detalhando o número de campanhas atualizadas e eventuais falhas.
- **Interface de Notificações (Sino):**
    - O ícone de sino no Dashboard foi transformado em um `Popover` interativo que exibe a lista de notificações recentes.
    - Adicionado um contador visual (badge) para notificações não lidas.
    - Implementada a funcionalidade de "Marcar como lidas" ao abrir o menu e "Limpar tudo" para remover o histórico.
    - O sistema foi desenhado de forma extensível, permitindo que futuras funcionalidades (como alertas de erro de API ou finalização de relatórios longos) utilizem a mesma infraestrutura.

## 21. Refatoração de Interface e Correção de Notificações (24/02/2026)

- **Criação do Componente Header:**
    - Extração de toda a lógica e UI do cabeçalho da aplicação que antes residia internamente no componente `Dashboard` para um componente global reutilizável `<Header />` (`frontend/src/components/header.tsx`).
    - A atualização permite que diferentes páginas (como a tela de Dashboard e a tela de Relatórios) compartilhem o mesmo cabeçalho, mantendo uniformidade no título, exibição de data atual e menu lateral (Mobile).
- **Adequação do Sistema de Notificações:**
    - Toda a lógica de exibição, listagem, limpeza ou gerenciamento de leitura (`markAllAsRead`, `clearNotifications`) pertinente ao sino de notificações agora compõe o novo componente `Header`.
    - Correção do Bug de Feedback (`addNotification`) em campanhas atualizadas unicamente. Agora o sistema dispara uma notificação visível com a mensagem "Os dados de {NomeDaCampanha} foram atualizados com sucesso" assim que a ação do botão "Atualizar Campanha" for completada com êxito na tela de Relatórios.
    - Melhoria no formato de timestamp no componente visual de notificações (`header.tsx`): convertida a exibição exclusiva de horário (`17:46:52`) para incluir nativamente a data corrente em formato curto e conciso junto a hora (`24/02/26, 17:46`).

## 22. Aperfeiçoamentos Visuais no Dashboard e Documentação (24/02/2026)

- **Métricas Expandidas no Gráfico:**
    - Adicionado suporte as variáveis de `conversionSalesClients` (Conversão Vendas) e `conversionSalesResponses` (Conversão IA) no agrupamento de relatórios.
    - Implementação de um `CustomTooltip` customizado escuro no gráfico "Evolução de Vendas" de forma a reler as taxas percentuais ativas e listar ativamente 3 métricas vitais abaixo do balão sempre que o usuário realizar hover em linhas: `Receita`, `Conversão Vendas` e `Conversão IA`.
- **Dinâmica Visual de Cartões Estatísticos (StatsCard):**
    - Configuração progressiva na variação de cor e flecha baseada em resultados (`trend`). Quando se existe uma variação negativa contra o mês anterior a flecha muda do tom verde para vermelho com sentido para baixo (`ArrowDownRight`), atuando como um alerta visual intuitivo.
    - Otimizada a visibilidade de labels estáticas abaixo da métricas onde caso o "Modo de Filtro" exija a apresentação isolada ou abrangente em "Todas" o `StatsCard` omite indicativos de percentuais comparativos do trend limitando-se unicamente ao indicativo "no período".
- **Refatoração Estrutural de Documentação:**
    - Desassociação e generalização sistêmica: Arquivos como `.env` e todo o teor referencial do `README.md` raiz, antes estritamente fixados com nomes relativos à conta *Hablla*, foram transpostos e renomeados a adotarem nomes lógicos da aplicação genéricos (`WORKSPACE_ID`). 
    - O `README.md` global foi completamente formatado removendo longos JSONs crús do manual e ajustando queries de exemplos.
- **Base de Dados Fictícia:** Nova campanha incorporada listada em `src/lib/campaigns.ts` como "HB NÃO ATENDE JAN 2026.01".

## 23. Autenticação e Gestão de Usuários (27/02/2026)

- **Sistema de Login e Sessão:**
    - Substituída a lógica isolada por um sistema de Single Page Application unificado com Login requerindo E-mail e Senha (`frontend/src/components/login.tsx`).
    - Integração de Tokens JWT armazenados em cache local (`localStorage`) que persistem o estado e enviam em headers de autorização (`apiFetch`).
    - Implementação da Rota de Fuga de Segurança (`/logout`) no `App.tsx` que permite deslogar e limpar memória instantaneamente acessando via URL.
- **Backend com Banco de Dados e Criptografia:**
    - Inicialização automática do banco SQLite com a nova entidade `users` (`backend/index.js`).
    - Senhas agora são embaralhadas irreversivelmente (hashing de 10 rounds) via biblioteca `bcryptjs`.
    - Geração automática de usuário master "Admin" nas credenciais padrão em casos de inicialização pura de servidor (`admin@mf.com`).
- **Níveis de Acesso e Gerenciamento:**
    - Novo componente e painel `/settings` (`frontend/src/components/settings.tsx`) restrito ao `role: admin`.
    - No painel, administradores podem ver quem está cadastrado na Tabela, Cadastrar novos operadores, Deletá-los e forçar "Resets Manuais" de senhas provisórias com apenas um clique.
- **Segurança de Acesso Obrigatória (Troca Forçada):**
    - Novos usuários ou contas que sofreram Resets via painel de Admin recebem do backend a flag `force_password_change` acionada de forma compulsória.
    - O frontend força interrupção absoluta de visualização com tela isolada (`ChangePassword.tsx`), impedindo navegação para o Dashboard ou Relatórios até que o usuário providencie e confirme uma nova senha privada definitiva.

## 24. Correções Estruturais e de Interface (27/02/2026)

- **Correção da Cascata de Overlays (DOM Locking):**
    - Implementado um gancho de limpeza (`document.body.style.pointerEvents = ''`) nos componentes `Login` e `ChangePassword` para desarmar a trava residual invisível (`pointer-events: none`) advinda da biblioteca externa Radix UI.
    - Eliminado permanentemente o travamento obscuro que inutilizava cursores e impediam redirecionamentos bruscos durante quebras de autenticação na página vazia.
- **Hierarquia de Requisições das APIs:**
    - Prevenção de conflito de HTTP Status (HTTP 401 Unauthorized) em background nas checagens paralelas do `App.tsx`: requisições avulsas de estatísticas e listagem de `tags` agora são estritamente suspensas até que o Token seja devidamente atestado e inserido pelo hook unificado.
- **Contexto de Perfil Compartilhado Transparente:**
    - Corrigido problema de reatividade onde a View interna de Dashboard não acessava os metadados do login primário.
    - Injetada a representação fiel de dados logados (Nome e Email da constante principal associados) preenchendo saudações dinâmicas e as representações alfabéticas (Avatares) dentro nos elementos `<Header />` da plataforma.
- **Detecção de Expiração e Auto-Logout:**
    - Adicionado interceptador explícito para respostas de erro `HTTP 401 Unauthorized` e `HTTP 403 Forbidden` nos núcleos de requisição (`apiFetch`, Componente `Dashboard` e aba `Settings`).
    - Assim que um Token perde a validade natural, o sistema agora aborta falhas sucessivas de tela, expurgando instantaneamente o LocalStorage e redirecionando a sessão do usuário de volta e de forma forçada para a tela de Acesso (`/logout`).

## 25. Tema Persistente por Usuário (03/03/2026)

- **Armazenamento de Preferências no Banco de Dados:**
    - Adicionada a coluna `theme` na tabela `users` do SQLite para salvar as escolhas individuais de interface (Dark/Light Mode).
    - Criada a rota `PUT /api/users/theme` responsável por escutar alterações de visualização de cada sessão e arquivar a preferência ativamente no backend.
- **Login Adaptativo:**
    - O container base de Login agora obedece cores dinâmicas e tokens gerais nativos do Sistema de Cores (permitindo que suporte tanto o formato Dark, como o Light).
    - Injetado no topo do modal de Entrada o botão de Toggle de Tema (Dark/Light). Caso o usuário seja novo, o seu navegador lerá a preferência do sistema operacional por padrão (através do localStorage `vite-ui-theme`). Se não houver preferência local, o Dark mode segue como default.
- **Injeção Silenciosa na Sessão Pós-Login:**
    - Ao confirmar credenciais como sucesso na tela de Login ou Reset de Senha, o frontend resgata a opção salva contida no "Payload" da API e força a sincronização da aba pra carregar instantaneamente o último tema do Operador logado, sobrepondo o modo atual da tela de acesso se eles diferirem.

## 26. Melhorias Avançadas na Gestão de Campanhas (18/03/2026)

- **Painel de Gestão e Criação de Campanhas Dinâmico:**
    - A origem dos dados de campanhas (`campaignsData`), antes estática em arquivo, foi inteiramente migrada para o banco de dados via SQLite, com suporte nativo a operações CRUD (`frontend/src/components/settings.tsx`).
    - Adicionado suporte a "Mês Referência", "Nº da Campanha" (preenchimento automático detectando o total existente no mês correspondente) e adoção sistêmica por extenso dos Meses na interface (ex: 'Jan' transformado dinamicamente para 'Janeiro').
- **Interface e Usabilidade Aprimoradas (UX Avançada):**
    - A tabela de gerenciamento ganhou altura máxima parametrizada, contando suporte interno a barras de rolagem _(ScrollArea)_ e barra indicadora fixa estática de categorias unida a paginação de registros a cada 8 itens, trazendo alta resiliência e velocidade visual.
    - A ordem de retorno dos elementos armazenados sofreu uma inversão (recém criadas aparecendo em primeiro plano - `ORDER BY id DESC`) garantindo que as campanhas do ano vigentes sempre pujem perante anos obsoletos.
    - Desenvolvida poderosa barra de pesquisa reativa que re-calcula e ajusta as paginações em milissegundos dependendo se o título confere semântica em Nome, Mês ou Textos customizados como "não enviada".
- **Validações, Autoformatações e Datas:**
    - O formulário central ganhou interceptadores rigorosos nos front e backend. Tentativas manuais rudimentares em caixas de "Hora" (ex: "0903") são auto detectadas e traduzidas (`09:03`), e em contra-ponto, espaços vãos ou datas insanas quebram e disparam os visuais uníssonos de API via Erro 400 Bad Request.
    - Integrado o `DatePicker` oficial já empregado em relatórios atuando com inteligência. Tanto ele quanto o Mês de Referência recebem o mês e os dias pré-configurados (Hovering "Hoje" ou atrelando na exibição de dados atuais `new Date().getMonth()`).
    - Construída a função "Editável" acionada via botões PencilLine. As mesmas recarregam as linhas selecionadas na prancheta interativa central transformando a estrutura original de POST em submissões diretas ao backend por formato PUT.
- **Tooltips, Reestruturação Grid e Flags (Campanhas Pendentes/Checkbox):**
    - Injeção das Dicas Visuais ativas pelo container global de balões (`TooltipProvider` aliado às diretivas de informação `Info` na Library das Labels), clarificando funções vitais de metadados das tags preenchidas (explicando os motivos de exigência de IDs e caixas automáticas).
    - O ecossistema construtor foi matematicamente recodificado num sistema mais fino (grid de 12 repetições ativas espalhadas `md:grid-cols-12`) permitindo alocamento denso e plano de múltiplos campos sem precisar ocupar fileiras verticais desnecessárias.
    - Acrescentada a verificação visual por caixas (Checkbox: "Campanha não enviada"). A ação trava ativamente com esmaecimentos de interações caixas obsoletas da data ou horário do sistema. A campanha sobe de forma limpa como string morta (`""`) ao invés do clássico *NaN/Undefined/Default*, acendendo visuais italianos cinzentos contendo textos "Campanha não enviada" nas listagens que também reagem brilhantemente a pesquisas do novo buscador interno sem comprometer filtros do Dashboard.

## 27. Implementação de Segurança em Cabeçalhos HTTP (20/03/2026)

- **Instalação do Middelware Helmet (`backend`):**
    - Adicionada e instaurada via NPM a biblioteca oficial `Helmet` atuando como proteção central de escudos no Express.
    - O módulo neutraliza proativamente 15 vulnerabilidades conhecidas por reescrever ou ocultar dezenas de marcações de Header na entrega de pacotes.
- **Proteções Diretas no Backend (`app.use(helmet())`):**
    - **Cross-Site Scripting (XSS):** Aplica a diretiva CSP impedindo execuções de scripts arbitrários invasores injetados externamente no DOM.
    - **Hide X-Powered-By:** Mascaramento inteligente para despistar detectores passivos informando que o sistema operacional flui sob arquitetura Express/NodeJS.
    - **Clickjacking Defense:** Implanta defesas estritas impedindo que o site seja moldado e espelhado através da tag IFrame para sequestros em "Social Engineering" ou espionagem por terceiros.
    - **HSTS Enforcement:** Determina rotas de pacotes exclusivamente seguras predatando interações fracas sob navegações inseguras e forçando a proteção anti-sniffing de protocolo de certificados no servidor.

## 28. Mitigação de Vulnerabilidades em Dependências Profundas (Tar CVEs) (20/03/2026)

- **Atualização Mandatória de Segurança (`tar >= 7.5.11`):**
    - Em resposta à auditoria de risco **"85 - High Risk"** detalhada por especialistas, o motor da API de Arquivos do backend `package.json` foi refatorado utilizando a funcionalidade de `overrides` do NPM para sanear componentes obsoletos.
    - O pacote "fantasma" `tar` (utilizado internamente pelas raízes do sistema como o `sqlite3` na versão afetada `6.2.1`) teve todos os exploits blindados garantindo o repasse seguro para as instâncias da fundação `7.5.12`.
- **Eliminação Total de Gaps na Automação em Servidor (CVEs Corrigidas):**
    - Fechada a possibilidade da máquina servidora ser controlada externamente ou ceder a Path Traversal na manipulação de pastas *(CVE-2026-24842, CVE-2026-26960 e CVE-2026-23950)*.
    - Tratados os "TOCTOU race condition" *(CVE-2026-29786, CVE-2026-23745, CVE-2026-31802)* que haviam explorações recém expostas circulando ativamente em repositórios da Web (Github Exploits).

## 29. Fixação de Vulnerabilidade de XSS no Frontend (20/03/2026)

- **Sanitização de Outputs Reativos (DOMPurify):**
    - Identificada vulnerabilidade de alto risco *(High Risk - 85)* proveniente do uso nativo e cru da função `dangerouslySetInnerHTML` no interpretador de quebras de linha e negrito nativos do WhatsApp (linha 1017 de `App.tsx`).
    - Instalada via NPM a biblioteca industrial `dompurify` junto à sua topologia de tipagem TypeScript avançada `@types/dompurify`.
    - Os retornos HTML dinâmicos advindos de fontes inestáveis agora circulam encapsulados através do filtro sanitizador restritivo de código (`DOMPurify.sanitize()`), varrendo preventivamente atributos de gatilhos perigosos de Social Engineering, Injeções Maliciosas Externas e Account Takeover Attacks.

## 30. Atualização Forçada de Módulos de Parser (QS CVEs) (20/03/2026)

- **Correção da Dependência `qs` (Escalonamento Oculto):**
    - Identificada vulnerabilidade no pacote `qs` (High Risk - *CVE-2026-2391* e Low Risk - *CVE-2025-15284*) permitindo ataques de abuso na falta de validação de input ("Attacker can abuse missing input validation").
    - O módulo operava ocultamente como sub-dependência das raízes diretas do `express` e do `body-parser` (preso na versão 6.14.0).
    - Refatoração do `package.json` utilizando o escopo de `overrides` do NPM para forçar a substituição completa na árvore de processos subjacentes, isolando as quebras e garantindo rodagem da versão final purificada `>=6.14.2` (escalonada pelo próprio auto-resolve do NPM para 6.15.0).

## 31. Prevenção de DOS Através de Parser (20/03/2026)

- **Atualização Mandatória de Segurança do pacote `body-parser` (`>= 2.2.1`):**
    - Em resposta à auditoria de risco **"27 - Low Risk"**, mas cuja possibilidade estendia abertura para falhas de travamento massivo (Denial of Service - DoS).
    - A versão instalada internamente no escopo da base do Express lidava de forma ineficiente com corpos de URL extremamente grandes na leitura, permitindo que uma rajada coordenada desestabilizasse e alocasse memória vitalícia quebrando temporariamente a API.
    - Novamente valendo-se das configurações unificadas de bloqueios via `"overrides"` no `package.json`, engessou-se a dependência subjacente em todas as sub-camadas (ignorando e sobrescrevendo as resoluções legadas do package-lock do Express 5.1.0), para a nova versão robusta oficial `>=2.2.1`.

## 32. Preparação de Infraestrutura Docker e Configuração Nuvem (EasyPanel) (20/03/2026)

- **Configuração de Arquitetura de Contêineres Isolados (Monorepo):**
    - **Backend Dockerfile:** Adicionado arquivo `backend/Dockerfile` que inicializa um ambiente focado em Node 20. Ele recorta todas as dependências de desenvolvimento do terminal (`npm install --omit=dev`) e inicia o serviço `index.js` expondo a porta `3005`.
    - **Aprimoramento de Persistência SQLite:** Modificado o path central do banco de dados na inicialização do backend. O caminho migrou de um estático local `./database.sqlite` para suportar fallback da variável global `process.env.DATABASE_PATH`. Isso garante que o arquivo de logins e campanhas possa ser preservado fora do container (Via _Mount Volumes_ do Docker).
    - **Frontend Dockerfile (Multi-Stage):** Adicionada a compilação do React na imagem `frontend/Dockerfile`. Numa primeira camada pesada (Builder) ele gera os arquivos visuais limpos pro VITE com a tipagem do DOM. Na segunda etapa, essa compilação destrói tudo e move apenas a aplicação crua para um contêiner ultra leve baseado em **Nginx**, focado massivamente em redirecionamento de tela de altíssimo disparo.
    - **Nginx Conf:** Injentado o arquivo de diretrizes reativas `frontend/nginx.conf` resolvendo completamente eventuais quedas (Erro 404 - Page NotFound) de refreshs forçados através do redirecionamento cego `try_files` no DOM virtual.

### Guia de Instalação e Deploy Oficial (EasyPanel)

Para subida deste Monorepo em plataformas conteinerizadas geridas (ex: EasyPanel), siga o manual de arquitetura:

#### 1. Aplicação Backend (API Node)
- **Modo de Build/Source:** Vincular ao Github. Mudar de Nixpacks para "Dockerfile".
- **Advanced / Build Context:** 
  - **Subdirectory:** Configurar para a pasta `/backend`.
- **Environment (Variáveis Essenciais):**
  - Copie as credenciais do `.env.example`.
  - Atrele uma nova variável obrigatória chamada `DATABASE_PATH` apontando para a pasta persistente do EasyPanel (ex: `DATABASE_PATH=/app/data/database.sqlite`).
- **Mounts / Volumes:**
  - Crie uma linha em Mount apontando o armazenamento para `/app/data`. Toda informação escrita ali durará para sempre e nunca será morta pelos resets de deploy contínuos.
- **Network / Portas:**
  - Abra para tráfego localmente pela porta do container `3005`.
  - Gere o Domínio externo e instale o Proxy de SSL Let's Encrypt padrão. (ex: `api.dominio.com`).

#### 2. Aplicação Frontend (Painel React)
- **Modo de Build/Source:** O MESMO Github. Tipo "Dockerfile".
- **Advanced / Build Context:** 
  - **Subdirectory:** Configurar para a pasta `/frontend`.
- **Environment (Comunicação com a API):**
  - **VITE_API_URL:** Especifique o URL que você gerou no passo acima da API, usando tráfego de saída real (Ex: `VITE_API_URL=https://api.dominio.com`).
- **Network / Portas:**
  - O contêiner de Frontend finalizado do Nginx repassa por padrão os estáticos na porta `80`. Exponha apenas a porta **80**.
  - O EasyPanel cuidará de puxar seu Frontend e jogá-lo no ar pro mundo por meio do domínio visual primário de proxy (ex: `relatorios.dominio.com`).

## 33. Criação de Nova Regra e Ajustes de Permissões (23/03/2026)

- **Nova Regra de Acesso ("Gestor"):**
  - Adicionado suporte a uma terceira categoria de usuário (`gestor`) tanto na interface de criação de contas quanto no backend e perfis de escopo visual.
  - A interface de configuração de usuários ganhou uma caixa de seleção (`Select`) suspensa permitindo administradores cadastrarem contas explicitamente como *Administrador*, *Gestor* ou *Operador*.
  - A coluna "Regras" da tabela de contas agora reflete corretamente os papéis.
- **Tratamento Específico de Permissões (Dashboard & Relatórios):**
  - **Operador:** O usuário tipo `user` foi refatorado para que a aplicação sempre carregue diretamente no **Dashboard** após o login sem forçar a aba de relatórios.
  - O perfil do "Operador" deixou de ver os painéis administrativos, ficando proibido de visualizar e usar os botões "Atualizar Todas Campanhas", "Gerar Relatório", "Buscar IDs", "Atualizar Campanha Exclusiva" e o "Enviar Webhook", mantendo apenas o "Resumo Campanha IA" e "Copiar" (permissão estrita).
  - **Gestão de Telas (Sidebar):** O menu de navegação lateral esquerdo obedece à lógica de esmaecimento reativo, onde Administradores continuam enxergando (e interagindo com as configs) perfeitamente; entretanto, Gestores e Operadores passam a ver unicamente visíveis e permitidos *Dashboard* e *Relatórios*, onde abas nulas (como Vendas, Produtos) nem figuram para eles.
  - **Gestores (`gestor`):** Esta perfil engloba perfeitamente a herança de liberação superior das travas dos Operadores para funções de `Refresh`: ganham a liberação e visualização do seletor circular de atualizações da campanha em bloco e nos cards estendidos sem lhes serem cedidos privilégios abusivos como os envios de Webhook, as buscas invasivas de IDs e geração ampla de Relatórios.

## 34. Segurança de Runtime e Injeção de Variáveis de Ambiente no Docker (23/03/2026)

- **Sanitização Completa de Chamadas Hardcoded (Mixed Content Fix):**
  - Removidas todas as ocorrências de `http://localhost:3005` espalhadas em `App.tsx`, `login.tsx`, `settings.tsx`, `dashboard.tsx` e `change-password.tsx`.
  - Todas as chamadas de API agora passam por um único ponto central de resolução de URL.

- **Módulo Central de Configuração Pública (`src/lib/config.ts`):**
  - Criado o módulo `config.ts` com as funções `loadRuntimeConfig()` e `getBaseUrl()` como **única fonte de verdade** para a URL do backend em toda a aplicação.
  - `loadRuntimeConfig()` é chamado em `main.tsx` **antes** de montar o React, garantindo que `getBaseUrl()` esteja resolvido no momento de qualquer fetch de componente.

- **Substituição de `window.ENV` por `runtime-config.json` (Decisão de Segurança):**
  - A abordagem anterior injetava um arquivo JS executável (`env-config.js`) via `<script>` no HTML. Qualquer valor ali exposto poderia, por descuido, incluir segredos reais (tokens, chaves privadas).
  - A nova abordagem gera um **JSON puro** em `/runtime-config.json`, servido como arquivo estático pelo Nginx.
  - O frontend lê esse JSON via `fetch()` no startup — sem JS executável, sem risco de code injection acidental.

- **`env.sh` Reescrito com Whitelist Explícita e Escaping Seguro:**
  - Uso de `set -eu` para falhar rápido em caso de variável não definida.
  - Escaping de caracteres especiais via `sed` antes de gravar no JSON (previne JSON inválido ou injection).
  - **Regra de ouro documentada:** só variáveis públicas (ex: `VITE_API_URL`) entram no arquivo. Nunca `JWT_SECRET`, tokens de API ou senhas.

- **Limpeza do Dockerfile:**
  - Removido o bloco `ARG VITE_API_URL / ENV VITE_API_URL` do estágio `builder`, que criava uma segunda fonte de configuração conflitante com o runtime.
  - A URL agora é lida **exclusivamente** em runtime, tornando a imagem Docker agnóstica ao ambiente — a mesma imagem serve dev, staging e produção, mudando apenas as variáveis do EasyPanel.

- **Fallback para Desenvolvimento Local:**
  - Se `runtime-config.json` não existir (ambiente local sem Docker), `loadRuntimeConfig()` cai automaticamente no `import.meta.env.VITE_API_URL` do arquivo `.env` do Vite, mantendo a experiência de desenvolvimento inalterada.

## 35. Reestruturação do Dashboard e Gráfico Funil de Vendas (02/04/2026)

- **Substituição de Gráficos:**
  - O gráfico original de donut de 'Vendas IA vs Manuais', presente no Dashboard, foi mantido preservado no código mas oculto na visualização (comentado a pedido), facilitando futuras reversões ou recriações.
  - Implementado o novo gráfico "Funil de Vendas", utilizando o componente dinâmico `FunnelChart` (incorporado do `recharts`).
- **Composição Visual de Funil:**
  - O funil é vertical baseando-se em três métricas descendentes acumuladas pelo período selecionado no filtro nativo do Dashboard:
    1. **Total de Clientes** (Topo Largo).
    2. **Total de Respostas** (Meio).
    3. **Vendas Realizadas** (Fundo Estreito, consilidando Vendas IA + Manuais).
  - Ele utiliza cores fortes em tons azuis/vermelhos em degraus responsivos mantendo um design elegante pro tema Light/Dark.

## 36. Automação de Agendamentos em Segundo Plano (Cronjob e Notificações) (02/04/2026)

- **Instalação do Agendador (Backend):**
  - Integração oficial da infraestrutura agendadora com a biblioteca assíncrona `node-cron`.
  - Inserção de tabela dupla no servidor (SQLite: `settings` e `sys_logs`) para persistir customizações de rodagem pelo usuário no disco e preservar os logs gerados na ausência de clientes abertos ou queda do servidor.
- **Painel Visando Administradores (Dashboard / Settings):**
  - Implementado formulário central e painel UI no frontend dentro do modulo de Configurações, unicamente destravado para acessos `Admin`.
  - Traz possibilidades fluidas de configurar o disparador em múltiplas frequências ('1x por dia', '2x por dia', '3x...', etc). Para cada grau de frequência a interface inteligentemente constrói e solicita caixas de horários (`HH:MM`) separadas para execução em paralelo pela máquina Node.
- **Engenharia Nativa em Estilos (Color Scheme UI):**
  - Adicionado instrução técnica CSS ao container das requisições via relógios que força os componentes nativos de Data/Hora (Calendar Pickers) do navegador a obedecerem puramente ao tema do sistema: no Dark Mode, reverte toda a janela e ícones do painel de horários nativo pra paleta escura evitando cegamento do usuário e distonamento de layout.
- **Resiliência Transparente para Missing Env Vars:**
  - Adicionado proteção passiva (Fallback) na injeção do ambiente no backend: se o administrador esquecer de declarar seu `BOARD_ID_HABLLA` pessoal nas variáveis locais de backend, o próprio script do cronjob detectará e preencherá automaticamente com o ID universal de *IA Manutenção*, evitando estol e interrupção invisível da rotina agendada diária da base.
- **Polling de Automação Reativo e Feedback Real (`sys_logs`):**
  - Fim de notificações unicamente "Em Memória". O frontend foi acoplado à base do servidor no Hook nativo, ativando buscas de *interval polling* a cada 60 segundos nos fundos da aplicação React (`App.tsx`). 
  - Todo resultado de sucesso massivo ou alerta/erros detalhados de disparos gerados de madrugada pelo Cronjob no Backend, são preservados, puxados, notificados e embutidos discretamente na listinha persistente do Sino de Notificações, gerando pop-ups visuais ricos se a aba esteva ativa durante o horário central do Agendamento, unindo completude ao fluxo do gestor.

## 37. Estabilidade de Produção, Reparos de Layout e Resolução de Erros de Build (02/04/2026)

- **Correção da Identidade Visual (Logo e Imports):**
  - O ícone provisório do Robô (`Bot` do Lucide) na tela de Login e as instâncias de URLs absolutas estáticas na Sidebar (`/src/assets/...`) foram completamente reescritos. 
  - Implantado o padrão correto e oficial de imports em cadeia com bundler no Vite usando a logo vetorizada oficial. 
  - Adicionado módulo de controle TypeScript nativo contornando limitações estritas de extensões SVGs durante o empacotamento em produção.
- **Bloqueio de Falsos Erros (Erro 401 Console):**
  - Os mecanismos primários de captação isolada das APis e Gráficos (`apiFetch` / `Dashboard`) absorveram uma inteligência reativa de interceptação primária de Expiração antes de atingir o backend.
  - Inclusão do decoder `window.atob(token)` garantindo que logs assustadores ou inúteis vermelhos alertando "401 Unauthorized" não decolem no console de usuários em casos normais de limites de acesso e Sessões mortas.
- **Proteção e Controle Analítico do Recharts:**
  - Mitigado permanentemente o erro visual assíncrono de eixos sem largura (`width(-1)`) reportados em navegadores limpos aplicando contedores de blocos atrelados com `minWidth={0} minHeight={0}` na renderização original dos componentes pais de gráficos em Área.
- **Quebras de Container Responsivos em Smartphones:**
  - Realocado e refatorado as raízes das Tabelas grandes transbordantes e popovers do Filtro em blocos de escoamento atrelados aos grids centrais (`overflow-x-auto w-full max-w-full`). Permite arrastos pelo dedo no `App.tsx` para tabelas imensas de IDs e trancamento com pretexto `min-w-0` em listas, cessando inteiramente as rupturas laterais desproporcionais vistas em pequenas telas do Frontend.
- **Triagem Completa de Deploy para o EasyPanel:**
  - Depuração intensiva dos travamentos em servidores estritos (Saídas com Exit Code 2).
  - Remoções e sanções completadas em dezenas de referências inutilizadas de bibliotecas fantasmas não em vigor e declarações globais recursivas sujas de tipagem que negavam a confirmação segura do transpilador CI da pipeline do Docker do Node (`npm run build`).

## 38. Implementação de Testes Automatizados — Backend e Frontend (06/04/2026)

- **Objetivo e Motivação:**
  - Criação de uma suíte completa de testes automatizados (unitários, integração e componentes) para garantir que todas as funcionalidades da aplicação continuem ativas mesmo com futuras atualizações e refatorações.
  - O framework permite detectar regressões rapidamente antes de fazer deploy, reduzindo riscos de bugs em produção.

- **Refatoração do Backend (`index.js`):**
  - Extração da inicialização do banco de dados para a função `initializeDatabase(dbPath)`, que aceita `:memory:` para testes.
  - O servidor (`app.listen`) agora só inicia quando `NODE_ENV !== 'test'`, garantindo isolamento total nos testes sem conflito de portas.
  - Exportação das funções `app`, `initializeDatabase`, `calculateSummary` e `aggregateSummaries` para uso direto pelos arquivos de teste.
  - **Nenhuma alteração na lógica de negócio ou segurança** — apenas reestruturação interna para testabilidade.

- **Backend — Testes com Jest + Supertest:**
  - **Configuração:**
    - Criado `jest.config.js` com suporte a ESM (ES Modules).
    - Criado `__tests__/helpers/setup.js` com banco SQLite em memória, mock de usuários (admin, user, gestor) e geração de tokens JWT.
  - **Testes Unitários** — `__tests__/unit/calculateSummary.test.js` (13 testes):
    - Cálculo de clientes únicos, contagem de vendas IA e manuais.
    - Contagem de mensagens não recebidas (status `lost` + lista + tag específica).
    - Cálculo de respostas Hablla (excluindo listas de tentativa de contato).
    - Cálculo de custo total `(phones - notReceived) * 0.1`.
    - Formatação de `dateRange` (data única vs intervalo).
    - Função `aggregateSummaries`: soma de valores absolutos, recálculo de taxas derivadas, handling de arrays vazios.
  - **Testes de Integração — Autenticação** — `__tests__/integration/auth.test.js` (8 testes):
    - Login com credenciais válidas retorna token JWT e dados do usuário.
    - Login com email inexistente ou senha errada retorna 401.
    - Login sem campos obrigatórios retorna 400.
    - Flag `force_password_change` para novos usuários.
    - Middleware `authenticateToken`: rejeição sem token (401), token inválido (403), token expirado (403).
    - Troca de senha: sucesso com senha atual correta, erro com senha incorreta, erro sem campos.
  - **Testes de Integração — Campanhas** — `__tests__/integration/campaigns.test.js` (8 testes):
    - CRUD completo: listar, criar, atualizar, deletar.
    - Controle de acesso: admin pode criar/deletar, user e gestor recebem 403.
    - Validações: nome obrigatório, hora em formato inválido, auto-numeração.
  - **Testes de Integração — Usuários** — `__tests__/integration/users.test.js` (9 testes):
    - CRUD completo: listar (sem `password_hash`), criar, deletar.
    - Email duplicado retorna 400. Campos obrigatórios validados.
    - Proteção contra auto-exclusão (admin não pode deletar a si mesmo).
    - Reset de senha pelo admin. Atualização de tema (dark/light/system).
    - Novos usuários criados com `force_password_change = 1`.
  - **Testes de Integração — Settings/System** — `__tests__/integration/settings.test.js` (7 testes):
    - Health check (`GET /test`) retorna status ok sem autenticação.
    - Configuração de cronjob: leitura de config padrão, salvamento, persistência na releitura.
    - Logs do sistema: listagem, marcação como lidos.
    - Dashboard data: retorno com autenticação, rejeição sem token.
  - **Total Backend: 5 test suites, ~45 testes.**
  - **Dependências adicionadas (devDependencies):** `jest`, `supertest`, `cross-env`.

- **Frontend — Testes com Vitest + React Testing Library:**
  - **Configuração:**
    - Criado `vitest.config.ts` com ambiente jsdom, suporte ao alias `@/` e referência ao setup global.
    - Criado `src/__tests__/setup.ts` com polyfills necessários para simular o navegador:
      - `ResizeObserver` (usado por Recharts e Radix UI).
      - `matchMedia` (usado pelo ThemeProvider).
      - `IntersectionObserver` (usado por componentes lazy).
      - Mock de `import.meta.env` para `VITE_API_URL`.
  - **Testes Unitários — Utilitários** — `src/__tests__/unit/utils.test.ts` (5 testes):
    - `cn()`: combinação de classes, resolução de conflitos Tailwind, valores condicionais, valores falsy.
  - **Testes Unitários — Config** — `src/__tests__/unit/config.test.ts` (4 testes):
    - `getBaseUrl()`: fallback para localhost quando config não carregada.
    - `loadRuntimeConfig()`: uso de `runtime-config.json`, handling de URL vazia, cache (não faz fetch 2x).
  - **Testes de Componente — Login** — `src/__tests__/components/login.test.tsx` (9 testes):
    - Renderização: título, descrição, campos de email e senha, labels.
    - Interação: botão "Acessar Sistema" habilitado, texto "Autenticando..." ao submeter.
    - API: erro quando retorna 401, chamada de `onLogin` com token e user no sucesso.
  - **Testes de Componente — Sidebar** — `src/__tests__/components/sidebar.test.tsx` (11 testes):
    - Visibilidade por role: Dashboard/Relatórios para todos, Configurações só para admin.
    - Menus admin-only ocultos para user e gestor.
    - Interação: click chama `setActiveTab`, click chama `onClose` (mobile), botão Sair funcional.
    - Menus desabilitados (Vendas, Produtos) não disparam navegação.
  - **Testes de Componente — Header** — `src/__tests__/components/header.test.tsx` (10 testes):
    - Renderização: título dinâmico, nome e email do usuário, avatar com inicial.
    - Estado vazio: "Carregando..." quando user não fornecido.
    - Notificações: badge com contagem de não lidas, sem badge com 0 não lidas.
    - Data atual formatada em pt-BR.
  - **Testes de Componente — Dashboard** — `src/__tests__/components/dashboard.test.tsx` (13 testes):
    - Loading state: "Carregando Dashboard..." durante fetch.
    - StatsCards: Valor Vendido, Número de Vendas, Ticket Médio, Clientes, Custo Total.
    - Funil de Vendas: 3 níveis (Clientes → Respostas → Vendas), totalizações.
    - Seção de Médias: conversão vendas, conversão IA, média vendas/faturamento/custos.
    - Tabela de Campanhas: cabeçalhos, nomes, Disparo/Mês.
    - Filtros: Modo de Filtro, filtragem de campanhas "Não enviado".
    - Gráfico "Evolução de Vendas".
    - Resposta vazia da API (não crasha, mostra zeros).
  - **Total Frontend: 6 test suites, 52 testes.**
  - **Dependências adicionadas (devDependencies):** `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`.

- **Arquivos Criados:**
  - `backend/jest.config.js`
  - `backend/__tests__/helpers/setup.js`
  - `backend/__tests__/unit/calculateSummary.test.js`
  - `backend/__tests__/integration/auth.test.js`
  - `backend/__tests__/integration/campaigns.test.js`
  - `backend/__tests__/integration/users.test.js`
  - `backend/__tests__/integration/settings.test.js`
  - `frontend/vitest.config.ts`
  - `frontend/src/__tests__/setup.ts`
  - `frontend/src/__tests__/unit/utils.test.ts`
  - `frontend/src/__tests__/unit/config.test.ts`
  - `frontend/src/__tests__/components/login.test.tsx`
  - `frontend/src/__tests__/components/sidebar.test.tsx`
  - `frontend/src/__tests__/components/header.test.tsx`
  - `frontend/src/__tests__/components/dashboard.test.tsx`

- **Arquivos Modificados:**
  - `backend/index.js` — Exportação de `app`, `initializeDatabase`, `calculateSummary`, `aggregateSummaries`.
  - `backend/package.json` — Script `test` com cross-env e devDependencies.
  - `frontend/package.json` — Scripts `test` e `test:watch` com Vitest e devDependencies.

- **Como Usar os Testes no Dia a Dia:**
  ```bash
  # Rodar TODOS os testes do backend (uma vez)
  cd backend
  npm test

  # Rodar TODOS os testes do frontend (uma vez)
  cd frontend
  npm test

  # Modo Watch — re-executa automaticamente ao salvar arquivos (ideal durante desenvolvimento)
  cd frontend
  npm run test:watch

  # Fluxo recomendado ANTES de cada push/deploy:
  cd backend && npm test && cd ../frontend && npm test && npm run build
  ```

- **Segurança e Build de Produção:**
  - Todas as bibliotecas de teste são `devDependencies` — **não são incluídas no build de produção**.
  - O Dockerfile usa `npm install --omit=dev`, garantindo que jest, vitest, testing-library etc. nunca entram no container final.
  - A exportação do `app` no `index.js` é um recurso interno de módulos Node.js — não expõe endpoints nem cria riscos de segurança.
  - `npm run build` do frontend continua funcionando normalmente (verificado ✅).

## 39. Tratamento Pró-ativo de Falhas na Integração Hablla (07/04/2026)

- **Resiliência do Dashboard (Graceful Degradation):**
  - Isoladas as chamadas de inicialização do frontend em `App.tsx`. Anteriormente a requisição de busca de etiquetas (`tags`) da API da Hablla bloqueava o carregamento das campanhas locais (`campaigns`) caso houvesse indisponibilidade ou Token expirado. 
  - A lógica agora transcorre em blocos isolados (`Promise` ou `try/catch` paralelos), permitindo que se a Hablla falhar, o React avise na interface (Alert) mas ainda carregue a listagem do MySQL/SQLite garantindo que abas de "Dashboard", filtros e menu de "Configurações" funcionem em perfeito estado exibindo as campanhas do histórico sem quebrar a tela (Remoção do status "Unknow").

- **Precisão nos Alertas de Integração (Ux Feedback):**
  - Refatorados os gatilhos dos botões *Gerar Relatório*, *Buscar*, *Atualizar* de campanhas e a montagem principal. 
  - Os captadores deixaram de reportar erros vagos ("Verifique se o servidor está rodando") em caso de 4xx/5xx da Hablla, para dissecarem de fato o corpo do erro retornado pelo `backend/index.js`, apontando à vista qual foi o real motivo de queda atestada como (ex: *"API Hablla (Tags): Invalid workspace token"*). Essa tratativa agiliza o processo de troubleshooting sem a necessidade de acessar os painéis de log do Back-end.

## 40. Dashboard: Filtro de Mês Fiscal vs Mês Comercial (15/04/2026)

- **Cálculo de Períodos Fiscais e Comerciais:**
  - Adicionado suporte dinâmico no Dashboard para analisar campanhas considerando calendários corporativos diferentes.
  - Implementada a função `getFiscalMonth`, limitando o reconhecimento de estatísticas do 1º ao último dia do mês regular.
  - Implementada a função de comissionamento via `getCommercialMonth`, realocando campanhas disparadas entre o dia **21 de um mês até o dia 20 do mês seguinte** para serem computadas nas métricas do mês posterior (ex: Campanhas do dia `25/03` agora refletem os resultados de rentabilidade em `Abril`).
- **Novo Seletor (UI):**
  - Foi adicionado um dropdown central "Tipo de Mês", condicionado apenas para quando as opções de visualização mensal (*Por Mês de Disparo* ou *Por Mês*) estão ativas, permitindo alternância ágil entre o modo `Mês Fiscal` e `Mês Comercial` sem perder a visão segmentada por mês do painel. Todos os gráficos reagem em cascata a essa formatação.

## 41. Gerenciamento e Versionamento do Banco de Dados (04/05/2026)

- **Rotinas de Exportação e Importação (Backend):**
  - **Exportação (`GET /api/database/export`):** Permite download direto do arquivo base atual (`database.sqlite`). O sistema formata a data no fuso brasileiro e o nome da aplicação (`database_reportiaforce_YYYY-MM-DD_HH-mm-ss.sqlite`).
  - **Importação com Versionamento Seguro (`POST /api/database/import`):** Integrado a biblioteca `multer` para upload multipart. Ao realizar a importação de uma nova base de dados, a API automaticamente desliga a conexão em vigor, converte a base substituída em um "Backup de Segurança" guardando-o na pasta interna `/backups` com carimbo de tempo, finalizando com o salvamento da base enviada e reabertura limpa do servidor SQLite.
- **Painel Administrativo Interno (Frontend):**
  - Construído um novo Card em "Configurações" ("Gerenciamento de Banco de Dados") estritamente liberado para o nível `Admin`.
  - Fornece botão primário para "Fazer Backup".
  - O botão de "Restaurar Backup (Importar)" avisa com pop-ups e após a transação força a expiração da sessão dos usuários conectados fazendo uma página reload (Redirecionando-os todos ao `/login` instantaneamente em um novo ecossistema).
- **Controle Total de Backups Automáticos:**
  - **Endpoints Internos:** Criação da trilha RESTful de listagem e exclusão (`GET /api/database/backups` e `DELETE /api/database/backups/:filename`). Implementação de restauração direta (`POST /api/database/backups/:filename/restore`) que repete a manobra de proteger a base atual com snapshot e colocar a base selecionada como ativa.
  - **Tabela de Arquivos Armazenados:** Implementada listagem na mesma aba do frontend demonstrando nominalmente cada backup, sua real capacidade em (MB) e data traduzida com botões integrados para o Gestor poder `Excluir` ou `Restaurar` sem manusear arquivos externos ao aplicativo.
## 42. Registro e Histórico de Acessos de Usuários (25/05/2026)

- **Monitoramento de Sessões (Backend):**
  - Criação da nova tabela `login_logs` no banco de dados SQLite para auditar e rastrear todos os acessos bem-sucedidos à plataforma.
  - O sistema passa a gravar automaticamente os dados vitais da requisição (ID, Nome, Email) em conjunto com o Endereço IP do operador e a versão de seu navegador (`User-Agent`).
  - Desenvolvida a rota segura `GET /api/login-logs` com suporte total a paginação (`page` e `limit`) limitando a entrega a blocos pré-definidos para poupar recursos.
  - Integração de verificação para traduzir IPs formatados nativamente como Locais (`::1` e `::ffff:127.0.0.1`) para uma leitura amigável de `127.0.0.1 (Localhost)`.
- **Painel Analítico para Administradores (Frontend):**
  - Implementado novo Card na tela de "Configurações" ("Histórico de Acessos") liberado estritamente para perfis de `Admin` para Gestão de Segurança.
  - A interface converte e corrige automaticamente os fusos horários recebidos do Banco de Dados (sempre armazenados nativamente em UTC) para o fuso horário ativo no navegador do Admin que está visualizando.
  - Criação de uma função inteligente (`parseUserAgent`) que simplifica a string bruta de "User-Agent" para termos enxutos e intuitivos (ex: "Chrome no Windows", "Safari no macOS").
  - Acoplamento do painel ao backend contando com Paginação fluida (5 registros por página) e exibição das páginas com botões de Próxima/Anterior, viabilizando alta performance de renderização independente do volume de dados armazenados.

## 43. Implementação da Análise de Perdas e Painel de Inconsistências (25/05/2026)

- **Novo Relatório "Análise de Perdas":**
  - Adicionada uma nova aba "Análise de Perdas" na navegação principal para avaliação detalhada dos motivos de não conversão.
  - O painel exibe KPIs diretos: Total de Cartões, Em Atendimento, Ganhos e Perdidos.
  - Implementado o agrupamento lógico das tags de perda, facilitando a identificação de pontos de atrito (ex: Reclamou do valor, Sem condição financeira, Não tem interesse, etc). A lógica removeu o agrupamento de falhas financeiras e desinteresse para exibir de forma clara e isolada métricas importantes.
- **Métricas Específicas de "Retorno":**
  - Implementada sessão isolada para analisar cartões marcados com a tag "IA - Retorno".
  - Demonstração do número total de retornos e conversão detalhada em Ganhos e Perdidos.
  - Exibição focada apenas nos motivos de perda associados a esses clientes retornados.
- **Painel de Inconsistências (Restrito a Admin):**
  - Construído um alerta visual e tabela restrita para usuários administradores.
  - Lista cartões da Hablla com conflitos de tags de vendas e perdas (ex: Cartão marcado como Ganho, mas com tag de Não Responde, ou contendo simultaneamente tag de Venda IA e Reclamou do Valor).
  - Auxilia na triagem e manutenção da consistência dos dados que alimentam os relatórios.

## 44. Otimização de Performance da Análise de Perdas (25/05/2026)

- **Migração do Processamento para o Backend:**
  - Criação da tabela `loss_analysis_summaries` no banco de dados SQLite para cachear os dados de análise de perdas por campanha.
  - A lógica de cálculos complexos de KPIs e agrupamentos (Total, Ganhos, Perdidos, Retornos, Inconsistências) foi migrada inteiramente do Frontend para o Backend (função `calculateLossAnalysis`), reduzindo drasticamente a carga do navegador.
  - Implementação de um novo endpoint especializado `GET /api/loss-analysis` que suporta a consolidação de múltiplas campanhas, filtragem por datas e entrega dos dados já pré-processados e prontos para a tela do usuário.
- **Atualização Automatizada via Cronjob:**
  - O fluxo da Análise de Perdas foi embutido dentro da função mestra `processCampaign`, garantindo que os painéis sejam atualizados automaticamente, seguindo as frequências diárias determinadas nas Configurações.
- **Refinamento na Exibição:**
  - Remoção definitiva da categoria arbitrária de "Outros" no painel e desativação global de grupos de tags secundárias, exibindo de forma nominal as etiquetas responsáveis pelas perdas, conferindo muito mais clareza para tomadas de decisão pela equipe de monitoramento.
- **Melhorias no Painel de Inconsistências:**
  - Inserido um contador no cabeçalho do painel para exibir o volume total de inconsistências da busca atual.
  - O painel agora possui um sistema de paginação local (limitado a 10 registros por tela), para evitar degradação de performance e de UX quando a lista é muito grande.
  - Adicionado um botão interativo em cada linha da tabela (ícone de link externo) que permite ao administrador abrir o cartão com inconsistência diretamente na plataforma da Hablla em uma nova guia, agilizando a auditoria dos dados.
  - As tags "IA - Server Error" e "IA - Erro fluxo" agora são ignoradas ao calcular inconsistências, pois elas representam problemas no processo mas podem estar atreladas tanto a cartões ganhos quanto perdidos, não configurando um conflito real na conversão.

## 45. Melhorias na Tabela do Dashboard (29/06/2026)

- **Atualização do Título e Totalização:**
  - O título da tabela de campanhas no Dashboard agora exibe dinamicamente o número total de campanhas retornadas após a aplicação dos filtros (ex: "Campanhas - Total 35").
- **Paginação de Resultados:**
  - Implementada paginação nativa na tabela de campanhas do Dashboard, exibindo 15 itens por página para melhorar a performance de renderização e evitar a criação de uma página excessivamente longa.
  - Adicionados controles de navegação ("Anterior" e "Próxima") e indicador de página no rodapé da tabela.
  - A paginação é redefinida para a primeira página automaticamente ao alterar qualquer filtro.

## 46. Correções de Segurança da Aplicação (19/10/2026)

- **Configuração segura obrigatória (S1):**
  - O backend não inicia mais sem `JWT_SECRET` ou com uma chave fraca (menos de 32 caracteres ou valores de exemplo conhecidos). O fallback `secret123` foi removido.
  - Removida a criação automática do usuário padrão `admin@mf.com` / `admin123` e a variável `APP_PASSWORD`. Se o banco não tiver administrador e `ADMIN_EMAIL`/`ADMIN_PASSWORD` não estiverem definidos, o servidor encerra com uma mensagem explicativa.
  - `ADMIN_EMAIL`/`ADMIN_PASSWORD` agora só criam o primeiro administrador (senha mínima de 12 caracteres e troca obrigatória no primeiro acesso). A senha não é mais sobrescrita a cada reinício; a recuperação de acesso passou a ser explícita via `ADMIN_RESET_PASSWORD=true`.
- **Arquivos de banco e backups (S2):**
  - Rotas de restaurar e excluir backup validam o nome do arquivo e impedem acesso fora da pasta de backups (path traversal com `..%2F`).
  - Importação aceita apenas `.sqlite`, `.sqlite3` e `.db`, com limite de tamanho (`MAX_DB_UPLOAD_MB`, padrão 200 MB). O conteúdo é validado: cabeçalho SQLite, verificação de integridade, tabelas obrigatórias da aplicação, ausência de triggers e existência de ao menos um administrador. A mesma validação é aplicada ao restaurar um backup.
  - A troca do banco usa cópia (em vez de mover), funciona entre volumes diferentes, volta ao banco anterior em caso de falha e bloqueia operações simultâneas (respostas 503/409 durante a troca).
  - Backups passam a ficar ao lado do banco (`/app/data/backups` no EasyPanel), dentro do volume persistente, configurável por `BACKUPS_PATH`. Uploads temporários vão para a pasta temporária do sistema e são sempre removidos.
- **Webhook de relatório (S3):**
  - Removida a URL fixa do webhook do código do frontend. O envio passou a ser feito pelo backend (`POST /api/integrations/webhook/report`, somente administrador), usando `WEBHOOK_REPORT_URL` e o token opcional `WEBHOOK_REPORT_TOKEN`.
  - Sem a variável configurada, o botão de webhook fica visível, porém desabilitado, com aviso de que a funcionalidade não está habilitada. Sucesso e erro do envio agora são exibidos ao usuário.
- **Troca de senha obrigatória (S4):**
  - A exigência passou a ser validada no backend: enquanto estiver pendente, todas as rotas respondem `403 PASSWORD_CHANGE_REQUIRED`, exceto a troca de senha e a preferência de tema. O frontend volta automaticamente para a tela de troca de senha.
  - Nova senha precisa ter no mínimo 6 caracteres e ser diferente da atual (também validado no backend, inclusive no cadastro e na redefinição feitos pelo administrador).
  - Trocar ou redefinir a senha encerra as sessões abertas com a senha antiga (`token_version`), e tokens de usuários removidos deixam de funcionar imediatamente.
- **Permissões por perfil no backend (S5):**
  - Papel e situação do usuário são lidos do banco a cada requisição; alterar o `localStorage` não concede acesso.
  - Somente administrador: `/api/cards`, `/api/tags`, `/api/sectors`, `/api/lists`, notificações do sistema (`/api/sys-logs`) e webhook. Administrador e Gestor: atualização de campanhas (`/api/campaign-summary/refresh`).
  - Gestor e Analista consultam apenas o quadro padrão (`BOARD_ID_HABLLA`), sem filtros, como já ocorria na interface.
  - Cadastro de usuário aceita apenas os perfis `admin`, `gestor` e `user`.
  - Removida a rota `/api/all-summaries`, que não era usada e sempre retornava erro.
- **Parâmetros enviados à Hablla (S6):**
  - IDs de quadro são validados (formato de ID da Hablla) antes de entrarem na URL da API externa, impedindo o acesso a outros endpoints com o token do servidor. A quantidade de campanhas por requisição é limitada a 100.
- **Login e códigos de erro (S7):**
  - Limite de tentativas no servidor: 5 falhas por conta/IP ou 20 por IP em 15 minutos bloqueiam o login por 15 minutos (`429 TOO_MANY_ATTEMPTS`, com `Retry-After`). O usuário é avisado quando restam 2 tentativas ou menos. Apagar o `localStorage` não contorna o bloqueio.
  - Tempo de resposta do login igual para e-mails existentes e inexistentes, evitando a descoberta de contas cadastradas.
  - IP real do cliente obtido via `trust proxy` (`TRUST_PROXY`, padrão 1), também usado no histórico de acessos (antes o cabeçalho `X-Forwarded-For` era gravado sem validação).
  - Respostas de erro padronizadas com `code` e `message`: `401` para sessão ausente, inválida, expirada ou revogada (`TOKEN_MISSING`, `TOKEN_INVALID`, `TOKEN_EXPIRED`, `SESSION_REVOKED`, `USER_NOT_FOUND`) e `403` para falta de permissão (`FORBIDDEN_ROLE`, `PASSWORD_CHANGE_REQUIRED`). O frontend só encerra a sessão em `401`; em `403` exibe a mensagem sem deslogar.
- **Outros reforços:**
  - CORS restringível pela variável `CORS_ORIGIN`.
  - Cabeçalhos de segurança no nginx do frontend (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) e ocultação da versão do nginx.
  - Dependências atualizadas via `npm audit fix` (sem mudanças de versão principal): backend (`multer`, `path-to-regexp`, `qs`, `body-parser` e outras) e frontend (`dompurify` em produção; `vite`, `vitest`, `postcss`, `rollup` e outras ferramentas de build). Os alertas restantes do frontend estão apenas em ferramentas de desenvolvimento e exigem atualizações de versão principal (Vite 7, Tailwind 4, typescript-eslint 8), planejadas para uma etapa separada.
- **Testes:**
  - Novo arquivo `backend/__tests__/integration/security.test.js` (34 testes) e `frontend/src/__tests__/unit/api.test.ts`. Testes de autenticação atualizados para os novos códigos de status.

## 47. Versão da Aplicação, Filtro por Dia de Disparo, Erros Detalhados e Correções de Lógica (23/10/2026) — v1.2.0

- **Versão da aplicação:**
  - Frontend e backend passam a ter versão própria (`package.json`, agora `1.2.0`). A versão do frontend é embutida no build e a do backend é exposta em `GET /api/version` (somente administrador).
  - A tela de Configurações mostra um selo discreto ao lado do título (ex.: `v1.2.0`). Se as versões do frontend e do backend forem diferentes, o selo fica em destaque e indica que um dos containers não recebeu o último deploy.
- **Novo modo de filtro "Por Dia de Disparo" no Dashboard:**
  - Lista os dias a partir do campo "Data de Disparo" do cadastro de campanhas (mais recentes primeiro, com dia da semana e quantidade de campanhas) e permite selecionar um ou vários dias. O campo "Dt. Envio" do relatório não é usado nesse filtro.
- **Erros de sincronização mais claros:**
  - O backend classifica as falhas da Hablla (credencial inválida, recurso não encontrado, limite de requisições, instabilidade, tempo esgotado, falha de conexão, resposta inválida e limite de 10.000 cards) e responde com `code`, mensagem resumida e `details` (campanha, etapa, página, tentativas, status HTTP, trecho da resposta e dica de como resolver). Token inválido da Hablla, que chega como HTTP 404, é identificado como erro de credencial.
  - As requisições à Hablla têm tempo limite de 30 segundos, com novas tentativas e espera crescente (respeitando `Retry-After`).
  - Na tela, os erros mostram um resumo e um link "Ver detalhes" com as informações técnicas e o botão "Copiar detalhes". No console do navegador, os erros aparecem agrupados com contexto, código e detalhes.
  - "Atualizar todas as campanhas" lista cada campanha que falhou com o motivo, e interrompe o processo quando o erro afeta todas (sessão encerrada, sem permissão ou credencial da Hablla inválida).
  - A sincronização automática (cron) grava na notificação o resumo e a lista de campanhas com falha. A notificação também tem "Ver detalhes". Também interrompe o processo diante de credencial inválida e valida o formato dos horários configurados.
- **Correções de lógica:**
  - Consultas com filtros (período, fonte, etiquetas) não são mais gravadas no cache, que guarda sempre o total de cada campanha. Antes, um resumo filtrado substituía o total e afetava o Dashboard.
  - "Atualizar todas as campanhas" usa sempre o quadro padrão e não envia os filtros da tela.
  - O Dashboard considera somente o quadro padrão (IA Manutenção). Na tela de Relatórios, o seletor de Quadro fica visível, porém desabilitado, com o aviso "Recurso ainda não implementado".
  - O Dashboard reprocessa os dados quando a lista de campanhas chega depois do carregamento; antes, o mês aparecia como "Unknown" no primeiro acesso.
  - Meses fiscal e comercial passam a considerar o ano (ex.: "Out/2026"), sem misturar anos diferentes; o mês comercial vira corretamente de dezembro para janeiro. A comparação "vs. mês anterior" usa o mês de calendário anterior e só aparece quando há dados nele.
  - As conversões são calculadas a partir dos números brutos, com a mesma fórmula do backend nos modos individual e agrupado: (Vendas IA + Vendas Manual) / Clientes e (Vendas IA + Vendas Manual) / Respostas. Antes as médias perdiam as casas decimais e o modo agrupado usava outra fórmula.
  - Campanhas sem Data de Disparo cadastrada (não enviadas) ficam fora do Dashboard.
  - A data de fim do período inclui o dia inteiro, e a data de início não pode ser posterior à de fim.
  - Ao sair da conta, os dados da sessão (relatórios, notificações, filtros) são limpos.
  - O nome do quadro gravado pela sincronização automática passou a ser "IA Manutenção" (antes "Board Agendado").
  - Erros ao carregar o Dashboard passam a ser exibidos na tela (antes a página mostrava valores zerados sem aviso).
- **Requisições à Hablla (revisadas com a documentação da API):**
  - Limite de paginação: a primeira página já informa o total; acima de 200 páginas (10.000 cards) a consulta falha na hora com mensagem clara, em vez de fazer 200 requisições e receber "Pagination too deep".
  - A rota de listas usava `/v3/.../boards/{id}/lists`, que não existe na API; corrigida para `/v1/.../boards/{id}/lists` (rota hoje não usada pela interface).
  - A sincronização automática não inicia uma nova execução enquanto a anterior ainda estiver em andamento.
- **nginx do frontend:** `index.html` e `runtime-config.json` sem cache e arquivos de `/assets` com cache longo; arquivos inexistentes em `/assets` respondem 404 (antes devolviam o `index.html`, o que podia deixar a tela em branco após um deploy). Compressão gzip habilitada.
- **Fuso horário:** o container do backend usa `America/Sao_Paulo` (`tzdata` + `TZ` no Dockerfile), e o agendamento usa esse fuso explicitamente. Agendamentos, datas gravadas pelo banco e datas do resumo ficam no horário de Brasília.
- **Testes:** novos `backend/__tests__/integration/sync.test.js`, `frontend/src/__tests__/unit/dashboard-utils.test.ts` e `frontend/src/__tests__/components/error-alert.test.tsx`.

## 48. Divisão de Consultas Acima de 10.000 Cards, Filtro de Etiquetas e Campanhas Permitidas (26/10/2026)

- **Consultas acima de 10.000 cards (limite de ~200 páginas da Hablla):**
  - A busca da Hablla por campanha é por semelhança (ex.: "HB Refil Venc JUN25.04" também traz JUN25.01, JUL25.04 etc.), então uma consulta pode passar do limite mesmo que a campanha seja pequena.
  - Quando a 1ª página indica mais de 200 páginas, a consulta é dividida automaticamente em janelas de data de criação (`start_date`/`end_date`/`field_date=created_at`, ordenadas por `created_at`). Cada janela é dividida ao meio até caber no limite, e os resultados são unidos sem duplicados. Depois disso a aplicação mantém só os cards da campanha exata.
  - O período começa na data de criação do workspace (extraída do ID) ou em `HABLLA_CARDS_START_DATE`, se definida.
  - Proteções: se a Hablla ignorar o filtro de data, a consulta é interrompida com o erro `HABLLA_DATE_FILTER_IGNORED`, em vez de repetir chamadas; há também um teto de 2.000 requisições por consulta.
  - Consultas dentro do limite continuam sendo feitas como antes, sem filtro de data.
- **Filtro de período:** passou a usar os parâmetros documentados da Hablla (`start_date`, `end_date`, `field_date=created_at`) no lugar de `created_at` em JSON, tanto em "Gerar Relatório"/"Buscar IDs" quanto no resumo de campanha. Períodos inválidos ou invertidos são recusados.
- **Filtro de etiquetas:** a Hablla devolve cards com qualquer uma das etiquetas pedidas; a aplicação passou a manter apenas os cards que têm todas as etiquetas selecionadas (podem ter outras). As etiquetas são enviadas como parâmetros repetidos, conforme a documentação da API.
- **Campanhas permitidas:** analistas só podem consultar campanhas cadastradas (validado no backend, erro `CAMPAIGN_NOT_REGISTERED`), e a opção de adicionar um nome digitado ficou disponível apenas para administradores e gestores na tela de Relatórios. No Dashboard, a opção foi removida para todos, pois nomes não cadastrados não têm dados.
- **Versões:** frontend e backend mantêm versões independentes; o selo em Configurações mostra as duas (ex.: `v1.2.1 · API v1.1.0`) sem alerta de divergência.
- **Interface:** `lang="pt-BR"` no HTML (corrige tradução automática e leitores de tela).
- **Testes:** novo `backend/__tests__/integration/hablla-cards.test.js`, com uma API da Hablla simulada (divisão de 23.000 cards, filtro de data ignorado, etiquetas e campanhas de analistas).

## 49. Consultas Acima de 10.000 Cards Refeitas, Memória, Seleção de Campanhas e Paginação (18/11/2026)

- **Divisão por período não funcionava em produção:** o agendamento de 28/10 falhou em 20 campanhas com `HABLLA_DATE_FILTER_IGNORED`. Consultas reais à API confirmaram o comportamento de cada versão da rota de cards:
  - **v3** (usada pela aplicação): aplica `campaign` (por semelhança), `status`, `order` e `direction_order`, mas **ignora** `start_date`/`end_date`.
  - **v1**: aplica `start_date`/`end_date` (com `field_date`; sem ele responde HTTP 500), mas **ignora** `campaign` e devolve o quadro inteiro (mais de 135 mil cards).
  - Em ambas, o limite é a página 201 com `limit=50`.
- **Nova estratégia para buscas com campanha (v3):** acima do limite, a consulta é dividida por status (`in_attendance`, `won`, `lost`, `paused`) e cada status com mais de 200 páginas é lido nos dois sentidos (`created_at` crescente e decrescente) até reunir todos os cards. Isso cobre até cerca de 20.000 cards por status; acima disso, ou se a soma dos status não cobrir o total, a consulta falha com um erro claro em vez de mostrar números incompletos.
  - Validado contra a Hablla: "HB REFIL VENC MAI26.01" (10.557 cards na busca, 773 da campanha, igual ao último resumo salvo) e "HB ANIV 9MESES JUN 2026.01" (13.976 cards na busca, 692 da campanha), com no máximo 18 MB de memória.
- **Filtro de período:** com campanha, o período passa a ser aplicado pela aplicação sobre o `created_at` de cada card, porque a v3 ignora as datas. Sem campanha e com período ("Gerar Relatório"/"Buscar IDs"), a busca usa a v1, que aplica as datas, e divide o período em janelas quando passa do limite.
- **Carregamento inicial:** se o backend ainda não responde ao abrir a tela (ex.: acabou de subir ou está reiniciando), as etiquetas e as campanhas cadastradas são buscadas de novo até 3 vezes antes de mostrar o erro de conexão.

- **Consultas grandes derrubavam o backend:** ao atualizar uma campanha cuja busca por semelhança passa de 10.000 cards, todos os cards recebidos (de todas as campanhas parecidas, com o conteúdo completo) ficavam na memória até o fim. Com dezenas de milhares de cards o processo esgotava a memória e o container era reiniciado, e o navegador mostrava `NETWORK_ERROR` ("Failed to fetch").
  - Os cards de outras campanhas são descartados assim que cada página chega, e os da campanha guardam só os campos usados no resumo.
  - Duplicados são removidos durante a coleta, sem cópias intermediárias das listas.
  - O intervalo de datas do resumo é calculado com um laço, em vez de `Math.min(...lista)`, que estoura a pilha com listas muito grandes.
  - O log registra, ao fim de cada etapa, os cards recebidos e mantidos, as requisições e a memória em uso.
- **Seleção de várias campanhas (Relatórios, Dashboard e Dias de Disparo):**
  - A busca digitada continua no campo depois de cada seleção; só é limpa quando o usuário apaga, ou depois de adicionar um nome que não estava na lista.
  - "Selecionar Todas" age só sobre as opções exibidas pela busca, mostra quantas são e mantém as seleções anteriores. Clicar de novo desmarca só as exibidas. Sem busca, continua marcando ou desmarcando todas.
- **Paginação em Configurações:** ao excluir a única campanha da última página, a lista volta para a última página existente, em vez de ficar em "Página 3 de 2" com a tabela vazia. A mensagem de lista vazia passou a ocupar as 6 colunas.
- **Testes:** a API simulada da Hablla passou a reproduzir o comportamento real (v3 ignora datas, v1 ignora campanha, limite na página 201), com casos para a divisão por status, leitura nos dois sentidos, status acima do limite, status desconhecido, período aplicado pela aplicação e divisão por período na v1; novo `frontend/src/__tests__/components/multi-select-campaign.test.tsx`.

## 50. Recebimento dos Disparos de IA Enviados pelo Flow Monitor (03/12/2026) — API v1.2.0

- **Nome de campanha único:** o cadastro e a edição em Configurações > Gerenciamento de Campanhas recusam um nome que já existe (comparação sem diferenciar maiúsculas/minúsculas nem espaços nas pontas), com a mensagem "A campanha "…" já foi cadastrada." (erro `CAMPAIGN_ALREADY_EXISTS`, HTTP 409). A tela avisa antes de enviar, o backend valida de novo e um índice único no banco (`idx_campaigns_name_unique`) impede repetições mesmo em envios simultâneos. Se um banco antigo já tiver nomes repetidos, o índice não é criado (aviso no log) e a validação continua nas rotas.
- **Integração com o Flow Monitor:** nova rota `POST /api/integrations/flow-monitor/disparos`, autenticada pela chave `FLOW_MONITOR_API_KEY` (cabeçalho `Authorization: Bearer`, comparação em tempo constante; sem a variável responde 503).
  - Cada disparo é gravado na nova tabela `hablla_disparos`, sem duplicar: o reenvio do mesmo `hablla_id` atualiza o registro.
  - O nome da campanha vem em `campaign_name`; se faltar ou vier com o prefixo `IA_` / sufixo `_F<n>`, eles são removidos (`IA_HB BF ANIV 9MESES DEZ 2026.04_F1` → `HB BF ANIV 9MESES DEZ 2026.04`).
  - Campanha inexistente é cadastrada com data, hora e mês do disparo e o número pela mesma regra do cadastro manual. Os disparos do lote são processados em ordem de `created_at`, então a numeração segue a ordem real dos envios.
  - Campanha existente não tem nome, mês nem número alterados: recebe data e hora só se estiver sem data ("campanha não enviada"), e as etapas seguintes (`_F2`, `_F3`…) se ligam a ela.
  - Novas colunas em `campaigns`, preenchidas com os dados do primeiro disparo da campanha: `quantity` (envios), `dispatched_at` (data ISO), `user_name` e `user_email` (quem enviou na Hablla). Ainda não são usadas nos relatórios.
  - Itens inválidos (sem `hablla_id`, sem `name` ou com `created_at` inválido) voltam com `ok: false` e o motivo, sem derrubar o lote. Até 500 itens por requisição.
  - Uma notificação "Campanhas recebidas do Flow Monitor" lista as campanhas cadastradas automaticamente.
  - Administradores consultam os disparos recebidos em `GET /api/integrations/flow-monitor/disparos`.
- **Sem mudança nos relatórios:** o cálculo dos resumos, o Dashboard e o agendamento continuam iguais; as campanhas criadas pela integração entram no agendamento como as demais.
- **Testes:** novo `backend/__tests__/integration/flow-monitor-disparos.test.js` (chave, criação e atualização de campanhas, reenvio, etapas, numeração, itens inválidos, consulta e nome único).
- **Versão:** backend 1.1.0 → 1.2.0 (frontend sem mudança de versão; recebeu só o aviso de nome repetido).

## 51. Verificação de Saúde, Diagnóstico da Integração e Novas Colunas na Lista de Campanhas (08/12/2026)

- **Verificação de saúde:** `GET /api/health` (e `GET /`, que antes respondia 404) informa só se o servidor e o banco estão no ar (`{"status":"ok","database":"ok","timestamp":...}`), sem login e sem versão, configuração ou dados internos.
- **Teste de conexão do Flow Monitor:** `GET /api/integrations/flow-monitor/status`, autenticado pela mesma chave, confirma endereço e chave sem gravar nada.
- **Diagnóstico no log:** rotas inexistentes respondem `404` em JSON (`NOT_FOUND`) e são registradas como `[HTTP 404] <método> <caminho>`, para identificar endereços chamados por engano. Chamadas recusadas na integração (chave ausente/inválida ou variável não definida) também são registradas, sem a chave.
- **Lista de campanhas (Configurações):**
  - A tabela exibe as 8 campanhas da página sem barra de rolagem própria; a paginação continua igual.
  - Novas colunas "Envios" (`quantity`) e "Enviado por" (`user_name`); passar o mouse sobre o nome mostra o e-mail de quem fez o disparo. Campanhas sem esses dados mostram "—".
  - `GET /api/campaigns` passou a devolver `quantity`, `user_name` e `user_email`.
- **Testes:** casos para a verificação de saúde, o teste de conexão, o 404 em JSON e os novos campos de `GET /api/campaigns`.
