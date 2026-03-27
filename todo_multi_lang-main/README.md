# To-Do Multi-Lang Project

Este repositório contém o desenvolvimento de uma aplicação de lista de tarefas (To-Do List) implementada em **três versões** utilizando diferentes linguagens compiladas para JavaScript. As linguagens escolhidas foram: **TypeScript**, **Dart**, e **Kotlin**.

A estrutura base e o layout (`base/index.html` e `style.css`) são os mesmos, criando uma uniformidade e padronização visual para mostrar a diferença exclusivamente na integração do código.

## 🛠️ Funcionalidades implementadas
- Adicionar tarefa com descrição
- Marcar tarefa como concluída
- Remover tarefa
- Contador de tarefas pendentes

---

## 💻 Versão 1: TypeScript (`ts_version/`)

### Justificativa da Linguagem
O TypeScript se tornou o superconjunto padrão da indústria para quem desenvolve focado no ambiente Node e web moderno. Ele adiciona tipagem estática e as mais recentes features do ECMAScript, permitindo prever erros de tipagem em transição sem distanciar a sintaxe da linguagem nativa do navegador.

### Como compilar
1. Na pasta `ts_version`, abra o terminal.
2. Certifique-se de que possui Node.js e `tsc` instalado globalmente (`npm -g i typescript`).
3. Execute o comando de compilação:
```bash
tsc
```
4. Ele lerá o arquivo `tsconfig.json` e gerará o arquivo `app.js`.
5. Abra `index.html` no navegador.

### Pontos Positivos
- **Curva de aprendizado mínima** para quem já domina JavaScript.
- Integração de tipos com o DOM muito fácil (`HTMLInputElement`, `Event`).
- Tamanho total do pacote resultante ínfimo e legível.

### Dificuldades
- Como a tipagem ocorre em tempo de desenvolvimento, não temos garantia estrita em tempo de execução de que um elemento HTML existe do tipo exato a não ser que façamos casting manual (ex: `as HTMLFormElement`), o que deve forçar que a estrutura HTML e código permaneçam amarradas.

---

## 🎯 Versão 2: Dart (`dart_version/`)

### Justificativa da Linguagem
O Dart é conhecido muito através do framework Flutter, contudo focado no target WEB direto, utiliza a compilação nativa com `dart2js`. Ele permite a utilização de orientação a objetos robusta e "null safety" integral, sendo excelente em performance.

### Como compilar e rodar
1. Na pasta `dart_version`, abra o terminal.
2. É necessário o **Dart SDK**. Instale as dependências:
```bash
dart pub get
```
3. Compile para web com o `webdev` (ou gerador direto do dart2js):
```bash
dart compile js web/main.dart -o web/main.dart.js
```
*(ou se usar webdev: `dart pub global activate webdev` e então `webdev serve`)*
4. Abra o `web/index.html`.

### Pontos Positivos
- Toda a biblioteca base da web moderna já vem injetada e extremamente fácil de interagir através do `dart:html` (ex: `querySelector`, eventos no padrão `.onClick.listen`).
- Manipulação super clara usando as propriedades de coleção e null safety natural.

### Dificuldades
- Tamanho do bundle resultante. O `dart2js` injeta uma série de polyfills da própria linguagem, fazendo com que o `main.dart.js` gerado seja consideravelmente maior que a versão escrita em TypeScript para a mesma aplicação trivial.

---

## 🚀 Versão 3: Kotlin/JS (`kotlin_version/`)

### Justificativa da Linguagem
Kotlin é reconhecidamente aprimorado para multiplataforma nativa e interoperabilidade Java, sua frente **Kotlin/JS** traz os benefícios fantásticos de data classes, functions extensíveis e um ecossistema focado no backend/android para o Front-end estrito.

### Como compilar
1. Na pasta `kotlin_version`, é necessário ter o Gradle ou usar uma IDE como o IntelliJ IDEA que contenha o plugin Kotlin/JS.
2. Para compilar com gradle execute no terminal da pasta raiz `kotlin_version/`:
```bash
./gradlew build
```
ou
```bash
./gradlew jsBrowserDistribution
```
3. O bundle compactado aparecerá em `build/distributions/todo_kotlin.js`.
4. Basta abrir o `index.html` que lerá a build da distribution local.

### Pontos Positivos
- O uso de `data class` faz com que a gestão unificada de cópias e atualização de tarefas com o status `completed` seja muito previsível.
- Manipulação da API DOM mantendo herança restrita do Java/Kotlin moderno e tipado em eventos, usando `org.w3c.dom.*`.

### Dificuldades
- **Configuração de Ambiente e Build:** Comparado as outras linguagens, criar as dependências com Gradle (Mesmo Gradle com Kotlin DSL `build.gradle.kts`) é pesado para iniciantes numa tarefa super simples como a manipulação primária da DOM.
- Semelhante ao Dart, o bundle traz dependências embutidas da standard library do Kotlin JS, sendo volumoso para a pequena tarefa de To-Do.
