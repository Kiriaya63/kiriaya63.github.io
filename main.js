'use strict';
const root = document.documentElement;
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const zh = () => root.lang === 'zh-CN';
const tx = (en,cn) => zh() ? cn : en;
const pick = pair => tx(...pair);
function remember(key,value){try {localStorage.setItem('zz-'+key,value)} catch {}}
const preprocURL='https://github.com/Kiriaya63/fcx1-sleep-preprocessing';
const manuscript='Robust-Source-Identification.pdf';
const projects=[
 {
  title:['Neural circuit dynamics','神经回路动力学'],
  question:['Can a partial recording tell us which neurons can switch a network’s memory state?','只记录部分神经元，能否找到足以改变网络记忆状态的那些细胞？'],
  role:['Research with Prof. Peng Yuan · Fudan University','复旦大学 · 袁鹏老师课题组'],
  body:[
   ['A neuron can be active whenever a memory is held. That alone tells us little about what would happen if we perturbed it.','某个神经元可能在每次维持记忆时都很活跃。仅凭这一点，我们很难知道扰动它会产生什么影响。'],
   ['I fit models to partial recordings from recurrent networks. I then use the models to select small groups of neurons and test those choices in the original networks. Can the same group prevent a switch and also induce one?','我根据循环网络的部分记录拟合模型，用模型挑出少量神经元，再回到原网络中验证。同一组神经元，能否既阻止一次记忆切换，又主动诱发一次切换？']
  ]
 },
 {
  title:['Mechanism identification','机制辨识'],
  question:['Which comparisons best distinguish two mechanisms when the observations are noisy?','当观测受到干扰时，怎样选择比较对象，才能更可靠地区分两种机制？'],
  role:['Independent research · Information theory','独立研究 · 信息论'],
  body:[
   ['Suppose each observation has a hidden label. You can ask whether two labels agree, but some labels may have been changed before the experiment began. How many comparisons do you need to identify the source?','假设每个观测都有一个看不到的标签。你只能询问两个标签是否相同，而实验开始前，一些标签可能已经被改动。需要做多少次比较，才能辨认出它们的来源？'],
   ['In my solo manuscript, I compare choosing every pair in advance with using the first round of answers to choose a second batch. I characterize when this feedback reduces the worst-case number of comparisons.','在独作中，我比较了预先选定所有比较对和按第一轮答案安排第二轮比较这两种方案，并刻画了反馈在什么条件下能降低最坏情况下的比较次数。']
  ],
  action:['Read manuscript (PDF)','阅读独作全文（PDF）'],url:manuscript
 },
 {
  title:['Real-time neural decoding','实时神经解码'],
  question:['How does a decoder’s memory affect its estimates of sleep state when the signal briefly changes?','当信号短暂变化时，解码器的记忆会怎样影响它对睡眠状态的判断？'],
  role:['Research with Prof. Shumao Xu · Fudan University','复旦大学 · 许树茂老师课题组'],
  body:[
   ['I study why a short change in an EEG signal can affect a recurrent decoder’s predictions long after the signal has returned to normal.','脑电信号恢复正常后，短暂的变化为什么还会持续影响循环解码器的判断？我关注的是模型保留的状态与循环反馈在其中的作用。'],
   ['For recordings from CRCNS fcx-1, I built a pipeline that aligns spikes, local field potentials and sleep labels using only data available at each decision time. The public repository contains preprocessing and validation code. Model training and evaluation are outside this release.','我为 CRCNS fcx-1 数据搭建了处理流程，将神经元放电、局部场电位与睡眠标注对齐。每次判断只使用当时已经获得的数据。公开仓库包含预处理和验证代码，暂未包含模型训练和评测。']
  ],
  action:['Preprocessing code on GitHub','在 GitHub 查看预处理代码'],url:preprocURL
 }
];
const me='<strong>Zhou, Z.</strong>';
const submitted=['Submitted','已投稿'];
const groups=[
 {name:['First and joint first author · manuscripts','第一作者及共同第一作者手稿'],items:[
  ['Adaptive neural sequence models at the limits of observation and computation',me+', Wang, Z., Wang, R., et al.',submitted],
  ['Real-time neural decoding for brain–computer interfaces',me+', Wang, Z., Wang, R., et al.',submitted],
  ['Adaptive observation memory for closed-loop robotics under irregular sensing',me+', Tian, Y., Wang, R., et al.',submitted],
  ['Liquid Neural Networks for Embodied Intelligence: From Continuous-Time Mechanisms to Feedback-Loop Benchmarks',me+'*, Wang, Z.*, et al.',['Major revision · * Equal contribution','大修中 · * 共同第一作者']]
 ]},
 {name:['Co-authored manuscripts','合作手稿'],items:[
  ['StrokeNiche: A virtual cell framework linking tissue-localised molecular sensitivity to baseline-conditioned expression prediction','Wang, Z., '+me+', et al.',['Under review','审稿中']],
  ['StrokePerturb: Joint animal and target holdout separates prediction error from perturbation-response recovery','Wang, R., '+me+', et al.',submitted],
  ['StrokeVasc: Labels cerebral arteries for patient-specific perfusion modelling in stroke digital twins','Wang, Z., Wang, R., '+me+', et al.',submitted],
  ['StrokeWeaver: Links image provenance to decisions in stroke MRI workflows','Xu, S., Wang, R., Wang, Z., '+me+', et al.',submitted],
  ['Mapping 249 circulating metabolic traits to stroke through human genetics',[me+' (sixth of 14 authors)',me+'（共 14 位作者，排名第六）'],submitted]
 ]},
 {name:['In preparation','撰写中'],items:[
  ['Effective control of recurrent networks from partial recordings',['NeuroSCALE · Project lead','NeuroSCALE · 项目负责人']],
  ['The Cost of Committing to a Decoder in Relational Experiments',['Independent research','独立研究']]
 ]}
];
const roles=[
 [['Sep 2026 – present','2026 年 9 月至今'],['Undergraduate researcher with Prof. Peng Yuan','本科科研 · 袁鹏老师课题组'],['Institute for Translational Brain Research, Fudan University','复旦大学脑科学转化研究院（ITBR）']],
 [['Jan 2026 – present','2026 年 1 月至今'],['Undergraduate researcher with Prof. Shumao Xu','本科科研 · 许树茂老师课题组'],['Institute of Science and Technology for Brain-inspired Intelligence, Fudan University','复旦大学类脑智能科学与技术研究院（ISTBI）']],
 [['Jul – Aug 2026','2026 年 7 月至 8 月'],['Audit Intern','审计实习生'],['KPMG','毕马威（KPMG）']],
 [['2025 – 2029 (expected)','2025 年入学，预计 2029 年毕业'],['Fudan University, Shanghai','复旦大学，上海'],['Dual bachelor’s degree program in Mathematics and Applied Mathematics and Artificial Intelligence','数学与应用数学、人工智能双学士学位项目']]
];
function setLabel(el,text){ el.title=text; el.setAttribute('aria-label',text) }
const translations=all('[data-cn]').map(el=>[el,el.innerHTML]);
function lang(){
 const opened=all('#manuscripts details').map(d=>d.open);
 for(const [el,content] of translations) el.innerHTML=tx(content,el.dataset.cn);
 $('#translate').textContent=tx('中','EN');
 setLabel($('#translate'),tx('切换到中文','Switch to English'));
 setLabel($('#hamburger'),tx('Navigation','导航'));
 setLabel($('#dismiss'),tx('Close','关闭'));
 setLabel($('#copy'),tx('Copy email','复制邮箱地址'));
 setLabel($('.plot'),tx('Drag or use arrow keys to rotate. Double-click or press Home to reset.','拖动或使用方向键旋转，双击或按 Home 键复位。'));
 $('#projects').innerHTML=projects.map((pr,i)=>'<button class="project" aria-haspopup="dialog" data-id="'+i+'"><span class="art">'+artwork(i)+'</span><h3>'+pick(pr.title)+'</h3><p>'+pick(pr.question)+'</p><span class="more">'+tx('Details','研究详情')+icon('plus')+'</span></button>').join('');
 $('#solo-link').innerHTML='<a class="text-link" href="'+manuscript+'" target="_blank" rel="noopener">'+icon('file')+tx('Manuscript (PDF)','独作全文（PDF）')+'</a>';
 $('#manuscripts').innerHTML=groups.map((group,i)=>'<details'+(opened[i]?' open':'')+'><summary><h3>'+pick(group.name)+'</h3><span>('+group.items.length+')</span>'+icon('plus')+'</summary>'+group.items.map(([title,authors,status])=>
  '<article class="paper"><h4 lang="en">'+title+'</h4><p>'+(typeof authors==='string'?authors:pick(authors))+'</p>'+(status?'<div class="ref">'+pick(status)+' · 2026</div>':'')+'</article>'
 ).join('')+'</details>').join('');
 $('#roles').innerHTML=roles.map(([time,title,detail])=>'<div class="role-row"><p class="time">'+pick(time)+'</p><div><h3>'+pick(title)+'</h3><p>'+pick(detail)+'</p></div></div>').join('');
 themeLabel(); phaseLabels();
}
$('#translate').onclick=()=>{root.lang=tx('zh-CN','en');remember('lang',root.lang);lang();showMenu(false)};
function themeLabel(){
 const dark=root.dataset.theme==='dark';
 $('#scheme').innerHTML=icon(dark?'sun':'moon');
 setLabel($('#scheme'),dark?tx('Light mode','浅色模式'):tx('Dark mode','深色模式'));
}
$('#scheme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';remember('theme',root.dataset.theme);themeLabel();drawPhase()};
function showMenu(open){
 $('#nav').classList.toggle('visible',open);
 $('#hamburger').setAttribute('aria-expanded',String(open));
 $('#hamburger').innerHTML=icon(open?'close':'menu');
}
$('#hamburger').onclick=e=>{e.stopPropagation();showMenu(!$('#nav').classList.contains('visible'))};
document.addEventListener('click',()=>{if($('#nav').classList.contains('visible'))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('visible')){showMenu(false);$('#hamburger').focus()}});
function activeSection(){
 const ids=all('main>section').filter(el=>el.getBoundingClientRect().top<=Math.min(innerHeight*.34,210));
 const id=scrollY+innerHeight>=document.body.offsetHeight-5?'experience':ids.at(-1)?.id||'about';
 all('nav a').forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
addEventListener('scroll',activeSection,{passive:true});
addEventListener('resize',activeSection);
const dialog=$('#reader');
$('#projects').onclick=e=>{
 const button=e.target.closest('.project'); if(!button)return;
 const i=Number(button.dataset.id),pr=projects[i];
 $('#project-copy').innerHTML='<div class="detail-art">'+artwork(i)+'</div><h2 id="project-title">'+pick(pr.title)+'</h2><p class="role">'+pick(pr.role)+'</p>'+pr.body.map(p=>'<p>'+pick(p)+'</p>').join('')+(pr.url?'<a class="text-link" target="_blank" rel="noopener" href="'+pr.url+'">'+pick(pr.action)+'</a>':'');
 dialog.showModal();dialog.scrollTop=0;
};
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#copy').onclick=async()=>{
 const out=$('#notice');
 try{await navigator.clipboard.writeText($('.end-contact a').textContent);out.textContent=tx('Email copied','邮箱已复制')}
 catch{const range=document.createRange();range.selectNodeContents($('.end-contact a'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);out.textContent=tx('Address selected','邮箱已选中')}
 setTimeout(()=>out.textContent='',2300);
};
lang();activeSection();

