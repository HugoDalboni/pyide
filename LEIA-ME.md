# PyIDE

IDE de Python que roda no navegador (Pyodide), com exercícios guiados e modo offline.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro (editor, Python, exercícios) |
| `sw.js` | Service Worker: guarda o app e o Python no aparelho para funcionar offline |
| `manifest.webmanifest` | Permite instalar como app (Android, Chrome, Edge) |
| `icon.svg`, `icon-192.png`, `icon-512.png` | Ícones |

Todos precisam ficar **na mesma pasta**.

## Publicar no GitHub Pages (grátis)

1. Crie um repositório e envie estes arquivos para a raiz dele.
2. No repositório: **Settings → Pages → Branch: main / (root) → Save**.
3. Abra o endereço que aparece (`https://SEU-USUARIO.github.io/NOME-DO-REPO/`).

## Modo offline

O modo offline só funciona quando o app é aberto **por um endereço https** (GitHub Pages, por exemplo), e não abrindo o arquivo direto do computador.

1. Abra o app com internet e espere aparecer "Pronto" no rodapé.
2. Recarregue a página uma vez. O rodapé passa a mostrar **Offline ✓**.
3. Pronto: o app e o Python passam a abrir sem internet.

Bibliotecas (numpy, pandas...) ficam disponíveis offline depois de serem usadas **uma vez com internet**.

No Android, use o menu do Chrome → **Instalar app** (ou "Adicionar à tela inicial") para ter um ícone como um app normal.

## Exercícios e projetos

São 31 exercícios em 9 módulos (do `print` aos dicionários) e 4 projetos guiados
(calculadora, jogo de adivinhação, lista de tarefas e controle de gastos), cada um
construído em passos. Tudo é verificado automaticamente.

## Modo experimental: input sem reexecutar

Na aba **Bibliotecas**, a opção "Input sem reexecutar o programa" faz o `input()` pausar
o programa de verdade (em vez de rodar tudo de novo a cada resposta) e deixa o botão
**Parar** instantâneo. Funciona no Chrome, Edge e Firefox, com o app aberto pelo endereço
https e o modo offline ativo. Se algo der errado, é só desligar a opção.

## Atualizar o app

Depois de alterar qualquer arquivo, aumente a versão no começo do `sw.js`
(`const VERSAO = 'pyide-v4'` → `'pyide-v5'`). Assim os aparelhos baixam a versão nova.

## Atalhos do editor

| Atalho | Ação |
|---|---|
| Ctrl+Enter | Executar (ou a célula atual, se houver `# %%`) |
| Shift+Enter | Executar a seleção ou a linha atual |
| Ctrl+F / Ctrl+H | Buscar / substituir |
| Ctrl+G | Ir para a linha |
| Ctrl+/ | Comentar ou descomentar as linhas |
| Ctrl+D | Duplicar a linha |
| Alt+↑ / Alt+↓ | Mover a linha |
| Tab / Shift+Tab | Recuar / desfazer recuo (funciona com várias linhas selecionadas) |
| Ctrl+Q | Dobrar/desdobrar o bloco |
| Ctrl+S | Salvar na pasta do computador |
