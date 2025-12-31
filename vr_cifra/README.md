VR Cifra

Aplicação web para **organizar, visualizar e tocar cifras de música** de forma simples, limpa e funcional.

Este projeto nasce para resolver limitações comuns de plataformas como o Cifra Club, focando em:

* leitura confortável
* visual limpo
* uso em ensaios e cultos
* controle total da cifra (sem PDFs estáticos)

## 🚀 Objetivo do Projeto

Criar um **player de cifras** onde seja possível:

* Organizar músicas em playlists
* Visualizar cifras com acordes destacados
* Ajustar visual (tamanho da letra, modo claro/escuro)
* Usar a aplicação em diversos dispositivos diferentes

## 🧱 Stack Utilizada

* **React** (Vite)
* **CSS puro** (Design System com variáveis)
* **Lucide React** (ícones)
* **React Router DOM** (navegação)
* Dados mockados (sem backend definido por enquanto)

## 📁 Estrutura do Projeto

```
src/
 ├─ components/     # Componentes reutilizáveis
 ├─ pages/          # Telas (Home, Player, etc)
 ├─ data/           # Dados mockados
 ├─ styles/         # CSS global e por página
 ├─ utils/          # Helpers futuros
 └─ App.jsx
```

---

## 🎨 Design System

O projeto utiliza **variáveis CSS** para garantir consistência visual e fácil manutenção.

Exemplos:

* Fundo claro / escuro
* Texto principal e secundário
* Cor padrão dos acordes (laranja)
* Tipografia unificada (Inter)

Os acordes são sempre destacados visualmente para facilitar a leitura.

## 📱 Telas do MVP

### 🏠 Home

* Músicas recentes
* Playlists
* Filtros por categoria
* Navegação simples

### 🎼 Player de Música

* Nome da música e artista
* Tom atual
* Capotraste
* Intro com acordes
* Letra com acordes destacados
* Scroll confortável (modo palco)

---

## 🧪 Estado Atual

* [x] Estrutura inicial
* [x] Home funcional com dados mockados
* [x] Design System definido
* [ ] Player funcional
* [ ] Navegação completa
* [ ] Transposição de tom

---

## 🧭 Próximos Passos

* Transposição de acordes
* Ajuste real de tamanho da letra
* Modo palco (dark)
* Exportar cifra para PDF
* Login e sincronização (Supabase)
* Biblioteca pessoal



## ▶️ Como Rodar o Projeto
* Por enquanto, o projeto está em fase de testes local, mas a frente vai ser hospedado na plataforma do GitHub Pages ou outra solução viável.

```bash
npm install
npm run dev
```

Acesse:

```
http://localhost:5173
```

---

## 📌 Observações

Este projeto está em **fase de MVP**, focado em validação de ideia e experiência de uso.

Código simples, direto e fácil de evoluir.