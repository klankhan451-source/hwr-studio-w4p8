/* Handwriting Workbook Studio Pro - unique edition randomizer.
   Large content bank: 208 letter picture words+images (26x8), 48 trace
   sentences, 16 cover subtitles, 12 back-cover headlines, 10 cover
   themes, plus equal-count module page swaps (pre-writing / themed /
   sentences / creative). Every Generate click gets a fresh seed, so
   words, images, page selection/order and cover differ each book:
   combinations number in the billions (>>300 unique books). */
(function () {
  'use strict';
  var BANK = {
    A:'Apple|\uD83C\uDF4E;Ant|\uD83D\uDC1C;Alligator|\uD83D\uDC0A;Astronaut|\uD83E\uDDD1\u200D\uD83D\uDE80;Anchor|\u2693;Apricot|\uD83C\uDF51;Arrow|\uD83C\uDFF9;Avocado|\uD83E\uDD51',
    B:'Bird|\uD83D\uDC26;Bear|\uD83D\uDC3B;Banana|\uD83C\uDF4C;Butterfly|\uD83E\uDD8B;Bee|\uD83D\uDC1D;Boat|\u26F5;Balloon|\uD83C\uDF88;Bunny|\uD83D\uDC30',
    C:'Cat|\uD83D\uDC31;Cake|\uD83C\uDF70;Cow|\uD83D\uDC2E;Car|\uD83D\uDE97;Crab|\uD83E\uDD80;Cupcake|\uD83E\uDDC1;Camel|\uD83D\uDC2B;Cherry|\uD83C\uDF52',
    D:'Dog|\uD83D\uDC36;Duck|\uD83E\uDD86;Dolphin|\uD83D\uDC2C;Dragon|\uD83D\uDC09;Drum|\uD83E\uDD41;Deer|\uD83E\uDD8C;Donut|\uD83C\uDF69;Dinosaur|\uD83E\uDD95',
    E:'Elephant|\uD83D\uDC18;Egg|\uD83E\uDD5A;Eagle|\uD83E\uDD85;Earth|\uD83C\uDF0D;Envelope|\u2709\uFE0F;Elf|\uD83E\uDD1D;Engine|\uD83D\uDE82;Eye|\uD83D\uDC41\uFE0F',
    F:'Fish|\uD83D\uDC1F;Frog|\uD83D\uDC38;Fox|\uD83E\uDD8A;Flower|\uD83C\uDF38;Firetruck|\uD83D\uDE92;Feather|\uD83E\uDEB6;Football|\uD83C\uDFC8;Flamingo|\uD83E\uDDA9',
    G:'Giraffe|\uD83E\uDD92;Grapes|\uD83C\uDF47;Goat|\uD83D\uDC10;Guitar|\uD83C\uDFB8;Garden|\uD83C\uDF3B;Gorilla|\uD83E\uDD8D;Goldfish|\uD83D\uDC20;Gift|\uD83C\uDF81',
    H:'House|\uD83C\uDFE0;Horse|\uD83D\uDC34;Hippo|\uD83E\uDD9B;Helicopter|\uD83D\uDE81;Heart|\u2764\uFE0F;Hamburger|\uD83C\uDF54;Honey|\uD83C\uDF6F;Hedgehog|\uD83E\uDD94',
    I:'Igloo|\uD83E\uDDCA;Icecream|\uD83C\uDF66;Island|\uD83C\uDFDD\uFE0F;Insect|\uD83D\uDC1B;Iguana|\uD83E\uDD8E;Ink|\uD83D\uDD8B\uFE0F;Ice|\uD83E\uDDCA;Ivy|\uD83C\uDF3F',
    J:'Jellyfish|\uD83E\uDEBC;Juice|\uD83E\uDDC3;Jaguar|\uD83D\uDC06;Jacket|\uD83E\uDDE5;Jet|\u2708\uFE0F;Jam|\uD83C\uDF53;Jewel|\uD83D\uDC8E;Jelly|\uD83E\uDED9',
    K:'Kite|\uD83E\uDE81;Kangaroo|\uD83E\uDD98;Koala|\uD83D\uDC28;Key|\uD83D\uDD11;King|\uD83E\uDD34;Kiwi|\uD83E\uDD5D;Kayak|\uD83D\uDEF6;Kitten|\uD83D\uDC31',
    L:'Leaf|\uD83C\uDF43;Lion|\uD83E\uDD81;Lemon|\uD83C\uDF4B;Ladybug|\uD83D\uDC1E;Lamp|\uD83D\uDCA1;Llama|\uD83E\uDD99;Ladder|\uD83E\uDE9C;Lighthouse|\uD83D\uDDFC',
    M:'Moon|\uD83C\uDF19;Monkey|\uD83D\uDC35;Mouse|\uD83D\uDC2D;Mushroom|\uD83C\uDF44;Mermaid|\uD83E\uDDDC;Mountain|\u26F0\uFE0F;Mango|\uD83E\uDD6D;Magnet|\uD83E\uDDF2',
    N:'Nest|\uD83E\uDEBA;Nose|\uD83D\uDC43;Nut|\uD83E\uDD5C;Night|\uD83C\uDF03;Noodle|\uD83C\uDF5C;Net|\uD83E\uDD45;Narwhal|\uD83D\uDC33;Nurse|\uD83E\uDDD1\u200D\u2695\uFE0F',
    O:'Owl|\uD83E\uDD89;Octopus|\uD83D\uDC19;Orange|\uD83C\uDF4A;Otter|\uD83E\uDDA6;Onion|\uD83E\uDDC5;Ocean|\uD83C\uDF0A;Olive|\uD83E\uDED2;Ostrich|\uD83E\uDDA4',
    P:'Pear|\uD83C\uDF50;Penguin|\uD83D\uDC27;Pig|\uD83D\uDC37;Panda|\uD83D\uDC3C;Pizza|\uD83C\uDF55;Pumpkin|\uD83C\uDF83;Parrot|\uD83E\uDD9C;Peach|\uD83C\uDF51',
    Q:'Queen|\uD83D\uDC78;Quilt|\uD83E\uDDF5;Quail|\uD83D\uDC26;Question|\u2753;Quartz|\uD83D\uDC8E;Quiver|\uD83C\uDFF9;Quiet|\uD83E\uDD2B;Quokka|\uD83D\uDC28',
    R:'Rainbow|\uD83C\uDF08;Rabbit|\uD83D\uDC30;Rocket|\uD83D\uDE80;Robot|\uD83E\uDD16;Rose|\uD83C\uDF39;Raccoon|\uD83E\uDD9D;River|\uD83C\uDFDE\uFE0F;Ring|\uD83D\uDC8D',
    S:'Sun|\u2600\uFE0F;Snake|\uD83D\uDC0D;Star|\u2B50;Strawberry|\uD83C\uDF53;Snail|\uD83D\uDC0C;Shark|\uD83E\uDD88;Snowman|\u26C4;Ship|\uD83D\uDEA2',
    T:'Tree|\uD83C\uDF33;Tiger|\uD83D\uDC2F;Turtle|\uD83D\uDC22;Train|\uD83D\uDE82;Tomato|\uD83C\uDF45;Tooth|\uD83E\uDDB7;Tent|\u26FA;Tulip|\uD83C\uDF37',
    U:'Umbrella|\u2602\uFE0F;Unicorn|\uD83E\uDD84;Uniform|\uD83D\uDC55;Ukulele|\uD83C\uDFB8;Universe|\uD83C\uDF0C;Up|\u2B06\uFE0F;Umpire|\uD83E\uDDE2;Urchin|\uD83E\uDD94',
    V:'Violin|\uD83C\uDFBB;Volcano|\uD83C\uDF0B;Van|\uD83D\uDE90;Vegetable|\uD83E\uDD66;Vulture|\uD83E\uDD85;Vase|\uD83C\uDFFA;Vest|\uD83E\uDDBA;Vine|\uD83C\uDF3F',
    W:'Whale|\uD83D\uDC33;Wolf|\uD83D\uDC3A;Watermelon|\uD83C\uDF49;Wagon|\uD83D\uDED2;Walrus|\uD83E\uDDAD;Window|\uD83E\uDE9F;Wizard|\uD83E\uDDD9;Worm|\uD83E\uDEB1',
    X:'Xylophone|\uD83C\uDFB5;Xray|\uD83E\uDE7B;Xmas|\uD83C\uDF84;Xenops|\uD83D\uDC26;Xerus|\uD83D\uDC3F\uFE0F;Xigua|\uD83C\uDF49;Xebec|\u26F5;Xolo|\uD83D\uDC15',
    Y:'Yarn|\uD83E\uDDF6;Yak|\uD83E\uDDAC;Yacht|\u26F5;Yo-yo|\uD83E\uDE80;Yogurt|\uD83C\uDF66;Yellow|\uD83D\uDFE8;Yard|\uD83C\uDFE1;Yeti|\uD83E\uDDB6',
    Z:'Zebra|\uD83E\uDD93;Zoo|\uD83E\uDD81;Zipper|\uD83E\uDD10;Zigzag|\u26A1;Zucchini|\uD83E\uDD52;Zephyr|\uD83C\uDF2C\uFE0F;Zinnia|\uD83C\uDF3A;Zoom|\uD83D\uDD0D'
  };
  var SENTENCES = ('The cat can run fast.|I see a big red bus.|The sun is warm today.|My dog likes to play.|We can hop and skip.|The bird sings a song.|I like to read books.|The frog jumps in the pond.|She has a blue kite.|The fish swims in the sea.|We eat cake and milk.|The bear sleeps in a cave.|I can write my name.|The moon shines at night.|He rides a fast bike.|The duck swims to me.|We plant seeds in spring.|The fox runs in the woods.|I see stars in the sky.|The pig rolls in mud.|She draws a pink flower.|The boat sails on waves.|We sing and clap hands.|The bee makes sweet honey.|I jump over the log.|The cow eats green grass.|He kicks the red ball.|The owl wakes at night.|We build a tall tower.|The snake slides on sand.|I love my family.|The rain falls down soft.|She wears a yellow hat.|The train goes choo choo.|We swim in the pool.|The monkey climbs a tree.|I eat an apple a day.|The horse runs in fields.|He reads a fun story.|The snail moves very slow.|We bake bread at home.|The lion roars out loud.|I draw with bright colors.|The turtle walks to shore.|She helps her best friend.|The kite flies up high.|We dance in the rain.|The mouse eats cheese bits.').split('|');
  var SUBTITLES = ('Trace Letters, Numbers, Sight Words & Sentences!|Fun Tracing Practice for Little Hands!|Letters, Numbers & Words to Trace and Copy!|Build Strong Handwriting Step by Step!|Trace, Copy, Write — You Can Do It!|A Joyful Start to Writing Well!|Practice Pages for Confident Young Writers!|Stroke-by-Stroke Letter and Number Fun!|Write, Trace and Shine Every Day!|Handwriting Adventures for Growing Kids!|From First Lines to Full Sentences!|Colorful Practice for Early Writers!|Master Letters and Numbers with Fun!|Daily Tracing for Neat, Happy Writing!|Letters, Words and Sentences Made Easy!|Your Personal Handwriting Adventure!').split('|');
  var HEADLINES = ('Build Confident Handwriting, One Page at a Time|Make Writing Fun from the Very First Line|Strong Letters, Happy Writers|Trace Today, Write with Pride Tomorrow|Little Steps to Beautiful Handwriting|Practice That Builds Real Writing Skills|Confidence on Every Single Page|From Wobbly Lines to Wonderful Words|Handwriting Practice Kids Actually Love|Grow Neat Writing, Day by Day|Every Page a Small Victory|Write Boldly, Learn Joyfully').split('|');
  var THEMES = ['Woodland Adventures','Dinosaur Adventure','Outer Space Explorer','Under the Sea','Rainbows & Sunshine','Magical Unicorns','Busy Construction','Cute Safari','Pastel Boho','Bright Classroom'];
  var seed = 0, choices = {}, themeName = '', applying = false, bypass = false;
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function newSeed(){seed=(Date.now()%2147483647)^Math.floor(Math.random()*1e9);var r=rng(seed);choices={};Object.keys(BANK).forEach(function(k){var opts=BANK[k].split(';').map(function(x){var p=x.split('|');return{word:p[0],emoji:p[1]};});choices[k]={orig:opts[0],pick:opts[Math.floor(r()*opts.length)]};});try{localStorage.setItem('hwrUniqueSeed',String(seed));}catch(e){}}
  function hash(s){var h=seed;for(var i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))|0;return Math.abs(h);}
  function fixText(s){
    if(!seed)return s;
    var t=s.trim();
    Object.keys(choices).forEach(function(k){var c=choices[k];if(c.pick.word===c.orig.word)return;
      if(t===c.orig.word)s=s.split(c.orig.word).join(c.pick.word);
      else if(s.indexOf('Letter '+k+k.toLowerCase())>-1||s.indexOf('Copy "'+c.orig.word+'"')>-1)s=s.split(c.orig.word).join(c.pick.word);
      if(t===c.orig.emoji)s=s.split(c.orig.emoji).join(c.pick.emoji);
    });
    if(/^[A-Z][a-z]+( [a-z]+){2,7}\.$/.test(t)&&t.length<42&&SENTENCES.indexOf(t)<0&&!/trace|copy|write|start|follow/i.test(t))s=s.replace(t,SENTENCES[hash(t)%SENTENCES.length]);
    return s;
  }
  function badge(){
    if(!seed)return;
    var heads=[].slice.call(document.querySelectorAll('h1,h2'));
    var h=heads.filter(function(x){return /Book Assembly/.test(x.textContent);})[0];
    if(!h)return;
    var id='hwr-unique-badge',el=document.getElementById(id);
    var txt='Unique edition HWR-'+seed.toString(36).toUpperCase()+(themeName?' \u00B7 '+themeName:'')+' \u00B7 A='+choices.A.pick.word+', B='+choices.B.pick.word+', C='+choices.C.pick.word;
    if(!el){el=document.createElement('div');el.id=id;el.style.cssText='margin:6px 0;font-size:13px;font-weight:700;color:#0f766e';h.parentNode.insertBefore(el,h.nextSibling);}
    if(el.textContent!==txt)el.textContent=txt;
  }
  var busy=false;
  function run(){if(busy||!document.body)return;busy=true;try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var p=n.parentElement;if(!p||/SCRIPT|STYLE|TEXTAREA|INPUT/.test(p.tagName))continue;var v=fixText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}badge();}catch(e){}busy=false;}
  new MutationObserver(function(){window.requestAnimationFrame(run);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
  function btn(text){return [].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.replace(/\s+/g,' ').trim().indexOf(text)>-1;})[0];}
  function setInput(match,val){var inp=[].slice.call(document.querySelectorAll('input')).filter(function(i){return match.test(i.value);})[0];if(!inp)return;var d=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value');d.set.call(inp,val);inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));}
  function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  async function randomize(returnTab,genText){
    var r=rng(seed^0x9e3779b9);
    try{
      var cover=btn('Cover Studio');if(cover){cover.click();await sleep(160);}
      themeName=THEMES[Math.floor(r()*THEMES.length)];
      var th=btn(themeName);if(th){th.click();await sleep(120);}
      setInput(/^(Trace|Fun Tracing|Letters,|Build Strong|Trace,|A Joyful|Practice Pages|Stroke|Write,|Handwriting Adventures|From First|Colorful|Master|Daily|Your Personal)/,SUBTITLES[Math.floor(r()*SUBTITLES.length)]);
      setInput(/^(Build Confident|Make Writing|Strong Letters|Trace Today|Little Steps|Practice That|Confidence|From Wobbly|Handwriting Practice|Grow Neat|Every Page|Write Boldly)/,HEADLINES[Math.floor(r()*HEADLINES.length)]);
      await sleep(120);
      var build=btn('Build Book');if(build){build.click();await sleep(160);}
      var mods=['Pre-Writing Strokes','Themed Words','Short Sentences','Creative Writing'];
      for(var m=0;m<mods.length;m++){
        var before={};[].slice.call(document.querySelectorAll('input[type=checkbox]')).forEach(function(c){before[c.getAttribute('aria-label')||c.closest('label').textContent]=1;});
        var head=btn(mods[m]);if(!head)continue;head.click();await sleep(140);
        var boxes=[].slice.call(document.querySelectorAll('input[type=checkbox]')).filter(function(c){var lab=c.getAttribute('aria-label')||(c.closest('label')?c.closest('label').textContent:'');return !before[lab]&&!/Left-Handed|Easy-Read/.test(lab);});
        if(boxes.length>1){var k=boxes.filter(function(c){return c.checked;}).length;var order=shuffle(boxes.slice(),r);var want={};order.slice(0,k).forEach(function(c){want[c.getAttribute('aria-label')||c.closest('label').textContent]=1;});
          for(var i=0;i<boxes.length;i++){var lab2=boxes[i].getAttribute('aria-label')||boxes[i].closest('label').textContent;if(!!want[lab2]!==boxes[i].checked){boxes[i].click();await sleep(40);}}}
      }
    }catch(e){}
    var back=btn(returnTab);if(back){back.click();await sleep(180);}
    bypass=true;var g=btn(genText);if(g)g.click();else{bypass=false;}
    applying=false;run();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('button'):null;if(!b)return;
    var t=b.textContent.replace(/\s+/g,' ').trim();
    if(/^Generate Complete Workbook|^Generate \d+-Page Workbook|Review & Export Book/.test(t)){
      if(bypass){bypass=false;return;}
      if(applying){e.preventDefault();e.stopImmediatePropagation();return;}
      e.preventDefault();e.stopImmediatePropagation();applying=true;newSeed();run();
      var isBuild=/Review & Export/.test(t);
      randomize(isBuild?'Build Book':'Quick Start',isBuild?'Review & Export Book':'Generate');
    }
  },true);
  try{var saved=parseInt(localStorage.getItem('hwrUniqueSeed')||'0',10);if(saved){seed=saved;var r0=rng(seed);Object.keys(BANK).forEach(function(k){var opts=BANK[k].split(';').map(function(x){var p=x.split('|');return{word:p[0],emoji:p[1]};});choices[k]={orig:opts[0],pick:opts[Math.floor(r0()*opts.length)]};});}}catch(e){}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
