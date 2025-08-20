# Guia de Armazenamento de Imagens para Turso.tech

O Turso.tech é um banco de dados SQLite distribuído e **não oferece storage de arquivos** como o Supabase. Para armazenar imagens, você precisa usar um serviço externo.

## 🎯 Opções Recomendadas

### 1. **Cloudinary (Recomendado)**
✅ **Vantagens:**
- Plano gratuito generoso (25GB/mês)
- Otimização automática de imagens
- CDN global
- Transformações em tempo real
- Fácil integração

**Como configurar:**

1. **Criar conta no Cloudinary:**
   - Acesse: https://cloudinary.com/
   - Crie uma conta gratuita

2. **Obter credenciais:**
   - Dashboard → Settings → Upload
   - Anote: `Cloud Name` e `Upload Preset`

3. **Configurar no projeto:**
   ```env
   VITE_CLOUDINARY_CLOUD_NAME=seu-cloud-name
   VITE_CLOUDINARY_UPLOAD_PRESET=seu-upload-preset
   ```

4. **Criar Upload Preset:**
   - Settings → Upload → Upload presets
   - Add upload preset
   - Signing Mode: "Unsigned"
   - Folder: "paroquia" (opcional)

### 2. **AWS S3**
✅ **Vantagens:**
- Muito confiável
- Integração com CloudFront (CDN)
- Controle total

❌ **Desvantagens:**
- Configuração mais complexa
- Pode ter custos

### 3. **Vercel Blob (se usar Vercel)**
✅ **Vantagens:**
- Integração nativa com Vercel
- Simples de usar

❌ **Desvantagens:**
- Limitado ao Vercel
- Plano gratuito limitado

### 4. **Base64 no Banco (NÃO recomendado)**
❌ **Problemas:**
- Aumenta muito o tamanho do banco
- Performance ruim
- Limite de tamanho
- Não escalável

## 🚀 Implementação Atual

O projeto já está configurado para usar **Cloudinary** como padrão, com fallback para URLs locais em desenvolvimento.

### Estrutura implementada:

```typescript
// src/lib/cloudinary.ts
export class CloudinaryStorage {
  async upload(file: File, folder?: string) {
    // Upload para Cloudinary
  }
  
  getPublicUrl(path: string) {
    // Retorna URL pública
  }
}
```

### Como usar nos componentes:

```typescript
import { storage } from '../lib/turso';

// Upload de imagem
const { data, error } = await storage
  .from('parish-photos')
  .upload('photos/image.jpg', file);

// Obter URL pública
const { data: urlData } = storage
  .from('parish-photos')
  .getPublicUrl('photos/image.jpg');
```

## 🔧 Configuração Passo a Passo

### 1. Cloudinary (Recomendado)

1. **Criar conta:**
   ```
   https://cloudinary.com/users/register/free
   ```

2. **Configurar Upload Preset:**
   - Dashboard → Settings → Upload
   - Add upload preset
   - Nome: `paroquia_uploads`
   - Signing Mode: `Unsigned`
   - Folder: `paroquia`

3. **Adicionar ao .env:**
   ```env
   VITE_CLOUDINARY_CLOUD_NAME=seu-cloud-name
   VITE_CLOUDINARY_UPLOAD_PRESET=paroquia_uploads
   ```

### 2. Alternativa: Imgur (Simples)

Se quiser algo mais simples, pode usar Imgur:

```typescript
// Upload para Imgur
const uploadToImgur = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await fetch('https://api.imgur.com/3/image', {
    method: 'POST',
    headers: {
      'Authorization': 'Client-ID YOUR_CLIENT_ID'
    },
    body: formData
  });
  
  const data = await response.json();
  return data.data.link;
};
```

## 📊 Comparação de Serviços

| Serviço | Plano Gratuito | Facilidade | CDN | Transformações |
|---------|----------------|------------|-----|----------------|
| **Cloudinary** | 25GB/mês | ⭐⭐⭐⭐⭐ | ✅ | ✅ |
| **AWS S3** | 5GB/mês | ⭐⭐⭐ | ✅ (CloudFront) | ❌ |
| **Vercel Blob** | 1GB/mês | ⭐⭐⭐⭐⭐ | ✅ | ❌ |
| **Imgur** | Ilimitado* | ⭐⭐⭐⭐ | ✅ | ❌ |

*Imgur: Limitações de API e pode remover imagens inativas

## 🛠️ Implementação Personalizada

Se quiser usar outro serviço, basta implementar a interface:

```typescript
interface StorageService {
  upload(file: File, path?: string): Promise<{
    data: { path: string; publicUrl: string } | null;
    error: any;
  }>;
  
  getPublicUrl(path: string): {
    data: { publicUrl: string };
  };
}
```

## 🔒 Segurança

### Recomendações:
1. **Validação de arquivos:** Sempre validar tipo e tamanho
2. **Upload preset unsigned:** Para Cloudinary, use presets não assinados
3. **Transformações:** Use transformações para otimizar imagens
4. **Backup:** Mantenha backup das imagens importantes

### Exemplo de validação:
```typescript
const validateImage = (file: File) => {
  // Tipo
  if (!file.type.startsWith('image/')) {
    throw new Error('Apenas imagens são permitidas');
  }
  
  // Tamanho (5MB)
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Imagem muito grande (máximo 5MB)');
  }
  
  return true;
};
```

## 🚀 Deploy

No deploy, certifique-se de configurar as variáveis de ambiente:

### Netlify/Vercel:
```env
VITE_TURSO_DATABASE_URL=libsql://paroquia-santo-cristo-guthierres.aws-us-east-2.turso.io
VITE_TURSO_AUTH_TOKEN=seu-token-turso
VITE_CLOUDINARY_CLOUD_NAME=seu-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=seu-upload-preset
```

## 📞 Suporte

Para dúvidas específicas:
- **Turso:** https://docs.turso.tech/
- **Cloudinary:** https://cloudinary.com/documentation
- **AWS S3:** https://docs.aws.amazon.com/s3/