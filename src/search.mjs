export function normalizeSearch(value){
 return value.toLowerCase()
  .replace(/[‐‑‒–—−]/g,'-')
  .replace(/#\s*(?=\d)/g,'')
  .replace(/(\d)\s*[x×]\s*(?=\d)/g,'$1x')
  .replace(/(\d)\s*-\s*(?=\d)/g,'$1-');
}

export function searchTerms(value){
 return normalizeSearch(value).trim().split(/\s+/).filter(Boolean);
}

export function matchesTerms(value,terms){
 const normalized=normalizeSearch(value);
 return terms.every(term=>normalized.includes(term));
}
