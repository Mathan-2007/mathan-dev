const projects = [
  {
    id:'restaurantos', title:'RestaurantOS', scope:'Web & Android', status:'In development', cover:'restaurant', repo:'restaurant',
    brief:'A shared order flow for waiters, kitchen staff and cashiers across restaurant branches.',
    tools:['React','TypeScript','Node.js','Express','MySQL','Prisma','Socket.IO','React Native','Expo'],
    lead:'A waiter adds one more dosa to an order. The kitchen needs to see what changed, while the cashier needs the correct total. I’m building RestaurantOS to keep all three views of that order in sync.',
    contribution:'I worked on the web app, backend and Android waiter app. An admin, manager, waiter, cashier and kitchen worker each see the actions for their role. Branch assignments determine which orders and tasks they see.',
    caption:'Follow a sample order',
    steps:[
      ['Waiter','Table 4 · 2 dosas','The waiter starts an order with a table reference and sends the ticket to the kitchen from the Android app.'],
      ['Kitchen','Table 4 · 1 dosa added','A customer changes the order. A real-time update shows the kitchen the extra item so staff can keep cooking from the same ticket.'],
      ['Cashier','3 dosas × ₹60 = ₹180','The cashier checks the updated bill and records cash or a verified UPI payment. The QR code alone doesn’t mark an order as paid.']
    ],
    progress:'Order entry and kitchen updates are in development alongside billing, task assignments and branch reporting. I’ve tested waiter sign-in and the order list on Android.'
  },
  {
    id:'devleakshield',title:'DevLeakShield',scope:'Developer security',status:'VS Code extension',cover:'shield',
    brief:'A VS Code extension that masks sensitive values before a developer shares a code snippet.',
    tools:['TypeScript','Node.js','VS Code Extension API'],
    lead:'A useful code sample can contain an API key just a few lines below the problem. I built a way to review that selection before it leaves the editor.',
    contribution:'I implemented local checks for sensitive values, a secure copy and paste flow, encrypted storage and checks for changes in Git. The extension lets the developer review what it found inside VS Code.',
    caption:'Inside the copy workflow',
    steps:[
      ['Select','Review the selected lines','A developer highlights a snippet. The extension checks the selection for values that look sensitive.'],
      ['Protect','Copy the masked version','The extension replaces flagged values with references for sharing. It keeps the mapping encrypted on the developer’s machine.'],
      ['Return','Restore in the editor','The developer can restore the original values inside VS Code when the local mapping is available.']
    ],
    progress:'Pattern matching can miss unusual formats or flag harmless text. I treat these checks as a prompt for manual review before sharing.'
  },
  {
    id:'obito',title:'OBITO AI',scope:'Local AI',status:'Working prototype',cover:'assistant',
    brief:'A voice assistant that finds files, opens apps and controls the desktop on Linux.',
    tools:['Python','Linux','Ollama','Speech recognition'],
    lead:'I wanted to start a task on my laptop without taking my hands off what I was doing. OBITO listens for a wake phrase and turns a spoken request into a desktop action.',
    contribution:'I built a Python prototype with voice and typed input. It uses a local model through Ollama, with desktop controls for opening applications, finding files and moving the cursor.',
    caption:'A sample voice command',
    steps:[
      ['Listen','“Hey Obito, open the browser.”','A wake phrase starts speech recognition. A typed command can enter the same workflow.'],
      ['Interpret','Find the requested action','The assistant interprets the request locally and identifies which application to launch.'],
      ['Act','Open the browser','The desktop handler runs the launch action. The same pattern also handles a file search or a cursor movement.']
    ],
    progress:'The prototype runs locally. My next priorities are more reliable wake-word recognition and reducing the wait for the first command.'
  },
  {
    id:'resume-analysis',title:'AI Resume Analyzer',scope:'Full-stack & NLP',status:'Team of four',cover:'resume',
    brief:'A résumé analysis tool that compares candidate skills with the language of a job description.',
    tools:['React','MongoDB','Natural language processing'],
    lead:'A student can know a skill and still leave it out of a résumé. We built an application to show where the document matches a job description and where it might need a second look.',
    contribution:'I worked as a full-stack developer on a four-person team. My work connected the résumé submission and results screens to the analysis workflow, which extracts information and compares relevant keywords.',
    caption:'An example comparison',
    steps:[
      ['Résumé','React · Java · MySQL','The application extracts text and identifies skills in a sample résumé.'],
      ['Job listing','React · Java · REST APIs','The role calls for two skills already in the sample and one that the document doesn’t mention.'],
      ['Feedback','Review the API experience','The student can decide whether they have API experience to describe and add a concrete project example if it applies.']
    ],
    progress:'The compatibility estimate is based on keyword relevance. Individual employers use different screening criteria, so the score can’t predict an interview.'
  },
  {
    id:'erp-lite',title:'ERP Lite',scope:'Inventory & billing',status:'In development',
    brief:'Sales, purchases and stock tracking with batch expiry dates.',
    tools:['Full-stack development','Relational databases','Inventory management'],
    lead:'Two cartons of the same product can expire weeks apart. A single stock count hides which units should be sold first.',
    contribution:'I’m working on customer, supplier and product records alongside sales and purchase workflows. Inventory is tracked by batch so the system can account for expiry dates and show stock movements.',
    caption:'How batches affect a sale',
    steps:[
      ['Receive','Record each batch','A purchase adds quantity to a product batch with its own expiry date.'],
      ['Sell','Use the earliest valid batch','The sales flow gives priority to available, unexpired stock with the earliest expiry date.'],
      ['Review','Trace the change','Stock movement history connects the change in quantity to the transaction that caused it.']
    ],
    progress:'Core inventory workflows are in development. Returns, stock adjustments and accounting reports are planned.'
  },
  {
    id:'neurocore',title:'NeuroCore',scope:'Linux systems',status:'Early research',
    brief:'Exploring whether Linux telemetry can predict resource pressure.',
    tools:['Python','Linux','/proc','PSI','cgroups v2'],
    lead:'Can a system see a slowdown coming? I’m exploring what Linux can tell us about CPU, memory and I/O pressure before an application starts to feel slow.',
    contribution:'I checked which system metrics are available on my Linux installation and designed a read-only first collector. The goal is to measure workload changes without modifying how the machine allocates resources.',
    caption:'Research plan',
    steps:[
      ['Inspect','Check available metrics','I confirmed that /proc/stat, /proc/meminfo, pressure stall information and cgroups v2 are available.'],
      ['Collect','Record a time series','The planned Python collector will sample counters and pressure signals at regular intervals.'],
      ['Evaluate','Compare predictions to a baseline','I plan to test whether a model can flag upcoming pressure more reliably than a simple baseline.']
    ],
    progress:'Environment discovery is complete. Collection and prediction are research milestones, and I haven’t measured model accuracy yet.'
  }
];

