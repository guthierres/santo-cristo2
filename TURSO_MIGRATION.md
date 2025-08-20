# Migração do Supabase para Turso.tech

Este documento descreve a migração completa do projeto do Supabase para o Turso.tech (LibSQL).

## 🔄 O que foi alterado

### 1. Dependências
- **Removido**: `@supabase/supabase-js`
- **Adicionado**: `@libsql/client`, `dotenv`

### 2. Estrutura de arquivos
- **Removido**: pasta `supabase/`
- **Adicionado**: 
  - `turso/schema.sql` - Schema do banco de dados
  - `turso/seed.sql` - Dados de exemplo
  - `src/lib/turso.ts` - Cliente Turso e tipos
  - `src/lib/database.ts` - Serviços de banco de dados
  - `scripts/setup-database.js` - Script de configuração

### 3. Configuração
- **Arquivo**: `.env.example` e `.env`
- **Variáveis**:
  - `VITE_TURSO_DATABASE_URL` - URL do banco Turso
  - `VITE_TURSO_AUTH_TOKEN` - Token de autenticação
  - `VITE_LOCAL_DB_PATH` - Caminho do banco local (desenvolvimento)

## 🚀 Como configurar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar Turso
```bash
# Instalar Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Fazer login
turso auth login

# Criar banco de dados
turso db create parish-website

# Obter URL do banco
turso db show parish-website --url

# Criar token de autenticação
turso db tokens create parish-website
```

### 3. Configurar variáveis de ambiente
Copie `.env.example` para `.env` e configure:
```env
VITE_TURSO_DATABASE_URL=libsql://your-database-url
VITE_TURSO_AUTH_TOKEN=your-auth-token
```

### 4. Configurar banco de dados
```bash
# Executar schema e dados de exemplo
npm run db:setup
```

### 5. Executar projeto
```bash
npm run dev
```

## 📊 Estrutura do banco de dados

### Tabelas criadas:
- `parishes` - Informações da paróquia
- `photos` - Galeria de fotos
- `slides` - Slides do carrossel
- `timeline_events` - Eventos da linha do tempo
- `blog_posts` - Posts do blog
- `schedules` - Horários de missas
- `priests` - Informações do clero

### Recursos implementados:
- IDs únicos usando `randomblob(16)`
- Timestamps automáticos
- Triggers para `updated_at`
- Geração automática de slugs para blog
- Índices para performance
- Constraints de validação

## 🔧 Diferenças principais

### Autenticação
- **Antes**: Supabase Auth com RLS
- **Agora**: Sistema simples de autenticação local
- **Nota**: Para produção, considere implementar autenticação robusta

### Storage
- **Antes**: Supabase Storage
- **Agora**: Sistema simulado (URLs de placeholder)
- **Nota**: Para produção, integre com Cloudinary, AWS S3, etc.

### Queries
- **Antes**: Query builder do Supabase
- **Agora**: SQL direto com LibSQL
- **Vantagem**: Controle total sobre queries

## 🛠️ Serviços disponíveis

### `src/lib/database.ts`
Contém todos os serviços para interação com o banco:

- `parishService` - Gerenciar informações da paróquia
- `photosService` - Gerenciar fotos
- `slidesService` - Gerenciar slides
- `blogService` - Gerenciar posts do blog
- `schedulesService` - Gerenciar horários
- `timelineService` - Gerenciar eventos da timeline
- `priestsService` - Gerenciar informações do clero

### Exemplo de uso:
```typescript
import { blogService } from '../lib/database';

// Buscar posts publicados
const posts = await blogService.getPublished();

// Criar novo post
await blogService.create({
  title: 'Novo Post',
  content: 'Conteúdo...',
  author: 'Padre João',
  is_published: true
});
```

## 🚀 Deploy

### Netlify/Vercel
1. Configure as variáveis de ambiente no painel
2. Deploy normalmente com `npm run build`

### Variáveis de ambiente necessárias:
- `VITE_TURSO_DATABASE_URL`
- `VITE_TURSO_AUTH_TOKEN`

## 🔒 Segurança

### Considerações importantes:
1. **Autenticação**: Sistema atual é básico, implemente autenticação robusta para produção
2. **Autorização**: Não há controle de acesso granular como RLS
3. **Validação**: Adicione validação de dados no frontend e backend
4. **Storage**: Implemente storage seguro para imagens

### Recomendações para produção:
- Usar JWT para autenticação
- Implementar middleware de autorização
- Validar todos os inputs
- Usar HTTPS sempre
- Implementar rate limiting

## 📝 Scripts disponíveis

- `npm run dev` - Executar em desenvolvimento
- `npm run build` - Build para produção
- `npm run db:setup` - Configurar banco de dados
- `npm run db:reset` - Resetar banco de dados

## 🐛 Troubleshooting

### Erro de conexão com banco
- Verifique se as variáveis de ambiente estão corretas
- Confirme se o token Turso não expirou
- Teste a conexão com `turso db shell parish-website`

### Erro ao executar migrations
- Execute `npm run db:setup` novamente
- Verifique se o banco existe no Turso
- Confirme permissões do token

### Problemas com upload de imagens
- Sistema atual usa placeholders
- Para produção, implemente storage real
- Configure CORS se necessário

## 🎯 Próximos passos

1. **Autenticação robusta**: Implementar JWT ou OAuth
2. **Storage real**: Integrar com Cloudinary/AWS S3
3. **Validação**: Adicionar validação de schemas
4. **Testes**: Implementar testes unitários
5. **Monitoramento**: Adicionar logs e métricas
6. **Backup**: Configurar backup automático do banco

## 📞 Suporte

Para dúvidas sobre a migração ou problemas técnicos, consulte:
- [Documentação do Turso](https://docs.turso.tech/)
- [LibSQL Documentation](https://github.com/libsql/libsql)
- Issues do projeto no GitHub