const h = React.createElement;
const ITEMS = [
  ['Track jacket','Men','jacket',150,'L'],
  ['Baggy cargo denim','Men','jeans',120,'32'],
  ['Chunky silver chain','Jewellery','chain',45,'one size'],
  ['Faded racer tee','Women','tee',60,'S'],
  ['Pleated mini skirt','Women','skirt',75,'M'],
  ['Low-rise flare jeans','Women','jeans',110,'28'],
  ['Boxy graphic tee','Men','tee',65,'XL'],
  ['Silver hoop earrings','Jewellery','hoops',30,'one size'],
  ['Chunky band ring','Jewellery','ring',25,'7']
];
const MORE = [
  ...[['Washed hoodie','hoodie',140,'L'],['Carpenter shorts','shorts',80,'34'],['Coach jacket','jacket',130,'M'],['Heavyweight tee','tee',55,'M'],['Straight-leg denim','jeans',115,'34'],['Zip hoodie','hoodie',150,'XL'],['Mesh shorts','shorts',60,'L']].map(([n,k,p,s]) => [n,'Men',k,p,s]),
  ...[['Slip dress','dress',95,'S'],['Cropped hoodie','hoodie',100,'M'],['Denim shorts','shorts',70,'28'],['Leather-look jacket','jacket',160,'S'],['Baby tee','tee',45,'XS'],['Wide-leg jeans','jeans',125,'30'],['Cargo skirt','skirt',85,'M']].map(([n,k,p,s]) => [n,'Women',k,p,s]),
  ...[['Rope chain','chain',55],['Pearl necklace','chain',50],['Mini hoops','hoops',25],['Statement hoops','hoops',40],['Signet ring','ring',35],['Stacking band','ring',20],['Chain bracelet','chain',30]].map(([n,k,p]) => [n,'Jewellery',k,p,'one size'])
];
const art = k => h('div',{className:'art','aria-hidden':true},h('i',{className:k}));
const cut = (label,k,style) => h('div',{className:'cut',style},art(k),label);

addEventListener('pointermove', e => {
  document.documentElement.style.setProperty('--x', e.clientX + 'px');
  document.documentElement.style.setProperty('--y', e.clientY + 'px');
},{passive:true});

function App(){
  const [who,setWho] = React.useState('All');
  React.useEffect(() => { document.documentElement.dataset.look = who; },[who]);

  // Collage to grid: scroll position moves each hero photo onto its product card
  React.useEffect(() => {
    const cuts = [...document.querySelectorAll('.cut')];
    const cards = [...document.querySelectorAll('.item')].slice(0,cuts.length);
    const rotate = [-7,6,-3];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // layout position, ignoring any transform
    const box = el => {
      let x = 0, y = 0;
      for (let n = el; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return {x:x+el.offsetWidth/2, y:y+el.offsetHeight/2, w:el.offsetWidth, h:el.offsetHeight};
    };
    const move = () => {
      if (who !== 'All' || still) return;
      const end = Math.max(box(document.getElementById('new')).y - box(document.getElementById('new')).h/2 - 40, 250);
      const p = Math.min(Math.max(scrollY/end,0),1);
      const e = p*p*(3-2*p);
      cuts.forEach((c,i) => {
        const a = box(c), b = box(cards[i].querySelector('.art'));
        c.classList.toggle('moving', p > 0);
        c.style.transform = `translate(${(b.x-a.x)*e}px,${(b.y-a.y)*e}px) rotate(${rotate[i]*(1-e)}deg) scale(${(1+(b.w/a.w-1)*e)*(1-.21*e)},${1+(b.h/a.h-1)*e})`;
        c.style.visibility = p === 1 ? 'hidden' : 'visible';
        cards[i].style.opacity = p === 1 ? 1 : 0;
      });
    };
    move();
    addEventListener('scroll',move,{passive:true});
    addEventListener('resize',move);
    return () => {
      removeEventListener('scroll',move);
      removeEventListener('resize',move);
      cuts.forEach((c,i) => { c.style.transform = `rotate(${rotate[i]}deg)`; c.style.visibility = 'visible'; c.classList.remove('moving'); });
      cards.forEach(c => c.style.opacity = 1);
    };
  },[who]);
  return h(React.Fragment,null,
    h('nav',null,h('span',{className:'logo'},'VOLT RACK'),
      h('div',null,h('a',{href:'#new'},'New arrivals'),h('a',{href:'#order'},'How to order'))),
    h('section',{className:'hero'},
      h('div',null,
        h('h1',null,'Worn before. Styled now.'),
        h('p',{style:{margin:'18px 0 24px'}},'Thrifted streetwear and jewellery for men and women. Most pieces are one of one.'),
        h('a',{className:'btn',href:'#new'},'Browse new arrivals')),
      h('div',{className:'collage'},
        cut('that jacket','jacket',{width:'56%',height:250,left:0,top:20,transform:'rotate(-7deg)'}),
        cut('those jeans','jeans',{width:'46%',height:230,right:0,top:0,transform:'rotate(6deg)'}),
        cut('this tee','tee',{width:'44%',height:180,right:'14%',bottom:0,transform:'rotate(-3deg)'}))),
    h('div',{className:'strip'},'One of one. Gone when it’s gone.'),
    h('section',{id:'new'},
      h('h2',null,'New arrivals'),
      h('div',{className:'filters'},['All','Men','Women','Jewellery'].map(f =>
        h('button',{key:f,'aria-pressed':who===f,onClick:()=>setWho(f)},f))),
      h('div',{className: who==='Jewellery' ? 'grid' : who==='All' ? 'grid rack' : 'grid rack two'},(who==='All' ? ITEMS.filter(i => i[1]!=='Jewellery') : [...ITEMS,...MORE].filter(i => i[1]===who)).map(([name,g,k,price,size]) =>
        h('article',{className:'item',key:name},h('span',{className:'hanger','aria-hidden':true}),art(k),h('h3',null,name),h('p',null,`GH₵${price}, size ${size}`))))),
    h('section',{id:'order'},
      h('h2',null,'How to order'),
      h('ol',null,
        h('li',null,'Screenshot the piece you want.'),
        h('li',null,'Send it to us by DM. Our handles are coming soon.'),
        h('li',null,'We confirm it’s still available, then arrange payment and delivery.'))),
    h('footer',null,h('p',{className:'logo'},'VOLT RACK'),h('p',null,'Instagram and TikTok coming soon.')));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
