const $=s=>document.querySelector(s), main=$('main'), tabs=['互动实验','核心讲义','代码实践','随堂测验'];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const math=(s,displayMode=false)=>katex.renderToString(s,{displayMode,strict:'ignore',throwOnError:false});
const rich=s=>s.split('$').map((v,k)=>k%2?math(v):esc(v)).join('');
let st={i:0,done:{},notes:{},star:{},ans:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem('ai14')))}catch{}
function save(){try{localStorage.setItem('ai14',JSON.stringify(st))}catch{$('footer').innerText='无法保存进度，请允许浏览器使用本地存储。'}}
let tab=0,week=0;
const num=n=>String(n+1).padStart(2,'0');
function card([type,org,title,tip,url]){return `<a class="card" href="${url}" target="_blank" rel="noopener"><small>${type}　·　${org}</small><b>${title}</b><span>${tip}</span></a>`}
function library(){
 main.innerHTML=`<article class="wide"><h2>精选资料库</h2><p>每条资料都标出了阅读重点。可以按主题或机构搜索，例如卷积、CLIP、PyTorch。</p><div class="row tools"><input aria-label="搜索" placeholder="搜索主题或来源"><select aria-label="类型">${['全部',...new Set(refs.map(r=>r[0]))].map(v=>'<option>'+v+'</option>').join('')}</select></div><div class="cards"></div></article>`;
 function filter(){let seen=new Set(),a=refs.filter(r=>r.join(' ').toLowerCase().includes($('main input').value.toLowerCase().trim())&&(!$('select').selectedIndex||r[0]===$('select').value)&&!seen.has(r[4])&&seen.add(r[4]));$('.cards').innerHTML=a.map(card).join('')||'没有匹配的资料，试试其他关键词。'}
 $('main input').oninput=$('select').onchange=filter;filter()
}
function review(){
 main.innerHTML=`<article class="wide"><h2>复习本</h2><p>这里收集收藏的课程、笔记和仍需订正的题目。答对后，题目自动移出错题列表。</p><div class="cards">${lessons.map((l,i)=>{
 let wrong=l.quiz.filter((q,k)=>st.ans[i]?.[k]!=null&&st.ans[i][k]!=q[4]);
 return st.star[i]||st.notes[i]||wrong.length?`<div class="card"><a href="#${i+1}/1"><b>${st.star[i]?'★ ':''}${num(i)}　${l.short}</b></a><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(st.notes[i]||'')}</p>${wrong.map(q=>`<a href="#${i+1}/3">订正 · ${esc(q[0])}</a><br>`).join('')}</div>`:''}).join('')||'<a class="card" href="#learn">还没有记录，回到课程开始学习</a>'}</div></article>`
}
function side(){
 $('aside').innerHTML=`<strong>课程目录</strong><div class="weeks">${['首周 · 视觉','次周 · 大模型'].map((s,k)=>`<button class="${k===week?'active':''}" onclick="week=${k};side()">${s}</button>`).join('')}</div><div class="days">${lessons.slice(7*week,7*week+7).map(l=>`<a class="day ${st.i===l.i?'active':''} ${st.done[l.i]?'done':''}" href="#${l.i+1}/0"><b>${st.done[l.i]?'✓':num(l.i)}</b>${l.short}</a>`).join('')}</div>`;
 let el=$('.day.active');if(el)$('.days').scrollLeft=el.offsetLeft-25
}
function quiz(){
 let {i}=st,ans=st.ans[i]??={},qs=lessons[i].quiz;
 $('#quiz').innerHTML=qs.map(([q,a,b,c,x,why],k)=>`<h3>${k+1}. ${rich(q)}</h3>${[a,b,c].map((v,j)=>`<button class="choice ${ans[k]===j?j==x?'yes':'no':''}" onclick="st.ans[st.i][${k}]=${j};save();quiz()">${'ABC'[j]}　${rich(v)}</button>`).join('')}${ans[k]!=null?`<p class="feedback ${ans[k]==x?'yes':'no'}">${ans[k]==x?'答对了':'再想一想'}。${rich(why)}</p>`:''}`).join('')+`<div class="row">答对 ${qs.filter((q,k)=>q[4]==ans[k]).length} / ${qs.length}<button onclick="st.ans[st.i]={};save();quiz()">重新作答</button></div>`
}
function lesson(){
 let i=st.i,l=lessons[i];
 main.innerHTML=`<aside></aside><article><div class="row"><div><div class="tag">DAY ${num(i)}　·　${l.area}　·　${l.time} 分钟</div><h2>${l.title}</h2></div><button id="star">${st.star[i]?'★ 已收藏':'☆ 收藏'}</button></div><p>${rich(l.goal)}</p><div class="tabs">${tabs.map((t,k)=>`<button class="${k==tab?'active':''}" onclick="location.hash='${i+1}/${k}'">${t}</button>`).join('')}</div><section id="content"></section>
 <div class="row bottom"><button id="done">${st.done[i]?'✓ 已完成 · 撤销':'标记本课完成'}</button><button class="primary" id="next">${tabs[tab+1]|| (i===13?'查看复习本':'下一课')}</button></div>
 <details class="tools"><summary>我的笔记 · 自动保存</summary><textarea aria-label="笔记" placeholder="今天最关键的结论是什么？"></textarea></details></article>`;
 side();
 $('#star').onclick=e=>{st.star[i]=!st.star[i];save();e.target.innerText=st.star[i]?'★ 已收藏':'☆ 收藏'};
 $('textarea').value=st.notes[i]||'';$('textarea').oninput=e=>{st.notes[i]=e.target.value;save()};
 $('#done').onclick=()=>{st.done[i]=!st.done[i];save();render()};
 $('#next').onclick=()=>location.hash=tab<3?(i+1)+'/'+(tab+1):i<13?(i+2)+'/0':'review';
 let box=$('#content');
 if(!tab){box.innerHTML=`<div id="lab"></div><div class="hint"><b>试一试　</b>${rich(l.experiment)}</div>`;experiment(i)}
 if(tab===1)box.innerHTML=l.parts.map(([h,p],k)=>`<h3>${k+1}　${h}</h3><p>${rich(p)}</p>${k===1?'<div class="formula">'+math(l.formula,true)+'</div>':''}`).join('')+`<h3>延伸阅读</h3><div class="cards">${l.links.map(j=>card(refs[j])).join('')}</div>`;
 if(tab===2){
 box.innerHTML=`<p class="hint">${rich(l.task)}</p><p>在 Python 3 环境安装 numpy 和 scikit-learn，或把整套文件上传到 <a target="_blank" rel="noopener" href="https://colab.research.google.com/">Colab</a> 运行。第 4 课训练真实分类器，第 14 课使用模拟向量。</p><div class="row"><a download href="vision-language.ipynb">下载全部 Notebook</a><button id="copy">复制代码</button></div><pre>${esc(code[i])}</pre><details><summary>查看参考输出</summary><pre>${esc(results[i])}</pre></details>`;
 $('#copy').onclick=async e=>{try{await navigator.clipboard.writeText(code[i]);e.target.textContent='已复制'}catch{e.target.textContent='请手动复制'}}}
 if(tab===3){box.innerHTML='<div id="quiz"></div>';quiz()}
}
function render(){
 const [v,t]=location.hash.slice(1).split('/'),view=['refs','review'].includes(v)?v:'learn';
 if(/^(?:[1-9]|1[0-4])$/.test(v)){st.i=+v-1;save()}
 tab=/^[0-3]$/.test(t)?+t:0;week=+(st.i>=7);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+view));
 const n=Object.values(st.done).filter(Boolean).length;
 $('#progress').innerHTML=`<progress value="${n}" max="14"></progress> 已完成 ${n} / 14 课`;
 ({learn:lesson,refs:library,review})[view]()
}
onhashchange=()=>{render();if(scrollY>main.offsetTop)main.scrollIntoView()};render()