const fs=require('node:fs'),path=require('node:path');
const email="mathan007.2007@gmail.com",mobile="+91 63807 36070",gh="https://github.com/Mathan-2007",linked="https://www.linkedin.com/in/mathans007/",leet="https://leetcode.com/u/mathan2007/",pdf="assets/Mathan-S-Resume.pdf";
const links=[['Email','mailto:'+email,email],['LinkedIn',linked,'linkedin.com/in/mathans007'],['GitHub',gh,'github.com/Mathan-2007'],['LeetCode',leet,'leetcode.com/u/mathan2007'],['Phone','tel:+916380736070',mobile]];
const anchor=(url,name,c='')=>'<a href="'+url+'" class="'+c+'"'+(url.startsWith('http')?' target="_blank" rel="noopener noreferrer"':'')+'>'+name+'</a>';
const social=links.slice(1,4).map(([n,u])=>anchor(u,n)).join(' ');
const skills=[['Programming','C, C++, Java, Python, JavaScript and TypeScript'],['Frontend & mobile','HTML, CSS, React, Vite, Tailwind CSS, React Native and Expo'],['Backend & data','Node.js, Express.js, REST APIs, Socket.IO, Prisma, MySQL and MongoDB'],['Developer tools','Git, GitHub, VS Code, Ollama and Linux'],['Security practice','Kali Linux, Burp Suite, Nmap and Wireshark'],['Fundamentals','Data structures and algorithms, OOP, DBMS, operating systems, computer networks and authentication']];
const education=[['2024–2028','B.E. Computer Science and Engineering','Bannari Amman Institute of Technology','CGPA 7.63/10 through semester 4'],['2023–2024','Class XII','Government Higher Secondary School, Ayyankalipalayam','84.17%'],['Class X','Secondary school','Government High School, Pichampalayam','81.2%']];
const practice=[['300+ problems on LeetCode','I practice in Java, including arrays, strings, linked lists, stacks, queues, trees and graphs. Recent topics include monotonic stacks, graph cycles and edge scores.',leet],['OverTheWire Bandit · Level 11','I’ve reached Level 11 while working with Linux files, permissions and command-line tools.','https://overthewire.org/wargames/bandit/'],['PortSwigger Web Security Academy','I’ve practiced SQL injection (including UNION-based queries) and DOM-based cross-site scripting in intentionally vulnerable web security labs.','https://portswigger.net/web-security']];
const team='I lead development at NexaWebWorks, where I build websites, web apps and AI features. Our team also handles planning, testing, documentation and client communication.';
const titles=['Multi-branch restaurant management','A safer clipboard for Visual Studio Code','A voice assistant for Linux','Résumé analysis and job matching','Batch-aware inventory management','Predicting Linux resource pressure'];
const evidence=[
 [['Staff roles','5','Admin, manager, cashier, waiter and kitchen staff'],['Interfaces','2','Web and Android, with an Expo app for waiters'],['Kitchen updates','Real time','Order changes travel over Socket.IO']],
 [['Development environment','VS Code','Checks happen inside the code editor'],['Storage','Local','Encrypted storage for sensitive mappings'],['Security checks','Git','Checks for changes in Git']],
 [['Voice trigger','Hey Obito','Wake phrase for a spoken request'],['Inputs','2','Voice and typed commands'],['Model runtime','Ollama','Local inference on Linux']],
 [['Team size','4','My role was full-stack development'],['Frontend','React','Résumé upload and feedback'],['Analysis','NLP','Keyword relevance to the job description']],
 [['Stock unit','Batch','The same product can have several expiry dates'],['Allocation','FEFO','First expiry, first out among unexpired batches'],['Reports','History','Stock movements linked to transactions']],
 [['Telemetry','/proc','CPU and memory counters'],['Pressure','PSI','CPU, memory and I/O stalls'],['Control groups','v2','Available on the test machine']]
];
projects.forEach((p,i)=>{p.i=i;p.subtitle=titles[i];p.stats=evidence[i];p.role=['Full Stack Developer','Extension Developer','Python Developer','Full Stack Developer','Full Stack Developer','Student Researcher'][i]});
const repo=p=>p.repo?anchor(gh+'/'+p.repo,'View on GitHub') :anchor('mailto:'+email+'?subject='+encodeURIComponent('About '+p.title),'Ask me about this project');
function save(slug,title,body,style,script){
 const dir=path.resolve('dist',slug);fs.mkdirSync(dir,{recursive:true});
 const base=slug?'../'.repeat(slug.split('/').length):'./';
 const seo='Mathan S, full-stack developer and computer science student in Tamil Nadu, India. Projects in cybersecurity, software development and AI.';
 const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="${base}">
<title>${title} | Mathan S</title><meta name="description" content="${seo}"><meta property="og:title" content="${title} | Mathan S"><meta property="og:description" content="${seo}">
<link rel="icon" href="assets/mark.svg" type="image/svg+xml"><link rel="preload" href="assets/type/${style==='night'?'bric':'geist'}.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${style}.css"><script defer src="${script}.js"></script><script defer src="robot.js"></script></head>
<body>${body}</body></html>`;
 fs.writeFileSync(path.join(dir,'index.html'),html)
}
function product(p){
const i=p.i;
const nav=['Overview','Workspace','Assistant','My profile','Dashboard','System','Server'][i],metric=['Today’s orders','Workspace check','Hey Obito','Résumé overview','Stock by batch','CPU pressure','Default host'][i];
const vals=[['28','12','16'],['12','3','9'],['Voice','Text','Local'],['6','4','2'],['128','19','7'],['12%','4 GB','0.7'],['2','200','443']][i];
const labels=[['Total orders','In progress','Completed'],['Files reviewed','Check again','Clear'],['Speak','Type','Run'],['Skills','Matches','Review'],['Products','Batches','Expiring'],['CPU','Memory','I/O'],['Sites','Status','HTTPS']][i];
let lines=['Table 04 · 3 dosas','Screen selections','Open my browser','React experience','Coffee beans · A1','CPU usage','First site'][i];
let accent=['#2a73d1','#09ac8d','#8462ec','#7456d6','#e37d42','#3286d4','#417760'][i];
return `<svg role="img" aria-label="Illustrative ${p.title} interface" viewBox="0 0 760 456" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif">
<rect width="760" height="456" rx="8" fill="#f4f5fa"/><rect width="150" height="456" fill="#fff"/><path d="M150 0v456" stroke="#dedfeb"/><rect width="26" height="26" rx="7" fill="${accent}" x="14" y="21"/><text x="27" y="40" font-size="18" fill="white" font-weight="bold" text-anchor="middle">${p.title[0]}</text><text x="47" y="39" font-size="13" font-weight="bold" fill="#1c2741">${p.title}</text>
${[nav,...p.steps.map(s=>s[0]),'Activity','Settings'].map((w,j)=>`<g transform="translate(10 ${78+42*j})">${j===0?'<rect width="130" height="34" rx="6" fill="'+accent+'"/>':''}<circle cx="15" cy="17" r="5" stroke="${j?'#789':'white'}" fill="none"/><text x="30" y="22" font-size="13" fill="${j?'#586174':'white'}">${w}</text></g>`).join('')}
<text x="175" y="49" font-weight="bold" font-size="24" fill="#182036">${metric}</text><rect x="644" y="23" width="84" height="30" fill="${accent}" rx="7"/><text x="686" y="43" fill="white" text-anchor="middle" font-size="13">${p.steps[0][0]}</text>
${vals.map((v,j)=>`<g transform="translate(${175+188*j},80)"><rect width="176" height="96" rx="10" fill="white"/><rect width="176" height="96" rx="10" fill="${accent}" opacity=".07"/><text x="14" y="30" font-size="14" fill="#414969">${labels[j]}</text><text x="14" y="74" font-weight="bold" font-size="30" fill="${accent}">${v}</text></g>`).join('')}
<rect x="175" y="195" width="345" height="231" rx="9" fill="#fff"/><text x="194" y="228" font-size="16" font-weight="bold" fill="#242a38">${lines}</text>
${Array.from({length:16},(_,j)=>{const n=22+(j*77+(i+3)*j*j+37)%126;return '<rect x="'+(193+j*19.5)+'" y="'+(392-n)+'" rx="4" width="12" height="'+n+'" fill="'+accent+'" opacity="'+(j%3==0?.45:.9)+'"/>'}).join('')}
<rect x="536" y="195" width="191" height="231" rx="9" fill="white"/><text x="554" y="228" font-size="16" fill="#242a38" font-weight="bold">Activity</text>
<circle cx="632" cy="325" r="58" stroke="#eef1f8" stroke-width="25" fill="none"/><circle cx="632" cy="325" r="58" fill="none" stroke="${accent}" stroke-width="25" stroke-dasharray="207 365"/><circle cx="632" cy="325" r="58" fill="none" stroke="#ffaf51" stroke-width="25" stroke-dasharray="75 365" stroke-dashoffset="-211"/></svg>`
}

const mark=`<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="a" x1="0.17" y1="0" x2="0.85" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#b6deff"/><stop offset=".68" stop-color="#aebdff"/><stop offset="1" stop-color="#d8c5ff"/></linearGradient></defs>
<g fill="none" stroke="url(#a)" stroke-width="16"><circle cx="150" cy="150" r="138"/><circle cx="150" cy="150" r="111" stroke-dasharray="329 20" stroke-dashoffset="-10"/></g>
<g fill="url(#a)"><path d="M74 211V106l18-19 58 58 58-58 18 19v105l-20 14v-92l-44 44v73h-24v-73l-44-44v92Z"/><path d="m79 67 15-13 56 55 56-55 15 13-71 70Z"/><path d="M123 71h54l-27 26ZM33 150l7-7 7 7-7 7zm220 0 7-7 7 7-7 7Z"/></g></svg>`;
fs.writeFileSync('dist/assets/mark.svg',mark);
const brand=anchor('./','<img src="assets/mark.svg" width="32" height="32" alt=""><span>Mathan S</span>','brand');
const routes=[['projects','Work'],['blog','Writing'],['about','About'],['resume','Resume'],['contact','Contact']];
const pages=routes.map(([u,n])=>anchor(u+'/',n)).join('');
const music='<button type="button" class="music" aria-label="Play ambient music" title="Play music" aria-pressed="false"><i></i><i></i><i></i><i></i><span class="sr">Music</span></button>';
const header=`<a class="skip" href="#main">Skip to content</a><header class="site"><div class="wrap">${brand}<nav id="pages">${pages}</nav><div class="tools">${music}${anchor('contact/','Get in touch','pill')}<button id="menu" class="pill" aria-expanded="false" aria-controls="pages">Menu</button></div></div></header>`;
const bot=`<div class="bot" role="button" tabindex="0" aria-label="OBITO robot companion. Click to jump, drag to move." data-pose="fly" data-facing="-1"><span class="bot-bubble" aria-hidden="true" hidden></span><span class="bot-shadow" aria-hidden="true"></span><svg class="bot-svg" viewBox="0 -2 24 30" width="48" height="60" shape-rendering="crispEdges" aria-hidden="true"><defs><clipPath id="bot-screen"><rect x="6" y="5.5" width="12" height="7"/><rect x="5" y="6.5" width="14" height="5"/></clipPath></defs><g class="bot-figure"><g class="bot-flame" fill="#f3c27a"><rect x="9" y="23.5" width="2" height="2"/><rect x="13" y="23.5" width="2" height="2"/><rect x="9.5" y="25.5" width="1" height="1.5" fill="#ff8f5a"/><rect x="13.5" y="25.5" width="1" height="1.5" fill="#ff8f5a"/></g><rect x="11.5" y="1.5" width="1" height="2" fill="#bcd9f2"/><g class="bot-tip" fill="#7ff3e8"><rect x="10.5" y="-.5" width="3" height="2"/><rect x="11" y="-1" width="2" height="3"/><rect x="11" y="-.5" width="1" height="1" fill="#fff"/></g><g fill="#6fc6ff"><rect x="1.5" y="7" width="1.5" height="3.5"/><rect x="21" y="7" width="1.5" height="3.5"/></g><g fill="#eaf6ff"><rect x="4" y="3.5" width="16" height="11"/><rect x="3" y="4.5" width="18" height="9"/><rect x="8" y="15" width="8" height="5.5"/><rect x="7" y="15.5" width="10" height="4.5"/></g><g fill="#bcd9f2"><rect x="4" y="13.5" width="16" height="1"/><rect x="7" y="19" width="10" height="1"/></g><g fill="#d3e8f8"><rect x="20" y="5" width="1" height="8"/><rect x="16" y="16" width="1" height="3"/></g><rect x="6" y="4.5" width="3" height="1" fill="#fff"/><g fill="#0b1527"><rect x="6" y="5.5" width="12" height="7"/><rect x="5" y="6.5" width="14" height="5"/></g><g clip-path="url(#bot-screen)"><g class="bot-eyes"><g class="bot-eye"><rect x="7" y="6.5" width="4" height="4.5" fill="#7ff3e8" opacity=".22"/><rect x="7.5" y="7" width="3" height="3.5" fill="#7ff3e8"/><rect x="7.5" y="7" width="1" height="1" fill="#fff"/></g><g class="bot-eye"><rect x="13" y="6.5" width="4" height="4.5" fill="#7ff3e8" opacity=".22"/><rect x="13.5" y="7" width="3" height="3.5" fill="#7ff3e8"/><rect x="13.5" y="7" width="1" height="1" fill="#fff"/></g></g></g><g fill="#ff8fab" class="bot-blush"><rect x="5.5" y="10.5" width="1.5" height="1"/><rect x="17" y="10.5" width="1.5" height="1"/></g><rect class="bot-mouth" x="11" y="11" width="2" height="1" fill="#7ff3e8"/><g class="bot-core" fill="#ff8fab"><rect x="10.5" y="16" width="1" height="1"/><rect x="12.5" y="16" width="1" height="1"/><rect x="10.5" y="17" width="3" height="1"/><rect x="11.5" y="18" width="1" height="1"/></g><g class="bot-arm-l"><rect x="5" y="15.5" width="2" height="3" fill="#eaf6ff"/><rect x="5" y="18.5" width="2" height="1" fill="#6fc6ff"/></g><g class="bot-arm-r"><rect x="17" y="15.5" width="2" height="3" fill="#eaf6ff"/><rect x="17" y="18.5" width="2" height="1" fill="#6fc6ff"/></g><g class="bot-leg-l"><rect x="9" y="20.5" width="2" height="1.5" fill="#bcd9f2"/><rect x="8.5" y="22" width="3" height="1.5" fill="#6fc6ff"/></g><g class="bot-leg-r"><rect x="13" y="20.5" width="2" height="1.5" fill="#bcd9f2"/><rect x="12.5" y="22" width="3" height="1.5" fill="#6fc6ff"/></g></g></svg></div>`;
const footer=`<footer><div class="wrap"><div class="footgrid"><div>${brand}<p>Full Stack Developer in Tamil Nadu, India. I build web and mobile apps and explore how to make software safer.</p>${anchor('mailto:'+email,email,'underline')}</div><div><small>Pages</small>${pages}</div><div><small>Elsewhere</small>${social}${anchor('tel:+916380736070',mobile)}</div></div>
<section class="vitals"><div class="spread"><h3>This page on your device</h3><small>Measured by your browser. The readings stay on your device.</small></div><dl>${['Largest paint (LCP)','Slowest interaction','Layout shift (CLS)','First paint (FCP)','First byte (TTFB)'].map((k,i)=>'<div><dt>'+k+'</dt><dd id="v'+i+'">'+(i===1?'click to measure':'—')+'</dd></div>').join('')}</dl><details><summary>What this page loaded</summary><p id="count"></p><ol id="files"></ol></details></section>
<div class="footline"><span>© 2026 Mathan S</span>${['Motion','Sound','Music','Robot'].map(n=>n==='Music'?music:'<button class="switch" role="switch" aria-checked="true" id="'+n.toLowerCase()+'">'+n+'<i></i></button>').join('')}<a href="#main" class="top">Back to top</a></div></div></footer>${bot}<div id="status" role="status"></div>`;
function dark(slug,title,sections){let body=header+'<main id="main">'+sections+'</main>'+footer;body=body.replaceAll('href="#main"','href="'+(slug?slug+'/':'./')+'#main"');save(slug,title,body,'night','actions')}
const ticks=Array.from({length:40},(_,i)=>`<path transform="rotate(${i*9} 200 200)" d="M200 14v${i%5?9:15}" stroke="#f8fbff" stroke-width="${i%5?1:1.4}" opacity="${i%5?.2:.76}"/>`).join('');
const dial=`<div class="instrument">
<div class="watch"><svg viewBox="-40 -40 480 480" class="scale" aria-hidden="true"><circle cx="200" cy="200" r="168" stroke="#fff" opacity=".06" fill="none"/>${ticks}
<g font-family="Mono,monospace" text-anchor="middle" font-size="12" fill="#95a8c3"><text x="200" y="48">0</text><text x="358" y="204">8</text><text x="200" y="362">16</text><text x="42" y="204">24</text></g>
<g fill="none" stroke-width="3" transform="rotate(-90 200 200)"><circle cx="200" cy="200" r="196" stroke="#f3c27a" opacity=".15"/><circle class="clockline" cx="200" cy="200" r="196" pathLength="100" stroke="#f3c27a" stroke-dasharray="96.03 100"/><circle cx="200" cy="200" r="196" pathLength="100" stroke="#78c6ff" stroke-linecap="round" stroke-width="6" stroke-dasharray="1.063 100" class="brilliant"/><circle id="reading" cx="200" cy="200" r="189" pathLength="100" stroke="#63ecdb" stroke-dasharray="0 100" stroke-width="2.4"/></g>
<g class="orb"><circle cx="200" cy="4" r="3.7" fill="#fff"/></g>
<g text-anchor="middle" font-size="16" font-family="Mono,monospace"><text x="61" y="13" fill="#f3c27a">30.73 s</text><text x="324" y="-4" fill="#78c6ff">0.34 s</text></g><g text-anchor="middle" font-size="11" fill="#98abc7"><text x="61" y="30">open app</text><text x="324" y="13">cursor</text></g>
</svg><button type="button" id="replay-mark" aria-label="Replay the two OBITO command timings"><img src="assets/mark.svg" alt="Mathan's M monogram"></button></div>
<div class="legend"><span class="amber">Open app <b>30.73 s</b></span><span class="blue">Cursor <b>0.34 s</b></span><span class="green">This page, your device <b id="speed">—</b></span></div><p class="hint" id="hint">Press the mark to time it again.</p></div>`;
const intro=`<section class="hero"><div class="orbits"></div><div class="wrap hero-grid"><div class="intro"><p class="badge"><i></i>Full Stack Developer in Tamil Nadu, India</p><div class="name-row"><h1>Mathan S</h1><span class="name-perch" data-perch aria-hidden="true"></span></div><p class="tagline">I build apps with<br>security in mind.</p><p class="big">I’m a computer science student at Bannari Amman Institute of Technology. I build web apps, developer tools and a local voice assistant called OBITO. The dial shows how long two of its commands took on my laptop.</p>
<div class="buttons">${anchor('./#proof','Watch the two commands <span aria-hidden="true">↓</span>','pill white')}${anchor('./#work','See the work','underline')}</div></div>${dial}</div></section>`;
const preview=(kind)=>`<div class="phone ${kind}"><div class="glass"><div class="phonebar">9:41 <span>▴ ◔ ▰</span></div><div class="appname">OBITO &nbsp; / &nbsp; Local assistant</div><div class="pad"><div class="dotlogo">O</div><strong>${kind==='launch'?'Open browser':'Move cursor'}</strong><small class="phase">Listening</small><div class="skeleton"><i></i><i></i><i></i><i></i></div><div class="response">${kind==='launch'?'<div class="browserline">New tab</div><div class="searchbar">Search the web</div>':'<div class="cross"></div><div class="pointer">➤</div>'}</div></div></div></div>`;
function proofSide(kind,name){return `<div class="side ${kind==='launch'?'amber':'blue'}"><span>${name}</span><div class="timer"><output>0.00</output> <small>s</small></div>${preview(kind)}<div class="feedback">Waiting to start</div></div>`}
const proof=`<section id="proof" class="block wrap"><div class="sectionhead proofhead"><h2>One assistant. Two tasks.<br><em>Two different wait times.</em></h2><p class="big">OBITO running locally on my laptop. Replay each command at 5× speed using timings from my prototype.</p></div>
<div class="panel comparison"><div class="facts">System <b>Linux</b> <span>Model <b>Local</b></span><span>Input <b>Voice</b></span><span>Replay <b>5× speed</b></span></div>
<div class="compare-grid">${proofSide('launch','Open app')}<div class="middle"><small>Time to move the cursor</small><div class="metric">0.34 <small>s</small></div><p>OBITO AI</p><strong>What happened</strong><dl><div><dt>App</dt><dd>Initial application launch</dd></div><div><dt>Cursor</dt><dd>Move the pointer on screen</dd></div><div><dt>Runtime</dt><dd>Python and Ollama</dd></div></dl>${anchor('projects/obito/','How it works','arrow')}</div>${proofSide('cursor','Move cursor')}</div>
<div class="player"><div><button type="button" class="pill white" id="play">Play</button> <button type="button" id="replay" class="pill">Replay</button><p class="elapsed"><output>0.00</output> s of 30.73 s</p></div><div class="scrub"><div>Open app <div class="track"><i></i></div></div><div>Cursor <div class="track"><i></i></div></div><input type="range" min="0" max="30.73" step=".01" value="0" aria-label="Replay position"><aside class="ruler" aria-hidden="true"><span>0 s</span><span>10 s</span><span>20 s</span><span>30 s</span></aside></div></div>
</div><p class="caption">Illustrated replay of separate desktop actions. Each time comes from a single run.</p></section>`;


function mapGraphic(p){
const boxes=[['Web dashboard','React, TypeScript'],['Waiter app','Expo, Android'],['API server','Express, Prisma'],['MySQL','Branch records'],['Socket.IO','Order events'],['Kitchen','Live tickets'],['Cashier','Cash and UPI'],['Shared access rules','Staff roles and branch assignments']];
const coords=[[14,57,155],[14,149,155],[238,93,150],[426,53,158],[426,124,158],[426,195,158],[426,285,158],[52,294,348]];
return `<svg viewBox="0 0 600 360" role="img" aria-label="RestaurantOS architecture" class="map"><text x="15" y="27">How it fits together</text><text x="582" y="27" text-anchor="end" class="s">RestaurantOS</text><path d="M160 82h39v33h51 M160 174h90M384 114h23V78h19 M384 143h43 M384 174h24v136h18M506 170v25M88 188v110M298 177v120" stroke="#8093aa" fill="none"/>${coords.map(([x,y,w],i)=>`<g transform="translate(${x},${y})"><rect width="${w}" height="${i===2?99:50}" rx="10" fill="${i===5||i===7?'#132e40':'#10192c'}" stroke="${i===5?'#57dcce':i===7?'#75c3ff':'#526073'}"/><text x="13" y="${i===2?46:22}">${boxes[i][0]}</text><text class="s" x="13" y="${i===2?65:38}">${boxes[i][1]}</text></g>`).join('')}</svg>`
}
function art(p){return '<div class="panel visual">'+(p.i===0?mapGraphic(p):p.i===2?voice():p.i===1?editor():'<div class="display">'+product(p)+'</div>')+'</div>'}
function voice(){return `<div class="voice"><div class="spread"><strong>From speech to action</strong><small>OBITO AI</small></div><div class="audio">${Array.from({length:74},(_,i)=>'<i style="height:'+(4+Math.abs(Math.sin(i/7.75))*(34+60*Math.abs(Math.sin(i*1.44))))+'%;animation-delay:-'+(i*.07)+'s"></i>').join('')}</div><code>Voice &nbsp; · &nbsp; Text &nbsp; · &nbsp; Action</code><small>Local inference on Linux</small></div>`}
function editor(){return `<div class="editor"><div><i></i><i></i><i></i> &nbsp; DevLeakShield &nbsp; / &nbsp; VS Code</div><pre><span>01</span> &nbsp; <em>const</em> settings = {<br><span>02</span> &nbsp; &nbsp; &nbsp;project: <b>“dashboard”</b>,<br><span>03</span> &nbsp; &nbsp; &nbsp;apiKey: <b>“[masked]”</b><br><span>04</span> &nbsp; }</pre><div class="safe">✓ &nbsp; Protected copy &nbsp; · &nbsp; 1 value masked</div></div>`}
const tags=p=>'<ul class="tags">'+p.tools.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
const stat=p=>'<dl class="stats">'+p.stats.map(([k,v,d])=>'<div><dt>'+k+'<small>'+d+'</small></dt><dd>'+v+'</dd></div>').join('')+'</dl>';
const article=p=>`<article class="showcase">${art(p)}<div><small>Illustrative visual · ${p.role} · ${p.status}</small><h3>${anchor('projects/'+p.id+'/',p.title)}</h3><p class="big">${p.subtitle}</p><p>${p.brief}</p>${stat(p)}${tags(p)}<div class="buttons">${anchor('projects/'+p.id+'/','Read the case study','pill')}${p.repo?repo(p):''}</div></div></article>`;
const more=(start=3)=>'<h3 class="sub">More work</h3>'+projects.slice(start).map(p=>`<a class="row" href="projects/${p.id}/"><strong>${p.title}</strong><span>${p.brief}<small>${p.tools.slice(0,4).join(', ')}</small></span><small>${p.status}</small></a>`).join('');
const work=`<section id="work" class="block wrap"><div class="sectionhead"><h2>Selected work</h2><p class="big">A restaurant platform, a VS Code extension and a voice assistant. Here’s how each one works and what I built.</p></div>${projects.slice(0,3).map(article).join('')}${more()}${anchor('projects/','All 6 projects','pill end')}</section>`;
const why=`<section class="wrap block"><div class="sectionhead"><h2>The details I keep<br>coming back to.</h2><p class="big">I follow the path from a user’s action to the code that makes it happen.</p></div><div class="features"><div>${[['One order across three screens','The waiter, the chef and the cashier all need different information from one order. I’m working on keeping those views in sync when a customer changes their mind.'],['What leaves the editor','A developer sharing a code snippet may have a key in the next line. I built DevLeakShield to help review the selection before it reaches the clipboard.'],['Voice on my own machine','I wanted to open an app or find a file while keeping my hands free. OBITO runs on my Linux laptop and accepts both spoken and typed commands.']].map(([t,d],i)=>`<div class="feature"><h3>${t}</h3><p class="big">${d}</p>${anchor('projects/'+projects[i].id+'/','Explore '+projects[i].title,'arrow')}</div>`).join('')}</div><div class="pinned">${projects.slice(0,3).map(art).join('')}</div></div>${anchor('about/','More about me','pill end')}</section>`;
const experience=`<section class="wrap block experience"><div class="sectionhead"><h2>Experience</h2><p class="big">I’m studying computer science in Tamil Nadu while leading development at NexaWebWorks.</p></div>
<div class="timeline"><span>Class X</span><span>2024</span><span>Now</span><span>2028</span></div>
<article><div><small>Current</small><h3>Development Lead</h3><p class="big">NexaWebWorks</p></div><div><p>${team}</p><ul><li>Responsive landing pages and portfolio websites.</li><li>Web applications, backend APIs and mobile workflows.</li><li>AI-assisted features and local prototypes.</li></ul>${anchor('contact/','Discuss a project','arrow')}</div></article>
<small>Education</small>${education.map(([t,n,d,s])=>'<div class="row"><small>'+t+'</small><span><strong>'+n+'</strong><br>'+d+'</span><small>'+s+'</small></div>').join('')}</section>`;
const essays=[
 ['order-changes','Engineering','What happens when Table 4 adds a dosa?','An order edit looks small on the waiter’s phone. In the kitchen and at the till, the same change means two different things.',[
 ['The waiter edits an order','Imagine two dosas are already on the griddle. A customer asks for a third. The waiter needs to add an item to the existing order, and the kitchen needs to know exactly how much more to prepare. Sending a fresh ticket for three can turn that simple edit into five dosas.'],
 ['The kitchen reads the change','In RestaurantOS, I treat an edit as a distinct event. A separate sound draws attention to the change. A good kitchen view shows both the new quantity and the difference, so a chef can see that only one more dosa is needed.'],
 ['The cashier checks the total','At the till, the difference matters less than the final count. The bill should show three dosas. That distinction is why I start by sketching each person’s view of a change before designing the screen.']
 ]],
 ['voice-timing','Local AI','Two timers for a voice assistant','A slow first launch and a quick cursor movement taught me to measure one action at a time.',[
 ['What I observed','During one OBITO test, an initial app launch took 30.73 seconds. A cursor command took 0.34 seconds. The second number looks impressive until you notice that the two commands do different work.'],
 ['The comparison I want next','I would repeat the same launch after a cold start and again after the model has warmed up. I’d record when speech recognition finished, when OBITO chose an action and when the application was ready.'],
 ['Why the boundary matters','A program can acknowledge a request before a window is usable. For a voice interface I care about both moments. A quick acknowledgement tells me the assistant heard me, while the second timer tells me how long I actually waited.']
 ]],
 ['daily-temperatures','Algorithms','Why I store indices in a stack','Remembering positions makes the distance to a warmer day a subtraction.',[
 ['The question','For temperatures of 73, 71, 71 and 75 degrees, how many days does it take to reach a warmer day? The answers are 3, 2, 1 and 0. Notice how the two equal temperatures have different answers.'],
 ['What goes on the stack','I keep the indices of days still waiting for a warmer temperature. Each time I read a new temperature, I remove every colder day from the top. The answer for a removed day is today’s index minus that day’s index.'],
 ['The cost','Every day goes onto the stack once and leaves at most once. That makes the total work linear, even though the inner loop can remove several days at a time. In a decreasing sequence all the indices stay on the stack, so the extra space is linear too.']
 ]]
];
const posts=`<article class="showcase essay">${art(projects[0])}<div><small>Engineering &nbsp; · &nbsp; 2 min read</small><h3>${anchor('blog/order-changes/',essays[0][2])}</h3><p>${essays[0][3]}</p>${anchor('blog/order-changes/','Read the essay','pill end')}</div></article>${essays.slice(1).map(([slug,k,title,d])=>'<a class="row" href="blog/'+slug+'/"><small>'+k+'</small><span><strong>'+title+'</strong><small>'+d+'</small></span><small>1 min read</small></a>').join('')}`;
const contactData=`<dl class="details"><div><dt>Open to</dt><dd>Internships and freelance work</dd></div><div><dt>Phone</dt><dd>${anchor('tel:+916380736070',mobile)}</dd></div><div><dt>Based in</dt><dd>Tamil Nadu, India (IST)</dd></div><div><dt>Elsewhere</dt><dd>${social}</dd></div></dl>`;
const mail=`<div class="buttons mail">${anchor('mailto:'+email,email,'underline')}<button type="button" class="pill copy">Copy email</button></div>`;
const pitch='I’m open to web and mobile projects, AI prototypes and internships in software development or cybersecurity.';
const callout=`<section class="wrap ending"><div class="panel invite"><div><h2>Have a project in mind? Let’s talk.</h2><p>${pitch}</p>${mail}${anchor('contact/','Or send a message','arrow')}</div>${contactData}</div></section>`;
const top=(title,desc)=>'<div class="wrap lead"><h1>'+title+'</h1><p class="big">'+desc+'</p></div>';
const practiceHTML=practice.map(([k,v,url])=>'<div class="row"><strong>'+anchor(url,k,'arrow')+'</strong><span>'+v+'</span></div>').join('');
const aboutSkills=`<section class="wrap block"><h2>Tools I reach for</h2><div class="tools-grid">${skills.map(([k,d])=>'<div><h3>'+k+'</h3><p>'+d+'</p></div>').join('')}</div><h2>How I practice</h2>${practiceHTML}</section>`;
dark('','Full Stack Developer in Tamil Nadu, India',intro+proof+work+why+experience+'<section class="wrap block"><div class="sectionhead"><h2>Writing</h2><p class="big">Learning notes on local AI, software design and the algorithms I practice in Java.</p></div>'+posts+anchor('blog/','All 3 posts','pill end')+'</section>'+callout);
dark('projects','Work',top('Work','Projects in full-stack development, developer security and AI, from a multi-branch restaurant app to a local voice assistant. Each case study explains what I built and what I’m still working on.')+'<section class="wrap archive"><h2>Case studies</h2>'+projects.slice(0,5).map(article).join('')+more(5)+'</section>'+callout);
dark('about','About',`<section class="wrap lead biography"><div><h1>About</h1><p class="big">I’m Mathan S, a full-stack developer and computer science student at Bannari Amman Institute of Technology in Tamil Nadu. I expect to graduate in 2028.</p><p class="big">I’m building ${anchor('projects/restaurantos/','RestaurantOS','underline')} for restaurant teams. I also made ${anchor('projects/devleakshield/','DevLeakShield','underline')} to help developers share code more safely and ${anchor('projects/obito/','OBITO','underline')} to explore voice control on Linux.</p><p class="big">I’m interested in security operations, reverse engineering and Linux systems security. I’m building my foundations before advancing into kernel security. Outside class, I solve problems in Java and practice in web security labs.</p>${anchor('resume/','View resume','pill end')}</div><figure><img src="assets/mathan.jpg" alt="Mathan S"><figcaption>Mathan S &nbsp; · &nbsp; Tamil Nadu, India</figcaption></figure></section>`+why+experience+aboutSkills+callout);
dark('blog','Writing',top('Writing','Three short notes on the things I’m learning while building software and practicing algorithms.')+'<section class="wrap archive">'+posts+'</section>'+callout);
essays.forEach(([slug,k,title,d,copy],i)=>dark('blog/'+slug,title,`<article class="wrap lead textpage">${anchor('blog/','Writing','arrow')} &nbsp; · &nbsp; ${k}<h1>${title}</h1><p class="big">${d}</p>${copy.map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')}${anchor(i===2?leet:'projects/'+(i===1?'obito':'restaurantos')+'/',i===2?'My LeetCode profile':'Read the project case study','pill end')}</article>`+callout));
projects.forEach(p=>dark('projects/'+p.id,p.title,`<div class="wrap lead detail">${anchor('projects/','Work','faint')}<h1>${p.title}</h1><h2>${p.subtitle}</h2><p class="big">${p.brief}</p><div class="byline"><div><small>Area</small>${p.scope}</div><div><small>Role</small>${p.role}</div><div><small>Status</small>${p.status}</div><div><small>Source</small>${repo(p)}</div></div>${art(p)}<p class="artnote">Illustrative diagram or interface · sample data</p></div><article class="wrap textpage"><h2>At a glance</h2>${stat(p)}<h2>The work</h2><p>${p.contribution}</p><h2>The problem</h2><p>${p.lead}</p><h2>${p.caption}</h2>${p.steps.map(([s,t,b])=>'<h3>'+t+'</h3><p>'+b+'</p>').join('')}<h2>Progress</h2><p>${p.progress}</p><h2>Stack</h2>${tags(p)}<div class="buttons">${anchor('projects/','All work','pill')} ${repo(p)} ${anchor('projects/'+projects[(p.i+1)%projects.length].id+'/','Next project','arrow')}</div></article>`+callout));
dark('resume','Resume',`<article class="wrap lead cv"><h1>Mathan S</h1><div class="spread"><div><p class="big">Full Stack Developer</p><div class="bycontact">${links.map(([k,u,v],i)=>anchor(u,i===0||i===4?v:k,'underline')).join(' ')}</div></div><a download="Mathan-S-Resume.pdf" href="${pdf}" class="pill white">Download PDF</a></div><p class="big">B.E. Computer Science and Engineering undergraduate with practical experience in full-stack application development, security-focused developer tools and web security labs.</p><div class="triplet"><div><b>300+</b>LeetCode problems solved</div><div><b>7.63/10</b>CGPA through semester 4</div><div><b>2028</b>Expected graduation</div></div>
<h2>Experience</h2><p>${team}</p><h2>Education</h2>${education.map(e=>'<p>'+e.join(' · ')+'</p>').join('')}<h2>Projects</h2>${projects.map(p=>'<h3>'+anchor('projects/'+p.id+'/',p.title,'underline')+'</h3><p>'+p.brief+'</p><small>'+p.tools.join(', ')+'</small>').join('')}<h2>Technical skills</h2>${skills.map(([k,d])=>'<p><strong>'+k+'</strong> · '+d+'</p>').join('')}<h2>Problem solving & security practice</h2>${practiceHTML}</article>`);
dark('contact','Contact',`<section class="wrap lead contact contact-page"><div class="contact-intro"><small class="contact-kicker"><span></span> Contact</small><h1>Building something ambitious? <em>Let’s talk.</em></h1><p class="big">${pitch}</p>${mail}${contactData}<p class="contact-note">Tell me about your idea, your team, or the problem you’re trying to solve. Project enquiries and internship opportunities are welcome.</p></div><form class="panel contact-form"><h2>Send a message</h2><small>Name, email and a few lines are enough.</small><fieldset><legend>What’s it about? <small>Optional</small></legend>${['Web development','Mobile app','AI tools','Cybersecurity','Internship','Something else'].map(t=>'<label><input type="radio" name="topic" value="'+t+'"><span>'+t+'</span></label>').join('')}</fieldset><div class="duo"><label>Name<input name="name" placeholder="Your name" autocomplete="name" maxlength="80" required></label><label>Email<input type="email" name="email" placeholder="you@company.com" autocomplete="email" required></label></div><label>Message<textarea name="message" rows="5" maxlength="1200" placeholder="What are you working on?" required></textarea></label><div class="spread"><small>Review and send in your email app.</small><button class="pill white">Send message <span aria-hidden="true">↗</span></button></div><div id="draft" hidden></div></form></section>`);

