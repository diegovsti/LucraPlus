# Lucra+ — UI/UX v2.0
**Venda melhor. Lucre mais.** | 24/12/2026 | DS Tech — projeto Lucra+

Pacote de design, não aplicativo funcional. 85 telas mobile por tema (170 frames), 11 desktop, 91 componentes gerados por tema/tamanho/tipo e 651 links de protótipo. Todos os dados financeiros são exemplos, nenhum pagamento é executado.

## Começar sem Figma
1. Extraia o ZIP por completo.
2. Abra `preview.html` no Chrome, Edge ou Firefox. Escolha Claro, Escuro ou Web.
3. Clique nos botões e nas linhas de navegação. O menu à esquerda dá acesso direto a todas as telas.
4. A pasta `svg` contém versões vetoriais individuais: no Figma Web, arraste os SVGs desejados para o canvas. O SVG não conserva os componentes nem a navegação nativa; para isso, use o plugin.

## Importação editável no Figma Desktop (Windows/macOS)
1. Abra seu arquivo Lucra+ no Figma Desktop.
2. Menu Plugins > Development > Import plugin from manifest... e selecione `manifest.json`.
3. O campo id do manifest é um identificador local de exemplo, não um ID registrado pela Figma. Se a importação exigir um ID válido, use Plugins > Development > New plugin, crie um plugin local vazio, mantenha o ID gerado pela Figma e substitua seu code.js pelo code.js deste pacote. Use o manifest fornecido como referência, preservando o ID registrado.
4. Execute o plugin. Ele reutiliza uma página vazia ou cria uma página nova, sem apagar o trabalho anterior. Execute apenas uma vez por arquivo/página.
5. Aguarde a criação de frames, variáveis de cor, estilos de texto, componentes e links. O plugin abre o dashboard e a calculadora.
6. No modo Prototype/Present, selecione o ponto inicial Mobile Light, Mobile Dark, Admin Web ou Portal Web. Caso os pontos iniciais não sejam definidos pela versão instalada, selecione um frame inicial e inicie a apresentação.
7. A biblioteca local está à direita das telas mobile. Cada instância pode ser editada via seus textos ou pelo componente principal.

Documentação oficial do manifesto: https://developers.figma.com/docs/plugins/manifest/

## Estrutura
- manifest.json / code.js — plugin autossuficiente; não requer npm nem servidor.
- preview.html — protótipo vetorial navegável local.
- svg/light, svg/dark, svg/web — 181 SVGs individuais.
- assets — logo e ícone da versão anterior preservados.
- previews — imagens renderizadas de seis telas principais.
- design.js, plugin-tail.js, export-tail.js, export.js — fonte compartilhada para manutenção.
- docs — mapa de telas, design system, handoff, regras comerciais e validação.
- test-plugin.js — teste de execução com API Figma simulada.

## Limitações de validação
Validação sintática Node.js, teste de execução com API em memória, verificação dos destinos de navegação e limites geométricos, renderização e inspeção visual de telas representativas. Não foi executado no Figma Desktop real nem homologado em Android/iOS. A prévia HTML é uma demonstração navegável, não um simulador financeiro com entradas editáveis. Os links simulam os fluxos principais; ações como filtros, cadastro, exportação, login e pagamento não persistem dados.

## Versionamento
A versão 1 permanece intacta. Este pacote é um novo artefato e pode ser mantido em design/figma/ no futuro repositório.
