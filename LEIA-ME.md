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

## Atualizar o app

Depois de alterar qualquer arquivo, aumente a versão no começo do `sw.js`
(`const VERSAO = 'pyide-v3'` → `'pyide-v4'`). Assim os aparelhos baixam a versão nova.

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
