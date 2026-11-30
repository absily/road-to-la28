(()=>{'use strict';
// Apply only explicitly bound text and safe image/link attributes. The original HTML remains the fallback.
const types=['text','src','alt','email','background'];
const safeImage=(value)=>{try{const u=new URL(value,document.baseURI);return u.protocol==='https:'||u.origin===location.origin?u.href:null}catch{return null}};
const nodes=[...document.querySelectorAll(types.map(t=>'[data-cms-'+t+']').join(','))];const groups=new Set(nodes.flatMap(n=>types.map(t=>n.getAttribute('data-cms-'+t)?.split('.')[0]).filter(Boolean)));
Promise.all([...groups].map(async group=>{try{const r=await fetch('data/cms-'+group+'.json');if(!r.ok)return;const d=await r.json();for(const node of nodes)for(const t of types){const key=node.getAttribute('data-cms-'+t);if(!key||!key.startsWith(group+'.'))continue;const v=d[key.slice(group.length+1)];if(typeof v!=='string'||!v.trim())continue;
if(t==='text'&&node.textContent!==v)node.textContent=v;
if(t==='alt'&&node.alt!==v)node.alt=v;
if(t==='src'){const u=safeImage(v);if(u&&node.src!==u)node.src=u;}
if(t==='email'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){node.href='mailto:'+v;node.textContent=v;}
if(t==='background'){const u=safeImage(v);if(u&&!getComputedStyle(node).backgroundImage.includes(u))node.style.backgroundImage='url('+JSON.stringify(u)+')';}
}}catch(e){console.warn('CMS content unavailable:',group)}}));
})();