# Guia Completo de Implementação: Next.js 15 + Material Design 3 + MUI v7

## 📋 Sumário
1. [Introdução](#introdução)
2. [Visão Geral das Tecnologias](#visão-geral-das-tecnologias)
3. [Configuração do Ambiente](#configuração-do-ambiente)
4. [Next.js 15 - Conceitos Fundamentais](#nextjs-15---conceitos-fundamentais)
5. [Material UI (MUI) v7 - Implementação](#material-ui-mui-v7---implementação)
6. [Material Design 3 - Princípios de Design](#material-design-3---princípios-de-design)
7. [Integração Completa](#integração-completa)
8. [Exemplos Práticos](#exemplos-práticos)
9. [Boas Práticas](#boas-práticas)
10. [Testes e Deploy](#testes-e-deploy)
11. [Recursos Adicionais](#recursos-adicionais)

---

## Introdução

Este guia foi desenvolvido especialmente para **alunos iniciantes e intermediários** que desejam dominar o desenvolvimento frontend moderno usando as versões mais recentes de **Next.js**, **Material UI** e **Material Design 3**.

### 🎯 Objetivos do Guia
- Aprender a configurar e usar Next.js 15 com App Router
- Implementar Material UI v7 de forma eficiente
- Aplicar princípios do Material Design 3 (M3 Expressive)
- Criar aplicações responsivas e acessíveis
- Desenvolver componentes reutilizáveis e escaláveis

### 📚 Pré-requisitos
- Conhecimento básico de React.js
- Familiaridade com HTML, CSS e JavaScript/TypeScript
- Node.js v18+ instalado
- Editor de código (VS Code recomendado)

---

## Visão Geral das Tecnologias

### Next.js 15 (Outubro 2024)
O **Next.js** é um framework React de produção que oferece recursos como:
- **App Router** (nova arquitetura de roteamento)
- **Server Components** (renderização no servidor)
- **Streaming** (carregamento incremental)
- **Turbopack** (bundler ultra-rápido)
- **Static Site Generation (SSG)** e **Server-Side Rendering (SSR)**

#### Novidades do Next.js 15:
```typescript
// Exemplo de Server Component
export default function Page() {
  return (
    <div>
      <h1>Server Component - Renderizado no Servidor</h1>
    </div>
  )
}
```

### Material UI (MUI) v7 (Agosto 2025)
**Material UI** é a biblioteca de componentes React mais popular, implementando o Material Design:
- **40+ componentes** prontos para produção
- **Sistema de temas** altamente customizável
- **CSS-in-JS** com Emotion
- **Accessibility** (a11y) nativo
- **TypeScript** suporte completo

#### Principais recursos do MUI v7:
```tsx
import { Button, Stack } from '@mui/material';

export default function MyComponent() {
  return (
    <Stack spacing={2} direction="row">
      <Button variant="contained">Primary</Button>
      <Button variant="outlined">Secondary</Button>
    </Stack>
  );
}
```

### Material Design 3 (M3 Expressive)
**Material Design 3** é a evolução do sistema de design do Google:
- **Dynamic Color** (cores adaptáveis)
- **Material You** (personalização)
- **Componentes expressivos**
- **Tipografia variável**
- **Tokens de design** expandidos

---

## Configuração do Ambiente

### Passo 1: Criando o Projeto Next.js 15

```bash
# Criar novo projeto com TypeScript
npx create-next-app@latest meu-app-mui --typescript --tailwind --eslint --app --src-dir

# Navegar para o diretório
cd meu-app-mui

# Instalar dependências do MUI
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/material-nextjs @emotion/cache

# Instalar ícones e fontes (opcional)
npm install @mui/icons-material
npm install @fontsource/roboto
```

### Passo 2: Configuração Inicial do Next.js

#### `next.config.js`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Habilita modo experimental para melhor performance
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
  },
  // Configuração para produção com Turbopack
  compiler: {
    emotion: true,
  },
}

module.exports = nextConfig
```

#### `tsconfig.json` (configuração TypeScript)
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## Next.js 15 - Conceitos Fundamentais

### App Router vs Pages Router

#### Estrutura do App Router (Recomendada)
```
src/app/
├── layout.tsx          # Layout raiz da aplicação
├── page.tsx           # Página inicial (/)
├── loading.tsx        # Componente de loading
├── error.tsx          # Componente de erro
├── not-found.tsx      # Página 404
├── globals.css        # Estilos globais
├── produtos/
│   ├── page.tsx       # /produtos
│   ├── loading.tsx    # Loading específico
│   └── [id]/
│       └── page.tsx   # /produtos/[id] (rota dinâmica)
└── api/
    └── usuarios/
        └── route.ts   # API Routes
```

#### Exemplo de Layout Raiz
```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meu App com MUI',
  description: 'Aplicação moderna com Next.js 15 e Material UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
```

### Server Components vs Client Components

#### Server Component (Padrão)
```tsx
// src/app/components/ServerComponent.tsx
// Renderizado no servidor - melhor performance
export default async function ServerComponent() {
  // Pode fazer fetch de dados diretamente
  const dados = await fetch('https://api.exemplo.com/dados')
  const json = await dados.json()
  
  return (
    <div>
      <h1>Dados do Servidor</h1>
      <pre>{JSON.stringify(json, null, 2)}</pre>
    </div>
  )
}
```

#### Client Component (Com Interatividade)
```tsx
// src/app/components/ClientComponent.tsx
'use client' // Diretiva obrigatória

import { useState } from 'react'
import { Button } from '@mui/material'

export default function ClientComponent() {
  const [count, setCount] = useState(0)
  
  return (
    <div>
      <p>Contador: {count}</p>
      <Button 
        variant="contained" 
        onClick={() => setCount(count + 1)}
      >
        Incrementar
      </Button>
    </div>
  )
}
```

### Roteamento Dinâmico

#### Rota com Parâmetros
```tsx
// src/app/produtos/[id]/page.tsx
interface Props {
  params: {
    id: string
  }
}

export default function ProdutoPage({ params }: Props) {
  return (
    <div>
      <h1>Produto ID: {params.id}</h1>
    </div>
  )
}

// Gerar metadata dinamicamente
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Produto ${params.id}`,
    description: `Detalhes do produto ${params.id}`,
  }
}
```

---

## Material UI (MUI) v7 - Implementação

### Configuração do MUI com Next.js App Router

#### Passo 1: Configurar o Theme Provider

```tsx
// src/app/theme/ThemeProvider.tsx
'use client'

import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'

// Definir tema customizado
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
})

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  )
}
```

#### Passo 2: Configurar o Cache Provider

```tsx
// src/app/components/MUIProvider.tsx
'use client'

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import ThemeProvider from '../theme/ThemeProvider'

export default function MUIProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  )
}
```

#### Passo 3: Integrar no Layout Raiz

```tsx
// src/app/layout.tsx
import MUIProvider from './components/MUIProvider'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <MUIProvider>
          {children}
        </MUIProvider>
      </body>
    </html>
  )
}
```

### Sistema de Temas Avançado

#### Tema com Dark Mode
```tsx
// src/app/theme/theme.ts
'use client'

import { createTheme } from '@mui/material/styles'

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: '#ffffff',
      paper: '#f5f5f5',
    },
  },
  typography: {
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        },
      },
    },
  },
})

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
  // ... resto das configurações
})
```

#### Hook para Alternar Temas
```tsx
// src/app/hooks/useTheme.ts
'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import { lightTheme, darkTheme } from '../theme/theme'

type ThemeContextType = {
  isDarkMode: boolean
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function CustomThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }
  
  const theme = isDarkMode ? darkTheme : lightTheme
  
  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
```

### Componentes MUI Essenciais

#### 1. Layout e Navegação
```tsx
// src/app/components/Layout/Header.tsx
'use client'

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Switch,
  Box
} from '@mui/material'
import { Menu as MenuIcon, Brightness4, Brightness7 } from '@mui/icons-material'
import { useTheme } from '../../hooks/useTheme'

export default function Header() {
  const { isDarkMode, toggleTheme } = useTheme()
  
  return (
    <AppBar position="fixed" elevation={0}>
      <Toolbar>
        <IconButton edge="start" color="inherit">
          <MenuIcon />
        </IconButton>
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Meu App MUI
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" onClick={toggleTheme}>
            {isDarkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          
          <Button color="inherit">Login</Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
```

#### 2. Cards e Listas
```tsx
// src/app/components/ProductCard.tsx
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Chip,
  Stack
} from '@mui/material'
import { ShoppingCart } from '@mui/icons-material'

interface Product {
  id: number
  nome: string
  preco: number
  imagem: string
  categoria: string
  descricao: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={product.imagem}
        alt={product.nome}
      />
      
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={1}>
          <Chip 
            label={product.categoria} 
            size="small" 
            color="primary" 
            variant="outlined" 
          />
          
          <Typography gutterBottom variant="h6" component="h2">
            {product.nome}
          </Typography>
          
          <Typography variant="body2" color="text.secondary">
            {product.descricao}
          </Typography>
          
          <Typography variant="h5" color="primary" fontWeight="bold">
            R$ {product.preco.toFixed(2)}
          </Typography>
        </Stack>
      </CardContent>
      
      <CardActions>
        <Button 
          size="large" 
          variant="contained" 
          startIcon={<ShoppingCart />}
          fullWidth
        >
          Adicionar ao Carrinho
        </Button>
      </CardActions>
    </Card>
  )
}
```

#### 3. Formulários Avançados
```tsx
// src/app/components/ContactForm.tsx
'use client'

import { useState } from 'react'
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel
} from '@mui/material'
import { Send } from '@mui/icons-material'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
    newsletter: false
  })
  
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [success, setSuccess] = useState(false)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validação simples
    const newErrors: Record<string, string> = {}
    
    if (!formData.nome) newErrors.nome = 'Nome é obrigatório'
    if (!formData.email) newErrors.email = 'Email é obrigatório'
    if (!formData.mensagem) newErrors.mensagem = 'Mensagem é obrigatória'
    
    setErrors(newErrors)
    
    if (Object.keys(newErrors).length === 0) {
      // Simular envio
      setTimeout(() => {
        setSuccess(true)
        setFormData({
          nome: '',
          email: '',
          assunto: '',
          mensagem: '',
          newsletter: false
        })
      }, 1000)
    }
  }
  
  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Typography variant="h4" gutterBottom align="center">
        Entre em Contato
      </Typography>
      
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Mensagem enviada com sucesso!
        </Alert>
      )}
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            error={!!errors.nome}
            helperText={errors.nome}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12}>
          <FormControl fullWidth>
            <InputLabel>Assunto</InputLabel>
            <Select
              name="assunto"
              value={formData.assunto}
              onChange={handleChange}
              label="Assunto"
            >
              <MenuItem value="suporte">Suporte Técnico</MenuItem>
              <MenuItem value="vendas">Vendas</MenuItem>
              <MenuItem value="feedback">Feedback</MenuItem>
              <MenuItem value="outros">Outros</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Mensagem"
            name="mensagem"
            multiline
            rows={4}
            value={formData.mensagem}
            onChange={handleChange}
            error={!!errors.mensagem}
            helperText={errors.mensagem}
            variant="outlined"
          />
        </Grid>
        
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
              />
            }
            label="Quero receber newsletter"
          />
        </Grid>
        
        <Grid item xs={12}>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            startIcon={<Send />}
          >
            Enviar Mensagem
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}
```

---

## Material Design 3 - Princípios de Design

### Sistema de Cores M3

#### Paleta de Cores Dinâmica
```tsx
// src/app/theme/colors.ts
export const colorTokens = {
  primary: {
    0: '#000000',
    10: '#001f2a',
    20: '#003544',
    30: '#004d61',
    40: '#006780',
    50: '#0083a0',
    60: '#00a0c1',
    70: '#00bde3',
    80: '#5dd5f0',
    90: '#b8eaff',
    95: '#dcf4ff',
    98: '#f6fafe',
    99: '#fbfcfe',
    100: '#ffffff',
  },
  secondary: {
    0: '#000000',
    10: '#0f1419',
    20: '#24292e',
    30: '#3a3f44',
    40: '#52575c',
    50: '#6b7075',
    60: '#848a8f',
    70: '#9fa4aa',
    80: '#bac0c6',
    90: '#d6dce2',
    95: '#e4eaf0',
    98: '#f1f3f6',
    99: '#f8f9fb',
    100: '#ffffff',
  }
}
```

#### Theme com Tokens M3
```tsx
// src/app/theme/m3Theme.ts
import { createTheme } from '@mui/material/styles'
import { colorTokens } from './colors'

export const m3Theme = createTheme({
  palette: {
    primary: {
      main: colorTokens.primary[50],
      light: colorTokens.primary[30],
      dark: colorTokens.primary[70],
      contrastText: colorTokens.primary[98],
    },
    secondary: {
      main: colorTokens.secondary[50],
      light: colorTokens.secondary[30],
      dark: colorTokens.secondary[70],
    },
    background: {
      default: colorTokens.primary[99],
      paper: colorTokens.primary[98],
    },
    surface: {
      0: colorTokens.primary[99],
      1: colorTokens.primary[95],
      2: colorTokens.primary[90],
      3: colorTokens.primary[80],
      4: colorTokens.primary[70],
      5: colorTokens.primary[60],
    },
  },
  typography: {
    // Tipografia M3
    displayLarge: {
      fontSize: '57px',
      fontWeight: 400,
      lineHeight: '64px',
      letterSpacing: '-0.25px',
    },
    displayMedium: {
      fontSize: '45px',
      fontWeight: 400,
      lineHeight: '52px',
    },
    displaySmall: {
      fontSize: '36px',
      fontWeight: 400,
      lineHeight: '44px',
    },
    headlineLarge: {
      fontSize: '32px',
      fontWeight: 400,
      lineHeight: '40px',
    },
    headlineMedium: {
      fontSize: '28px',
      fontWeight: 400,
      lineHeight: '36px',
    },
    headlineSmall: {
      fontSize: '24px',
      fontWeight: 400,
      lineHeight: '32px',
    },
    titleLarge: {
      fontSize: '22px',
      fontWeight: 500,
      lineHeight: '28px',
    },
    titleMedium: {
      fontSize: '16px',
      fontWeight: 500,
      lineHeight: '24px',
      letterSpacing: '0.15px',
    },
    titleSmall: {
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: '20px',
      letterSpacing: '0.1px',
    },
    bodyLarge: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
      letterSpacing: '0.5px',
    },
    bodyMedium: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '20px',
      letterSpacing: '0.25px',
    },
    bodySmall: {
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: '16px',
      letterSpacing: '0.4px',
    },
    labelLarge: {
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: '20px',
      letterSpacing: '0.1px',
    },
    labelMedium: {
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: '16px',
      letterSpacing: '0.5px',
    },
    labelSmall: {
      fontSize: '11px',
      fontWeight: 500,
      lineHeight: '16px',
      letterSpacing: '0.5px',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    // Componentes estilizados seguindo M3
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          height: 40,
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '14px',
          letterSpacing: '0.1px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.3), 0px 1px 3px 1px rgba(0, 0, 0, 0.15)',
        },
      },
    },
  },
})
```

### Componentes M3 Customizados

#### FAB (Floating Action Button) M3
```tsx
// src/app/components/M3/FloatingActionButton.tsx
import { Fab, styled } from '@mui/material'
import { Add } from '@mui/icons-material'

const M3Fab = styled(Fab)(({ theme }) => ({
  borderRadius: 16,
  width: 56,
  height: 56,
  boxShadow: '0px 3px 5px rgba(0, 0, 0, 0.2), 0px 6px 10px rgba(0, 0, 0, 0.14)',
  '&:hover': {
    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.2), 0px 9px 18px rgba(0, 0, 0, 0.14)',
  },
}))

export default function FloatingActionButton() {
  return (
    <M3Fab 
      color="primary" 
      aria-label="add"
      sx={{ position: 'fixed', bottom: 16, right: 16 }}
    >
      <Add />
    </M3Fab>
  )
}
```

---

## Integração Completa

### Estrutura Completa do Projeto
```
src/
├── app/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── M3/
│   │   │   ├── FloatingActionButton.tsx
│   │   │   ├── NavigationBar.tsx
│   │   │   └── TopAppBar.tsx
│   │   ├── Forms/
│   │   │   ├── ContactForm.tsx
│   │   │   └── SearchForm.tsx
│   │   ├── Cards/
│   │   │   ├── ProductCard.tsx
│   │   │   └── UserCard.tsx
│   │   └── MUIProvider.tsx
│   ├── theme/
│   │   ├── theme.ts
│   │   ├── colors.ts
│   │   └── m3Theme.ts
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   └── useLocalStorage.ts
│   ├── api/
│   │   └── produtos/
│   │       └── route.ts
│   ├── produtos/
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   ├── contato/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
├── types/
│   ├── product.ts
│   └── user.ts
└── utils/
    ├── constants.ts
    └── helpers.ts
```

### Página Principal Completa
```tsx
// src/app/page.tsx
import { Container, Typography, Grid, Box } from '@mui/material'
import ProductCard from './components/Cards/ProductCard'
import Header from './components/Layout/Header'
import FloatingActionButton from './components/M3/FloatingActionButton'

// Dados mockados (em produção viria de API)
const produtos = [
  {
    id: 1,
    nome: 'Smartphone Pro',
    preco: 1299.99,
    imagem: '/images/smartphone.jpg',
    categoria: 'Eletrônicos',
    descricao: 'Smartphone de última geração com câmera de 108MP'
  },
  {
    id: 2,
    nome: 'Laptop Gaming',
    preco: 2499.99,
    imagem: '/images/laptop.jpg',
    categoria: 'Computadores',
    descricao: 'Laptop para jogos com placa de vídeo RTX 4070'
  },
  // ... mais produtos
]

export default function HomePage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: 8,
          mt: 8,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="displayMedium" component="h1" gutterBottom>
            Bem-vindo à Nossa Loja
          </Typography>
          <Typography variant="bodyLarge">
            Descubra os melhores produtos com a tecnologia mais avançada
          </Typography>
        </Container>
      </Box>
      
      {/* Products Section */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="headlineLarge" component="h2" gutterBottom>
          Produtos em Destaque
        </Typography>
        
        <Grid container spacing={3}>
          {produtos.map((produto) => (
            <Grid item xs={12} sm={6} md={4} key={produto.id}>
              <ProductCard product={produto} />
            </Grid>
          ))}
        </Grid>
      </Container>
      
      <FloatingActionButton />
    </>
  )
}
```

---

## Exemplos Práticos

### 1. Dashboard Responsivo
```tsx
// src/app/dashboard/page.tsx
'use client'

import {
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Box,
  useTheme,
  useMediaQuery
} from '@mui/material'
import { TrendingUp, TrendingDown, ShoppingCart, People } from '@mui/icons-material'

const StatCard = ({ title, value, icon: Icon, trend }: any) => {
  const theme = useTheme()
  const isUpTrend = trend > 0
  
  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="bodySmall">
              {title}
            </Typography>
            <Typography variant="headlineMedium" component="h2">
              {value}
            </Typography>
            <Box display="flex" alignItems="center" mt={1}>
              {isUpTrend ? (
                <TrendingUp color="success" fontSize="small" />
              ) : (
                <TrendingDown color="error" fontSize="small" />
              )}
              <Typography
                variant="bodySmall"
                color={isUpTrend ? 'success.main' : 'error.main'}
                sx={{ ml: 0.5 }}
              >
                {Math.abs(trend)}%
              </Typography>
            </Box>
          </Box>
          <Icon sx={{ fontSize: 40, color: theme.palette.primary.main }} />
        </Box>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="headlineLarge" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Vendas Hoje"
            value="R$ 12.450"
            icon={ShoppingCart}
            trend={8.5}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Novos Usuários"
            value="247"
            icon={People}
            trend={-2.3}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Taxa de Conversão"
            value="3.24%"
            icon={TrendingUp}
            trend={12.8}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Receita Mensal"
            value="R$ 84.300"
            icon={ShoppingCart}
            trend={15.2}
          />
        </Grid>
        
        {/* Chart Area */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 240 }}>
            <Typography variant="titleLarge" gutterBottom>
              Vendas dos Últimos 7 Dias
            </Typography>
            {/* Aqui você integraria um gráfico como Chart.js ou Recharts */}
            <Box
              sx={{
                flexGrow: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'grey.100',
                borderRadius: 1,
              }}
            >
              <Typography color="textSecondary">
                Área do Gráfico
              </Typography>
            </Box>
          </Paper>
        </Grid>
        
        {/* Recent Orders */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 240 }}>
            <Typography variant="titleLarge" gutterBottom>
              Pedidos Recentes
            </Typography>
            <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
              {[1, 2, 3, 4, 5].map((item) => (
                <Box key={item} sx={{ py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="bodyMedium">Pedido #{1000 + item}</Typography>
                  <Typography variant="bodySmall" color="textSecondary">
                    R$ {(Math.random() * 500 + 50).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
```

### 2. Sistema de Autenticação
```tsx
// src/app/components/Auth/LoginForm.tsx
'use client'

import { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Link
} from '@mui/material'
import { Visibility, VisibilityOff, Google, GitHub } from '@mui/icons-material'

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Aqui você integraria com sua API de autenticação
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simular requisição
      
      // Redirecionar para dashboard
      window.location.href = '/dashboard'
    } catch (err) {
      setError('Credenciais inválidas')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 400, p: 2 }}>
        <CardContent>
          <Typography variant="headlineMedium" component="h1" align="center" gutterBottom>
            Entrar
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email"
              name="email"
              autoComplete="email"
              autoFocus
              value={formData.email}
              onChange={handleChange}
            />
            
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              loading={loading}
            >
              Entrar
            </Button>

            <Divider sx={{ my: 2 }}>ou</Divider>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              sx={{ mb: 1 }}
            >
              Continuar com Google
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<GitHub />}
            >
              Continuar com GitHub
            </Button>

            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Link href="/register" underline="hover">
                Não tem uma conta? Registre-se
              </Link>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
```

---

## Boas Práticas

### 1. Organização de Componentes
```tsx
// ✅ BOM: Componente bem estruturado
// src/app/components/ProductCard/index.tsx
export { default } from './ProductCard'

// src/app/components/ProductCard/ProductCard.tsx
import { memo } from 'react'
import { Card, CardContent, Typography } from '@mui/material'
import { ProductCardProps } from './types'
import { useProductCard } from './hooks'

const ProductCard = memo(({ product }: ProductCardProps) => {
  const { handleAddToCart, isLoading } = useProductCard(product.id)

  return (
    <Card>
      {/* Componente implementado */}
    </Card>
  )
})

ProductCard.displayName = 'ProductCard'
export default ProductCard

// src/app/components/ProductCard/types.ts
export interface Product {
  id: number
  name: string
  price: number
  // ...outras propriedades
}

export interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: number) => void
}

// src/app/components/ProductCard/hooks.ts
export const useProductCard = (productId: number) => {
  // Lógica do hook
}
```

### 2. Performance e Otimizações
```tsx
// ✅ Uso correto de React.memo para componentes pesados
const ExpensiveComponent = memo(({ data }: { data: any[] }) => {
  return (
    <div>
      {data.map(item => (
        <ComplexCard key={item.id} item={item} />
      ))}
    </div>
  )
})

// ✅ Lazy loading de componentes
const LazyDashboard = dynamic(() => import('./components/Dashboard'), {
  loading: () => <CircularProgress />,
  ssr: false // Desabilitar SSR se necessário
})

// ✅ Otimização de bundle do MUI
import { Button } from '@mui/material' // ✅ Importação específica
// import * as MUI from '@mui/material' // ❌ Evitar importações massivas
```

### 3. Acessibilidade (A11y)
```tsx
// ✅ Componente acessível
export default function AccessibleButton() {
  return (
    <Button
      variant="contained"
      aria-label="Adicionar produto ao carrinho"
      aria-describedby="cart-help-text"
      role="button"
    >
      Adicionar ao Carrinho
      <span id="cart-help-text" className="sr-only">
        Este botão adiciona o produto selecionado ao seu carrinho de compras
      </span>
    </Button>
  )
}

// ✅ Navegação por teclado
const NavigationMenu = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex(prev => (prev + 1) % menuItems.length)
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex(prev => (prev - 1 + menuItems.length) % menuItems.length)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        // Executar ação do item ativo
        break
    }
  }

  return (
    <MenuList onKeyDown={handleKeyDown}>
      {menuItems.map((item, index) => (
        <MenuItem
          key={item.id}
          selected={index === activeIndex}
          onClick={() => handleMenuClick(item)}
        >
          {item.label}
        </MenuItem>
      ))}
    </MenuList>
  )
}
```

### 4. Responsividade
```tsx
// ✅ Design responsivo com MUI
const ResponsiveLayout = () => {
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 2,
        p: { xs: 1, sm: 2, md: 3 }
      }}
    >
      <Box
        sx={{
          width: { xs: '100%', md: '30%' },
          order: { xs: 2, md: 1 }
        }}
      >
        <Sidebar />
      </Box>
      
      <Box
        sx={{
          width: { xs: '100%', md: '70%' },
          order: { xs: 1, md: 2 }
        }}
      >
        <MainContent />
      </Box>
    </Box>
  )
}
```

---

## Testes e Deploy

### 1. Configuração de Testes
```bash
# Instalar dependências de teste
npm install --save-dev @testing-library/react @testing-library/jest-dom
npm install --save-dev jest jest-environment-jsdom
```

```tsx
// src/app/__tests__/ProductCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '@mui/material/styles'
import ProductCard from '../components/ProductCard'
import { lightTheme } from '../theme/theme'

const mockProduct = {
  id: 1,
  name: 'Test Product',
  price: 99.99,
  image: '/test-image.jpg',
  category: 'Test Category',
  description: 'Test description'
}

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={lightTheme}>
      {component}
    </ThemeProvider>
  )
}

describe('ProductCard', () => {
  test('renders product information correctly', () => {
    renderWithTheme(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('R$ 99.99')).toBeInTheDocument()
    expect(screen.getByText('Test Category')).toBeInTheDocument()
  })

  test('calls onAddToCart when button is clicked', () => {
    const mockOnAddToCart = jest.fn()
    renderWithTheme(
      <ProductCard product={mockProduct} onAddToCart={mockOnAddToCart} />
    )
    
    const addButton = screen.getByRole('button', { name: /adicionar ao carrinho/i })
    fireEvent.click(addButton)
    
    expect(mockOnAddToCart).toHaveBeenCalledWith(mockProduct.id)
  })
})
```

### 2. Deploy na Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel

# Ou conectar repositório GitHub na interface da Vercel
```

```javascript
// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "env": {
    "NODE_ENV": "production"
  }
}
```

---

## Recursos Adicionais

### 📖 Documentação Oficial
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Material UI v7 Documentation](https://mui.com/)
- [Material Design 3 Guidelines](https://m3.material.io/)

### 🛠️ Ferramentas Úteis
- [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/)
- [MUI Theme Creator](https://mui.com/material-ui/customization/theming/#theme-builder)
- [Material Design Icons](https://fonts.google.com/icons)

### 📱 Exemplos e Templates
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)
- [MUI Templates](https://mui.com/templates/)
- [Material Design 3 Figma Kit](https://www.figma.com/community/file/1035203688168086460)

### 🎥 Tutoriais em Vídeo (Recomendados)
- Canal "Lucas Nhimi" - Next.js + Material UI
- Canal "Lucas Souza Dev" - Bibliotecas de componentes
- Canal "Programador Nomade" - Projetos completos

### 📚 Livros Recomendados
- "React: The Complete Guide" - Maximilian Schwarzmüller
- "Next.js in Action" - Michael Cheng
- "Material Design Guidelines" - Google Design Team

---

## 🎯 Próximos Passos

### Nível Iniciante
1. ✅ Configure o ambiente de desenvolvimento
2. ✅ Crie seu primeiro componente MUI
3. ✅ Implemente um tema básico
4. ✅ Construa uma página de produtos simples

### Nível Intermediário
1. 📝 Implemente sistema de autenticação
2. 📝 Crie formulários complexos com validação
3. 📝 Adicione Dark Mode
4. 📝 Construa um dashboard responsivo

### Nível Avançado
1. 🚀 Otimize performance com React.memo e lazy loading
2. 🚀 Implemente testes automatizados
3. 🚀 Configure CI/CD
4. 🚀 Deploy em produção

---

## 💡 Dicas Finais

### ✅ Boas Práticas Essenciais
- Sempre use TypeScript para projetos maiores
- Implemente testes desde o início
- Siga os princípios do Material Design 3
- Mantenha componentes pequenos e reutilizáveis
- Use hooks customizados para lógica complexa

### ⚠️ Armadilhas Comuns a Evitar
- Não importar toda a biblioteca MUI de uma vez
- Não misturar diferentes sistemas de design
- Não ignorar acessibilidade
- Não criar componentes muito acoplados
- Não esquecer de otimizar para mobile

### 🎨 Recursos de Design
- Use o Figma para prototipagem
- Aplique grid system consistente
- Mantenha hierarquia visual clara
- Teste em diferentes dispositivos
- Considere modo escuro desde o início

---

**🎉 Parabéns!** Você agora tem um guia completo para dominar Next.js 15, Material UI v7 e Material Design 3. Continue praticando e construindo projetos incríveis!

---

*Este guia foi elaborado por um especialista frontend e será atualizado regularmente com as novas versões das tecnologias.*

**Versão do Guia:** 1.0  
**Última Atualização:** Agosto 2025  
**Tecnologias:** Next.js 15.5, MUI v7.3.1, Material Design 3 Expressive