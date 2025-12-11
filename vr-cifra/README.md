# 🎸 VR Cifra 

![React](https://img.shields.io/badge/Frontend-React_%2B_Vite-blue)
![Supabase](https://img.shields.io/badge/Backend-Supabase-green)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

Uma alternativa minimalista ao Cifra Club, **sem anúncios**, e totalmente focada na experiência do músico.


## 📸 Prints da Tela

<div align="center">
  <img src="./public/Página Inicial.png" alt="Tela Principal" width="150" />
  <img src="./public/Dentro da Playlist.png" alt="Modo Player" width="173.4" />
</div>


## 🚀 O Problema 

**O Problema:** PDFs estáticos não permitem transposição rápida e apps gratuitos são poluídos com propagandas que atrapalham na hora do "vamos ver".

## ✨ Funcionalidades Principais

### 🎵 Transposição 
Diferente de outros apps, o VR Cifra salva o tom **na Playlist**, não apenas na música.
- **Cenário Real:**
  - Música: *Eis Me Aqui (Original: G)*
  - Playlist “Noite de Louvor Sábado” → **Salva em F** (para a pessoa X).
  - Playlist “Ensaio Quarta” → **Salva em A** (para o pessoa Y).
  - O tom original da música permanece intacto em G.

### 🌙 Dark Mode
- Interface **High Contrast** pensada para ambientes com pouca luz.

### 🧩 Motor de Cifras Inline
- Utiliza formato `[Acorde]Letra` para garantir que a cifra nunca desalinhe em telas pequenas.

## 🛠️ Tech Stack

| Camada | Tecnologia |
| :--- | :--- |
| **Frontend** | React, Vite, (Opcional) |
| **Estilização** | TailwindCSS v3 |
| **Ícones** | Lucide React |
| **Backend** | Supabase (PostgreSQL, Auth, RLS) |
| **Deploy** | Vercel / GitHub Pages |


## 🗄️ Modelagem de Dados (Supabase)

O sistema conta com 3 tabelas estratégicas no PostgreSQL:

1. **`songs`**: Catálogo geral (Propriedade do Usuário). Contém a cifra "crua" com tags.
2. **`playlists`**: Metadados das listas (Nome, Data, Descrição).
3. **`playlist_items`**: A tabela pivô mágica.
   - `song_id` + `playlist_id`
   - `position` (Ordem na lista)
   - `custom_key` (O tom específico para este evento)

## 🏃‍♂️ Instalação e Uso

### Pré-requisitos
- Node.js (v18+)
- Conta no Supabase (Gratuita)

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SEU-USER/cifra-player.git
   cd cifra-player
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configuração de Ambiente:**
   Renomeie o arquivo `.env.example` para `.env` e insira suas credenciais do Supabase:
   ```env
   VITE_SUPABASE_URL=sua_url_aqui
   VITE_SUPABASE_ANON_KEY=sua_chave_anonima_aqui
   ```

4. **Rodando Localmente:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:5173`


## 🤝 Contribuição

Este é um projeto pessoal, mas sugestões são bem-vindas!
Sinta-se à vontade para abrir **Issues** ou enviar **Pull Requests**.

## 📄 Licença

Este projeto está sob a licença MIT.

---
Feito com por [Victor Rocha](https://github.com/victor-rocha1)