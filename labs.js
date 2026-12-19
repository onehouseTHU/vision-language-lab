const experiments=[
 ['图像预处理','显示通道|RGB,红色 R,绿色 G,蓝色 B,灰度|0','输出宽度|16:448:16|224'],
 ['卷积滤波器','卷积核|原图,均值,水平差分,垂直差分,锐化|2','响应增益|1:5:1|1'],
 ['ReLU 与梯度','权重 w|-1:4:0.1|1','学习率|0.05:0.65:0.05|0.1'],
 ['分类阈值','判为正类的阈值|0:1:0.05|0.5'],
 ['检测框交并比','边长|30:150:10|100','水平偏移|0:150:5|35'],
 ['分割误差','前景阈值|0.1:1:0.05|0.55','偏移像素|0:32:1|8'],
 ['图像分块','块边长|8 px,16 px,32 px|1'],
 ['模拟 BPE 分词','合并轮数|0:5:1|3'],
 ['因果注意力','查询位置|猫,趴在,窗边|1','第一个键的分数|-4:5:0.25|1','因果掩码|关闭,开启|1'],
 ['温度采样','温度 T|0.1:3:0.1|1'],
 ['LoRA 参数预算','方阵宽度|512,1024,2048,4096,8192|3','低秩维度 r|1,2,4,8,16,32,64,128|3'],
 ['KV 缓存估算','上下文 token 数|1024,2048,4096,8192,16384,32768|2','并发序列数|1,2,4,8,16|0','KV 头数|1,4,8,16,32|2'],
 ['RAG 证据检索','相机型号|A1,A2,A3|0','召回条数 k|1:4:1|2','精确匹配型号|关闭,开启|0'],
 ['图文相似度','旋转角度|0:180:5|25','旋转对象|仅图像,图像和文本|0']
];
function experiment(i){
 const [name,...controls]=experiments[i],root=document.getElementById('lab');
 const photo=[0,1,6].includes(i);
 root.innerHTML=`<div class="labtop"><strong>${name}</strong><button id="resetLab">↻ 重置</button></div><div class="bench"><div class="screen"><canvas width="880" height="520" aria-label="${name}演示图"></canvas><div id="out"></div></div><div class="panel">${controls.map((s,k)=>{
 let [label,range,val]=s.split('|'),[min,max,step]=range.split(':');
 return `<div class="ctrl"><label for="c${k}">${label}${step?'<output></output>':''}</label>${step?`<input id="c${k}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`:`<select id="c${k}">${range.split(',').map((t,j)=>`<option value="${j}" ${j==val?'selected':''}>${t}</option>`).join('')}</select>`}</div>`
 }).join('')}${photo?'<label class="upload">＋ 换一张本地图片<input type="file" accept="image/*" id="upload"></label><small>图片仅在浏览器内处理</small>':''}${i===7?'<label>输入文本<input type="text" maxlength="30" id="sample" value="low lower lowest"></label>':''}${i===2||i===9?`<button class="primary" id="run">${i===2?'更新一步':'采样 100 次'}</button>`:''}<div id="metrics" aria-live="polite"></div></div></div>`;
 const cv=root.querySelector('canvas'),ctx=cv.getContext('2d'),out=root.querySelector('#out'),fields=[...root.querySelectorAll('.ctrl input,.ctrl select')],img=new Image();
 ctx.scale(2,2);
 const mint='#13b997',blue='#466bfa',dark='#162945',red='#ec694d',gray='#5a6c85';
 const rect=(x,y,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(x,y,w,h)};
 const line=(x,y,u,v,color,w=2)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()};
 const txt=(s,x,y,size=15,col=dark,align='left')=>{ctx.font='500 '+size+'px system-ui,sans-serif';ctx.fillStyle=col;ctx.textAlign=align;ctx.fillText(s,x,y)};
 const metrics=(...pairs)=>root.querySelector('#metrics').innerHTML=pairs.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('');
 const bars=(labels,vals,counts)=>labels.forEach((s,k)=>{let y=38+k*47;txt(s,12,y+10,14);rect(102,y-4,244,18,'#e0e8f3');rect(102,y-4,244*vals[k],18,k===vals.indexOf(Math.max(...vals))?blue:mint);txt(counts?counts[k]+' 次':pct(vals[k]),426,y+10,14,dark,'right')});
 const pct=x=>(100*x).toFixed(1)+'%',soft=z=>{let e=z.map(v=>Math.exp(v-Math.max(...z)));return e.map(v=>v/e.reduce((a,b)=>a+b))};
 let counts=null,currentProb=[],point=[.52,.47],bounds;
 function draw(){
  ctx.clearRect(0,0,440,260);
  rect(0,0,440,260,'#f4f7fc');
  const [a,b,c]=fields.map(f=>{const o=f.parentElement.querySelector('output');if(o)o.textContent=f.value;return +f.value});
  const option=k=>+fields[k].selectedOptions[0].text;
  if(photo){
   if(!img.naturalWidth)return;
   let w=i===0?b:i===6?224:400,h=i===6?224:Math.max(1,Math.min(1400,Math.round(w*img.height/img.width)));
   let t=document.createElement('canvas');t.width=w;t.height=h;
   let r=t.getContext('2d'),size=Math.min(img.width,img.height);
   if(i===6)r.drawImage(img,(img.width-size)/2,(img.height-size)/2,size,size,0,0,w,h);else r.drawImage(img,0,0,w,h);
   let frame=r.getImageData(0,0,w,h),d=frame.data;
   const s=Math.min(440/w,260/h),W=w*s,H=h*s,X=(440-W)/2,Y=(260-H)/2;
   bounds={X,Y,W,H};
   if(i===0){
    const u=Math.min(w-1,Math.floor(w*point[0])),v=Math.min(h-1,Math.floor(h*point[1])),j=(v*w+u)*4;
    out.textContent=`采样点 (${u}, ${v})　RGB = (${d[j]}, ${d[j+1]}, ${d[j+2]})`;
    if(a)for(let k=0;k<d.length;k+=4){
     let l=.299*d[k]+.587*d[k+1]+.114*d[k+2];
     for(let z=0;z<3;z++)d[k+z]=a===4?l:a===z+1?d[k+z]:0;
    }
    let channels=a===4?1:3;
    metrics(['张量 C × H × W',channels+' × '+h+' × '+w],['float32',(channels*w*h/256).toFixed(1)+' KiB']);
   }else if(i===1){
    const kernels=[[0,0,0,0,1,0,0,0,0],[1,1,1,1,1,1,1,1,1],[-1,0,1,-1,0,1,-1,0,1],[-1,-1,-1,0,0,0,1,1,1],[0,-1,0,-1,5,-1,0,-1,0]];
    const kern=kernels[a],src=d.slice();
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let z=0;z<3;z++){
     let sum=0;
     for(let l=0;l<9;l++)if(kern[l]){
      const u=Math.max(0,Math.min(w-1,x+l%3-1)),v=Math.max(0,Math.min(h-1,y+Math.floor(l/3)-1));
      sum+=src[(v*w+u)*4+z]*kern[l];
     }
     d[4*(y*w+x)+z]=Math.abs(sum)*b/(a===1?9:1);
    }
    out.textContent='逐通道互相关 · 复制边界 · 显示绝对值 × 增益';
    root.querySelector('#metrics').innerHTML='<small>当前卷积核 '+(a===1?'× 1/9':'')+'</small><section class="kernel">'+kern.map(x=>'<b>'+x+'</b>').join('')+'</section>';
   }
   r.putImageData(frame,0,0);ctx.imageSmoothingEnabled=i!==0;ctx.drawImage(t,X,Y,W,H);
   if(i===0){ctx.beginPath();ctx.arc(X+W*point[0],Y+H*point[1],6,0,7);ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();cv.style.cursor='crosshair'}
   if(i===6){
    let n=224/[8,16,32][a];
    for(let j=0;j<=n;j++){let q=W*j/n;line(X+q,Y,X+q,Y+H,'#ffffffba',1);line(X,Y+q,X+W,Y+q,'#ffffffba',1)}
    out.textContent='中心方形裁剪 · 224 × 224 · 不含分类 token';
    metrics(['每边块数',n],['图像 token',n*n],['每头分数数量',(n**4).toLocaleString()]);
   }
  }else if(i===2){
   const loss=x=>(Math.max(0,2*x-1)-3)**2/2,grad=a>.5?2*(2*a-4):0;
   const x=v=>100+v*76,y=v=>226-v*20;
   for(let k=0;k<=8;k+=2){line(28,y(k),420,y(k),'#dbe3ee',1);txt(k,10,y(k)+4,12,gray)}
   for(let k=-1;k<=4;k++){txt(k,x(k),246,13,gray,'center')}
   for(let k=0;k<250;k++){let t=k/50-1;line(x(t),y(loss(t)),x(t+.02),y(loss(t+.02)),blue,3)}
   ctx.beginPath();ctx.arc(x(a),y(loss(a)),6,0,7);ctx.fillStyle=red;ctx.fill();
   txt('损失 L',22,29);txt('w',420,245);
   metrics(['梯度',grad.toFixed(2)],['损失',loss(a).toFixed(3)]);
   out.textContent='x = 2，b = −1，目标 y = 3。操作后 w 四舍五入至 0.1，限于图示区间。';
  }else if(i===3){
   const scores=[.98,.89,.76,.67,.52,.43,.37,.15,.07,.02],labels=[1,1,0,1,0,1,0,0,0,0];
   let tp=0,fp=0;
   scores.forEach((v,k)=>{let x=21+k*41;rect(x,213-161*v,28,v*161,labels[k]?mint:blue);txt(v.toFixed(2),x+14,233,12,gray,'center');if(v>=a)labels[k]?tp++:fp++});
   line(12,213-161*a,428,213-161*a,red);txt('真实正类',24,30,14,'#06795b');txt('真实负类',141,30,14,blue);txt('红线为阈值',295,30,14,red);
   metrics(['精确率',tp+fp?pct(tp/(tp+fp)):'无预测'],['召回率',pct(tp/4)],['错误代价',10*(4-tp)+fp]);
   out.textContent=`分数 ≥ 阈值判正　TP ${tp}　FP ${fp}　FN ${4-tp}　TN ${6-fp}`;
  }else if(i===4){
   const area=a*Math.max(0,a-b),union=2*a*a-area,x=220-(a+b)/2,y=140-a/2;
   for(let k=0;k<2;k++){ctx.strokeStyle=k?blue:'#059579';ctx.lineWidth=2;rect(x+b*k,y,a,a,k?'#446afa42':'#1aba9b55');ctx.strokeRect(x+b*k,y,a,a)}
   txt('真值框',28,32,15,'#06795b');txt('预测框',352,32,15,blue);
   metrics(['交集面积',area],['并集面积',union],['IoU',(area/union).toFixed(3)]);
   out.textContent='两个同尺寸的正方形，垂直方向没有偏移。';
  }else if(i===5){
   let tp=0,fp=0,fn=0;
   for(let y=0;y<52;y++)for(let x=0;x<88;x++){
    const truth=Math.hypot(x-30,y-26)<12,pred=1/(1+Math.exp((Math.hypot(x-30-b,y-26)-12)/2))>=a;
    if(truth&&pred)tp++;else if(truth)fn++;else if(pred)fp++;
    rect(x*5,y*5,5,5,pred?(truth?mint:blue):truth?red:'#e3eaf5');
   }
   metrics(['前景 IoU',pct(tp/(tp+fp+fn))],['Dice',pct(2*tp/(2*tp+fp+fn))],['像素准确率',pct(1-(fp+fn)/4576)]);
   out.textContent='绿色为命中，橙色为漏检，蓝色为误检。';
  }else if(i===7){
   const input=root.querySelector('#sample').value,merges=[['l','o'],['lo','w'],['e','r'],['e','s'],['es','t']];
   let seq=Array.from(input.replaceAll(' ','␣'));
   for(const [u,v] of merges.slice(0,a))for(let j=0;j<seq.length-1;j++)if(seq[j]===u&&seq[j+1]===v)seq.splice(j,2,u+v);
   let x=14,y=60;txt('Token 序列',15,34);
   seq.forEach((s,k)=>{let w=21+Array.from(s).length*15;if(x+w>433){x=14;y+=45}rect(x,y,w,34,k%2?'#cbf2e7':'#dbe4ff');txt(s,x+w/2,y+22,15,dark,'center');x+=w+5});
   metrics(['字符数',Array.from(input).length],['Token 数',seq.length]);
   out.textContent='预设合并顺序：lo → low → er → es → est。␣ 表示空格。';
  }else if(i===8){
   let z=[b,1.5,.4].map((v,k)=>c&&k>a?-Infinity:v),p=soft(z);
   bars(['猫','趴在','窗边'],p);txt('V = [1, 3, −2]',15,218);
   metrics(['权重和',p.reduce((x,y)=>x+y,0).toFixed(2)],['加权输出',(p[0]+3*p[1]-2*p[2]).toFixed(3)]);
   out.textContent='固定示例分数，只按查询位置改变可见范围。';
  }else if(i===9){
   currentProb=soft([2.5,2,1,0].map(x=>x/a));bars(['图片','文字','视频','代码'],currentProb,counts);
   metrics(['最高概率',pct(currentProb[0])],['分布熵',(-currentProb.reduce((s,v)=>s+v*Math.log(v),0)).toFixed(2)+' nat']);
   out.textContent=counts?'本轮抽样次数。调节温度可返回理论概率。':'示例 logits 为 [2.5, 2, 1, 0]，显示理论概率。';
  }else if(i===10){
   let d=option(0),r=option(1);
   rect(33,38,165,165,'#4268ea');txt('W₀',116,127,22,'white','center');txt('+',219,128,23);let k=Math.max(3,165*r/d);
   rect(258,38,k,165,mint);txt('×',315,128,20);rect(295,38,135,k,mint);txt('B',258,226);txt('A',360,25);
   metrics(['底座矩阵',(d*d).toLocaleString()],['可训练参数',(2*d*r).toLocaleString()],['相对比例',pct(2*r/d)]);
   out.textContent='蓝色为冻结权重，绿色为两个低秩因子。窄边有最小显示宽度。';
  }else if(i===11){
   const gib=2*32*128*2*option(0)*option(1)*option(2)/2**30;
   txt('KV 缓存占用',22,64);txt(gib.toFixed(3)+' GiB',22,121,34,blue);rect(22,155,396,22,'#dfe7f2');rect(22,155,396*Math.min(1,gib/8),22,gib>8?red:mint);txt('0',22,206);txt('8 GiB 预算',418,206,14,dark,'right');
   out.textContent='固定 32 层、每头 128 维、每元素 2 字节。不含模型权重与工作区。';
   metrics(['相对预算',pct(gib/8)]);
  }else if(i===12){
   let docs=[[1,1,'A2 · 当前 · 3840×2160'],[0,.72,'A1 · 当前 · 1920×1080'],[0,.94,'A1 · 旧版 · 1280×720'],[1,.55,'A2 · 旧版 · 1920×1080']];
   let items=docs.filter(([id])=>!c||id===a).map(([id,t,n])=>[n,(1+t*.5+(id===a?.04:0))/Math.sqrt(1.29*(1+t*t+.04))]).sort((x,y)=>y[1]-x[1]).slice(0,b);
   txt('查询：A'+(a+1)+' 当前分辨率',16,32);
   items.forEach(([n,v],k)=>{rect(14,50+k*48,412,39,n.includes('A'+(a+1)+' · 当前')?'#bcf3df':'#e1e9f9');txt(n,23,76+k*48,15);txt(v.toFixed(3),412,76+k*48,14,blue,'right')});
   if(!items.length)txt('没有可引用的证据',22,129,19,red);
   metrics(['返回片段',items.length],['命中当前版本',items.some(([n])=>n.includes('A'+(a+1)+' · 当前'))?'是':'否']);
   out.textContent='虚构手册。绿色为正确证据。A3 无资料，应拒答。';
  }else{
   let ok=0,names=['猫','狗','车'];
   names.forEach((v,j)=>{txt(v,146+100*j,31,16,dark,'center');txt(v,53,83+65*j);
    let row=names.map((_,k)=>+Math.cos((120*(j-k)+(b?0:a))*Math.PI/180).toFixed(10));ok+=row.indexOf(Math.max(...row))===j;
    row.forEach((s,k)=>{rect(99+100*k,47+j*65,95,60,'rgba(37,105,237,'+(.08+.9*(s+1)/2)+')');txt(s.toFixed(2),146+100*k,83+j*65,17,s>0?'white':dark,'center')})});
   metrics(['R@1',pct(ok/3)]);out.textContent='行是图像，列是文本。并列时取最左列。';
  }
 }
 fields.forEach(f=>f.oninput=()=>{counts=null;draw()});
 if(photo){
  img.onload=draw;img.src='chelsea.png';
  root.querySelector('#upload').onchange=e=>{let f=e.target.files[0];if(!f)return;let url=URL.createObjectURL(f);img.onload=()=>{draw();URL.revokeObjectURL(url)};img.onerror=()=>{URL.revokeObjectURL(url);out.textContent='无法读取此图片，请换一张 PNG 或 JPEG。'};img.src=url};
  if(i===0)cv.onclick=e=>{if(!bounds)return;let z=cv.getBoundingClientRect(),{X,Y,W,H}=bounds;point=[((e.clientX-z.left)*440/z.width-X)/W,((e.clientY-z.top)*260/z.height-Y)/H].map(n=>Math.max(0,Math.min(1,n)));draw()};
 }
 if(i===7)root.querySelector('#sample').oninput=draw;
 if(i===2)root.querySelector('#run').onclick=()=>{let w=+fields[0].value;fields[0].value=(w-(w>.5?4*w-8:0)*fields[1].value).toFixed(1);draw()};
 if(i===9)root.querySelector('#run').onclick=()=>{counts=[0,0,0,0];for(let k=0;k<100;k++){let u=Math.random(),j=0;while(j<3&&(u-=currentProb[j])>0)j++;counts[j]++}draw()};
 root.querySelector('#resetLab').onclick=()=>experiment(i);
 draw();
}
