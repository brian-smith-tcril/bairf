// Bootstrap 4 / Paragon class -> equivalents. Returns {tw, bs5, kind}
const SP={'0':'0','1':'1','1.5':'1.5','2':'2','2.5':'3','3':'4','3.5':'5','4':'6','4.5':'8','5':'12','5.5':'16','6':'20','auto':'auto'};
const BP='sm|md|lg|xl|xxl';const pre=b=>b?(b==='xxl'?'2xl':b)+':':'';
const D={none:'hidden',inline:'inline','inline-block':'inline-block',block:'block',table:'table','table-cell':'table-cell','table-row':'table-row',flex:'flex','inline-flex':'inline-flex'};
const FX={row:'flex-row',column:'flex-col','row-reverse':'flex-row-reverse','column-reverse':'flex-col-reverse',wrap:'flex-wrap',nowrap:'flex-nowrap','wrap-reverse':'flex-wrap-reverse',fill:'flex-auto','grow-0':'grow-0','grow-1':'grow','shrink-0':'shrink-0','shrink-1':'shrink'};
const J={start:'start',end:'end',center:'center',between:'between',around:'around'};
const A={start:'start',end:'end',center:'center',baseline:'baseline',stretch:'stretch',auto:'auto'};
const fixed={
'font-weight-bold':['font-bold','fw-bold'],'font-weight-normal':['font-normal','fw-normal'],'font-weight-light':['font-light','fw-light'],'font-weight-semibold':['font-semibold','fw-semibold'],'font-weight-bolder':['font-bolder','fw-bolder'],'font-italic':['italic','fst-italic'],
'text-justify':['text-justify',null],'text-wrap':['text-wrap','text-wrap'],'text-nowrap':['whitespace-nowrap','text-nowrap'],'text-truncate':['truncate','text-truncate'],'text-lowercase':['lowercase','text-lowercase'],'text-uppercase':['uppercase','text-uppercase'],'text-capitalize':['capitalize','text-capitalize'],'text-break':['wrap-break-word','text-break'],'text-monospace':['font-mono','font-monospace'],'text-decoration-none':['no-underline','text-decoration-none'],
'border':['border','border'],'border-0':['border-0','border-0'],'border-top':['border-t','border-top'],'border-bottom':['border-b','border-bottom'],'border-left':['border-l','border-start'],'border-right':['border-r','border-end'],'border-top-0':['border-t-0','border-top-0'],'border-bottom-0':['border-b-0','border-bottom-0'],'border-left-0':['border-l-0','border-start-0'],'border-right-0':['border-r-0','border-end-0'],
'rounded':['rounded','rounded'],'rounded-sm':['rounded-sm','rounded-1'],'rounded-lg':['rounded-lg','rounded-3'],'rounded-0':['rounded-none','rounded-0'],'rounded-circle':['rounded-full','rounded-circle'],'rounded-pill':['rounded-full','rounded-pill'],'rounded-top':['rounded-t','rounded-top'],'rounded-bottom':['rounded-b','rounded-bottom'],'rounded-left':['rounded-l','rounded-start'],'rounded-right':['rounded-r','rounded-end'],
'mw-100':['max-w-full','mw-100'],'mh-100':['max-h-full','mh-100'],'vw-100':['w-screen','vw-100'],'vh-100':['h-screen','vh-100'],'min-vw-100':['min-w-screen','min-vw-100'],'min-vh-100':['min-h-screen','min-vh-100'],
'position-relative':['relative','position-relative'],'position-absolute':['absolute','position-absolute'],'position-fixed':['fixed','position-fixed'],'position-sticky':['sticky','position-sticky'],'position-static':['static','position-static'],
'overflow-auto':['overflow-auto','overflow-auto'],'overflow-hidden':['overflow-hidden','overflow-hidden'],'overflow-scroll':['overflow-scroll','overflow-scroll'],'overflow-visible':['overflow-visible','overflow-visible'],
'align-baseline':['align-baseline','align-baseline'],'align-top':['align-top','align-top'],'align-middle':['align-middle','align-middle'],'align-bottom':['align-bottom','align-bottom'],'align-text-top':['align-text-top','align-text-top'],'align-text-bottom':['align-text-bottom','align-text-bottom'],
'sr-only':['sr-only','visually-hidden'],'sr-only-focusable':['not-focus:sr-only','visually-hidden-focusable'],'invisible':['invisible','invisible'],'visible':['visible','visible'],
'shadow':['shadow','shadow'],'shadow-sm':['shadow-sm','shadow-sm'],'shadow-lg':['shadow-lg','shadow-lg'],'shadow-none':['shadow-none','shadow-none'],
'clearfix':['flow-root','clearfix'],'stretched-link':[null,'stretched-link'],'no-gutters':[null,'g-0'],'list-unstyled':[null,'list-unstyled'],'small':[null,'small'],'lead':[null,'lead'],'x-small':[null,null],'micro':[null,null],
};
module.exports=function(c){let m;
 if(m=c.match(new RegExp(`^([mp])([trblxy]?)(?:-(${BP}))?-(n?)(\\d(?:\\.5)?|auto)$`))){const[,p,s,b,n,v]=m;if(!(v in SP))return{fam:'spacing',tw:null,bs5:null};
  const tw=`${pre(b)}${n?'-':''}${p}${s}-${SP[v]}`;const s5=s==='l'?'s':s==='r'?'e':s;const bs5=`${p}${s5}${b?'-'+b:''}-${n}${v}`;return{fam:'spacing',tw,bs5}}
 if(m=c.match(new RegExp(`^d(?:-(${BP}))?-(.+)$`))&&!c.startsWith('d-print')&&D[c.match(new RegExp(`^d(?:-(?:${BP}))?-(.+)$`))[1]]){m=c.match(new RegExp(`^d(?:-(${BP}))?-(.+)$`));return{fam:'display',tw:pre(m[1])+D[m[2]],bs5:c}}
 if(m=c.match(new RegExp(`^flex(?:-(${BP}))?-(.+)$`)))if(FX[m[2]])return{fam:'flex',tw:pre(m[1])+FX[m[2]],bs5:c};
 if(m=c.match(new RegExp(`^justify-content(?:-(${BP}))?-(\\w+)$`)))if(J[m[2]])return{fam:'flex',tw:`${pre(m[1])}justify-${J[m[2]]}`,bs5:c};
 if(m=c.match(new RegExp(`^align-(items|self|content)(?:-(${BP}))?-(\\w+)$`)))if(A[m[3]]||J[m[3]])return{fam:'flex',tw:`${pre(m[2])}${m[1]==='items'?'items':m[1]==='self'?'self':'content'}-${A[m[3]]||J[m[3]]}`,bs5:c};
 if(m=c.match(new RegExp(`^text(?:-(${BP}))?-(left|right|center)$`)))return{fam:'text',tw:`${pre(m[1])}text-${m[2]}`,bs5:`text${m[1]?'-'+m[1]:''}-${m[2]==='left'?'start':m[2]==='right'?'end':'center'}`};
 if(m=c.match(new RegExp(`^float(?:-(${BP}))?-(left|right|none)$`)))return{fam:'position',tw:`${pre(m[1])}float-${m[2]}`,bs5:`float${m[1]?'-'+m[1]:''}-${m[2]==='left'?'start':m[2]==='right'?'end':'none'}`};
 if(m=c.match(/^([wh])-(25|50|75|100|auto)$/))return{fam:'sizing',tw:`${m[1]}-${{25:'1/4',50:'1/2',75:'3/4',100:'full',auto:'auto'}[m[2]]}`,bs5:c};
 if(m=c.match(/^(text|bg|border)-((?:primary|secondary|success|danger|warning|info|light|dark|brand|gray|accent-[ab])(?:-\d{3})?|white|black|muted|body|transparent|black-50|white-50)$/))return{fam:'color',tw:c,bs5:c};
 if(c in fixed){const fam=/^(border|rounded)/.test(c)?'border':/^(position|overflow|align|clearfix)/.test(c)?'position':/^(sr-only|stretched|invis|vis)/.test(c)?'a11y':/^shadow/.test(c)?'shadow':/^(mw|mh|vw|vh|min)/.test(c)?'sizing':c==='no-gutters'?'grid':'text';return{fam,tw:fixed[c][0],bs5:fixed[c][1]}}
 if(/^h[1-6]$/.test(c))return{fam:'text',tw:null,bs5:c};
 if(/^(row|container(-fluid)?|col(-.*)?|offset-.*|order-.*)$/.test(c))return{fam:'grid',tw:null,bs5:c};
 if(/^(btn|card|alert|badge|form-|input-group|nav|navbar|dropdown|modal|table|list-group|media|pagination|page-|progress|custom-|close|collapse|spinner|tooltip|popover|breadcrumb|carousel|pgn__|jumbotron)/.test(c))return{fam:'component',tw:null,bs5:null};
 return{fam:'other',tw:null,bs5:null};
}
