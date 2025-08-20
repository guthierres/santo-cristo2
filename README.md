# Site dos 40 Anos da Paróquia Senhor Santo Cristo dos Milagres

Site comemorativo dos 40 anos da Paróquia Senhor Santo Cristo dos Milagres em Tiradentes, SP.

## 🚀 Configuração com Turso.tech

### Pré-requisitos
1. Conta no [Netlify](https://netlify.com) ou [Vercel](https://vercel.com)
2. Conta no [Turso.tech](https://turso.tech)
3. Conta no [Cloudinary](https://cloudinary.com) (para armazenamento de imagens)
4. Repositório no GitHub/GitLab

### Passos para Deploy

#### 1. Configurar Banco de Dados (Turso)
✅ **Já configurado com suas credenciais:**
- URL: `libsql://paroquia-santo-cristo-guthierres.aws-us-east-2.turso.io`
- Token: Configurado no `.env`

Para configurar o banco:
```bash
npm run db:setup
```

#### 2. Configurar Armazenamento de Imagens (Cloudinary)
1. Crie uma conta no [Cloudinary](https://cloudinary.com)
2. Obtenha suas credenciais:
   - Cloud Name
   - Upload Preset (crie um preset "unsigned")
3. Configure no `.env`:
   ```env
   VITE_CLOUDINARY_CLOUD_NAME=seu-cloud-name
   VITE_CLOUDINARY_UPLOAD_PRESET=seu-upload-preset
   ```

#### 3. Deploy no Netlify

**Opção A: Deploy via Git (Recomendado)**
1. Faça push do código para GitHub/GitLab
2. No Netlify, clique em "New site from Git"
3. Conecte seu repositório
4. Configure as variáveis de ambiente:
   - `VITE_TURSO_DATABASE_URL`: URL do seu banco Turso
   - `VITE_TURSO_AUTH_TOKEN`: Token de autenticação do Turso
   - `VITE_CLOUDINARY_CLOUD_NAME`: Nome do seu cloud Cloudinary
   - `VITE_CLOUDINARY_UPLOAD_PRESET`: Preset de upload do Cloudinary
5. Deploy automático será configurado

**Opção B: Deploy Manual**
1. Configure as variáveis de ambiente localmente
2. Execute `npm run build` localmente
3. Faça upload da pasta `dist` no Netlify

#### 4. Configurações Importantes

**Variáveis de Ambiente:**
- `VITE_TURSO_DATABASE_URL`: URL do banco de dados Turso
- `VITE_TURSO_AUTH_TOKEN`: Token de autenticação do Turso
- `VITE_CLOUDINARY_CLOUD_NAME`: Nome do cloud Cloudinary
- `VITE_CLOUDINARY_UPLOAD_PRESET`: Preset de upload do Cloudinary

**Configurações de Build:**
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `18`

## 📸 Armazenamento de Imagens

O Turso.tech é um banco de dados e não oferece storage de arquivos. Para imagens, usamos:

### Cloudinary (Recomendado)
- ✅ Plano gratuito: 25GB/mês
- ✅ CDN global
- ✅ Otimização automática
- ✅ Transformações em tempo real

### Como configurar:
1. Crie conta no [Cloudinary](https://cloudinary.com)
2. Crie um Upload Preset "unsigned"
3. Configure as variáveis no `.env`

Veja o arquivo `STORAGE_GUIDE.md` para mais detalhes.

### 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas credenciais do Turso e Cloudinary

# Configurar banco de dados
npm run db:setup

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

### 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── admin/          # Painel administrativo
│   ├── layout/         # Componentes de layout
│   ├── sections/       # Seções da página
│   └── ui/            # Componentes de UI
├── lib/
│   ├── turso.ts       # Configuração do Turso
│   ├── database.ts    # Serviços de banco
│   └── cloudinary.ts  # Configuração do Cloudinary
├── turso/
│   ├── schema.sql     # Schema do banco
│   └── seed.sql       # Dados de exemplo
└── App.tsx            # Componente principal
```

### 🔧 Funcionalidades

- **Carrossel de Slides**: Gerenciável via painel admin
- **Galeria de Fotos**: Upload e categorização de imagens
- **Linha do Tempo**: Eventos históricos da paróquia
- **Blog**: Sistema completo de posts
- **Informações do Clero**: Biografias e fotos
- **Painel Administrativo**: Gerenciamento completo do conteúdo
- **Responsivo**: Funciona em todos os dispositivos

### 🔐 Acesso Administrativo

1. Clique no ícone de engrenagem no canto inferior direito
2. Faça login ou crie uma conta de administrador
3. Gerencie todo o conteúdo do site

### 📊 Scripts Disponíveis

- `npm run dev` - Executar em desenvolvimento
- `npm run build` - Build para produção
- `npm run db:setup` - Configurar banco de dados
- `npm run db:reset` - Resetar banco de dados

### 📞 Suporte

Para dúvidas sobre o sistema, entre em contato com o desenvolvedor.

---

**Desenvolvido com ❤️ para a Paróquia Senhor Santo Cristo dos Milagres**