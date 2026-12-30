// Zero-dependency static build: node src/build.mjs
// Content: src/content.mjs and src/crops.mjs. Styles: assets/style.css. Behaviour: assets/main.js
import {writeFileSync,mkdirSync} from 'node:fs';
import {crops} from './crops.mjs';
import {services,extra,plans,guides,faqs} from './content.mjs';

// Set this to the live address (for example https://example.com/) to add
// canonical links, full social-share image links and sitemap.xml.
const SITE='';

const out=new URL('../',import.meta.url);
const wa='2348133024418',waShow='0813 302 4418',tel='+2347082873062',telShow='0708 287 3062',mail='seunateru@gmail.com';
const waLink=t=>`https://wa.me/${wa}?text=${encodeURIComponent(t)}`;
const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Moniya, Oyo Express Road, Ibadan');
const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const ACRE=.404686,PLOT=.04645;
const n=x=>Math.round(x).toLocaleString('en-US');
const by=s=>crops.find(c=>c.slug===s);
const lc=s=>s.toLowerCase();
const range=ms=>{const g=[];for(const m of ms){const l=g.at(-1);l&&l[1]===m-1?l[1]=m:g.push([m,m])}return g.map(([a,b])=>`${M[a-1]} to ${M[b-1]}`).join(', ')};
let uid=0;// clip-path ids must be unique when a crop is drawn twice on a page
const svg=c=>{const id='k'+uid++;return `<svg viewBox="0 0 200 200" aria-hidden="true">${c.art.replace(/id="(pc|mz)"/,`id="${id}"`).replace(/url\(#(pc|mz)\)/,`url(#${id})`)}</svg>`};
const arrow='<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const types={food:'Food staples',fruit:'Fruit',tree:'Tree crops'};
const pages=[],V=Date.now().toString(36);

const nav=[['services.html','Services'],['crops.html','Crops'],['farm-plans.html','Farm plans'],['learn.html','Learn'],['about.html','About'],['contact.html','Contact']];
const business={'@context':'https://schema.org','@type':'LocalBusiness',name:'Atezol Agroconsult',slogan:'We Farm, You Eat',telephone:['+'+wa,tel],email:mail,address:{'@type':'PostalAddress',streetAddress:'L. Adisa Moniya, Oyo Express Road',addressLocality:'Ibadan',addressCountry:'NG'}};

function page(file,title,desc,body,{active=file,bar=true,ld,index=true}={}){
 const r='../'.repeat(file.split('/').length-1),cur=f=>f===active?' aria-current="page"':'';
 if(index)pages.push(file);
 const img=(SITE||r)+'assets/img/share.jpg';
 mkdirSync(new URL('.',new URL(file,out)),{recursive:true});
 writeFileSync(new URL(file,out),`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Atezol Agroconsult</title>
<meta name="description" content="${desc}">${index?'':'\n<meta name="robots" content="noindex">'}${SITE&&index?`\n<link rel="canonical" href="${SITE}${file==='index.html'?'':file}">`:''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Atezol Agroconsult">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b2f16">
<link rel="icon" href="${r}assets/img/mark.png">
<link rel="preload" href="${r}assets/fonts/onest.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/style.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(ld?[business,ld]:business)}</script>
</head>
<body data-wa="${wa}" data-mail="${mail}"${bar?' class="hasbar"':''}>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="in">
<a class="brand" href="${r}index.html"><img src="${r}assets/img/mark.webp" width="48" height="48" alt=""><span><b>Atezol</b>Agroconsult</span></a>
<button class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([f,t])=>`<a href="${r}${f}"${cur(f)}>${t}</a>`).join('')}<a class="btn" href="${r}booking.html"${cur('booking.html')}>Book a consultation</a></nav>
</div></header>
<main id="main">
${body(r)}
</main>
<footer><div class="in">
<div class="foot">
<div class="plate"><img src="${r}assets/img/logo.webp" width="130" height="155" loading="lazy" alt="Atezol Agroconsult"></div>
<div><h2>Services</h2><ul>${services.map(s=>`<li><a href="${r}services/${s.slug}.html">${s.name}</a></li>`).join('')}<li><a href="${r}farm-plans.html">Farm plans</a></li></ul></div>
<div><h2>Growing</h2><ul><li><a href="${r}crops.html">All crops</a></li><li><a href="${r}planting-guide.html">Calculator and calendar</a></li><li><a href="${r}learn.html">Guides</a></li><li><a href="${r}faq.html">Questions</a></li></ul></div>
<div><h2>Contact</h2><ul><li><a href="${waLink('Hello Atezol Agroconsult.')}">WhatsApp ${waShow}</a></li><li><a href="tel:${tel}">Call ${telShow}</a></li><li><a href="mailto:${mail}">${mail}</a></li><li>L. Adisa Moniya, Oyo Express Road, Ibadan</li></ul></div>
</div>
<p class="legal"><span>© ${new Date().getFullYear()} Atezol Agroconsult</span><a href="${r}privacy.html">Privacy</a></p>
</div></footer>
${bar?`<div class="bar"><a href="${waLink('Hello Atezol Agroconsult.')}">WhatsApp</a><a href="${r}booking.html">Book a consultation</a></div>`:''}
<script src="${r}assets/main.js?v=${V}" defer></script>
</body>
</html>
`);}

// ---------- shared pieces ----------
const head=(h,p,x='')=>`<section class="head"><div class="in"><h1>${h}</h1><p>${p}</p>${x}</div></section>`;
const sec=(h,p,x,c='')=>`<section class="band ${c}"><div class="in"><div class="sh"><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>${x}</div></section>`;
const card=(c,r)=>`<a class="crop" data-type="${extra[c.slug].type}" href="${r}crops/${c.slug}.html"><span class="art" style="background:${c.bg}">${svg(c)}</span><strong>${c.item}</strong><span>${c.sum}</span></a>`;
const faqList=q=>`<div class="faq">${q.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div>`;
const ul=(a,c='')=>`<ul${c?` class="${c}"`:''}>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const book=(r,h='Book a consultation',p='Choose a topic, a day and how you would like to talk.',q='')=>`<section class="band"><div class="in"><div class="cta"><div><h2>${h}</h2><p>${p}</p></div><div class="acts"><a class="btn gold" href="${r}booking.html${q}">Choose a day</a><a class="btn line" href="${waLink('Hello Atezol Agroconsult, I would like to discuss my farm.')}">Chat on WhatsApp</a></div></div></div></section>`;
const guideCard=(g,r)=>`<a class="gcard" href="${r}guides/${g.slug}.html"><span class="art" style="background:${by(g.crop).bg}">${svg(by(g.crop))}</span><span class="gt"><strong>${g.title}</strong><span>${g.sum}</span></span></a>`;
const timeline=p=>`<div class="tl">${p.time.map(([t,a,b,k])=>`<div><span>${t}</span><i><b class="${k}" style="margin-left:${a/60*100}%;width:${(b-a)/60*100}%"></b></i></div>`).join('')}<div class="ax"><span></span><i>${[1,2,3,4,5].map(y=>`<em>Year ${y}</em>`).join('')}</i></div></div>`;
const planCard=(p,r)=>`<a class="pcard" href="${r}farm-plans.html#${p.slug}"><strong>${p.name}</strong><span>${p.fit}</span><b>${p.qty.map(([s,h,u])=>`${n(h*ACRE)} ${lc(by(s).name)} ${u}`).join(' + ')}</b><small>for one acre</small></a>`;
const calc=(r,sel='plantain')=>`<form class="calc" id="calc">
<div class="fields"><label for="c-crop">Crop<select id="c-crop">${crops.map(c=>`<option value="${c.slug}" data-ha="${c.perHa}" data-unit="${c.unit}" data-space="${c.spacing}"${c.slug===sel?' selected':''}>${c.name}</option>`).join('')}</select></label>
<label for="c-size">Land size<input id="c-size" type="number" inputmode="decimal" min="0" step="any" value="1"></label>
<label for="c-unit">Measured in<select id="c-unit"><option value="464.5">Plots (50 × 100 ft)</option><option value="4046.86" selected>Acres</option><option value="10000">Hectares</option></select></label></div>
<div class="result" aria-live="polite"><p><strong id="c-out">${n(by(sel).perHa*ACRE)}</strong> <span id="c-kind">${lc(by(sel).name)} ${by(sel).unit}</span></p><p id="c-note">Based on ${by(sel).spacing}.</p><a class="btn gold" id="c-send" href="${r}contact.html">Ask for this quantity</a></div>
</form>`;
const calendar=r=>`<div class="cal" role="table" aria-label="Planting months by crop"><div role="row" class="hd"><span role="columnheader">Crop</span>${M.map(m=>`<span role="columnheader"><abbr title="${m}">${m[0]}</abbr></span>`).join('')}</div>${crops.map(c=>`<div role="row"><span role="rowheader"><a href="${r}crops/${c.slug}.html">${c.name}</a></span>${M.map((m,k)=>{const on=c.months.includes(k+1);return `<span role="cell"${on?' class="on"':''}><i>${on?'Plant in '+m:''}</i></span>`}).join('')}</div>`).join('')}</div>`;
const season=r=>`<div class="season" id="season" data-root="${r}" data-crops='${JSON.stringify(crops.map(c=>({s:c.slug,n:c.name,m:c.months})))}'><p class="big" id="s-title">Most crops go in from April</p><p id="s-text">Maize can start in March. Check each crop in the calendar.</p><div class="chips" id="s-list"></div><div class="later" id="s-later"></div><a class="more" href="${r}planting-guide.html#calendar">See the full calendar ${arrow}</a></div>`;
const steps=[['You tell us the goal','Crop, land size, location and when you hope to begin.'],['We talk it through','We ask questions, point out risks and suggest what fits.'],['We agree the details','Quantities, timing and price are settled before work begins.'],['Work starts in season','Material is supplied, people are trained or the field is planted.']];
const stepList=`<ol class="steps">${steps.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>`;

// ---------- home ----------
page('index.html','Farm consultation, seedlings and planting in Ibadan','Book a farm consultation, order planting material and get help with training and planting from Atezol Agroconsult in Moniya, Ibadan.',r=>`
<section class="hero"><div class="copy"><h1>We farm, you eat.</h1><p>Farm advice, planting material, training and planting, from Moniya, Ibadan. Tell us about your land and we will help you grow something worth harvesting.</p><div class="acts"><a class="btn gold" href="booking.html">Book a consultation</a><a class="btn line" href="crops.html">Explore crops</a></div></div>
<div class="pic"><img src="assets/img/plantain-harvest.webp" srcset="assets/img/plantain-harvest-700.webp 640w, assets/img/plantain-harvest.webp 1100w" sizes="(max-width:860px) 94vw, 48vw" width="1100" height="1467" fetchpriority="high" alt="Seun Ateru, CEO of Atezol Agroconsult, holding up a large, freshly cut bunch of green plantain"></div></section>
${sec('One team from first idea to first harvest','Use one service or all four. Many farms need advice first, then material, then help in the field.',`<div class="bento">
<a class="t1" href="services/consultation.html"><h3>Consultation</h3><p>${services[0].short}</p><span class="more">How it works ${arrow}</span></a>
<a class="t2 ph" href="services/supply.html"><img src="assets/img/palm-nursery.webp" srcset="assets/img/palm-nursery-640.webp 640w, assets/img/palm-nursery.webp 1280w" sizes="(max-width:860px) 94vw, 60vw" width="1280" height="963" loading="lazy" alt="${services[1].alt}"><div><h3>Supply</h3><p>${services[1].short}</p></div></a>
<a class="t3 ph" href="services/planting.html"><img src="assets/img/plantain-farm.webp" width="860" height="1080" loading="lazy" alt="${services[3].alt}"><div><h3>Planting</h3><p>${services[3].short}</p></div></a>
<a class="t4" href="services/training.html"><h3>Training</h3><p>${services[2].short} We cover selection, spacing, care and harvest.</p><span class="more">What you will learn ${arrow}</span></a>
</div>`)}
${sec('Ten crops, and a clear guide to each','Open a crop for spacing, planting steps, common mistakes and what healthy material looks like.',`<div class="crops">${crops.map(c=>card(c,r)).join('')}</div><p class="after">Looking for something else? We handle other farm products too, so <a href="contact.html">just ask</a>.</p>`,'tint')}
<section class="band"><div class="in duo"><div><h2>What should you plant now?</h2>${season(r)}</div><div><h2>How many plants do you need?</h2>${calc(r)}</div></div></section>
${sec('Start with a simple plan','Each plan shows what to plant, how many you need and when it begins to pay.',`<div class="pgrid">${[plans[0],plans[2],plans[1]].map(p=>planCard(p,r)).join('')}</div><p class="after"><a class="more" href="farm-plans.html">Compare all six plans ${arrow}</a></p>`,'deep')}
${sec('How working with us goes','',stepList)}
${sec('Learn before you dig','Short, practical guides you can use on your own farm.',`<div class="ggrid">${[guides[0],guides[1],guides[4]].map(g=>guideCard(g,r)).join('')}</div><p class="after"><a class="more" href="learn.html">All guides ${arrow}</a></p>`,'tint')}
<section class="band"><div class="in side"><div class="sh"><h2>Common questions</h2><p>More answers are on our <a href="faq.html">questions page</a>.</p></div>${faqList([faqs[0][1][0],faqs[1][1][0],faqs[1][1][1],faqs[2][1][1],faqs[3][1][0]])}</div></section>
${book(r,'Your farm starts with a conversation')}`);

// ---------- services ----------
page('services.html','Services','Farm consultation, planting material supply, practical training and planting services from Atezol Agroconsult, Ibadan.',r=>head('Advice, material, skills and hands','Four services that work alone or together, for a backyard plot or a full plantation.')+`
<section class="band"><div class="in slist">${services.map(s=>`<article id="${s.slug}"><img src="assets/img/${s.img}" width="800" height="600" loading="lazy"${s.pos?` style="object-position:${s.pos}"`:''} alt="${s.alt}"><div><h2>${s.name}</h2><p>${s.intro}</p>${ul(s.covers.map(c=>c[0]),'pills')}<a class="btn" href="services/${s.slug}.html">About ${lc(s.name)}</a></div></article>`).join('')}</div></section>
<section class="band deep"><div class="in side mid"><div class="sh"><h2>Measured, then planted</h2><p>In this short clip, a line marks the distance between stands before planting. It is a small habit that gives each plant its share of light, water and food.</p></div><video controls playsinline preload="none" poster="assets/img/planting-poster.webp" width="848" height="478" aria-label="Short clip of people measuring and planting in a field"><source src="assets/planting.mp4" type="video/mp4"></video></div></section>
${sec('How working with us goes','',stepList)}`+book(r,'Not sure which service you need?','Start with a consultation and we will point you to the right one.'));

services.forEach((s,i)=>page(`services/${s.slug}.html`,s.title,`${s.name} from Atezol Agroconsult, Ibadan. ${s.short}`,r=>`
<section class="shead"><div class="in"><div><a class="back" href="../services.html">All services</a><h1>${s.title}</h1><p>${s.intro}</p><div class="acts"><a class="btn gold" href="../booking.html?topic=${encodeURIComponent(s.name)}">${i?`Book a talk about ${lc(s.name)}`:'Book a consultation'}</a></div></div><img src="../assets/img/${s.img}" width="800" height="700"${s.pos?` style="object-position:${s.pos}"`:''} alt="${s.alt}"></div></section>
${sec('What we cover','',`<div class="cover">${s.covers.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`)}
<section class="band tint"><div class="in two"><div><h2>Who it is for</h2>${ul(s.who,'tick')}</div><div><h2>What to have ready</h2>${ul(s.prep,'tick')}</div></div></section>
<section class="band"><div class="in side"><div class="sh"><h2>Questions about ${lc(s.name)}</h2></div>${faqList(s.qa)}</div></section>
${sec('Other services','',`<div class="pgrid">${services.filter(x=>x!==s).map(x=>`<a class="pcard" href="${x.slug}.html"><strong>${x.name}</strong><span>${x.short}</span></a>`).join('')}</div>`,'deep')}`+book(r,'Talk to us about your land','Choose a day that suits you and tell us what you are planning.',`?topic=${encodeURIComponent(s.name)}`),{active:'services.html'}));

// ---------- crops ----------
page('crops.html','Crops and seedlings','Plantain suckers, pineapple, cassava, cocoa, oil palm, citrus, pawpaw, maize, cashew and coconut from Atezol Agroconsult.',r=>head('Crops and seedlings','Ten main crops, with the facts you need to compare them before you plant.')+`
<section class="band"><div class="in"><div class="filter" id="filter" role="group" aria-label="Filter crops"><button aria-pressed="true" data-f="all">All crops</button>${Object.entries(types).map(([k,t])=>`<button aria-pressed="false" data-f="${k}">${t}</button>`).join('')}</div><p class="vh" id="f-status" role="status"></p><div class="crops" id="croplist">${crops.map(c=>card(c,r)).join('')}</div></div></section>
${sec('Compare the crops','Typical figures for pure stands around Ibadan. Variety, soil and weather change them.',`<div class="tbl"><table><thead><tr><th>Crop</th><th>Spacing</th><th>Per acre</th><th>First harvest</th><th>Plant in</th></tr></thead><tbody>${crops.map(c=>`<tr><th scope="row"><a href="crops/${c.slug}.html">${c.name}</a></th><td data-l="Spacing">${c.spacing}</td><td data-l="Per acre">${n(c.perHa*ACRE)}</td><td data-l="First harvest">${c.wait}</td><td data-l="Plant in">${range(c.months)}</td></tr>`).join('')}</tbody></table></div>`,'tint')}
<section class="band"><div class="in two"><div><h2>All farm products</h2><p class="lead">These ten are our main crops, not our limit. If you need another crop or fresh produce in quantity, send us the details.</p><p class="after"><a class="btn" href="contact.html?service=Supply">Send a request</a></p></div><div><h3>For a quick answer, include</h3>${ul(['The crop, and the variety if you have a preference','The quantity, or the size of your land','Where it is needed','The date you want to plant or receive it'],'tick')}</div></div></section>`+book(r,'Torn between two crops?','Tell us about your land and we will help you decide.'));

crops.forEach((c,i)=>{const e=extra[c.slug],next=[1,2,3,4].map(k=>crops[(i+k)%crops.length]),g=guides.find(x=>x.crop===c.slug),pl=plans.filter(p=>p.qty.some(q=>q[0]===c.slug)||lc(p.name).includes(lc(c.name)));
const photo=c.slug==='plantain'?{photo:'plantain-farm.webp',alt:services[3].alt}:c;
page(`crops/${c.slug}.html`,c.item,`${c.item} from Atezol Agroconsult, Ibadan: spacing, planting season, care and how to choose healthy material.`,r=>`
<section class="chead"><div class="in" style="background:${c.bg}"><div><a class="back" href="../crops.html">All crops</a><h1>${c.item}</h1><p>${c.intro}</p><div class="acts"><a class="btn" href="../contact.html?service=Supply&amp;crop=${encodeURIComponent(c.name)}">Request ${lc(c.name)}</a><a class="btn out" href="../booking.html?topic=Consultation&amp;crop=${encodeURIComponent(c.name)}">Book advice</a></div></div>${svg(c)}</div></section>
<section class="in"><dl class="facts"><div><dt>Common spacing</dt><dd>${c.spacing}</dd></div><div><dt>Plants per acre</dt><dd>About ${n(c.perHa*ACRE)}</dd></div><div><dt>First harvest</dt><dd>${c.wait}</dd></div><div><dt>Plant in</dt><dd>${range(c.months)}</dd></div></dl></section>
<section class="band"><div class="in two"><div><h2>How to plant ${lc(c.name)}</h2><ol class="how">${c.plant.map(x=>`<li>${x}</li>`).join('')}</ol></div><div class="notes"><h3>Where it does well</h3><p>${c.site}</p><h3>Looking after it</h3><p>${c.care}</p><h3>What good material looks like</h3><p>${c.look}</p></div></div></section>
${photo.photo?`<div class="in"><img class="wide" src="../assets/img/${photo.photo}" width="1280" height="963" loading="lazy" alt="${photo.alt}"></div>`:''}
<section class="band${photo.photo?'':' tint'}"><div class="in two"><div><h2>What it gives you</h2>${ul(e.uses,'tick')}</div><div><h2>Mistakes to avoid</h2>${ul(e.avoid,'cross')}</div></div></section>
${sec('When to plant','',`<div class="months">${M.map((m,k)=>`<span${c.months.includes(k+1)?' class="on"':''}>${m}</span>`).join('')}</div><p class="note">Highlighted months are the usual rain-fed window around Ibadan. Rain patterns shift, so confirm with us before you plant.</p>`)}
${sec('How many you need','',`<div class="sizes">${[['One plot','50 × 100 ft',PLOT],['One acre','About 4,047 m²',ACRE],['One hectare','10,000 m²',1]].map(([a,b,k])=>`<div><strong>${n(c.perHa*k)}</strong><h3>${a}</h3><p>${b}</p></div>`).join('')}</div><p class="note">Figures are ${c.unit} at ${c.spacing}, before paths and gaps. Allow about ten per cent more to replace losses.</p>`,'deep')}
${g||pl.length?sec('Keep planning','',`<div class="ggrid">${g?guideCard(g,r):''}${pl.map(p=>planCard(p,r)).join('')}</div>`):''}
${sec('Other crops','',`<div class="crops four">${next.map(x=>card(x,r)).join('')}</div>`,'tint')}`+book(r,`Ready to plant ${lc(c.name)}?`,'Book a consultation and we will go through your land, quantity and timing.',`?topic=Consultation&amp;crop=${encodeURIComponent(c.name)}`),{active:'crops.html'})});

// ---------- plans, guides, tools ----------
page('farm-plans.html','Farm plans','Six practical farm plans for south-west Nigeria, with plant numbers per acre and a five-year harvest timeline.',r=>head('Six farm plans to start from','Each one shows the plants needed for an acre and when harvests usually begin. We adjust the plan to your land.')+`
<section class="band"><div class="in plans">${plans.map(p=>`<article id="${p.slug}"><div class="parts">${p.qty.map(([s])=>`<span class="art" style="background:${by(s).bg}">${svg(by(s))}</span>`).join('')}</div><div><h2>${p.name}</h2><p class="fit">${p.fit}</p><p>${p.text}</p><dl>${p.qty.map(([s,h,u])=>`<div><dt>${by(s).name} ${u} per acre</dt><dd>${n(h*ACRE)}</dd></div>`).join('')}</dl>${p.plus?`<p>${p.plus}</p>`:''}<p><strong>What it needs:</strong> ${p.needs}</p></div><div class="tlw"><h3>Five-year view</h3>${timeline(p)}<a class="btn out" href="booking.html?topic=Farm%20plan&amp;note=${encodeURIComponent(p.name)}">Discuss this plan</a></div></article>`).join('')}<p class="key"><span class="g"></span>Growing <span class="h"></span>Harvest</p><p class="note">Timelines and quantities are general guides, not promises of yield or income. They change with variety, soil, rain and care.</p></div></section>`+book(r,'Want a plan for your own land?','Tell us the size, the location and what you hope to earn or eat from it.','?topic=Farm%20plan'));

page('learn.html','Learn','Planting calculator, planting calendar and practical farming guides for growers around Ibadan and south-west Nigeria.',r=>head('Learn before you dig','Free tools and short guides for people starting or improving a farm.')+`
<section class="band"><div class="in"><div class="tools"><a href="planting-guide.html#calculator"><h2>Plant calculator</h2><p>Enter your land size and find how many suckers, stems or seedlings to order.</p><span class="more">Open calculator ${arrow}</span></a><a href="planting-guide.html#calendar"><h2>Planting calendar</h2><p>See the usual rain-fed planting months for all ten crops, side by side.</p><span class="more">Open calendar ${arrow}</span></a></div></div></section>
${sec('Guides','',`<div class="ggrid">${guides.map(g=>guideCard(g,r)).join('')}</div>`,'tint')}`+book(r,'Have a question about your own farm?','Reading helps, but your soil has its own story. Let us talk about it.'));

guides.forEach((g,i)=>page(`guides/${g.slug}.html`,g.title,g.sum,r=>`
<article><header class="ahead"><div class="in"><div><a class="back" href="../learn.html">All guides</a><h1>${g.title}</h1><p>${g.sum}</p></div><span class="art" style="background:${by(g.crop).bg}">${svg(by(g.crop))}</span></div></header>
<div class="in article"><div class="prose">${g.body.map(([h,...p])=>`<h2>${h}</h2>${p.map(x=>`<p>${x}</p>`).join('')}`).join('')}<p class="note">This is general guidance. Soil, variety and weather differ from farm to farm.</p></div><aside><h2>Quick checklist</h2>${ul(g.list,'tick')}<a class="btn" href="../crops/${g.crop}.html">${by(g.crop).name} crop page</a></aside></div></article>
${sec('Read next','',`<div class="ggrid">${[1,2,3].map(k=>guideCard(guides[(i+k)%guides.length],r)).join('')}</div>`,'tint')}`+book(r),{active:'learn.html',ld:{'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.sum,publisher:{'@type':'Organization',name:'Atezol Agroconsult'}}}));

page('planting-guide.html','Planting calculator and calendar','Planting calendar and plant quantity calculator for ten crops around Ibadan and south-west Nigeria.',r=>head('Calculator and calendar','Work out how many plants you need and when to put them in the ground.')+`
<section class="band" id="calculator"><div class="in"><div class="sh"><h2>Plant calculator</h2><p>The answer assumes one crop at its common spacing, before paths and gaps.</p></div>${calc(r)}</div></section>
<section class="band tint" id="calendar"><div class="in"><div class="sh"><h2>Planting calendar</h2><p>Usual rain-fed planting windows around Ibadan. With irrigation, you have more freedom.</p></div>${calendar(r)}</div></section>
<section class="band"><div class="in side"><div class="sh"><h2>This season</h2></div>${season(r)}</div></section>
${sec('Before the rains','',`<div class="cover"><div><h3>Walk the land when it is wet</h3><p>Note where water stands after heavy rain. Most of the crops we supply will suffer there.</p></div><div><h3>Order material early</h3><p>Seedlings are raised ahead of the season. Leaving it late means taking whatever is left.</p></div><div><h3>Clear and peg first</h3><p>Suckers and stems lose strength while they wait. Have the holes ready before they arrive.</p></div><div><h3>Line up your labour</h3><p>When the rain comes, everyone wants workers in the same week. Agree dates in advance.</p></div></div><p class="after"><a class="more" href="guides/prepare-land-before-rains.html">Read the land preparation guide ${arrow}</a></p>`,'tint')}`+book(r),{active:'learn.html'});

// ---------- about, contact, faq ----------
page('about.html','About us','Atezol Agroconsult is an Ibadan agribusiness led by Seun Ateru, offering consultation, supply, training and planting.',r=>head('Farmers who also advise','Atezol Agroconsult is an agribusiness in Moniya, Ibadan. We grow, we supply and we help other people farm well.')+`
<section class="band"><div class="in side mid"><img class="round" src="assets/img/plantain-farm.webp" width="860" height="1080" alt="${services[3].alt}"><div class="prose"><h2>What our promise means</h2><p>“We farm, you eat” is a simple division of work. Somebody has to choose the right ground, plant on time and look after the crop until it is food. That is our side of it.</p><p>Some people come to us for the food. Others want to farm for themselves, and need sound advice, good planting material or a trained pair of hands. We serve both.</p><p>We work across food staples, fruit and tree crops, because most good farms need more than one. Something quick pays the bills while something slow builds value.</p></div></div></section>
${sec('What guides our work','',`<div class="cover"><div><h3>Land first, crop second</h3><p>A profitable crop on the wrong soil is a loss. We start with what your land can support.</p></div><div><h3>Food now, trees for later</h3><p>Maize, cassava and pawpaw can bring returns while cocoa, cashew and palms are still growing.</p></div><div><h3>Good material or none</h3><p>A weak sucker costs as much to plant and weed as a strong one. It is better to wait for the right one.</p></div><div><h3>Plain answers</h3><p>If the season is wrong or a crop will not suit you, it is better to hear it before you pay.</p></div></div>`,'tint')}
<section class="band"><div class="in ceo"><img src="assets/img/ceo-placeholder.svg" width="840" height="1000" loading="lazy" alt=""><div><h2>Seun Ateru</h2><p class="role">Chief Executive Officer</p><p class="lead">Speak to Seun about your land, your crop or your next order. Call, send a WhatsApp message or arrange to come and see us in Moniya, on the Oyo Express Road.</p><div class="lines"><p><span>WhatsApp</span><a href="${waLink('Hello Seun, I found Atezol Agroconsult online.')}">${waShow}</a></p><p><span>Phone calls</span><a href="tel:${tel}">${telShow}</a></p></div></div></div></section>
${sec('Who we can help','',`<div class="cover"><div><h3>First-time farmers</h3><p>You have interest and perhaps some land. We help you begin at a size you can manage.</p></div><div><h3>Owners living away</h3><p>You need advice and planting support on the ground while you are in another town or country.</p></div><div><h3>Established farms</h3><p>You want better material, new crops or training for your workers.</p></div><div><h3>Groups and buyers</h3><p>Cooperatives, schools, churches, shops and kitchens with learning or supply needs.</p></div></div>`,'deep')}`+book(r));

page('contact.html','Contact us','Contact Atezol Agroconsult by WhatsApp, phone or email, or visit us in Moniya, Oyo Express Road, Ibadan.',r=>head('Let’s talk about your farm','WhatsApp is the easiest way to send photos of your land. You can also call or email.')+`
<section class="band"><div class="in side"><div><h2>Reach us directly</h2><div class="lines"><p><span>WhatsApp</span><a href="${waLink('Hello Atezol Agroconsult.')}">${waShow}</a></p><p><span>Phone calls</span><a href="tel:${tel}">${telShow}</a></p><p><span>Email</span><a class="sm" href="mailto:${mail}">${mail}</a></p><p><span>Address</span>L. Adisa Moniya, Oyo Express Road, Ibadan<br><a class="map" href="${map}">Find Moniya on the map</a></p></div><p class="tipbox">Would you rather choose a day to talk? <a href="booking.html">Book a consultation</a>.</p></div>
<form id="enquiry" class="enq panel"><h2>Send an enquiry</h2>
<label for="f-name">Your name<input id="f-name" name="name" autocomplete="name" required></label>
<div class="pair"><label for="f-service">I need help with<select id="f-service" name="service">${services.map(s=>`<option>${s.name}</option>`).join('')}<option>Something else</option></select></label>
<label for="f-crop">Crop<select id="f-crop" name="crop"><option>Not sure yet</option>${crops.map(c=>`<option>${c.name}</option>`).join('')}<option>Another crop</option></select></label></div>
<div class="pair"><label for="f-size">Quantity or land size<input id="f-size" name="size" placeholder="For example, 2 acres"></label>
<label for="f-place">Farm location<input id="f-place" name="place"></label></div>
<label for="f-msg">Anything else<textarea id="f-msg" name="msg" rows="4"></textarea></label>
<div class="acts"><button class="btn" value="wa">Continue on WhatsApp</button><button class="btn out" value="mail">Send by email</button></div>
<p class="note">This opens WhatsApp or your email app with your message filled in. Nothing is sent until you press send there.</p></form></div></section>`);

page('faq.html','Questions and answers','Answers about booking a consultation, ordering seedlings, prices, visits and planting with Atezol Agroconsult.',r=>head('Questions and answers','The things people usually want to know before they call.')+
faqs.map(([t,q],i)=>`<section class="band${i%2?' tint':''}"><div class="in side"><div class="sh"><h2>${t}</h2></div>${faqList(q)}</div></section>`).join('')+book(r,'Still have a question?','Ask us directly, or choose a day to talk it through.'),{ld:{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.flatMap(f=>f[1]).map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}});

// ---------- booking ----------
const radio=(name,opts)=>`<div class="opts">${opts.map(([v,d],i)=>`<label class="opt"><input type="radio" name="${name}" value="${v}"${i?'':' required'}><span><b>${v}</b>${d}</span></label>`).join('')}</div>`;
page('booking.html','Book a consultation','Choose a topic, a day and how you would like to talk, then send your consultation request to Atezol Agroconsult.',r=>`
<section class="band bk"><div class="in"><div class="bkhead"><h1>Book a consultation</h1><p>Choose what to discuss and when. Your request goes to us on WhatsApp, and we reply to confirm the time.</p></div>
<noscript><p class="tipbox">Booking needs JavaScript. You can also <a href="${waLink('Hello Atezol Agroconsult, I would like to book a consultation.')}">message us on WhatsApp</a> or call ${telShow}.</p></noscript>
<div class="bkgrid"><form id="booking" class="panel" novalidate>
<ol class="prog" id="b-prog"><li>Topic</li><li>Day and time</li><li>Your details</li><li>Review</li></ol>
<fieldset data-step="0"><legend tabindex="-1"><h2>What would you like to discuss?</h2></legend>
${radio('topic',[['Consultation','Choosing a crop, or advice on a farm you already have'],['Farm plan','Working out layout, quantities and timing'],['Supply','Suckers, stems, seedlings or farm produce'],['Training','For yourself, your workers or a group'],['Planting','Having your crop planted for you']])}
<h3>How should we talk?</h3>${radio('mode',[['WhatsApp call','Voice or video'],['Phone call','We call your number'],['Visit us in Moniya','Oyo Express Road, Ibadan'],['Visit to my farm','Timing and cost agreed first']])}</fieldset>
<fieldset data-step="1" hidden><legend tabindex="-1"><h2>Choose a day and time</h2></legend>
<div class="when"><div class="picker"><div class="ph2"><button type="button" id="d-prev" aria-label="Previous month">‹</button><strong id="d-title" aria-live="polite"></strong><button type="button" id="d-next" aria-label="Next month">›</button></div><div class="dow" aria-hidden="true">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>`<span>${d}</span>`).join('')}</div><div class="days" id="d-grid"></div></div>
<div><h3>Time of day</h3>${radio('time',[['Morning','9 am to 12 noon'],['Early afternoon','12 noon to 3 pm'],['Late afternoon','3 pm to 5 pm']])}<p class="note">Times are Nigerian time (WAT).</p></div></div></fieldset>
<fieldset data-step="2" hidden><legend tabindex="-1"><h2>Tell us about you and your farm</h2></legend>
<div class="pair"><label for="b-name">Your name<input id="b-name" name="name" autocomplete="name" required></label><label for="b-phone">Phone or WhatsApp number<input id="b-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label></div>
<div class="pair"><label for="b-place">Farm location<input id="b-place" name="place" placeholder="Town and state" required></label><label for="b-size">Land size (optional)<input id="b-size" name="size" placeholder="For example, 2 acres"></label></div>
<label for="b-crop">Crop<select id="b-crop" name="crop"><option>Not sure yet</option>${crops.map(c=>`<option>${c.name}</option>`).join('')}<option>Another crop</option></select></label>
<label for="b-note">What should we know before we talk? (optional)<textarea id="b-note" name="note" rows="4"></textarea></label></fieldset>
<fieldset data-step="3" hidden><legend tabindex="-1"><h2>Check your request</h2></legend><dl class="review" id="b-review"></dl><p class="note">Pressing the button opens WhatsApp with this request filled in. Press send there to deliver it to us. This website does not store your details.</p></fieldset>
<p class="err" id="b-err" role="alert"></p>
<div class="acts bkact"><button type="button" class="btn out" id="b-back" hidden>Back</button><button class="btn" id="b-next">Continue</button></div></form>
<div class="panel done" id="b-done" hidden><h2 tabindex="-1">One last step: press send in WhatsApp</h2><p>Your request is ready in WhatsApp. It reaches us once you send it, and your time is confirmed when we reply.</p><dl class="review" id="b-final"></dl><div class="acts"><a class="btn" id="b-wa" href="booking.html">Open WhatsApp again</a><a class="btn out" id="b-mail" href="booking.html">Send by email instead</a><button class="btn out" type="button" id="b-edit">Change something</button></div></div>
<aside class="bkside"><div class="sum"><h2>Your request</h2><dl id="b-sum"></dl></div><h3>What happens next</h3><ol><li>You send the request on WhatsApp.</li><li>We check the day and reply to confirm, or suggest another time.</li><li>We talk about your land, goals and next steps.</li></ol><h3>Rather speak now?</h3><p><a href="tel:${tel}">Call ${telShow}</a></p></aside></div></div></section>
${sec('Get more from the conversation','A little preparation makes our advice more useful.',`<div class="cover">${[['Walk your land','Note slopes, wet areas, rocks and trees you want to keep.'],['Take a few photos','The soil, the plants there now, the access road and any water source.'],['Know your size','A rough figure in plots, acres or hectares is enough to start.'],['Be open about budget','It helps us suggest a size and a crop you can look after properly.']].map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`,'tint')}
<section class="band"><div class="in side"><div class="sh"><h2>Booking questions</h2></div>${faqList(faqs[0][1].slice(1).concat([faqs[2][1][2]]))}</div></section>`,{bar:false});

// ---------- utility ----------
page('privacy.html','Privacy','How the Atezol Agroconsult website handles the details you type into its forms.',r=>head('Privacy','A short, plain explanation of what happens to your details.')+`<section class="band"><div class="in prose"><h2>What this website collects</h2><p>The booking and enquiry forms do not send or save your details on this website. They prepare a message on your own device and open WhatsApp or your email app. We receive it only if you press send there.</p><h2>After you contact us</h2><p>Your message, name and number reach us through WhatsApp, email or a phone call. Those services have their own privacy terms.</p><h2>Tracking</h2><p>This website does not use advertising or analytics cookies.</p><h2>Questions</h2><p>Write to <a href="mailto:${mail}">${mail}</a> if you want to ask about the details you have shared with us, or want us to delete them.</p></div></section>`);
page('404.html','Page not found','This page could not be found.',r=>head('Nothing planted here','The page you are looking for has moved or does not exist.','<div class="acts"><a class="btn" href="index.html">Go to the home page</a><a class="btn out" href="crops.html">See our crops</a></div>'),{index:false});

if(SITE){writeFileSync(new URL('sitemap.xml',out),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p=>`<url><loc>${SITE}${p==='index.html'?'':p}</loc></url>`).join('')}</urlset>`);
writeFileSync(new URL('robots.txt',out),`User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`)}
console.log('Built',pages.length+1,'pages');
