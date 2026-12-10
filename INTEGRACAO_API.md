# Gigiflix — Integração de APIs

Este documento descreve como conectar a camada de serviço de APIs ao frontend do Gigiflix (cópia do cinelite.st via reverse engineering).

## Estrutura de arquivos

```
assets/services/
  api-config.js      # Configuração centralizada (chaves, URLs base)
  tmdb.js            # Serviço TMDB (fetchTrending, search, details, etc.)
  index.js           # Re-export de todos os serviços
```

Os módulos são carregados no `index.html` e também expostos em `window.__gigiflixAPI` para uso direto nos componentes React existentes ou no console do navegador.

---

## 1. Configurar a chave TMDB

Edite `assets/services/api-config.js`:

```js
tmdb: {
  apiKey: 'SUA_CHAVE_TMDB_AQUI',  // obtenha em https://www.themoviedb.org/settings/api
  ...
}
```

> ⚠️ A chave `4e44d9029b1270a757cddc766a1bcb63` está exposta no frontend do site original (cinelite.st). Use-a apenas para testes/development. Para produção, obtenha sua própria chave.

---

## 2. Funções disponíveis (`tmdb.js`)

### Filmes e séries (trending / populares / top-rated)

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `fetchTrending(type, page)` | `type`: 'all'\|'movie'\|'tv'\|'person'; `page`: número | Conteúdo em alta hoje |
| `getPopularMovies(page, language)` | `page`, `language` | Filmes populares |
| `getTopRatedMovies(page, language)` | `page`, `language` | Filmes mais bem avaliados |
| `getPopularTV(page, language)` | `page`, `language` | Séries populares |
| `getTopRatedTV(page, language)` | `page`, `language` | Séries mais bem avaliadas |

### Busca

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `searchMulti(query, page, language)` | `query`, `page`, `language` | Busca multi (filme, série, pessoa) |
| `searchMovie(query, page, language)` | `query`, `page`, `language` | Apenas filmes |
| `searchTV(query, page, language)` | `query`, `page`, `language` | Apenas séries |

### Detalhes

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `getMovieDetails(id, language)` | `id`, `language` | Detalhes de filme |
| `getTVDetails(id, language)` | `id`, `language` | Detalhes de série |
| `getMediaDetails(mediaType, id, language)` | `'movie'\|'tv'`, `id`, `language` | Detalhes genéricos |
| `getCredits(mediaType, id)` | `'movie'\|'tv'`, `id` | Elenco e equipe |
| `getWatchProviders(mediaType, id)` | `'movie'\|'tv'`, `id` | Provedores de streaming |

### Gêneros e similar

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `getGenreList(type)` | `'movie'\|'tv'` | Lista de gêneros |
| `getSimilar(mediaType, id, page)` | `'movie'\|'tv'`, `id`, `page` | Conteúdo similar |
| `discover(mediaType, filters, page)` | tipo, filtros, página | Descoberta com filtros |

### Imagens

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `getPosterUrl(path, size)` | `path`, `size` (padrão 'w780') | URL completa do poster |
| `getBackdropUrl(path, size)` | `path`, `size` (padrão 'w1280') | URL completa do backdrop |
| `getImageUrl(path, size)` | `path`, `size` | URL genérica de imagem |

### Utilitários

| Função | Parâmetros | Descrição |
|--------|-----------|-----------|
| `normalizeMediaItem(item, mediaType)` | item bruto, tipo | Normaliza um item para uso na UI |
| `normalizeMediaList(results, mediaType)` | array bruto, tipo | Normaliza lista de resultados |

---

## 3. Exemplo de uso

### No console do navegador (teste rápido)

```js
// Buscar trending
const trending = await window.__gigiflixAPI.tmdb.fetchTrending('all', 1);
console.log(trending.results);

// Buscar filme
const results = await window.__gigiflixAPI.tmdb.searchMovie('Oppenheimer', 1);
console.log(results.results[0]);

// Montar URL de poster
const poster = window.__gigiflixAPI.tmdb.getPosterUrl('/abc123.jpg', 'w780');
// → https://image.tmdb.org/t/p/w780/abc123.jpg
```

### Em um componente React

```jsx
import { useEffect, useState } from 'react';
import { fetchTrending, normalizeMediaList, getPosterUrl } from '../assets/services/tmdb.js';

export function HeroCarousel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchTrending('all', 1).then((data) => {
      setItems(normalizeMediaList(data.results, 'movie'));
    });
  }, []);

  return (
    <div className="flex gap-4 overflow-x-auto">
      {items.map((item) => (
        <img key={item.id} src={item.posterUrl} alt={item.title} />
      ))}
    </div>
  );
}
```

---

## 4. Endpoints descobertos via Reverse Engineering (cinelite.st)

A tabela abaixo documenta o que o site original consumia, como referência. Não reproduzimos nem hospedamos esses serviços.

### The Movie Database (TMDB)

| Endpoint | Propósito |
|----------|-----------|
| `https://api.themoviedb.org/3/trending/all/day` | Conteúdo em alta |
| `https://api.themoviedb.org/3/search/multi` | Busca multi |
| `https://api.themoviedb.org/3/genre/movie/list` | Gêneros de filme |
| `https://api.themoviedb.org/3/genre/tv/list` | Gêneros de série |
| `https://api.themoviedb.org/3/{media}/{id}/similar` | Conteúdo similar |
| `https://api.themoviedb.org/3/{media}/{id}` | Detalhes |
| `https://image.tmdb.org/t/p/{size}/{path}` | Imagens |

Chave exposta no cliente original: `4e44d9029b1270a757cddc766a1bcb63`

### Backends próprios do site original (referência apenas)

| URL | Propósito |
|-----|-----------|
| `https://api.mycinebackendfuckoff.site` | Backend principal |
| `https://api.cinelite.xyz/similar` | Conteúdo similar |
| `https://embed.cinelite.xyz/` | Player de vídeo incorporado |
| `https://embed.cinelite.wtf/` | Player alternativo |

### Autenticação / sincronização

| Serviço | URL |
|---------|-----|
| Trakt API | `https://api.trakt.tv` |
| Trakt Auth | `https://auth.trakt.tv` |
| Simkl API | `https://api.simkl.com` |
| Simkl imagens | `https://simkl.in` |

---

## 5. Próximos pasos para completar a integração

1. Obtenha sua própria chave TMDB em https://www.themoviedb.org/settings/api
2. Substitua o valor de `apiKey` em `assets/services/api-config.js`
3. Nos componentes React existentes (estão minificados em `index-BuU1wwRE.js`), chame as funções via `window.__gigiflixAPI.tmdb.*` ou importe diretamente dos módulos ES
4. Substitua URLs de imagem hardcoded por `getPosterUrl()` / `getBackdropUrl()`
5. Implemente as rotas `/movie/:id`, `/anime/:id`, `/search` usando `getMediaDetails`, `searchMulti`, etc.

---

## Limites importantes

- Este projeto é uma **réplica de frontend (UI/UX)** do cinelite.st.
- Não hospedamos nem reproduzimos conteúdo audiovisual com direitos autorais.
- Os backends de streaming do site original não estão incluídos nem disponíveis.
- A integração com TMDB é limitada aos endpoints públicos da API (metadados, imagens, busca).
