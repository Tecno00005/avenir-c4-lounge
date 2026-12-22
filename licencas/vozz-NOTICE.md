# vozz (motor Piper em português do Brasil)

Código de terceiros incluído neste projeto, no estado do pacote `@pedrobef/vozz` 0.3.0
(https://github.com/Pedro21062014/vozz), licença **Apache-2.0** (arquivo `LICENSE` ao lado).

Arquivos usados: `piper.js`, `audio.js`, `splitter.js` e `g2p/*.js`. Os demais arquivos do
pacote (sintetizador formântico, exemplos, páginas, logotipos) não foram trazidos.

## Por que está incluído e não instalado

O pacote declara `@huggingface/transformers` como dependência obrigatória, que arrasta
`onnxruntime-node` e `sharp` (binários nativos, centenas de MB) e que o motor Piper não usa.
Como o código é pequeno (cerca de 90 KB) e puro JavaScript, foi incluído aqui, lido por inteiro.

## Alterações feitas neste projeto (Apache-2.0, seção 4b)

Somente em `piper.js`:

1. `CDN_PADRAO` e `ORT_CDN` agora são vazios: o original baixava o modelo e o runtime de um
   CDN público (jsDelivr). Aqui o aplicativo informa `urlModelo` e `urlConfig` e injeta o
   runtime com `Piper.usarRuntime(ort)`; sem isso, o motor se recusa a subir.
2. `carregarRuntime` não importa mais o runtime de URL externa, nem usa `new Function`.
3. `piper.d.ts` reescrito para ser independente (o original apontava para `index.js`).

Nenhuma outra linha foi alterada. O código não faz nenhuma chamada de rede além do download
do modelo e da configuração, nas URLs informadas pelo aplicativo.
