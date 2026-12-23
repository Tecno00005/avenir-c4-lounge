# CarMotion

Central multimídia para o Citroën C4 Lounge 2017, com o Rémi, um assistente que ouve e fala em português no próprio
aparelho. Este repositório guarda só o site montado, que roda no navegador; o aplicativo Android é montado à parte.

Os dados do veículo são simulados. Projeto pessoal, sem vínculo com a Citroën.

## Voz e escuta

- **Voz do Rémi:** Piper `pt_BR-faber-medium` (repositório rhasspy/piper-voices, MIT; dados de treino CC0), executado pelo
  motor vozz (Apache-2.0, ver `licencas/`) com onnxruntime-web (MIT). A voz é gerada por inteligência artificial.
- **Escuta ("Ei, Rémi"):** Vosk, com Kaldi, OpenFst e CLAPACK, e o modelo `vosk-model-small-pt-0.3` da Alpha Cephei
  (Apache-2.0, ver `listen/pt/LICENCA.txt`). Fica desligada até você ligar em Ajustes; o áudio é entendido no aparelho e
  não é gravado nem enviado.

## Radares, pedágios e perigos

Os arquivos de `alerts/` são um banco de dados derivado, montado em 22/12/2026, e podem ser reutilizados nos termos da ODbL 1.0.

- © colaboradores do OpenStreetMap, [ODbL 1.0](https://www.openstreetmap.org/copyright)
- Agência Nacional de Transportes Terrestres (ANTT), [Dados Abertos](https://dados.antt.gov.br): Radar e Praça de Pedágio, CC BY

A lista não é completa e não é em tempo real. Respeite sempre a sinalização da via.
