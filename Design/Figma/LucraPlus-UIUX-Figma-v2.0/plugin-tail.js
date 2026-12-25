// Figma Plugin API runtime. All screens are native frames, texts and shapes.
(async()=>{
 const fonts={400:'Regular',500:'Medium',600:'Semi Bold',700:'Bold'};
 await Promise.all(Object.values(fonts).map(style=>figma.loadFontAsync({family:'Inter',style})));
 const rgb=c=>({r:parseInt(c.slice(1,3),16)/255,g:parseInt(c.slice(3,5),16)/255,b:parseInt(c.slice(5,7),16)/255});
 const page=figma.currentPage.children.length===0?figma.currentPage:figma.createPage();
 page.name='Lucra+ v2.0 — UI Kit';await figma.setCurrentPageAsync(page);
 const vars=figma.variables.createVariableCollection('Lucra+ v2 / Cores');
 const varMap={};for(const [theme,T] of Object.entries(THEMES)){varMap[theme]={};for(const [key,c] of Object.entries(T)){const v=figma.variables.createVariable(theme+'/'+key,vars,'COLOR');v.setValueForMode(vars.defaultModeId,rgb(c));varMap[theme][c]=v;}}
 const styles={};for(const [name,size,weight] of [['Display',36,700],['Título',25,700],['Subtítulo',18,600],['Corpo',14,400],['Legenda',12,500]]){const st=figma.createTextStyle();st.name='Lucra+ v2/'+name;st.fontName={family:'Inter',style:fonts[weight]};st.fontSize=size;styles[name]=st;}
 function fill(c,theme){let p={type:'SOLID',color:rgb(c)};const v=varMap[theme]?.[c];if(v)p=figma.variables.setBoundVariableForPaint(p,'color',v);return [p];}
 function attach(n,p,x,y){p.appendChild(n);n.x=x;n.y=y;return n;}
 function frame(p,name,x,y,w,h,c,theme,r=0,stroke=null){const n=attach(figma.createFrame(),p,x,y);n.name=name;n.resize(w,h);n.fills=c?fill(c,theme):[];n.cornerRadius=r;if(stroke)n.strokes=fill(stroke,theme);n.clipsContent=false;return n;}
 function text(p,name,x,y,v,size,c,weight,theme,w=0){let n=attach(figma.createText(),p,x,y);n.name=name||v;n.fontName={family:'Inter',style:fonts[weight]||'Regular'};n.fontSize=size;n.characters=v;n.fills=fill(c,theme);if(w){n.resize(w,n.height);n.textAutoResize='HEIGHT';}else n.textAutoResize='WIDTH_AND_HEIGHT';return n;}
 function rect(p,name,x,y,w,h,c,theme,r=0,stroke=null){const n=attach(figma.createRectangle(),p,x,y);n.name=name;n.resize(Math.max(0.01,w),Math.max(0.01,h));n.fills=fill(c,theme);n.cornerRadius=r;if(stroke)n.strokes=fill(stroke,theme);return n;}
 function icon(p,x,y,key,c,size){let n=figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none"><path d="'+(icons[key]||icons.file)+'" stroke="'+c+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>');n.name='Ícone / '+key;attach(n,p,x,y);return n;}
 const ds=frame(page,'00 — Design system',0,0,1600,1800,'#F5F7F6','light',20);
 text(ds,'Marca',40,35,'lucra+',52,'#087F5B',700,'light');text(ds,'Slogan',40,106,'Venda melhor. Lucre mais.',24,'#111827',500,'light');
 let sy=184;for(const [theme,T] of Object.entries(THEMES)){text(ds,'Tema',40,sy,theme==='light'?'Light / cores':'Dark / cores',22,'#111827',700,'light');Object.entries(T).forEach(([key,c],i)=>{let x=40+(i%7)*215,y=sy+44+Math.floor(i/7)*95;rect(ds,key,x,y,195,48,c,theme,8,'#DDE6E1');text(ds,key,x,y+54,key+' · '+c,12,'#111827',500,'light');});sy+=260;}
 text(ds,'Tipografia',40,sy,'Inter — Regular / Medium / Semi Bold / Bold',26,'#111827',700,'light');sy+=60;
 Object.entries(styles).forEach(([k,v],i)=>text(ds,k,40,sy+i*50,k+' · '+v.fontSize+' px',v.fontSize,'#111827',i===0?700:400,'light'));
 const lib=frame(page,'01 — Componentes reutilizáveis',4000,0,1450,3200,'#F5F7F6','light',20);
 text(lib,'Título',24,24,'Componentes · Light / Dark',30,'#111827',700,'light');
 const components=new Map();let count=0;const links=[];const frames=new Map();
 function component(o,theme){const T=THEMES[theme], key=[theme,o.k,o.w,o.h,o.kind||'',o.k==='row'?o.icon:''].join('|');if(components.has(key))return components.get(key);
 const c=figma.createComponent();lib.appendChild(c);c.name=theme+'/'+o.k+'/'+(o.kind||o.icon||o.w);c.resize(o.w,o.h);c.x=24;c.y=90+count*125;count++;c.fills=[];c.clipsContent=false;
 if(o.k==='button'){
 c.fills=fill(o.kind==='secondary'?T.surface:T.brand,theme);c.cornerRadius=13;if(o.kind==='secondary')c.strokes=fill(T.line,theme);
 c.layoutMode='HORIZONTAL';c.primaryAxisAlignItems='CENTER';c.counterAxisAlignItems='CENTER';c.primaryAxisSizingMode='FIXED';c.counterAxisSizingMode='FIXED';c.paddingLeft=10;c.paddingRight=10;
 text(c,'label',0,0,'Continuar',15,o.kind==='secondary'?T.ink:T.on,600,theme);
 }else if(o.k==='field'){
 text(c,'label',0,0,'Campo',12,T.muted,500,theme);rect(c,'Input',0,19,o.w,43,T.surface,theme,10,T.line);text(c,'value',12,31,'Valor',15,T.ink,500,theme,o.w-24);
 }else if(o.k==='metric'){c.fills=fill(T.surface,theme);c.strokes=fill(T.line,theme);c.cornerRadius=14;text(c,'label',14,12,'Indicador',12,T.muted,500,theme,o.w-28);text(c,'value',14,35,'R$ 0,00',23,T.ink,700,theme,o.w-28);}
 else if(o.k==='row'){c.fills=fill(T.surface,theme);c.strokes=fill(T.line,theme);c.cornerRadius=12;rect(c,'Ícone fundo',9,8,36,36,T.soft,theme,10);icon(c,17,16,o.icon,T.accent,20);text(c,'label',55,8,'Título',14,T.ink,600,theme,o.w-89);text(c,'detail',55,28,'Descrição',11,T.muted,400,theme,o.w-89);icon(c,o.w-27,17,'chevron',T.muted,17);}
 components.set(key,c);return c;
 }
 function render(parent,o,theme,scope){
 if(o.k==='rect')rect(parent,'Forma',o.x,o.y,o.w,o.h,o.c,theme,o.r,o.stroke);
 else if(o.k==='text')text(parent,o.v,o.x,o.y,o.v,o.size,o.c,o.weight,theme,o.w);
 else if(o.k==='icon')icon(parent,o.x,o.y,o.icon,o.c,o.size);
 else if(o.k==='hit'){let n=rect(parent,'Link → '+o.to,o.x,o.y,o.w,o.h,'#FFFFFF',theme);n.fills=[{type:'SOLID',color:rgb('#FFFFFF'),opacity:0.001}];links.push({n,to:o.to,scope});}
 else{const c=component(o,theme);let n=c.createInstance();attach(n,parent,o.x,o.y);n.name=o.label||o.k;
 for(const child of n.children){if(child.type==='TEXT'&&['label','value','detail'].includes(child.name)){child.characters=o[child.name]||'';}}
 if(o.to)links.push({n,to:o.to,scope});
 }}
 for(const theme of ['light','dark']){
 const baseY=theme==='light'?1900:1900+Math.ceil(S.length/8)*920+150;
 text(page,'Seção '+theme,0,baseY-70,'Mobile · '+(theme==='light'?'Light':'Dark'),40,'#087F5B',700,'light');
 S.forEach((s,i)=>{const x=(i%8)*430,y=baseY+Math.floor(i/8)*920;let n=frame(page,theme+' / '+s.group+' / '+s.title,x,y,W,H,THEMES[theme].bg,theme,0);n.clipsContent=true;frames.set(theme+':'+s.id,n);layout(s,theme).forEach(o=>render(n,o,theme,theme));});
 }
 const wy=1900+2*(Math.ceil(S.length/8)*920+150);
 text(page,'Web',0,wy-70,'Web · Administração, portal e landing page',40,'#087F5B',700,'light');
 WEB.forEach((s,i)=>{let n=frame(page,'Web / '+s.title,(i%3)*1500,wy+Math.floor(i/3)*960,1440,900,THEMES.light.bg,'light');n.clipsContent=true;frames.set('web:'+s.id,n);webLayout(s).forEach(o=>render(n,o,'light','web'));});
 const warnings=[];let linked=0;
 for(const l of links){let dest=l.to.startsWith('@')?l.to.slice(1):l.scope+':'+l.to;let target=frames.get(dest);if(!target){warnings.push(dest);continue;}try{await l.n.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:target.id,navigation:'NAVIGATE',transition:null,preserveScrollPosition:false}]}]);linked++;}catch(e){warnings.push(dest+': '+e.message);}}
 lib.resize(1450,Math.max(600,230+count*125));
 try{page.flowStartingPoints=[{nodeId:frames.get('light:splash').id,name:'Mobile Light'},{nodeId:frames.get('dark:splash').id,name:'Mobile Dark'},{nodeId:frames.get('web:adminDash').id,name:'Admin Web'},{nodeId:frames.get('web:landing').id,name:'Portal Web'}];}catch(e){warnings.push('Fluxos iniciais: '+e.message);}
 figma.viewport.scrollAndZoomIntoView([frames.get('light:home'),frames.get('light:quick')]);
 figma.closePlugin('Lucra+ v2: '+(S.length*2)+' telas mobile, '+WEB.length+' web, '+count+' componentes, '+linked+' links. '+(warnings.length?'Avisos: '+warnings.length:'Sem avisos.'));
})().catch(e=>figma.closePlugin('Erro: '+e.message));
