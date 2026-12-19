const {sections,catalogue:issues}=require('./catalog.js');
const {writeFileSync}=require('node:fs');
const keys=Object.keys(sections);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const url=s=>{if(!/^https:\/\//.test(s))throw Error('Expected HTTPS');return esc(s)};
const issue=i=>'ausgabe-'+i.id+'.html', date=i=>i.date.split('-').reverse().join('.');
const arrow='<svg viewBox="0 0 28 16" aria-hidden="true"><path d="M1 8h25M19 1l7 7-7 7"/></svg>';
const glass='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg>';
const nav=(id,de,cn)=>'<a href="./#'+id+'"><b lang="de">'+de+'</b><span>'+cn+'</span></a>';
const brand='<a class="brand" href="./">VELLIN KULTURPOST<small>维林艺术大学 · 文化编辑部</small></a>';
const header='<a class="skip" href="#main">跳至内容</a><header><nav aria-label="主导航"><div>'+nav('aktuell','Aktuell','当期')+nav('archiv','Archiv','档案')+'</div>'+brand+'<div>'+nav('ressorts','Ressorts','栏目')+nav('redaktion','Redaktion','编辑部')+'<a href="./#search" aria-label="检索刊物">'+glass+'</a></div></nav></header>';
const footer='<footer>'+brand+'<a href="#top">回到页首 ↑</a></footer>';
function page(path,title,body,desc){
writeFileSync(path,`<!doctype html>
<html lang="zh-CN" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · VELLIN KULTURPOST</title><meta name="description" content="${esc(desc)}">
<link rel="icon" href="mark.svg"><link rel="stylesheet" href="print.css"><script defer src="reader.js"></script>
</head><body>${header}<main id="main">${body}</main>${footer}
<dialog aria-label="作品全图"><button aria-label="关闭全图" autofocus>×</button><figure><img alt=""><figcaption></figcaption></figure></dialog>
</body></html>`)
}
function stamp(i){
return `<svg class="stamp" aria-hidden="true" viewBox="0 0 190 118">
<defs><path id="upper" d="M17 59a42 42 0 0 1 84 0"/><path id="lower" d="M10 59a49 49 0 0 0 98 0"/></defs>
<g fill="none" stroke="currentColor"><circle cx="59" cy="59" r="56" stroke-width="2"/><circle cx="59" cy="59" r="53"/><circle cx="59" cy="59" r="37"/>
${[40,49,58,67,76].map(y=>'<path stroke-width="1.7" d="M93 '+y+'q15 -9 32 0t32 0t32 0"/>').join('')}</g>
<g text-anchor="middle" fill="currentColor"><text><textPath href="#upper" startOffset="50%">VELLIN</textPath></text><text><textPath href="#lower" startOffset="50%">KULTURPOST</textPath></text>
<text x="59" y="49" class="tiny">NR.</text><text x="58" y="78" class="serial">${i.id}</text><text x="14" y="63">✳</text><text x="104" y="63">✳</text></g></svg>`
}
const heading=(key,cn)=>`<h2><span lang="de">${key}</span> <small>${cn}</small></h2>`;
const meta=i=>`<div class="meta">NR. ${i.id} <i></i> <time datetime="${i.date}">${date(i)}</time>${i.season?' <i></i> '+esc(i.season):''}</div>`;
function picture(f,hero=false,n=0){
return `<figure ${n?'hidden':''}><a class="zoom" href="${esc(f.src)}" aria-label="查看全图 · ${esc(f.name)}">
<img src="${esc(f.src)}" alt="${esc(f.alt)}" ${hero&&!n?'fetchpriority="high"':'loading="lazy"'} style="object-position:${esc(f.position||'center')}"><span aria-hidden="true">⤢</span></a>
<figcaption><a href="${url(f.url)}">${esc(f.name)} ↗</a> <span>${esc(f.credit)}</span></figcaption></figure>`
}
function cover(i){
const a=i.cover||[];
if(!a.length)return '';
return `<div class="gallery" aria-label="${i.articles?'封面':'网站配图'}">${a.map((f,j)=>picture(f,true,j)).join('')}
${a.length>1?`<div class="controls"><button aria-label="上一幅">${arrow}</button><output>01 / ${String(a.length).padStart(2,'0')}</output><button aria-label="下一幅">${arrow}</button></div>`:''}</div>`
}
function hero(i,single=false){
const main=i.articles?.length,more=i.supplement?.length;
let de=esc(i.de),parts=i.breakAt|| (i.id==='010'?1:0);
if(parts)de=de.split(' ').slice(0,parts).join(' ')+'<br><em>'+de.split(' ').slice(parts).join(' ')+'</em>';
const label=main?'阅读全文':more?'本期索引与增补':'查看本期索引';
return `<section class="hero ${i.cover?.length?'':'plain'} ${i.id==='010'?'botanical':''}" id="aktuell">
<div class="intro">${meta(i)}<h1 ${parts?'':'class="wide"'}><span lang="de">${de}</span><small>${esc(i.zh)}</small></h1>
${i.intro?'<p>'+esc(i.intro)+'</p>':''}
<a class="cta" href="${single?'#inhalt':issue(i)}">${label} ${arrow}</a></div>
${i.cover?.length?stamp(i)+cover(i):''}</section>`
}
const articles=i=>[...i.articles||[],...i.supplement||[]];
function entry(i){
const tags=keys.filter(k=>i.topics?.[k]||articles(i).some(a=>a.section===k));
const terms=[i.date,i.id,...tags.map(k=>k+' '+sections[k]),...Object.values(i.topics||{}),...articles(i).flatMap(a=>[a.title,a.subtitle])];
return `<li data-tags="${tags.join(' ')}" data-terms="${esc(terms.join(' '))}"><a href="${issue(i)}">
<span class="number">NR. ${i.id}</span><time datetime="${i.date}">${date(i)}</time><span class="titles"><strong lang="de">${esc(i.de)}</strong> ${esc(i.zh)}</span>
<span class="status">${i.articles?.length?'阅读全文':i.supplement?.length?'索引与增补':'正文尚未归档'}</span>${arrow}</a></li>`
}
const archive=`<section id="archiv" class="wrap"><div class="bar">${heading('Archiv','刊物档案')}
<div class="tools"><label>${glass}<input id="search" type="search" aria-label="搜索期号、日期、主题、人物或栏目" placeholder="期号、日期、主题、人物"></label>
<select aria-label="按栏目筛选" id="filter"><option value="">全部栏目</option>${keys.map(k=>'<option>'+k+'</option>').join('')}</select></div></div>
<p class="info" role="status" id="count">共 ${issues.length} 期</p><ol id="list">${issues.map(entry).join('')}</ol>
<button hidden id="reset">清除筛选 ×</button></section>`;
const departments=`<section id="ressorts"><div class="wrap">${heading('Ressorts','栏目')}<p class="explain">已收录的文章可直接阅读。未归档的旧刊按题材列出相关人物与作品。</p>
${keys.map(k=>`<details id="${k.toLowerCase()}"><summary><strong>${k}</strong> <span>${sections[k]}</span></summary><div class="subjects">
${issues.flatMap(i=>articles(i).filter(a=>a.section===k).map(a=>`<a href="${issue(i)}#${a.slug}"><b>NR. ${i.id} · ${i.supplement?.includes(a)?'网站增补':'原文'}</b><span>${esc(a.title)}</span>${arrow}</a>`)).join('')}
${issues.filter(i=>i.topics?.[k]).map(i=>`<a href="${issue(i)}#topics"><b>NR. ${i.id} · 索引</b><span>${esc(i.topics[k])}</span>${arrow}</a>`).join('')}</div></details>`).join('')}</div></section>`;
const about=`<section class="wrap about" id="redaktion">${heading('Redaktion','编辑部')}<div><p>《维林文化邮报》由维林艺术大学文化编辑部编写，面向艺术学生与即将进入艺术院校的读者。</p><p>每期从一个主题出发，把近期的展览、演出与不同地区的经典作品放在一起阅读。我们关注一件作品怎样被制作，也关注它在何处流通、被谁观看和聆听。</p><p>维林艺术大学是虚构的发行机构。刊物讨论的艺术家、作品与文化事件来自现实世界。</p></div></section>`;
function block(b){
 if(typeof b==='string')return '<p>'+esc(b)+'</p>';
 if(b.src)return picture(b);
 if(b.music){
 const u=new URL(b.music);
 if(u.origin!=='https://music.apple.com')throw Error('Invalid Apple Music link');
 u.hostname='embed.music.apple.com';
 return `<iframe title="${esc(b.label)}" height="450" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src="${url(u.href)}"></iframe><a class="external" href="${url(b.music)}">在 Apple Music 打开 ${esc(b.label)} ↗</a>`
 }
 if(b.video)return `<video controls preload="none" playsinline src="${url(b.video)}" aria-label="${esc(b.label)}">${b.track?'<track default kind="captions" src="'+esc(b.track)+'" srclang="zh">':''}</video><a href="${url(b.video)}">${esc(b.label)} ↗</a>`;
 return `<a class="external" href="${url(b.url)}">${esc(b.label)} ↗</a>`;
}
function reading(i){
const all=articles(i);
if(!all.length)return '';
return `<section class="reading"><div class="toc"><h3>Inhalt · 目录</h3>
${all.map(a=>`<a href="#${a.slug}">${a.section} <span>${esc(a.title)}</span></a>`).join('')}
<button id="expand">全部展开 ＋</button></div><div class="stories">
${all.map(a=>`<details id="${a.slug}"><summary><b>${a.section}${i.supplement?.includes(a)?' · 网站增补':''}</b><h3>${esc(a.title)}</h3><span>${esc(a.subtitle)}</span></summary><article>
${a.blocks.map(block).join('\n')}
<aside><b>Quellen · 资料来源</b>${a.sources.map(([title,link])=>`<a href="${url(link)}">${esc(title)} ↗</a>`).join('')}</aside>
<button class="fold">收起本文 −</button></article></details>`).join('')}</div></section>`
}
function edition(i,index){
const isFull=i.articles?.length;
return hero(i,true)+`<div class="wrap" id="inhalt">
${!isFull?`<section id="topics">${heading('Register','本期索引')}<p class="explain">原刊正文与封面尚未归档。${i.supplement?.length?'本页配图与增补文章由网站另行选编，均非原刊内容。':''}</p>
${Object.entries(i.topics||{}).map(([k,s])=>`<p class="line"><a href="./#${k.toLowerCase()}">${k} ↗</a><span>${esc(s)}</span></p>`).join('')}</section>`:''}
${i.cover?.length?`<details class="credits"><summary>${isFull?'封面':'网站配图'}与图像来源</summary>${i.cover.map(f=>`<p><a href="${url(f.url)}">${esc(f.name)} ↗</a> · ${esc(f.credit)}</p>`).join('')}</details>`:''}
${reading(i)}
<nav class="other" aria-label="浏览相邻期刊">${issues[index+1]?`<a href="${issue(issues[index+1])}">← NR. ${issues[index+1].id}</a>`:'<span></span>'}<a href="./#archiv">全部期刊</a>${index?`<a href="${issue(issues[index-1])}">NR. ${issues[index-1].id} →</a>`:'<span></span>'}</nav></div>`
}
if(new Set(issues.map(i=>i.id)).size!==issues.length)throw Error('Duplicate issue');
issues.forEach((i,n)=>{
 if(!/^\d{3,}$/.test(i.id)||n&&Number(issues[n-1].id)<=Number(i.id))throw Error('Invalid order');
 const slugs=new Set();
 for(const a of articles(i)){
 if(!keys.includes(a.section)||!a.sources.length||!a.blocks.length||!/^[a-z][a-z0-9-]+$/.test(a.slug)||slugs.has(a.slug))throw Error('Check article '+a.slug);
 slugs.add(a.slug)
 }
 page(issue(i),'NR. '+i.id+' · '+i.zh,edition(i,n),i.intro||i.de+' · '+i.zh);
});
page('index.html','维林文化邮报',hero(issues[0])+archive+departments+about,'维林艺术大学 · 文化编辑部。'+issues[0].zh+' — '+issues[0].de);
