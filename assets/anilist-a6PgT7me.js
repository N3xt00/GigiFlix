const x="https://graphql.anilist.co",h=new Map;function E(){const e=new Date().getMonth()+1;return e>=1&&e<=3?"WINTER":e>=4&&e<=6?"SPRING":e>=7&&e<=9?"SUMMER":"FALL"}function b(){switch(E()){case"WINTER":return"SPRING";case"SPRING":return"SUMMER";case"SUMMER":return"FALL";case"FALL":return"WINTER";default:return"WINTER"}}function O(){const e=new Date;return E()==="FALL"?e.getFullYear()+1:e.getFullYear()}async function g(e,n={}){const t=`${e}_${JSON.stringify(n)}`;if(h.has(t))return h.get(t);try{const r=await fetch(x,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:e,variables:n})});if(!r.ok)return console.warn(`[AniList] GraphQL request failed with status ${r.status}`),null;const a=await r.json();if(a!=null&&a.data)return h.set(t,a.data),a.data}catch(r){console.error("[AniList] Fetch error:",r)}return null}const p=`
  id
  idMal
  title {
    romaji
    english
    native
    userPreferred
  }
  coverImage {
    extraLarge
    large
    medium
    color
  }
  bannerImage
  format
  status
  episodes
  duration
  genres
  averageScore
  meanScore
  popularity
  favourites
  season
  seasonYear
  description(asHtml: false)
  studios(isMain: true) {
    nodes {
      id
      name
    }
  }
  trailer {
    id
    site
  }
  nextAiringEpisode {
    airingAt
    timeUntilAiring
    episode
  }
`;function j(e){return e?e.replace(/<[^>]*>|&[^;]+;/g," ").replace(/\s+/g," ").trim():""}function c(e){var I,u,$,S,A,M,N,v,Y,L,R,T,D,_,w;if(!e)return null;const n=((I=e.title)==null?void 0:I.english)||"",t=((u=e.title)==null?void 0:u.userPreferred)||"",r=(($=e.title)==null?void 0:$.romaji)||"",a=((S=e.title)==null?void 0:S.native)||"",i=n||t||r||a||"Untitled Anime",s=((A=e.coverImage)==null?void 0:A.extraLarge)||((M=e.coverImage)==null?void 0:M.large)||((N=e.coverImage)==null?void 0:N.medium)||"",d=e.bannerImage||s,m=typeof e.averageScore=="number"?e.averageScore:e.meanScore||0,y=m>0?Number((m/10).toFixed(1)):7.5,f=((L=(Y=(v=e.studios)==null?void 0:v.nodes)==null?void 0:Y[0])==null?void 0:L.name)||"",P=j(e.description);let l=e.episodes;return!l&&((R=e.nextAiringEpisode)!=null&&R.episode)&&(l=Math.max(1,e.nextAiringEpisode.episode-1)),!l&&e.id===21&&(l=1180),l||(l=12),{id:e.id,idMal:e.idMal,anilistId:e.id,title:i,name:i,displayTitle:i,titleEnglish:n,titleRomaji:r,titleNative:a,titleUserPreferred:t,poster_path:s,backdrop_path:d,coverUrl:s,backdropUrl:d,coverColor:(T=e.coverImage)==null?void 0:T.color,format:e.format||"TV",status:e.status||"FINISHED",episodes:l,totalEpisodes:l,duration:e.duration||24,durationMinutes:e.duration||24,genres:e.genres||[],vote_average:y,averageScore:m,popularity:e.popularity||0,season:e.season||"",seasonYear:e.seasonYear||new Date().getFullYear(),release_date:e.seasonYear?`${e.seasonYear}-01-01`:"",first_air_date:e.seasonYear?`${e.seasonYear}-01-01`:"",year:e.seasonYear?String(e.seasonYear):"",description:P,overview:P,studioName:f,studios:f?[{name:f}]:[],trailer:null,trailerUrl:null,nextAiring:e.nextAiringEpisode,characters:(((D=e.characters)==null?void 0:D.nodes)||[]).map(o=>{var U,C,B,q,F;return{id:o.id,name:((U=o.name)==null?void 0:U.userPreferred)||((C=o.name)==null?void 0:C.full)||"",nativeName:((B=o.name)==null?void 0:B.native)||"",imageLarge:((q=o.image)==null?void 0:q.large)||((F=o.image)==null?void 0:F.medium)||""}}),relations:(((_=e.relations)==null?void 0:_.edges)||[]).map(o=>({relationType:o.relationType,node:c(o.node)})).filter(o=>o.node),recommendations:(((w=e.recommendations)==null?void 0:w.nodes)||[]).map(o=>c(o.mediaRecommendation)).filter(Boolean),media_type:"anime",isAnime:!0,_isAnime:!0}}async function G({page:e=1,perPage:n=20,isAdult:t=!1}={}){var s;const r=`
    query ($page: Int, $perPage: Int, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, sort: TRENDING_DESC, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,a=await g(r,{page:e,perPage:n,isAdult:t});return(((s=a==null?void 0:a.Page)==null?void 0:s.media)||[]).map(c).filter(Boolean)}async function H({page:e=1,perPage:n=20,isAdult:t=!1}={}){var s;const r=`
    query ($page: Int, $perPage: Int, $season: MediaSeason, $seasonYear: Int, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, season: $season, seasonYear: $seasonYear, sort: POPULARITY_DESC, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,a=await g(r,{page:e,perPage:n,season:E(),seasonYear:new Date().getFullYear(),isAdult:t});return(((s=a==null?void 0:a.Page)==null?void 0:s.media)||[]).map(c).filter(Boolean)}async function W({page:e=1,perPage:n=20,isAdult:t=!1}={}){var s;const r=`
    query ($page: Int, $perPage: Int, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, sort: SCORE_DESC, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,a=await g(r,{page:e,perPage:n,isAdult:t});return(((s=a==null?void 0:a.Page)==null?void 0:s.media)||[]).map(c).filter(Boolean)}async function k({page:e=1,perPage:n=20,isAdult:t=!1}={}){var s;const r=`
    query ($page: Int, $perPage: Int, $season: MediaSeason, $seasonYear: Int, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, season: $season, seasonYear: $seasonYear, sort: POPULARITY_DESC, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,a=await g(r,{page:e,perPage:n,season:b(),seasonYear:O(),isAdult:t});return(((s=a==null?void 0:a.Page)==null?void 0:s.media)||[]).map(c).filter(Boolean)}async function J(e,{page:n=1,perPage:t=20,isAdult:r=!1}={}){var d;const a=`
    query ($page: Int, $perPage: Int, $genre: String, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, genre: $genre, sort: POPULARITY_DESC, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,i=await g(a,{page:n,perPage:t,genre:e,isAdult:r});return(((d=i==null?void 0:i.Page)==null?void 0:d.media)||[]).map(c).filter(Boolean)}async function Q(e="",{genre:n,year:t,season:r,format:a,status:i,sort:s="POPULARITY_DESC",isAdult:d=!1,page:m=1,perPage:y=30}={}){var A;const f=e&&e.trim().length>0,P=f?"[SEARCH_MATCH, POPULARITY_DESC]":`[${s}]`,l=!!d,I=`
    query ($page: Int, $perPage: Int, $search: String, $genre: String, $year: Int, $season: MediaSeason, $format: MediaFormat, $status: MediaStatus, $isAdult: Boolean) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, search: $search, genre: $genre, seasonYear: $year, season: $season, format: $format, status: $status, sort: ${P}, isAdult: $isAdult) {
          ${p}
        }
      }
    }
  `,u={page:m,perPage:y,isAdult:!!l};f&&(u.search=e.trim()),n&&n!=="All"&&(u.genre=n),t&&(u.year=Number(t)),r&&r!=="All"&&(u.season=r.toUpperCase()),a&&a!=="All"&&(u.format=a.toUpperCase()),i&&i!=="All"&&(u.status=i.toUpperCase());const $=await g(I,u);return(((A=$==null?void 0:$.Page)==null?void 0:A.media)||[]).map(c).filter(Boolean)}async function K(e){if(!e)return null;const n=`
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        ${p}
        characters(sort: ROLE, perPage: 12) {
          nodes {
            id
            name {
              full
              native
              userPreferred
            }
            image {
              large
              medium
            }
          }
        }
        relations {
          edges {
            relationType
            node {
              id
              title {
                userPreferred
                english
                romaji
              }
              format
              type
              status
              coverImage {
                large
                medium
              }
            }
          }
        }
        recommendations(perPage: 14, sort: RATING_DESC) {
          nodes {
            mediaRecommendation {
              id
              title {
                userPreferred
                english
                romaji
              }
              coverImage {
                large
                medium
              }
              format
              averageScore
            }
          }
        }
      }
    }
  `,t=await g(n,{id:Number(e)});return t!=null&&t.Media?c(t.Media):null}export{G as a,H as b,W as c,k as d,J as e,K as f,Q as s};
