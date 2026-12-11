{
/* ============ WORLDS ============ */
const WORLDS=[
 {id:'mystery',hue:'#b8324b',en:'Mystery & Investigation',ar:'الغموض والتحقيق',ben:'Cases, liars, locked rooms and real historical riddles.',bar:'قضايا وكاذبون وغرف مغلقة وألغاز تاريخية حقيقية.'},
 {id:'psych',hue:'#c93f78',en:'Psychology & Behaviour',ar:'علم النفس والسلوك',ben:'Run experiments on your own mind.',bar:'أجرِ تجارب على عقلك أنت.'},
 {id:'history',hue:'#b8662a',en:'History & Civilisations',ar:'التاريخ والحضارات',ben:'Walk through cities and choices of the past.',bar:'تجوّل في مدن الماضي واختياراته.'},
 {id:'science',hue:'#2f6be0',en:'Science & the Universe',ar:'العلوم والكون',ben:'Planets, bodies and the physics of everyday life.',bar:'كواكب وأجسام وفيزياء الحياة اليومية.'},
 {id:'geo',hue:'#13897a',en:'Geography & Cultures',ar:'الجغرافيا والثقافات',ben:'Maps, countries, customs and clever buildings.',bar:'خرائط ودول وعادات ومبانٍ ذكية.'},
 {id:'lang',hue:'#6f4ee6',en:'Language & Words',ar:'اللغة والكلمات',ben:'Where words come from and why they behave.',bar:'من أين تأتي الكلمات ولماذا تتصرف هكذا.'},
 {id:'brain',hue:'#a1701b',en:'Brain Gym',ar:'صالة تمارين العقل',ben:'Memory, logic, patterns and lateral leaps.',bar:'ذاكرة ومنطق وأنماط وقفزات جانبية.'},
 {id:'create',hue:'#d4552c',en:'Creativity & Imagination',ar:'الإبداع والخيال',ben:'Stories you steer and things you make.',bar:'قصص توجّهها وأشياء تصنعها.'},
 {id:'islam',hue:'#16704d',en:'Islamic Knowledge & Reflection',ar:'المعرفة الإسلامية والتأمل',ben:'Quran, Prophets, tajweed and civilisation.',bar:'القرآن والأنبياء والتجويد والحضارة.'}];
const WM=Object.fromEntries(WORLDS.map(w=>[w.id,w]));
const AM=Object.fromEntries(ACTS.map(a=>[a.id,a]));

/* ============ STRINGS ============ */
const STR={
en:{brand:'Cabinet of Wonders',home:'Explore',worlds:'Worlds',journal:'Journal',treasures:'Treasures',car:'Car',heroT:'What will you discover today?',heroP:'Nine rooms of puzzles, stories, experiments and journeys. Open a door and see what is behind it.',surprise:'Surprise me',any:'Any length',quick:'Quick · 2–5 min',mini:'Mini adventure · 5–10 min',deep:'Deep exploration · 10–20 min',q_s:'Quick',m_s:'Mini',d_s:'Deep',bored:"I'm bored",boredS:'Something good, right now',brainB:'Challenge my brain',brainS:'An unexpected puzzle',weird:'Teach me something weird',weirdS:'A true, strange fact',somewhere:'Take me somewhere',somewhereS:'A place or a time',cont:'Continue exploring',contS:'Pick up where you left off',contNone:'Nothing in progress',daily:"Today's discovery",dailyS:'One question, one fact. A new one each day.',forYou:'Picked for you',gen:'Random activity generator',genP:'Spin three dials and play whatever comes up.',spin:'Spin',play:'Play',allWorlds:'All worlds',fact:'Fact',fiction:'Fiction',min:'min',next:'Next',check:'Check',hint:'Hint',reveal:'Reveal',close:'Close',back:'Back to the cabinet',different:'Something different',again:'Play again',xp:'XP',discovered:'What you discovered',howWas:'How was it?',easy:'Too easy',right:'Just right',hard:'Too hard',more:'More like this',saved:'Saved to your journal',newBadge:'New badge',newItem:'New curiosity',bonus:'Unexpected find!',pause:'You have made {n} discoveries this session. A good moment to pause, or keep going if you like.',score:'Score',level:'Level',settings:'Settings',lang:'Language',theme:'Appearance',auto:'Auto',light:'Light',dark:'Dark',backup:'Backup',copy:'Copy progress',paste:'Restore from text',reset:'Start over',resetQ:'Erase all progress on this device? Type ERASE to confirm.',copied:'Copied',restored:'Progress restored',bad:'That text did not look like a backup',jEmpty:'Your journal fills up as you discover things. Finish an activity to add your first page.',all:'All',writing:'My writing',stats:'Your explorations',done:'Finished',xpT:'Total XP',items:'Curiosities',badges:'Badges',coll:'Curiosity cabinet',collP:'Each world hides four curiosities. Rare ones appear unexpectedly.',locked:'Not found yet',carT:'Car Mode',carP:'Audio only. Facts, questions and stories are read aloud; answers are revealed after a pause for you to think. No screen needed once it starts.',carStart:'Start listening',short:'About 5 min',long:'About 12 min',carStop:'Stop',carPause:'Pause',carResume:'Resume',carSkip:'Skip',carMic:'Answer aloud',carSafe:'Set it up before you drive. Never look at or touch the screen while driving.',contentEn:'Activity content is in English.',worldOf:'{n} activities',progress:'{d} of {n} finished',resume:'Resume',start:'Start',unlock:'Open',open:'Look closer',accuse:'Make your accusation',evidence:'Evidence',people:'Statements',solved:'Case closed',tryAgain:'Not yet, try again',giveUp:'Show me',gotIt:'I got it',notThis:'Not this time',words:'{n} words',save:'Save',newPrompt:'Another prompt',wordsNeed:'Write at least {n} words',exactly:'Exactly {n} words, please',tapStars:'Tap a star, then another, to connect them.',undo:'Undo',clear:'Clear',name:'Name',legend:'Its legend in one line',weight:'Weight on Earth (kg)',mass:'Same mass, different worlds',tapMap:'Tap the map where you think it is.',km:'km away',pts:'points',round:'Round {i} of {n}',moreClue:'Another clue',clue:'Clue {i}',ready:'Ready? Watch closely.',yourTurn:'Your turn.',lenReached:'You reached a sequence of {n}.',stroop1:'Round 1: tap the colour of the ink.',stroop2:'Round 2: same task. Watch out.',stroopR:'Matching words: {a} ms on average. Clashing words: {b} ms. Your brain spent {c} ms fighting itself.',go:'Go',predict:'Your answer',seeVerse:'Read the verse',reflectQ:'A question to carry with you',write:'Write',order:'Tap the items in order, earliest first.',checkOrder:'Check order',restart:'Start again',inProgress:'In progress',daysAgo:'Today',weirdT:'Something weird',another:'Another one',fromJ:'Discovered',readMore:'Explanation',recent:'Recently discovered',none:'Nothing yet'},
ar:{brand:'خزانة العجائب',home:'استكشف',worlds:'العوالم',journal:'اليوميات',treasures:'الكنوز',car:'السيارة',heroT:'ماذا ستكتشف اليوم؟',heroP:'تسع غرف من الألغاز والقصص والتجارب والرحلات. افتح بابًا وانظر ماذا خلفه.',surprise:'فاجئني',any:'أي مدة',quick:'سريع · 2–5 دقائق',mini:'مغامرة صغيرة · 5–10 دقائق',deep:'استكشاف عميق · 10–20 دقيقة',q_s:'سريع',m_s:'صغير',d_s:'عميق',bored:'أشعر بالملل',boredS:'شيء ممتع الآن',brainB:'تحدَّ عقلي',brainS:'لغز غير متوقع',weird:'علّمني شيئًا غريبًا',weirdS:'حقيقة غريبة وصحيحة',somewhere:'خذني إلى مكان ما',somewhereS:'مكان أو زمن',cont:'تابع الاستكشاف',contS:'أكمل من حيث توقفت',contNone:'لا شيء قيد التقدم',daily:'اكتشاف اليوم',dailyS:'سؤال واحد وحقيقة واحدة، جديدة كل يوم.',forYou:'مختارة لك',gen:'مولّد النشاط العشوائي',genP:'أدر ثلاثة أقراص والعب ما يظهر.',spin:'أدر',play:'العب',allWorlds:'كل العوالم',fact:'حقيقة',fiction:'خيال',min:'د',next:'التالي',check:'تحقق',hint:'تلميح',reveal:'اكشف',close:'إغلاق',back:'العودة إلى الخزانة',different:'شيء مختلف',again:'العب مجددًا',xp:'نقطة',discovered:'ما اكتشفته',howWas:'كيف كان؟',easy:'سهل جدًا',right:'مناسب',hard:'صعب جدًا',more:'المزيد من هذا',saved:'حُفظ في يومياتك',newBadge:'وسام جديد',newItem:'تحفة جديدة',bonus:'اكتشاف غير متوقع!',pause:'حققت {n} اكتشافات في هذه الجلسة. لحظة جميلة للتوقف، أو تابع إن أحببت.',score:'النتيجة',level:'المستوى',settings:'الإعدادات',lang:'اللغة',theme:'المظهر',auto:'تلقائي',light:'فاتح',dark:'داكن',backup:'نسخة احتياطية',copy:'انسخ التقدم',paste:'استعد من نص',reset:'ابدأ من جديد',resetQ:'مسح كل التقدم على هذا الجهاز؟ اكتب ERASE للتأكيد.',copied:'نُسخ',restored:'استُعيد التقدم',bad:'هذا النص لا يبدو نسخة احتياطية',jEmpty:'تمتلئ يومياتك كلما اكتشفت شيئًا. أنهِ نشاطًا لتضيف صفحتك الأولى.',all:'الكل',writing:'كتاباتي',stats:'استكشافاتك',done:'مكتمل',xpT:'مجموع النقاط',items:'التحف',badges:'الأوسمة',coll:'خزانة التحف',collP:'يخفي كل عالم أربع تحف، وتظهر النادرة فجأة.',locked:'لم تُكتشف بعد',carT:'وضع السيارة',carP:'صوت فقط. تُقرأ الحقائق والأسئلة والقصص بصوت عالٍ، ويُكشف الجواب بعد مهلة للتفكير. لا حاجة للشاشة بعد البدء.',carStart:'ابدأ الاستماع',short:'حوالي 5 دقائق',long:'حوالي 12 دقيقة',carStop:'إيقاف',carPause:'إيقاف مؤقت',carResume:'استئناف',carSkip:'تخطَّ',carMic:'أجب بصوتك',carSafe:'جهّزه قبل القيادة. لا تنظر إلى الشاشة ولا تلمسها أثناء القيادة.',contentEn:'محتوى النشاط باللغة الإنجليزية.',worldOf:'{n} أنشطة',progress:'أكملت {d} من {n}',resume:'تابع',start:'ابدأ',unlock:'افتح',open:'انظر عن قرب',accuse:'وجّه اتهامك',evidence:'الأدلة',people:'الأقوال',solved:'أُغلقت القضية',tryAgain:'ليس بعد، حاول مجددًا',giveUp:'أرني',gotIt:'عرفتها',notThis:'ليس هذه المرة',words:'{n} كلمات',save:'احفظ',newPrompt:'فكرة أخرى',wordsNeed:'اكتب {n} كلمات على الأقل',exactly:'ست كلمات بالضبط من فضلك',tapStars:'المس نجمة ثم أخرى لتصل بينهما.',undo:'تراجع',clear:'امسح',name:'الاسم',legend:'أسطورتها في سطر',weight:'الوزن على الأرض (كغ)',mass:'الكتلة نفسها، عوالم مختلفة',tapMap:'المس الخريطة حيث تظن أنه يقع.',km:'كم بعيدًا',pts:'نقطة',round:'الجولة {i} من {n}',moreClue:'دليل آخر',clue:'الدليل {i}',ready:'استعد وراقب جيدًا.',yourTurn:'دورك.',lenReached:'وصلت إلى تسلسل من {n}.',stroop1:'الجولة 1: المس لون الحبر.',stroop2:'الجولة 2: المهمة نفسها. انتبه.',stroopR:'الكلمات المتطابقة: {a} مللي ثانية في المتوسط. المتعارضة: {b}. صرف دماغك {c} مللي ثانية في مقاومة نفسه.',go:'انطلق',predict:'إجابتك',seeVerse:'اقرأ الآية',reflectQ:'سؤال تحمله معك',write:'اكتب',order:'المس العناصر بالترتيب، الأقدم أولًا.',checkOrder:'تحقق من الترتيب',restart:'ابدأ من جديد',inProgress:'قيد التقدم',daysAgo:'اليوم',weirdT:'شيء غريب',another:'واحدة أخرى',fromJ:'اكتُشف',readMore:'الشرح',recent:'اكتُشف مؤخرًا',none:'لا شيء بعد'}};
const DUR={quick:[2,5],mini:[5,10],deep:[10,20]};

/* ============ STATE ============ */
const KEY='cabinet-of-wonders-v1';
const blank=()=>({v:1,ts:0,xp:0,lang:'en',theme:'auto',dur:'any',done:{},runs:{},journal:[],badges:{},items:[],pref:{w:{},st:{}},facts:[],daily:null,best:{},hist:[],stats:{car:0,writes:0,stars:0,rated:0,reflect:0}});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(blank(),JSON.parse(raw))}catch(e){}
let sess=0,dbRef=null,dbTimer=null;
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
 if(dbRef){clearTimeout(dbTimer);dbTimer=setTimeout(()=>{dbRef.set({json:JSON.stringify(S),ts:S.ts}).catch(()=>{})},1500)}}
window.claude?.hot?.snapshot?.(()=>S);

/* ============ HELPERS ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=()=>S.lang;
const t=(k,v)=>{let s=(STR[L()][k]??STR.en[k]??k);if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};
const tt=o=>o?(o[L()]||o.en):'';
const wn=w=>WM[w][L()];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmtDate=ts=>new Date(ts).toLocaleDateString(L()==='ar'?'ar':'en-GB',{day:'numeric',month:'short'});
const live=m=>{$('#live').textContent=m};
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
const LETTERS='ABCDEFG';

/* ============ ICONS & ART ============ */
const ic={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V10a8 8 0 0 1 16 0v11"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/><path d="M2 21h20"/></svg>',
 worlds:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="3.75"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="3.75"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>',
 journal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M5 19a2 2 0 0 1 2-2h12"/><path d="M9 7h6M9 10.5h4"/></svg>',
 treasures:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 16.6 6.1 20l1.4-6.6-5-4.5 6.6-.7z"/></svg>',
 car:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 18v-3a6 6 0 0 1 12 0v3"/><path d="M18 9a5 5 0 0 1 0 6M20.5 6.5a8.5 8.5 0 0 1 0 11"/><rect x="2" y="15" width="4" height="5" rx="1.5"/><rect x="12" y="15" width="4" height="5" rx="1.5"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5 14 9l7.5 3-7.5 3-2 7.5L10 15l-7.5-3L10 9z"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 brain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v1M19 4l-.7.7M5 4l.7.7"/></svg>',
 compass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
 skip:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg>',
 stop:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="5.5" width="13" height="13" rx="2"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
 resume:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>'};
/* emblems: white line art on the world colour */
const EM={
 mystery:'<circle cx="27" cy="27" r="13" stroke-width="4"/><path d="m37 37 12 12" stroke-width="6"/><circle cx="27" cy="24" r="3.4" fill="#fff" stroke="none"/><path d="M25 26h4l1.6 8h-7.2z" fill="#fff" stroke="none"/>',
 psych:'<path d="M22 50V40c-6-3-10-9-10-16a18 18 0 0 1 36 0c0 4-1 6 3 11l-4 2v6c0 3-3 5-6 5h-6v2"/><path d="M27 17c4 0 6 3 6 6s-3 4-3 7"/><circle cx="30" cy="35" r="1.8" fill="#fff"/>',
 history:'<path d="M10 52h44M14 46h36M16 24h32M32 10 12 22h40z"/><path d="M20 26v18M28 26v18M36 26v18M44 26v18"/>',
 science:'<circle cx="32" cy="32" r="8" fill="#fff" stroke="none"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(-25 32 32)"/><circle cx="52" cy="21" r="3" fill="#fff" stroke="none"/><path d="M14 12v4M12 14h4M50 46v4M48 48h4" stroke-width="2"/>',
 geo:'<circle cx="32" cy="32" r="21"/><ellipse cx="32" cy="32" rx="9" ry="21"/><path d="M11 32h42M15 21h34M15 43h34"/>',
 lang:'<path d="M8 14h28v18H20l-8 7v-7H8z"/><path d="M28 36v6h16l8 7v-7h4V24H40"/><path d="M15 23h14M15 28h8" stroke-width="2.5"/>',
 brain:'<path d="M32 8 52 19v24L32 56 12 43V19z"/><path d="M12 19l20 12 20-12M32 31v25"/>',
 create:'<path d="M48 8C34 14 22 28 18 44l-4 10 9-6C38 42 50 28 52 12z"/><path d="M18 44c6-2 10-6 14-12"/><path d="M42 50h12M48 44v12" stroke-width="2.5"/>',
 islam:'<path d="M32 8l6.5 9.5L50 16l-1.5 11.5L58 34l-9.5 6.5L50 52l-11.5-1.5L32 60l-6.5-9.5L14 52l1.5-11.5L6 34l9.5-6.5L14 16l11.5 1.5z" transform="translate(0 -2)"/><circle cx="32" cy="32" r="8"/>'};
const emb=(w,sz=64)=>`<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EM[w]}</svg>`;
const logo=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 30V14a11 11 0 0 1 22 0v16z" fill="#ff5a3c"/><path d="M10 30V15a6 6 0 0 1 12 0v15z" fill="#120f17"/><circle cx="16" cy="19" r="2.2" fill="#ffd9a8"/><circle cx="13" cy="13" r=".9" fill="#fff"/><circle cx="19" cy="15" r=".7" fill="#fff"/></svg>`;
function heroArt(){
 let st='';for(let i=0;i<46;i++){const x=(i*137.5)%1000,y=(i*71.3)%430,r=(i%5===0)?2.2:1.1;st+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="#fff" ${i%3?'':'class="tw" style="animation-delay:'+(i%7)*.4+'s"'} opacity="${.35+(i%4)*.15}"/>`}
 return `<svg class="scene" viewBox="0 0 1000 620" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1530"/><stop offset="1" stop-color="#3a1f3f"/></linearGradient>
 <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#ff5a3c"/></linearGradient>
 <radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb37a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb37a" stop-opacity="0"/></radialGradient></defs>
 <rect width="1000" height="620" fill="url(#sky)"/>${st}
 <g transform="translate(560 0)">
  <circle cx="230" cy="250" r="220" fill="url(#halo)"/>
  <path d="M60 620V300a170 170 0 0 1 340 0v320z" fill="#2a1f33"/>
  <path d="M100 620V310a130 130 0 0 1 260 0v310z" fill="#0f0c16"/>
  <path d="M100 310a130 130 0 0 1 260 0" fill="none" stroke="#ff5a3c" stroke-width="4"/>
  <g opacity=".95">
   <circle cx="230" cy="250" r="54" fill="none" stroke="#e8c27a" stroke-width="3"/><ellipse cx="230" cy="250" rx="54" ry="20" fill="none" stroke="#e8c27a" stroke-width="2"/><ellipse cx="230" cy="250" rx="20" ry="54" fill="none" stroke="#e8c27a" stroke-width="2"/><path d="M230 180v-30" stroke="#e8c27a" stroke-width="3"/>
   <path d="M140 420h180" stroke="#4b3a55" stroke-width="8"/><path d="M140 520h180" stroke="#4b3a55" stroke-width="8"/>
   <rect x="160" y="370" width="22" height="50" rx="3" fill="#2f6be0"/><rect x="186" y="380" width="18" height="40" rx="3" fill="#16704d"/><rect x="208" y="364" width="24" height="56" rx="3" fill="#b8324b"/><rect x="236" y="384" width="16" height="36" rx="3" fill="#a1701b"/>
   <path d="M270 420v-28a18 18 0 0 1 36 0v28z" fill="#6f4ee6"/><circle cx="288" cy="396" r="6" fill="#ffd9a8"/>
   <path d="M168 520v-40l22-14 22 14v40z" fill="#13897a"/><circle cx="262" cy="496" r="22" fill="#d4552c"/><path d="M252 496h20M262 486v20" stroke="#fff" stroke-width="3"/>
  </g>
  <path d="M230 0v100" stroke="#8a7a95" stroke-width="2"/><path d="M214 100h32l-6 26h-20z" fill="url(#glow)"/><ellipse cx="230" cy="132" rx="40" ry="8" fill="#ffb37a" opacity=".35"/>
 </g>
 <path d="M0 620V560c160-30 320-20 520 10v50z" fill="#0f0c16" opacity=".8"/>
 </svg>`}
function medal(hue){return `<svg class="medal" viewBox="0 0 120 120" aria-hidden="true"><path d="M40 6h16l8 34H48zM64 6h16l-8 34H56z" fill="${hue}" opacity=".6"/><circle cx="60" cy="72" r="40" fill="${hue}"/><circle cx="60" cy="72" r="31" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path d="m60 50 6.5 13.5 15 2-11 10.5 2.7 15L60 84l-13.2 7 2.7-15-11-10.5 15-2z" fill="#fff"/></svg>`}
function ring(p){const r=13,c=2*Math.PI*r;return `<svg class="ring" viewBox="0 0 32 32"><circle cx="16" cy="16" r="${r}" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="16" cy="16" r="${r}" fill="none" stroke="var(--acc)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 16 16)"/></svg>`}

/* ============ LEVELS, BADGES, CURIOSITIES ============ */
const LV=[0,80,200,380,620,920,1300,1800,2400,3200,4200];
const LVN={en:['Wanderer','Seeker','Explorer','Collector','Curator','Scholar','Navigator','Polymath','Sage','Keeper of Wonders','Keeper of Wonders'],ar:['متجوّل','باحث','مستكشف','جامع','أمين متحف','عالِم','ملّاح','موسوعي','حكيم','حارس العجائب','حارس العجائب']};
function level(){let i=0;while(i<LV.length-1&&S.xp>=LV[i+1])i++;const lo=LV[i],hi=LV[i+1]??lo+1000;return{i,name:LVN[L()][i],p:Math.min(1,(S.xp-lo)/(hi-lo)),next:hi}}
const BADGES=[
 {id:'first',en:['First door','Finish your first activity'],ar:['الباب الأول','أنهِ نشاطك الأول'],c:()=>nDone()>=1},
 {id:'detective',en:['Detective','Solve a fictional case or escape room'],ar:['المحقق','حلّ قضية أو غرفة هروب'],c:()=>S.done['m-observatory']||S.done['m-escape']},
 {id:'five',en:['Polymath','Finish activities in 5 worlds'],ar:['الموسوعي','أنهِ أنشطة في 5 عوالم'],c:()=>worldsDone()>=5},
 {id:'tour',en:['Grand tour','Finish something in all 9 worlds'],ar:['الجولة الكبرى','أنهِ شيئًا في العوالم التسعة'],c:()=>worldsDone()>=9},
 {id:'perfect',en:['Sharp eye','A perfect score on a 4+ question challenge'],ar:['العين الحادة','علامة كاملة في تحدٍّ من 4 أسئلة أو أكثر'],c:()=>S.stats.perfect>0},
 {id:'deep',en:['Deep diver','Finish a deep exploration'],ar:['الغوّاص','أنهِ استكشافًا عميقًا'],c:()=>ACTS.some(a=>a.dur==='deep'&&S.done[a.id])},
 {id:'writer',en:['Storyteller','Write three pieces'],ar:['الراوي','اكتب ثلاث قطع'],c:()=>S.stats.writes>=3},
 {id:'stars',en:['Star namer','Draw a constellation'],ar:['مُسمّي النجوم','ارسم كوكبة'],c:()=>S.stats.stars>=1},
 {id:'weird',en:['Collector of oddities','Discover 10 weird facts'],ar:['جامع الغرائب','اكتشف 10 حقائق غريبة'],c:()=>S.facts.length>=10},
 {id:'car',en:['Road scholar','Finish a Car Mode session'],ar:['عالِم الطريق','أكمل جلسة في وضع السيارة'],c:()=>S.stats.car>=1},
 {id:'traveller',en:['Traveller','Finish 3 journeys to places or times'],ar:['الرحّالة','أكمل 3 رحلات إلى أماكن أو أزمنة'],c:()=>ACTS.filter(a=>a.journey&&S.done[a.id]).length>=3},
 {id:'reflect',en:['Reflective heart','Write a reflection on a verse'],ar:['القلب المتأمل','اكتب تأملًا في آية'],c:()=>S.stats.reflect>=1},
 {id:'memory',en:['Elephant memory','Repeat a sequence of 7'],ar:['ذاكرة الفيل','كرّر تسلسلًا من 7'],c:()=>(S.best['b-memory']||0)>=7},
 {id:'honest',en:['Honest critic','Rate 5 activities'],ar:['الناقد الصادق','قيّم 5 أنشطة'],c:()=>S.stats.rated>=5}];
const CUR={mystery:[['Brass key','مفتاح نحاسي'],['Pocket lens','عدسة جيب'],['Sealed letter','رسالة مختومة'],['Stopped watch','ساعة متوقفة']],
 psych:[['Hand mirror','مرآة يد'],['Theatre mask','قناع مسرحي'],['Inkblot card','بطاقة بقعة حبر'],['Tuning fork','شوكة رنانة']],
 history:[['Astrolabe','أسطرلاب'],['Silk-road coin','عملة طريق الحرير'],['Clay tablet','لوح طيني'],['Reed pen','قلم قصب']],
 science:[['Meteorite shard','شظية نيزك'],['Glass prism','منشور زجاجي'],['Ammonite','أمونيت'],['Pendulum','بندول']],
 geo:[['Old compass','بوصلة قديمة'],['Spice tin','علبة توابل'],['Hand-drawn map','خريطة مرسومة باليد'],['Desert rose','وردة الصحراء']],
 lang:[['Inkwell','محبرة'],['Rosetta rubbing','نسخة حجر رشيد'],['Pocket lexicon','معجم جيب'],['Wax seal','ختم شمعي']],
 brain:[['Tangram','تانغرام'],['Puzzle box','صندوق ألغاز'],['Abacus','معداد'],['Labyrinth stone','حجر المتاهة']],
 create:[['Quill','ريشة كتابة'],['Paper lantern','فانوس ورقي'],['Music box','صندوق موسيقى'],['Paintbrush','فرشاة رسم']],
 islam:[['Mihrab tile','بلاطة محراب'],['Misbaha','مسبحة'],['Brass lantern','فانوس نحاسي'],['Calligraphy reed','قلم الخط']]};
const RARE=[['Comet glass','زجاج المذنّب'],['Dragon-scale fossil','أحفورة حرشفية'],['Moon dust vial','قارورة غبار القمر'],['Saffron thread','خيط زعفران'],['Lost page of a rihla','صفحة مفقودة من رحلة'],['Phoenix feather','ريشة العنقاء'],['Ship in a bottle','سفينة في زجاجة'],['Golden astrolabe plate','صفيحة أسطرلاب ذهبية']];
const nDone=()=>Object.keys(S.done).length;
const worldsDone=()=>new Set(Object.keys(S.done).map(id=>AM[id]?.w).filter(Boolean)).size;
const wDone=w=>ACTS.filter(a=>a.w===w&&S.done[a.id]).length;
function checkBadges(){const n=[];for(const b of BADGES)if(!S.badges[b.id]&&b.c()){S.badges[b.id]=Date.now();n.push(b)}return n}
function curSvg(w,rare){const h=rare?'#e8b23a':WM[w].hue;return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${h}"/><circle cx="24" cy="24" r="17" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="${rare?'2 3':'0'}"/><g transform="translate(9 9) scale(.47)">${emb(w,64).replace('<svg','<svg x="0" y="0"')}</g></svg>`}

/* ============ PERSONALISATION ============ */
const P=w=>S.pref.w[w]||(S.pref.w[w]={s:0,f:0,like:0,ease:0});
function affinity(w){const p=P(w);return p.f*1+p.like*2+(p.s?p.f/p.s:0)}
function recommend(n=4,fil){
 const last=S.hist.slice(-3).map(id=>AM[id]?.w);
 const maxA=Math.max(1,...WORLDS.map(w=>affinity(w.id)));
 const cands=ACTS.filter(a=>!fil||fil(a)).map(a=>{const p=P(a.w);let sc=Math.random()*.6;let why='';
  const aff=affinity(a.w)/maxA;sc+=aff*1.2;
  if(!S.done[a.id]){sc+=1}else sc-=1.5;
  if(last.includes(a.w))sc-=.9;
  if(!p.s){sc+=.5;why='new'} else if(aff>.6)why='like';
  const st=S.pref.st[a.style]||0;sc+=Math.min(st,5)*.08;
  if(p.ease<0&&a.diff>=2)sc+=.4; if(p.ease>0&&a.diff===1)sc+=.4;
  if(S.dur!=='any'&&a.dur!==S.dur)sc-=2;
  if(!why)why=(p.ease&&((p.ease<0&&a.diff>=2)||(p.ease>0&&a.diff===1)))?'pace':'diff';
  return{a,sc,why}}).sort((x,y)=>y.sc-x.sc);
 const out=[],seen=new Set();for(const c of cands){if(seen.has(c.a.w))continue;seen.add(c.a.w);out.push(c);if(out.length>=n)break}return out}
const WHY={en:{new:'A world you have not opened yet',like:'Because you enjoy {w}',pace:'Matched to your pace',diff:'Something different'},ar:{new:'عالم لم تفتحه بعد',like:'لأنك تستمتع بـ{w}',pace:'مناسب لإيقاعك',diff:'شيء مختلف'}};
const whyTxt=(c)=>WHY[L()][c.why].replace('{w}',wn(c.a.w));

/* ============ SHELL ============ */
let view='home',viewArg=null;
function applyLang(){document.documentElement.lang=L();document.documentElement.dir=L()==='ar'?'rtl':'ltr';
 const th=S.theme;if(th==='auto'){if(document.documentElement.dataset.mine)delete document.documentElement.dataset.theme}else{document.documentElement.dataset.theme=th;document.documentElement.dataset.mine=1}}
function shell(){
 $('#brand').innerHTML=logo+'<span>'+esc(t('brand'))+'</span>';
 const lv=level();$('#lvlBtn').innerHTML=ring(lv.p)+`<span><b>${esc(lv.name)}</b><span class="xpn"> · ${S.xp} ${esc(t('xp'))}</span></span>`;
 $('#lvlBtn').setAttribute('aria-label',t('level')+' '+(lv.i+1));
 $('#setBtn').innerHTML=ic.gear;$('#setBtn').setAttribute('aria-label',t('settings'));
 $('#nav').innerHTML=['home','worlds','journal','treasures','car'].map(v=>`<button data-nav="${v}" ${view===v||(v==='worlds'&&view==='world')?'aria-current="page"':''}>${ic[v]}<span>${esc(t(v))}</span></button>`).join('')}
function go(v,arg){view=v;viewArg=arg;render();window.scrollTo(0,0)}
function render(){applyLang();shell();const m=$('#main');
 m.innerHTML=({home:vHome,worlds:vWorlds,world:vWorld,journal:vJournal,treasures:vTreasures,car:vCar}[view]||vHome)(viewArg);
 if(view==='home')bindDaily()}

const durTag=a=>`<span class="tag">${DUR[a.dur][0]}–${DUR[a.dur][1]} ${esc(t('min'))}</span>`;
const kindTag=a=>a.kind==='fact'?`<span class="tag fact">${esc(t('fact'))}</span>`:`<span class="tag fic">${esc(t('fiction'))}</span>`;
function actCard(a,why){const w=WM[a.w];return `<button class="card" data-act="${a.id}" style="--hue:${w.hue}"><span class="em">${emb(a.w,34)}</span><span>${why?`<span class="why">${esc(why)}</span>`:''}<b>${esc(tt(a.t))}</b><p>${esc(tt(a.d))}</p><span class="meta"><span class="tag">${esc(wn(a.w))}</span>${durTag(a)}${kindTag(a)}</span></span>${S.done[a.id]?`<span class="done-dot">${ic.check}</span>`:''}</button>`}
function worldTile(w){const n=ACTS.filter(a=>a.w===w.id).length,d=wDone(w.id);return `<button class="world" data-world="${w.id}" style="--hue:${w.hue}"><svg class="art" viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".9">${EM[w.id]}</svg><b>${esc(w[L()])}</b><small>${esc(t('progress',{d,n}))}</small><span class="bar"><i style="width:${n?d/n*100:0}%"></i></span></button>`}

/* ---- home ---- */
function vHome(){
 const runs=Object.entries(S.runs).filter(([id,r])=>AM[id]&&!r.fin&&r.touched).sort((a,b)=>b[1].ts-a[1].ts).slice(0,4);
 const rec=recommend(4);
 return `<section class="hero">${heroArt()}<div class="in"><h1>${esc(t('heroT'))}</h1><p>${esc(t('heroP'))}</p>
  <div class="chips" role="group" aria-label="Length">${['any','quick','mini','deep'].map(d=>`<button class="chip" data-dur="${d}" aria-pressed="${S.dur===d}">${esc(t({any:'any',quick:'q_s',mini:'m_s',deep:'d_s'}[d]))}</button>`).join('')}</div>
  <div><button class="big" id="surprise">${ic.spark}<span>${esc(t('surprise'))}</span></button></div></div></section>
 <div class="acts">
  ${qa('bored','bolt','#ff5a3c','boredS')}${qa('brainB','brain','#a1701b','brainS')}${qa('weird','eye','#2f6be0','weirdS')}${qa('somewhere','compass','#13897a','somewhereS')}${qa('cont','resume','#c93f78','contS')}
 </div>
 ${runs.length?`<section class="blk"><div class="sh"><h2>${esc(t('cont'))}</h2></div><div class="grid">${runs.map(([id])=>actCard(AM[id],t('inProgress'))).join('')}</div></section>`:''}
 <section class="blk"><div class="daily" id="daily"></div></section>
 <section class="blk"><div class="sh"><h2>${esc(t('forYou'))}</h2></div><div class="grid">${rec.map(c=>actCard(c.a,whyTxt(c))).join('')}</div></section>
 <section class="blk"><div class="gen"><div><h2>${esc(t('gen'))}</h2><p style="opacity:.75;margin:.3em 0 0">${esc(t('genP'))}</p></div>
  <div class="reels"><div class="reel" id="r1"><span>?</span></div><div class="reel" id="r2"><span>?</span></div><div class="reel" id="r3"><span>?</span></div></div>
  <div class="res" id="genRes"><button class="big" id="spin">${esc(t('spin'))}</button></div></div></section>
 <section class="blk"><div class="sh"><h2>${esc(t('worlds'))}</h2><button class="link" data-nav="worlds">${esc(t('allWorlds'))}</button></div><div class="worlds">${WORLDS.map(worldTile).join('')}</div></section>`}
const qa=(k,i,h,s)=>`<button class="qa" data-qa="${k}" style="--hue:${h}">${ic[i]}<b>${esc(t(k))}</b><small>${esc(t(s))}</small></button>`;
function bindDaily(){const el=$('#daily');if(!el)return;const d=today();
 const idx=[...d].reduce((s,c)=>s*31+c.charCodeAt(0)>>>0,7)%FACTS.length;const f=FACTS[idx];
 const ans=S.daily&&S.daily.d===d?S.daily.p:null;
 el.style.setProperty('--hue','#ff5a3c');
 el.innerHTML=`<div><span class="lab">${ic.spark.replace('<svg','<svg width="14" height="14"')} ${esc(t('daily'))} · ${esc(fmtDate(Date.now()))}</span><h3 style="margin-top:8px" lang="en" dir="ltr">${esc(f.q)}</h3><p class="muted" style="margin-top:6px;font-size:14px">${esc(t('dailyS'))}</p></div>
 <div class="opts" lang="en" dir="ltr">${f.o.map((o,i)=>`<button class="opt ${ans!==null?(i===f.a?'ok':i===ans?'no':''):''}" data-d="${i}" ${ans!==null?'disabled':''}><span class="k">${LETTERS[i]}</span>${esc(o)}</button>`).join('')}
 ${ans!==null?`<div class="expl"><b>${ans===f.a?'✓ ':''}${esc(f.o[f.a])}</b>${esc(f.x)}<div class="src">${esc(f.s)}</div></div>`:''}</div>`;
 el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{S.daily={d,p:+b.dataset.d};if(!S.facts.includes(idx)){S.facts.push(idx);addXP(10);journal({k:'fact',title:f.q,text:f.o[f.a]+'. '+f.x,src:f.s})}save();bindDaily();shell();const nb=checkBadges();nb.forEach(x=>toast(t('newBadge')+': '+x[L()][0]))})}

/* ---- worlds ---- */
function vWorlds(){return `<section class="blk"><h1 style="font-size:clamp(32px,6vw,44px);margin:8px 0 16px">${esc(t('worlds'))}</h1><div class="worlds">${WORLDS.map(worldTile).join('')}</div></section>`}
function vWorld(id){const w=WM[id];const list=ACTS.filter(a=>a.w===id);const d=wDone(id);
 return `<section class="hero" style="min-height:260px;background:${w.hue}"><svg class="scene" viewBox="0 0 64 64" preserveAspectRatio="xMaxYMid meet" style="opacity:.25" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${EM[id]}</svg><div class="in"><button class="link" data-nav="worlds" style="color:#fff;justify-self:start">← ${esc(t('worlds'))}</button><h1>${esc(w[L()])}</h1><p style="color:#fff;opacity:.9">${esc(L()==='ar'?w.bar:w.ben)}</p><div style="max-width:280px"><small>${esc(t('progress',{d,n:list.length}))}</small><div class="bar" style="background:rgba(255,255,255,.3);margin-top:6px"><i style="width:${d/list.length*100}%;background:#fff"></i></div></div></div></section>
 <section class="blk"><div class="grid">${list.map(a=>actCard(a)).join('')}</div></section>`}

/* ---- journal ---- */
let jf='all';
function journal(e){S.journal.unshift(Object.assign({ts:Date.now()},e));if(S.journal.length>400)S.journal.length=400}
function vJournal(){
 const items=S.journal.filter(e=>jf==='all'||(jf==='write'?['write','stars','reflect'].includes(e.k):e.w===jf));
 const tot=WORLDS.map(w=>({w,d:wDone(w.id),n:ACTS.filter(a=>a.w===w.id).length}));
 return `<section class="blk"><h1 style="font-size:clamp(32px,6vw,44px);margin:8px 0 16px">${esc(t('journal'))}</h1>
 <div class="stat"><div><b>${nDone()}</b><small>${esc(t('done'))}</small></div><div><b>${S.xp}</b><small>${esc(t('xpT'))}</small></div><div><b>${S.items.length}</b><small>${esc(t('items'))}</small></div><div><b>${Object.keys(S.badges).length}</b><small>${esc(t('badges'))}</small></div></div></section>
 <section class="blk"><h2 style="margin-bottom:12px">${esc(t('stats'))}</h2><div class="wbars">${tot.map(x=>`<div class="wbar" style="--hue:${x.w.hue}"><span>${esc(x.w[L()])}</span><span class="bar" style="height:10px"><i style="width:${x.d/x.n*100}%"></i></span><span class="muted">${x.d}/${x.n}</span></div>`).join('')}</div></section>
 <section class="blk"><div class="chips" style="margin-bottom:14px">${[['all',t('all')],['write',t('writing')],...WORLDS.map(w=>[w.id,w[L()]])].map(([k,l])=>`<button class="chip" data-jf="${k}" aria-pressed="${jf===k}">${esc(l)}</button>`).join('')}</div>
 <div style="display:grid;gap:10px">${items.length?items.map(jEntry).join(''):`<p class="muted">${esc(t('jEmpty'))}</p>`}</div></section>`}
function jEntry(e){const w=e.w&&WM[e.w];const st=w?`style="--hue:${w.hue};border-inline-start:4px solid ${w.hue}"`:'';
 let body='';
 if(e.k==='done')body=`<p lang="en" dir="ltr">${esc(e.text)}</p>`;
 else if(e.k==='write'||e.k==='reflect')body=`${e.prompt?`<p class="muted" lang="en" dir="ltr" style="font-size:13px">${esc(e.prompt)}</p>`:''}<p class="quote" dir="auto">${esc(e.text)}</p>`;
 else if(e.k==='stars')body=`${starSvg(e.data,true)}<p class="quote" dir="auto">${esc(e.text)}</p>`;
 else body=`<p lang="en" dir="ltr">${esc(e.text)}</p>${e.src?`<div class="src">${esc(e.src)}</div>`:''}`;
 return `<article class="jent" ${st}><span class="d">${esc(fmtDate(e.ts))}${w?' · '+esc(w[L()]):''}</span><b dir="auto">${esc(e.title)}</b>${body}</article>`}

/* ---- treasures ---- */
function vTreasures(){
 return `<section class="blk"><h1 style="font-size:clamp(32px,6vw,44px);margin:8px 0 6px">${esc(t('coll'))}</h1><p class="muted">${esc(t('collP'))}</p>
 <div class="badges" style="margin-top:14px">${WORLDS.flatMap(w=>CUR[w.id].map((c,i)=>{const has=S.items.includes(w.id+':'+i);return `<div class="badge ${has?'':'locked'}">${curSvg(w.id)}<b>${esc(has?c[L()==='ar'?1:0]:'?')}</b><small>${esc(has?w[L()]:t('locked'))}</small></div>`})).join('')}
 ${RARE.map((c,i)=>{const has=S.items.includes('rare:'+i);return has?`<div class="badge">${curSvg(WORLDS[i%9].id,1)}<b>${esc(c[L()==='ar'?1:0])}</b><small>${esc(t('bonus'))}</small></div>`:''}).join('')}</div></section>
 <section class="blk"><h2 style="margin-bottom:12px">${esc(t('badges'))}</h2><div class="badges">${BADGES.map(b=>{const has=S.badges[b.id];return `<div class="badge ${has?'':'locked'}">${medal(has?'#ff5a3c':'#8a8292').replace('class="medal"','')}<b>${esc(b[L()][0])}</b><small>${esc(b[L()][1])}</small></div>`}).join('')}</div></section>`}

/* ============ XP & FINISH ============ */
function addXP(n){S.xp+=n}
function openAct(id,fresh){const a=AM[id];if(!a)return;
 if(fresh||!S.runs[id]||S.runs[id].fin)S.runs[id]={ts:Date.now()};
 if(!S.runs[id].counted){P(a.w).s++;S.runs[id].counted=1}
 save();player(a)}
let cur=null;
function player(a){const w=WM[a.w];const lay=$('#layer');
 lay.innerHTML=`<div class="player" role="dialog" aria-modal="true" aria-label="${esc(tt(a.t))}" style="--hue:${w.hue}"><div class="ph"><span class="wt"><i></i>${esc(w[L()])}</span>${kindTag(a)}<span class="dtag">${durTag(a)}</span><button class="iconbtn" id="pclose" aria-label="${esc(t('close'))}">${ic.x}</button></div><div class="pbar"><i id="pbar" style="width:0"></i></div><div class="pb" id="pb"><div class="pin" id="pin" ${L()==='ar'?'lang="en" dir="ltr"':''}></div></div></div>`;
 document.body.style.overflow='hidden';
 $('#pclose').onclick=closePlayer;
 cur={a,run:S.runs[a.id],el:$('#pin'),
  prog(p){$('#pbar').style.width=(p*100)+'%'},
  top(){$('#pb').scrollTo(0,0)},
  save(){cur.run.ts=Date.now();cur.run.touched=1;save()}};
 const head=`<div><span class="lab">${esc(tt(a.t))}</span></div>`;
 cur.head=`<h2>${esc(a.t.en)}</h2>${L()==='ar'?`<p class="muted" lang="ar" dir="rtl" style="font-family:var(--ar)">${esc(a.t.ar)} — ${esc(t('contentEn'))}</p>`:''}`;
 (ENG[a.type]||ENG.quiz)(a,cur)}
function closePlayer(){if(window.speechSynthesis)speechSynthesis.cancel();$('#layer').innerHTML='';document.body.style.overflow='';cur=null;render()}
function finish(a,score,max,extra={}){
 const r=S.runs[a.id];r.fin=1;
 const base={quick:20,mini:40,deep:70}[a.dur];const acc=max?score/max:1;
 const xp=Math.round(base*(.6+.6*acc));
 const first=!S.done[a.id];
 S.done[a.id]={n:(S.done[a.id]?.n||0)+1,best:Math.max(S.done[a.id]?.best||0,acc),ts:Date.now()};
 addXP(first?xp:Math.round(xp/2));
 const p=P(a.w);p.f++;S.pref.st[a.style]=(S.pref.st[a.style]||0)+1;
 S.hist.push(a.id);if(S.hist.length>30)S.hist.shift();
 if(max>=4&&score===max)S.stats.perfect=(S.stats.perfect||0)+1;
 if(first)journal({k:'done',w:a.w,act:a.id,title:a.t.en,text:a.take});
 /* curiosities: one per world finish (up to 4), rare ones occasionally */
 let item=null,rare=null;
 const own=CUR[a.w].map((c,i)=>a.w+':'+i).filter(k=>!S.items.includes(k));
 if(first&&own.length){item=own[0];S.items.push(item)}
 if(Math.random()<.18){const r2=RARE.map((c,i)=>'rare:'+i).filter(k=>!S.items.includes(k));if(r2.length){rare=pick(r2);S.items.push(rare)}}
 sess++;
 const nb=checkBadges();save();
 const w=WM[a.w];
 const itemName=k=>{const[g,i]=k.split(':');return g==='rare'?RARE[i][L()==='ar'?1:0]:CUR[g][i][L()==='ar'?1:0]};
 cur.prog(1);cur.top();
 cur.el.innerHTML=`<div class="pin end" style="padding:0;gap:16px">${medal(w.hue)}
 <div class="xp">+${first?xp:Math.round(xp/2)} ${esc(t('xp'))}</div>
 ${max?`<p class="muted" style="margin:0">${esc(t('score'))}: ${score} / ${max}</p>`:''}
 ${extra.html||''}
 <div class="take"><b>${esc(t('discovered'))}</b>${esc(a.take)}${a.src?`<div class="src">${a.src.map(esc).join(' · ')}</div>`:''}</div>
 ${item?`<div class="reward">${curSvg(a.w)}<div><b>${esc(t('newItem'))}</b><br>${esc(itemName(item))}</div></div>`:''}
 ${rare?`<div class="reward">${curSvg(a.w,1)}<div><b>${esc(t('bonus'))}</b><br>${esc(itemName(rare))}</div></div>`:''}
 ${nb.map(b=>`<div class="reward">${medal('#ff5a3c').replace('class="medal"','width="46" height="46"')}<div><b>${esc(t('newBadge'))}</b><br>${esc(b[L()][0])}: ${esc(b[L()][1])}</div></div>`).join('')}
 <div style="display:grid;gap:8px;width:100%"><b>${esc(t('howWas'))}</b><div class="rate">${['easy','right','hard'].map(k=>`<button class="chip" data-rate="${k}">${esc(t(k))}</button>`).join('')}<button class="chip" data-like aria-pressed="false" style="display:inline-flex;gap:6px;align-items:center">${ic.heart.replace('<svg','<svg width="14" height="14"')}${esc(t('more'))}</button></div></div>
 ${sess>=3?`<p class="muted" style="margin:0">${esc(t('pause',{n:sess}))}</p>`:''}
 <div class="row" style="justify-content:center"><button class="big" id="eBack">${esc(t('back'))}</button><button class="btn2" id="eDiff">${esc(t('different'))}</button></div></div>`;
 let rated=false;
 cur.el.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{cur.el.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(!rated){S.stats.rated++;rated=true}p.ease=Math.max(-3,Math.min(3,p.ease+(b.dataset.rate==='easy'?1:b.dataset.rate==='hard'?-1:0)));const nb2=checkBadges();nb2.forEach(x=>toast(t('newBadge')+': '+x[L()][0]));save()});
 cur.el.querySelector('[data-like]').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);p.like+=on?1:-1;save()};
 $('#eBack').onclick=closePlayer;
 $('#eDiff').onclick=()=>{const c=recommend(1,x=>x.w!==a.w&&!S.done[x.id])[0]||recommend(1,x=>x.w!==a.w)[0];openAct(c.a.id,true)};
 live(t('xp')+' +'+xp)}

/* ============ ENGINES ============ */
const optBtns=(o,cls='')=>`<div class="opts">${o.map((x,i)=>`<button class="opt" data-o="${i}"><span class="k">${LETTERS[i]}</span><span>${esc(x)}</span></button>`).join('')}</div>`;
function verseBox(ref,hl){const v=VERSES[ref];if(!v)return'';let ar=esc(v.ar);if(hl){ar=ar.replace(esc(hl),'<mark>'+esc(hl)+'</mark>')}
 return `<div class="verse"><div class="ar" lang="ar">${ar}</div><div class="tr">${esc(v.en)}</div><div class="ref">Quran ${esc(ref)}</div></div>`}
/* generic question flow used by quiz, explore, planets */
function quizFlow(c,qs,i0,onDone,opts={}){
 const r=c.run;r.ok=r.ok||0;
 const show=i=>{if(i>=qs.length)return onDone(r.ok,qs.length);
  r.qi=i;c.save();const q=qs[i];c.prog((opts.p0||0)+(1-(opts.p0||0))*i/qs.length);
  c.el.innerHTML=`${i===0&&opts.intro?opts.intro:''}<span class="lab">${i+1} / ${qs.length}</span>${q.v?verseBox(q.v,q.hl):''}<div class="q">${esc(q.q)}</div>${optBtns(q.o)}<div id="ex"></div>`;
  c.top();
  c.el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;const right=k===q.a;if(right)r.ok++;
   c.el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;const j=+x.dataset.o;if(j===q.a)x.classList.add('ok');else if(j===k)x.classList.add('no')});
   r.qi=i+1;c.save();
   $('#ex').innerHTML=`<div class="expl"><b>${right?'✓ ':'✗ '}${esc(q.o[q.a])}</b>${esc(q.x)}</div><div class="row rt" style="margin-top:12px"><button class="big" id="nx">${esc(t('next'))}</button></div>`;
   live(right?'Correct':'Not quite');$('#nx').focus();$('#nx').onclick=()=>show(i+1)})};
 show(i0||0)}
const ENG={
quiz(a,c){const r=c.run;const intro=`${c.head}${a.pre?`<p>${esc(a.pre)}</p>`:''}`;
 const end=(ok,n)=>{if(a.reflect){c.el.innerHTML=`<h2>${esc(t('reflectQ'))}</h2><p class="q">${esc(a.reflect)}</p><textarea id="refl" dir="auto"></textarea><div class="row rt"><button class="btn2" id="skip">${esc(t('next'))}</button><button class="big" id="sv">${esc(t('save'))}</button></div>`;
   $('#sv').onclick=()=>{const v=$('#refl').value.trim();if(v){journal({k:'reflect',w:a.w,title:a.t.en,prompt:a.reflect,text:v});S.stats.reflect++;S.stats.writes++}finish(a,ok,n)};$('#skip').onclick=()=>finish(a,ok,n)}else finish(a,ok,n)};
 quizFlow(c,a.qs,r.qi||0,end,{intro})},
explore(a,c){const r=c.run;r.seen=r.seen||[];
 if(r.phase==='q')return quizFlow(c,a.qs,r.qi||0,(ok,n)=>finish(a,ok,n),{p0:.5});
 const draw=()=>{c.prog(r.seen.length/a.spots.length*.5);
  c.el.innerHTML=`${c.head}<p>${esc(a.intro)}</p><div style="display:grid;gap:10px">${a.spots.map((s,i)=>{const o=r.seen.includes(i);return `<button class="clue ${o?'open':''}" data-s="${i}" aria-expanded="${o}"><b><span>${esc(s.t)}</span><span class="muted">${o?'':esc(t('open'))+' +'}</span></b>${o?`<p>${esc(s.x)}</p>`:''}</button>`}).join('')}</div>
  ${r.seen.length===a.spots.length?`<div class="row rt"><button class="big" id="toq">${esc(t('next'))}</button></div>`:''}`;
  c.el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;if(!r.seen.includes(i)){r.seen.push(i);c.save()}draw();const n=c.el.querySelector(`[data-s="${i}"]`);n&&n.focus()});
  const q=$('#toq');if(q)q.onclick=()=>{r.phase='q';r.qi=0;c.save();quizFlow(c,a.qs,0,(ok,n)=>finish(a,ok,n),{p0:.5})}};
 draw()},
case(a,c){const r=c.run;r.open=r.open||[];
 if(r.phase==='q')return quizFlow(c,a.qs,r.qi||0,(ok,n)=>finish(a,ok,n,{html:`<p><b>${esc(t('solved'))}</b></p>`}),{p0:.6});
 const draw=()=>{c.prog(r.open.length/a.clues.length*.6);
  c.el.innerHTML=`${c.head}<p>${esc(a.intro)}</p><h3>${esc(t('people'))}</h3><div style="display:grid;gap:10px">${a.people.map(p=>`<div class="person"><b>${esc(p.n)}</b><small>${esc(p.r)}</small><p>${esc(p.s)}</p></div>`).join('')}</div>
  <h3>${esc(t('evidence'))} · ${r.open.length}/${a.clues.length}</h3><div style="display:grid;gap:10px">${a.clues.map((s,i)=>{const o=r.open.includes(i);return `<button class="clue ${o?'open':''}" data-s="${i}" aria-expanded="${o}"><b><span>${esc(s.t)}</span><span class="muted">${o?'':esc(t('unlock'))+' +'}</span></b>${o?`<p>${esc(s.x)}</p>`:''}</button>`}).join('')}</div>
  <div class="row rt"><button class="big" id="acc" ${r.open.length<3?'disabled style="opacity:.5"':''}>${esc(t('accuse'))}</button></div>`;
  c.el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s;if(!r.open.includes(i)){r.open.push(i);c.save()}const y=$('#pb').scrollTop;draw();$('#pb').scrollTop=y});
  $('#acc').onclick=()=>{if(r.open.length<3)return;r.phase='q';r.qi=0;r.ok=0;c.save();quizFlow(c,a.qs,0,(ok,n)=>finish(a,ok,n,{html:`<p><b>${esc(t('solved'))}</b></p>`}),{p0:.6})}};
 draw()},
escape(a,c){const r=c.run;r.i=r.i||0;r.ok=r.ok||0;
 const show=()=>{const i=r.i;if(i>=a.locks.length){c.el.innerHTML=`<p class="story">${esc(a.outro)}</p><div class="row rt"><button class="big" id="fin">${esc(t('next'))}</button></div>`;$('#fin').onclick=()=>finish(a,r.ok,a.locks.length);return}
  const L1=a.locks[i];c.prog(i/a.locks.length);
  c.el.innerHTML=`${i===0?c.head+`<p>${esc(a.intro)}</p>`:''}<span class="lab">Lock ${i+1} / ${a.locks.length}</span><div class="q">${esc(L1.tx)}</div>
  <form id="lf" class="row"><input id="lin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer" style="flex:1;min-width:160px"><button class="big" type="submit">${esc(t('check'))}</button></form>
  <div class="row"><button class="btn2" id="hb">${esc(t('hint'))}</button><button class="btn2" id="gb">${esc(t('giveUp'))}</button></div><div id="ex"></div>`;c.top();
  let used=false;
  const ok=(win)=>{if(win&&!used)r.ok++;r.i++;c.save();$('#ex').innerHTML=`<div class="expl"><b>${win?'✓ ':''}${esc(L1.ans[0].toUpperCase())}</b>${esc(L1.x)}</div><div class="row rt" style="margin-top:12px"><button class="big" id="nx">${esc(t('next'))}</button></div>`;$('#lf').querySelector('button').disabled=true;$('#nx').onclick=show;$('#nx').focus()};
  $('#lf').onsubmit=e=>{e.preventDefault();const v=$('#lin').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');if(!v)return;if(L1.ans.includes(v))ok(true);else{const f=$('#lf');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');toast(t('tryAgain'))}};
  $('#hb').onclick=()=>{toast(L1.hint);$('#ex').innerHTML=`<div class="aside"><b>${esc(t('hint'))}</b>${esc(L1.hint)}</div>`};
  $('#gb').onclick=()=>{used=true;ok(false)}};
 show()},
story(a,c){const r=c.run;r.node=r.node||a.start;r.path=r.path||[];
 const show=()=>{const n=a.nodes[r.node];c.prog(Math.min(.95,r.path.length/5));
  if(n.end){c.el.innerHTML=`<span class="lab">${esc(n.title)}</span><div class="story"><p>${esc(n.tx)}</p></div><div class="row rt"><button class="big" id="fin">${esc(t('next'))}</button></div>`;
   $('#fin').onclick=()=>finish(a,0,0,{html:`<p><b>${esc(n.title)}</b></p>`});return}
  c.el.innerHTML=`${r.path.length===0?c.head:''}<div class="story"><p>${esc(n.tx)}</p></div>${n.fact?`<div class="aside"><b>${a.kind==='fiction'&&a.w==='psych'?'Research note':'Historical note'}</b>${esc(n.fact)}</div>`:''}<div class="opts">${n.ch.map((x,i)=>`<button class="opt" data-c="${i}"><span class="k">${LETTERS[i]}</span><span>${esc(x.t)}</span></button>`).join('')}</div>`;c.top();
  c.el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const ch=n.ch[+b.dataset.c];r.path.push(r.node);r.node=ch.to;c.save();show()})};
 show()},
order(a,c){const r=c.run;r.sh=r.sh||shuffle(a.items.map((x,i)=>i));r.pk=r.pk||[];
 const draw=(checked)=>{c.prog(r.pk.length/a.items.length);
  const left=r.sh.filter(i=>!r.pk.includes(i));
  c.el.innerHTML=`${c.head}<p>${esc(t('order'))}</p><div class="seq">${r.pk.map((i,k)=>`<div class="seqi ${checked?(i===k?'ok':'no'):''}"><span class="n">${k+1}</span><span>${esc(a.items[i].t)}</span>${checked?`<small>${esc(a.items[i].y)}</small>`:''}</div>`).join('')}</div>
  <div class="seq">${left.map(i=>`<button class="seqi" data-i="${i}" style="background:var(--bg);border:1.5px dashed var(--line)"><span>${esc(a.items[i].t)}</span></button>`).join('')}</div>
  <div class="row rt">${r.pk.length&&!checked?`<button class="btn2" id="un">${esc(t('undo'))}</button>`:''}${!left.length&&!checked?`<button class="big" id="ck">${esc(t('checkOrder'))}</button>`:''}${checked?`<button class="big" id="fin">${esc(t('next'))}</button>`:''}</div>
  ${checked?`<div class="expl"><b>${esc(t('score'))}: ${r.pk.filter((i,k)=>i===k).length} / ${a.items.length}</b>${a.items.map(x=>esc(x.t)+' ('+esc(x.y)+')').join(' → ')}</div>`:''}`;
  c.el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{r.pk.push(+b.dataset.i);c.save();draw()});
  const u=$('#un');if(u)u.onclick=()=>{r.pk.pop();c.save();draw()};
  const k=$('#ck');if(k)k.onclick=()=>draw(true);
  const f=$('#fin');if(f)f.onclick=()=>finish(a,r.pk.filter((i,k)=>i===k).length,a.items.length)};
 draw()},
clues(a,c){const r=c.run;r.i=r.i||0;r.pts=r.pts||0;
 const show=()=>{if(r.i>=a.rounds.length)return finish(a,r.pts,a.rounds.length*5);
  const R=a.rounds[r.i];let n=1;c.prog(r.i/a.rounds.length);
  const draw=()=>{c.el.innerHTML=`${r.i===0?c.head:''}<span class="lab">${esc(t('round',{i:r.i+1,n:a.rounds.length}))} · ${r.pts} ${esc(t('pts'))}</span>
   <div style="display:grid;gap:8px">${R.c.slice(0,n).map((x,k)=>`<div class="clue open"><b><span>${esc(t('clue',{i:k+1}))}</span><span class="muted">${5-k} ${esc(t('pts'))}</span></b><p>${esc(x)}</p></div>`).join('')}</div>
   ${optBtns(R.o)}<div class="row">${n<R.c.length?`<button class="btn2" id="mc">${esc(t('moreClue'))}</button>`:''}</div><div id="ex"></div>`;
   const m=$('#mc');if(m)m.onclick=()=>{n++;draw()};
   c.el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;const ok=k===R.a;if(ok)r.pts+=6-n;
    c.el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;const j=+x.dataset.o;if(j===R.a)x.classList.add('ok');else if(j===k)x.classList.add('no')});if(m)m.remove();
    r.i++;c.save();$('#ex').innerHTML=`<div class="expl"><b>${ok?'✓ +'+(6-n)+' ':''}${esc(R.o[R.a])}</b>${esc(R.x)}</div><div class="row rt" style="margin-top:12px"><button class="big" id="nx">${esc(t('next'))}</button></div>`;$('#nx').onclick=show})};
  draw();c.top()};
 show()},
riddle(a,c){const r=c.run;r.i=r.i||0;r.ok=r.ok||0;
 const show=()=>{if(r.i>=a.rs.length)return finish(a,r.ok,a.rs.length);
  const R=a.rs[r.i];let h=0;c.prog(r.i/a.rs.length);
  const draw=(rev)=>{c.el.innerHTML=`${r.i===0?c.head:''}<span class="lab">${r.i+1} / ${a.rs.length}</span><div class="q">${esc(R.q)}</div>
   ${R.h.slice(0,h).map(x=>`<div class="aside"><b>${esc(t('hint'))}</b>${esc(x)}</div>`).join('')}
   ${rev?`<div class="expl"><b>${esc(t('reveal'))}</b>${esc(R.a)}</div><div class="row rt"><button class="btn2" data-g="0">${esc(t('notThis'))}</button><button class="big" data-g="1">${esc(t('gotIt'))}</button></div>`:`<div class="row">${h<R.h.length?`<button class="btn2" id="hb">${esc(t('hint'))}</button>`:''}<button class="big" id="rv">${esc(t('reveal'))}</button></div>`}`;
   const hb=$('#hb');if(hb)hb.onclick=()=>{h++;draw()};const rv=$('#rv');if(rv)rv.onclick=()=>draw(true);
   c.el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.g==='1')r.ok++;r.i++;c.save();show()})};
  draw();c.top()};
 show()},
write(a,c){const r=c.run;
 if(r.p==null){r.p=Math.floor(Math.random()*a.prompts.length);r.tw=a.twists?Math.floor(Math.random()*a.twists.length):null;r.v=a.verses?pick(a.verses):null}
 const draw=()=>{const pr=a.prompts[r.p];const six=a.words===6;
  c.el.innerHTML=`${c.head}${r.v?verseBox(r.v):''}<div class="q">${six?esc('Your object: '+pr):esc(pr)}</div>${r.tw!=null?`<div class="aside"><b>Twist</b>${esc(a.twists[r.tw])}</div>`:''}<p class="muted" style="font-size:15px">${esc(a.hint)}</p>
  <textarea id="wt" dir="auto" ${six?'style="min-height:90px"':''}>${esc(r.draft||'')}</textarea><div class="row"><span class="count" id="wc"></span></div>
  <div class="row rt"><button class="btn2" id="np">${esc(t('newPrompt'))}</button><button class="big" id="sv">${esc(t('save'))}</button></div>`;
  const ta=$('#wt'),wc=$('#wc');const cnt=()=>{const n=ta.value.trim().split(/\s+/).filter(Boolean).length;wc.textContent=t('words',{n});r.draft=ta.value;return n};cnt();
  ta.oninput=()=>{cnt();clearTimeout(ta._t);ta._t=setTimeout(()=>c.save(),600)};
  $('#np').onclick=()=>{r.p=(r.p+1)%a.prompts.length;if(a.twists)r.tw=(r.tw+1)%a.twists.length;if(a.verses)r.v=a.verses[(a.verses.indexOf(r.v)+1)%a.verses.length];c.save();draw()};
  $('#sv').onclick=()=>{const n=cnt();if(six&&n!==6){toast(t('exactly',{n:6}));return}if(!six&&n<a.words){toast(t('wordsNeed',{n:a.words}));return}
   const isRef=a.w==='islam';journal({k:isRef?'reflect':'write',w:a.w,title:a.t.en,prompt:(r.v?'Quran '+r.v+' · ':'')+pr+(r.tw!=null?' ('+a.twists[r.tw]+')':''),text:ta.value.trim()});
   S.stats.writes++;if(isRef)S.stats.reflect++;r.draft='';finish(a,0,0,{html:`<p class="muted">${esc(t('saved'))}</p>`})}};
 draw()},
stroop(a,c){const AR=L()==='ar';
 const C=[{k:'red',en:'RED',ar:'أحمر',h:'#e0322f'},{k:'blue',en:'BLUE',ar:'أزرق',h:'#2f6be0'},{k:'green',en:'GREEN',ar:'أخضر',h:'#1d9a4a'},{k:'yellow',en:'YELLOW',ar:'أصفر',h:'#d9a400'}];
 const N=8;let round=1,trial=0,times=[[],[]],errs=0,t0=0,curInk=null;
 const intro=()=>{c.el.innerHTML=`${c.head}<p>In 1935, J. Ridley Stroop asked people to name the ink colour of words. When the word and the ink clash, everyone slows down. Let's measure your own brain.</p><p>${esc(t('stroop1'))} Round 1 uses matching words, round 2 clashing ones. ${N} words each.</p><div class="row rt"><button class="big" id="go">${esc(t('go'))}</button></div>`;$('#go').onclick=next};
 const next=()=>{if(trial>=N){if(round===1){round=2;trial=0;c.el.innerHTML=`<p class="q">${esc(t('stroop2'))}</p><div class="row rt"><button class="big" id="go">${esc(t('go'))}</button></div>`;$('#go').onclick=next;return}return done()}
  c.prog(((round-1)*N+trial)/(2*N));
  const ink=pick(C);let word=ink;if(round===2){word=pick(C.filter(x=>x!==ink))}curInk=ink;
  c.el.innerHTML=`<span class="lab">Round ${round} · ${trial+1}/${N}</span><div class="stroopw" lang="${AR?'ar':'en'}" style="color:${ink.h}">${AR?word.ar:word.en}</div><div class="cols">${shuffle(C).map(x=>`<button class="cbtn" data-k="${x.k}" lang="${AR?'ar':'en'}">${AR?x.ar:x.en.toLowerCase()}</button>`).join('')}</div>`;
  t0=performance.now();
  c.el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const dt=performance.now()-t0;if(b.dataset.k===curInk.k){times[round-1].push(dt);trial++;next()}else{errs++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400)}})};
 const done=()=>{const av=x=>Math.round(x.reduce((s,v)=>s+v,0)/x.length);const A=av(times[0]),B=av(times[1]);
  finish(a,Math.max(0,2*N-errs),2*N,{html:`<div class="take"><b>Your result</b>${esc(t('stroopR',{a:A,b:B,c:Math.max(0,B-A)}))}</div>`})};
 intro()},
memory(a,c){let seq=[],pos=0,lives=2,busy=false,best=0;
 const draw=(msg)=>{c.el.innerHTML=`${c.head}<p>${esc(t('ready'))} Lives: ${'●'.repeat(lives)}${'○'.repeat(2-lives)} · Length: ${seq.length}</p><div class="tiles">${[...Array(9)].map((_,i)=>`<button class="tile" data-t="${i}" aria-label="Tile ${i+1}"></button>`).join('')}</div><p class="muted" id="mm" style="text-align:center">${esc(msg||'')}</p>`;
  c.el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>tap(+b.dataset.t))};
 const flash=(i,cls='on',ms=420)=>new Promise(res=>{const b=c.el.querySelector(`[data-t="${i}"]`);if(!b)return res();b.classList.add(cls);setTimeout(()=>{b.classList.remove(cls);setTimeout(res,160)},ms)});
 const play=async()=>{busy=true;draw(t('ready'));await new Promise(r=>setTimeout(r,600));for(const i of seq)await flash(i);busy=false;pos=0;$('#mm').textContent=t('yourTurn')};
 const grow=()=>{seq.push(Math.floor(Math.random()*9));c.prog(Math.min(1,seq.length/9));play()};
 const tap=async i=>{if(busy)return;if(i===seq[pos]){flash(i,'on',180);pos++;if(pos===seq.length){best=seq.length;busy=true;setTimeout(grow,500)}}else{busy=true;await flash(i,'bad',500);lives--;if(lives<=0)return end();play()}};
 const end=()=>{S.best[a.id]=Math.max(S.best[a.id]||0,best);finish(a,Math.min(best,9),9,{html:`<div class="big-num">${best}</div><p>${esc(t('lenReached',{n:best}))}</p>`})};
 seq=[0,0].map(()=>Math.floor(Math.random()*9));draw();c.el.insertAdjacentHTML('beforeend',`<div class="row" style="justify-content:center"><button class="big" id="go">${esc(t('go'))}</button></div>`);$('#go').onclick=()=>{grow()}},
planets(a,c){const r=c.run;if(r.phase==='q')return quizFlow(c,a.qs,r.qi||0,(ok,n)=>finish(a,ok,n),{p0:.5});
 const B=[['Moon',.165],['Mercury',.38],['Mars',.38],['Venus',.904],['Earth',1],['Uranus',.889],['Saturn',1.065],['Neptune',1.14],['Jupiter',2.53],['Sun',27.9]];
 c.prog(.2);c.el.innerHTML=`${c.head}<label for="wkg">${esc(t('weight'))}</label><input id="wkg" type="number" inputmode="decimal" value="${r.kg||70}" min="1" max="500"><h3>${esc(t('mass'))}</h3><div class="pl" id="pl"></div><p class="muted" style="font-size:14px">Values are scale readings relative to Earth; for gas giants, at the cloud tops. Source: NASA Planetary Fact Sheet.</p><div class="row rt"><button class="big" id="toq">${esc(t('next'))}</button></div>`;
 const draw=()=>{const kg=Math.max(0,+$('#wkg').value||0);r.kg=kg;const mx=Math.log(1+kg*27.9);$('#pl').innerHTML=B.map(([n,g])=>`<div class="pli"><span>${n}</span><span class="bar"><i style="width:${Math.max(2,Math.log(1+kg*g)/mx*100)}%"></i></span><b>${Math.round(kg*g)} kg</b></div>`).join('')};
 $('#wkg').oninput=draw;draw();
 $('#toq').onclick=()=>{r.phase='q';r.qi=0;c.save();quizFlow(c,a.qs,0,(ok,n)=>finish(a,ok,n),{p0:.5})}},
map(a,c){const r=c.run;r.i=r.i||0;r.pts=r.pts||0;
 const xy=(la,lo)=>[(lo+180)/360*1000,(90-la)/180*500];
 const hav=(a1,o1,a2,o2)=>{const R=6371,d=Math.PI/180;const x=Math.sin((a2-a1)*d/2)**2+Math.cos(a1*d)*Math.cos(a2*d)*Math.sin((o2-o1)*d/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
 const show=()=>{if(r.i>=a.places.length)return finish(a,r.pts,a.places.length*1000);
  const P1=a.places[r.i];c.prog(r.i/a.places.length);
  c.el.innerHTML=`${r.i===0?c.head:''}<span class="lab">${esc(t('round',{i:r.i+1,n:a.places.length}))} · ${r.pts} ${esc(t('pts'))}</span><div class="q">Where is <b>${esc(P1.n)}</b>?</div><p class="muted" style="margin:0">${esc(t('tapMap'))}</p>
  <svg class="map" id="mp" viewBox="0 0 1000 500" role="img" aria-label="World map"><path class="land" d="${LAND}"/><g id="mk"></g></svg><div id="ex"></div>`;
  let done=false;
  $('#mp').addEventListener('click',e=>{if(done)return;done=true;const sv=$('#mp');const pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());
   const lo=p.x/1000*360-180,la=90-p.y/500*180;const d=Math.round(hav(la,lo,P1.lat,P1.lon));const pts=Math.max(0,Math.round(1000-d/5));r.pts+=pts;r.i++;c.save();
   const[tx,ty]=xy(P1.lat,P1.lon);
   $('#mk').innerHTML=`<line x1="${p.x}" y1="${p.y}" x2="${tx}" y2="${ty}" stroke="var(--hue)" stroke-width="2.5" stroke-dasharray="6 5"/><circle cx="${p.x}" cy="${p.y}" r="8" fill="var(--ink)"/><circle cx="${tx}" cy="${ty}" r="11" fill="var(--hue)" stroke="#fff" stroke-width="3"/>`;
   $('#ex').innerHTML=`<div class="expl"><b>${d.toLocaleString()} ${esc(t('km'))} · +${pts} ${esc(t('pts'))}</b>${esc(P1.x)}</div><div class="row rt" style="margin-top:12px"><button class="big" id="nx">${esc(t('next'))}</button></div>`;$('#nx').onclick=show})};
 show()},
stars(a,c){const r=c.run;if(!r.st){r.st=[...Array(16)].map((_,i)=>[30+Math.random()*540,30+Math.random()*290]);r.ln=[]}
 let sel=null;
 const draw=()=>{c.prog(Math.min(.9,r.ln.length/8));
  c.el.innerHTML=`${c.head}<p>${esc(t('tapStars'))}</p><svg class="stars" id="sk" viewBox="0 0 600 350">${r.ln.map(([p,q])=>`<line x1="${r.st[p][0]}" y1="${r.st[p][1]}" x2="${r.st[q][0]}" y2="${r.st[q][1]}" stroke="#ffd9a8" stroke-width="2.5" stroke-linecap="round"/>`).join('')}${r.st.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="20" fill="transparent" data-st="${i}" style="cursor:pointer"/><circle cx="${x}" cy="${y}" r="${sel===i?8:4.5}" fill="${sel===i?'#ff5a3c':'#fff'}" pointer-events="none"/>`).join('')}</svg>
  <div class="row"><button class="btn2" id="un">${esc(t('undo'))}</button><button class="btn2" id="cl">${esc(t('clear'))}</button></div>
  <label for="sn">${esc(t('name'))}</label><input id="sn" dir="auto" value="${esc(r.nm||'')}" maxlength="60"><label for="sl">${esc(t('legend'))}</label><input id="sl" dir="auto" value="${esc(r.lg||'')}" maxlength="200">
  <p class="muted" style="font-size:14px">Did you know: Aldebaran (al-dabaran, "the follower"), Betelgeuse (from yad al-jawza’) and Altair (al-ta’ir, "the flyer") all carry Arabic names.</p>
  <div class="row rt"><button class="big" id="sv">${esc(t('save'))}</button></div>`;
  c.el.querySelectorAll('[data-st]').forEach(n=>n.addEventListener('click',()=>{const i=+n.dataset.st;r.nm=$('#sn').value;r.lg=$('#sl').value;if(sel===null)sel=i;else{if(sel!==i)r.ln.push([sel,i]);sel=null;c.save()}draw()}));
  $('#un').onclick=()=>{r.ln.pop();c.save();draw()};$('#cl').onclick=()=>{r.ln=[];c.save();draw()};
  $('#sv').onclick=()=>{const nm=$('#sn').value.trim();if(r.ln.length<2||!nm){toast(r.ln.length<2?t('tapStars'):t('name'));return}
   journal({k:'stars',w:a.w,title:nm,text:$('#sl').value.trim(),data:{st:r.st,ln:r.ln}});S.stats.stars++;finish(a,0,0,{html:starSvg({st:r.st,ln:r.ln})})}};
 draw()}};
function starSvg(d,small){if(!d)return'';return `<svg class="stars" viewBox="0 0 600 350" style="${small?'max-width:320px':''}">${d.ln.map(([p,q])=>`<line x1="${d.st[p][0]}" y1="${d.st[p][1]}" x2="${d.st[q][0]}" y2="${d.st[q][1]}" stroke="#ffd9a8" stroke-width="2.5"/>`).join('')}${d.st.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}</svg>`}

/* ============ SPECIAL BUTTONS ============ */
function surprise(fil){const pool=ACTS.filter(a=>(S.dur==='any'||a.dur===S.dur)&&(!fil||fil(a)));const fresh=pool.filter(a=>!S.done[a.id]&&!S.hist.slice(-3).includes(a.id));const a=pick(fresh.length?fresh:pool.length?pool:ACTS);openAct(a.id,true)}
function weirdSheet(){const seen=new Set(S.facts);const pool=FACTS.map((f,i)=>i).filter(i=>!seen.has(i));const idx=pick(pool.length?pool:FACTS.map((f,i)=>i));const f=FACTS[idx];
 sheet(`<h2>${esc(t('weirdT'))}</h2><div style="--hue:#2f6be0;display:grid;gap:12px" lang="en" dir="ltr"><p class="q" style="margin:0">${esc(f.q)}</p>${optBtns(f.o)}<div id="wx"></div></div>`);
 document.querySelectorAll('.sheet [data-o]').forEach(b=>b.onclick=()=>{const k=+b.dataset.o;document.querySelectorAll('.sheet [data-o]').forEach(x=>{x.disabled=true;const j=+x.dataset.o;if(j===f.a)x.classList.add('ok');else if(j===k)x.classList.add('no')});
  if(!S.facts.includes(idx)){S.facts.push(idx);addXP(5);journal({k:'fact',title:f.q,text:f.o[f.a]+'. '+f.x,src:f.s})}const nb=checkBadges();save();shell();nb.forEach(x=>toast(t('newBadge')+': '+x[L()][0]));
  $('#wx').innerHTML=`<div class="expl"><b>${esc(f.o[f.a])}</b>${esc(f.x)}<div class="src">${esc(f.s)}</div></div><p class="muted" style="font-size:14px;margin:8px 0 0">+5 ${esc(t('xp'))} · ${esc(t('saved'))}</p><div class="row rt"><button class="btn2" id="wclose">${esc(t('close'))}</button><button class="big" id="wmore">${esc(t('another'))}</button></div>`;
  $('#wmore').onclick=weirdSheet;$('#wclose').onclick=closeSheet})}
function sheet(html){$('#layer').innerHTML=`<div class="sheet" id="sh"><div role="dialog" aria-modal="true">${html}</div></div>`;$('#sh').onclick=e=>{if(e.target.id==='sh')closeSheet()}}
function closeSheet(){$('#layer').innerHTML='';render()}
function settings(){const seg=(k,vals)=>`<div class="seg" role="group">${vals.map(([v,l])=>`<button data-${k}="${v}" aria-pressed="${S[k]===v}">${esc(l)}</button>`).join('')}</div>`;
 sheet(`<h2>${esc(t('settings'))}</h2><div><b>${esc(t('lang'))}</b>${seg('lang',[['en','English'],['ar','العربية']])}</div><div><b>${esc(t('theme'))}</b>${seg('theme',[['auto',t('auto')],['light',t('light')],['dark',t('dark')]])}</div>
 <div style="display:grid;gap:8px"><b>${esc(t('backup'))}</b><div class="row"><button class="btn2" id="cp">${esc(t('copy'))}</button></div><textarea id="bk" placeholder="${esc(t('paste'))}" style="min-height:70px"></textarea><div class="row"><button class="btn2" id="rs">${esc(t('paste'))}</button></div></div>
 <div style="display:grid;gap:8px"><b>${esc(t('reset'))}</b><input id="er" placeholder="ERASE" aria-label="${esc(t('resetQ'))}"><small class="muted">${esc(t('resetQ'))}</small><div class="row"><button class="btn2" id="rz" style="color:var(--bad)">${esc(t('reset'))}</button></div></div>
 <div class="row rt"><button class="big" id="sc">${esc(t('close'))}</button></div>`);
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();settings();render()});
 document.querySelectorAll('[data-theme]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{S.theme=b.dataset.theme;if(S.theme==='auto'){delete document.documentElement.dataset.theme}save();settings();applyLang()}});
 $('#cp').onclick=()=>{const s=JSON.stringify(S);navigator.clipboard?.writeText(s).then(()=>toast(t('copied')),()=>{$('#bk').value=s;$('#bk').select()})};
 $('#rs').onclick=()=>{try{const o=JSON.parse($('#bk').value);if(!o||o.v!==1)throw 0;S=Object.assign(blank(),o);save();toast(t('restored'));closeSheet()}catch(e){toast(t('bad'))}};
 $('#rz').onclick=()=>{if($('#er').value.trim()==='ERASE'){const l=S.lang;S=blank();S.lang=l;save();closeSheet()}};
 $('#sc').onclick=closeSheet}

/* ============ CAR MODE ============ */
let carDur='short',tts=null,dict=null,carHeard=null;
function vCar(){return `<section class="blk"><div class="carhome"><h1 style="font-size:clamp(32px,6vw,44px);color:#fff">${esc(t('carT'))}</h1><p style="color:#cfc6d8;margin:0">${esc(t('carP'))}</p>
 <div class="seg" role="group">${[['short',t('short')],['long',t('long')]].map(([v,l])=>`<button data-cd="${v}" aria-pressed="${carDur===v}">${esc(l)}</button>`).join('')}</div>
 <p style="color:#ffb3a3;margin:0;font-size:15px">${esc(t('carSafe'))}</p><div><button class="big" id="carGo">${ic.play}<span>${esc(t('carStart'))}</span></button></div></div></section>`}
function carList(){const qs=ACTS.filter(a=>a.type==='quiz'&&a.kind==='fact'&&a.w!=='islam').flatMap(a=>a.qs.filter(q=>!q.v&&q.q.length<220).map(q=>({...q,w:a.w,from:a.t.en})));
 const fs=shuffle(FACTS),qq=shuffle(qs);const ex=shuffle(ACTS.filter(a=>a.type==='explore'));const L2=[];
 const nF=carDur==='short'?2:4,nQ=carDur==='short'?3:6;
 L2.push({k:'say',label:'Welcome',text:'Welcome to the Cabinet of Wonders, on the road. I will read you facts and questions. When I ask a question, think of your answer during the pause, and I will tell you the answer.'});
 for(let i=0;i<Math.max(nF,nQ);i++){if(i<nF)L2.push({k:'fact',f:fs[i]});if(i<nQ)L2.push({k:'q',q:qq[i]});if(carDur==='long'&&i===2&&ex[0])L2.push({k:'story',a:ex[0]})}
 L2.push({k:'say',label:'Done',text:'That is the end of this session. I hope you discovered something. Drive safely.'});return L2}
async function say(text,token){if(token.stop)return;
 if(window.AndroidTTS){return new Promise(res=>{const id='u'+Date.now()+Math.random().toString(36).slice(2,6);(window.__ttsCb=window.__ttsCb||{})[id]=res;token.cancel=()=>{try{AndroidTTS.stop()}catch(e){}res()};try{AndroidTTS.speak(text,id)}catch(e){res()}})}
 if(tts){try{await tts.speak(text,{language:'en'});return}catch(e){if(token.stop)return;if(e&&(e.code==='not_granted'))tts=null; else if(e&&e.code==='viewer_stopped')return}}
 if(window.speechSynthesis){return new Promise(res=>{const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.98;u.onend=res;u.onerror=res;token.cancel=()=>{speechSynthesis.cancel();res()};speechSynthesis.speak(u)})}
 return new Promise(res=>setTimeout(res,Math.min(12000,text.length*55)))}
const wait=(ms,token)=>new Promise(res=>{const t0=Date.now();const iv=setInterval(()=>{if(token.stop||token.skip||Date.now()-t0>ms){clearInterval(iv);res()}},100)});
async function carRun(){const list=carList();const token={stop:false,skip:false,paused:false};let heard='';
 $('#layer').innerHTML=`<div class="car" role="dialog" aria-modal="true" aria-label="${esc(t('carT'))}"><div class="now"><div class="pulse"></div><div class="k" id="ck"></div><div class="t" id="ct" lang="en" dir="ltr"></div><div class="k" id="ca" lang="en" dir="ltr"></div></div>
 <div class="cbt"><button id="cstop">${ic.stop}<span>${esc(t('carStop'))}</span></button><button class="main" id="cpause">${ic.pause}<span>${esc(t('carPause'))}</span></button><button id="cskip">${ic.skip}<span>${esc(t('carSkip'))}</span></button></div>
 ${dict?`<div style="max-width:760px;margin:12px auto 0;width:100%"><button class="btn2" id="cmic" style="width:100%;justify-content:center;background:#1f1b26;color:#fff">${ic.mic.replace('<svg','<svg width="20" height="20"')}<span>${esc(t('carMic'))}</span></button></div>`:''}</div>`;
 document.body.style.overflow='hidden';
 const set=(k,tx,a='')=>{if(!$('#ck'))return;$('#ck').textContent=k;$('#ct').textContent=tx;$('#ca').textContent=a};
 const stopAll=()=>{token.stop=true;if(window.AndroidTTS)try{AndroidTTS.stop()}catch(e){};token.cancel&&token.cancel();tts&&tts.stop&&tts.stop();if(window.speechSynthesis)speechSynthesis.cancel()};
 $('#cstop').onclick=()=>{stopAll();$('#layer').innerHTML='';document.body.style.overflow='';render()};
 $('#cskip').onclick=()=>{token.skip=true;if(window.AndroidTTS)try{AndroidTTS.stop()}catch(e){};token.cancel&&token.cancel();tts&&tts.stop&&tts.stop();if(window.speechSynthesis)speechSynthesis.cancel()};
 $('#cpause').onclick=()=>{token.paused=!token.paused;$('#cpause').innerHTML=(token.paused?ic.play:ic.pause)+`<span>${esc(t(token.paused?'carResume':'carPause'))}</span>`;if(token.paused){if(tts&&tts.pause)tts.pause();else if(window.speechSynthesis)speechSynthesis.pause()}else{if(tts&&tts.resume)tts.resume();else if(window.speechSynthesis)speechSynthesis.resume()}};
 const mic=$('#cmic');if(mic&&dict){mic.onclick=()=>{heard='';dict.start().catch(()=>{});mic.querySelector('span').textContent='…'};if(!dict._h){dict._h=1}carHeard=x=>{heard+=' '+x;const ca=$('#ca');if(ca)ca.textContent='"'+heard.trim()+'"'}}
 const gate=async()=>{while(token.paused&&!token.stop)await wait(200,{})};
 const sayG=async tx=>{await gate();if(token.stop||token.skip)return;await say(tx,token)};
 for(const it of list){if(token.stop)break;token.skip=false;await gate();
  if(it.k==='say'){set(it.label,it.text);await sayG(it.text)}
  else if(it.k==='fact'){const f=it.f;set('Weird fact',f.q);await sayG('Here is something weird. '+f.q+' '+f.o.map((o,i)=>LETTERS[i]+': '+o).join('. ')+'.');set('Weird fact',f.q,'Think…');await wait(4000,token);set('Weird fact',f.o[f.a],f.x);await sayG('The answer: '+f.o[f.a]+'. '+f.x);if(!S.facts.includes(FACTS.indexOf(f))){S.facts.push(FACTS.indexOf(f))}}
  else if(it.k==='q'){const q=it.q;heard='';set(WM[q.w].en,q.q);await sayG('A question from '+WM[q.w].en+'. '+q.q.replace(/\n/g,'. ')+' Is it '+q.o.map((o,i)=>LETTERS[i]+', '+o).join('; or ')+'?');set(WM[q.w].en,q.q,'Think… 6 seconds');await wait(6000,token);
   if(dict&&heard){try{await dict.stop()}catch(e){}}
   let pre='';if(heard){const h=heard.toLowerCase();const hit=q.o.findIndex((o,i)=>h.includes(o.toLowerCase())||new RegExp('\\b'+LETTERS[i].toLowerCase()+'\\b').test(h));pre=hit===q.a?'You got it! ':hit>=0?'Not quite. ':''}
   set(WM[q.w].en,q.o[q.a],q.x);await sayG(pre+'The answer is '+q.o[q.a]+'. '+q.x)}
  else if(it.k==='story'){const a=it.a;set('A true story',a.t.en);await sayG('A true story: '+a.t.en+'. '+a.intro);for(const s of a.spots){if(token.stop||token.skip)break;set(a.t.en,s.t);await sayG(s.t+'. '+s.x)}}
  if(!token.stop)await wait(700,token)}
 if(!token.stop){S.stats.car++;addXP(25);const nb=checkBadges();save();set('Session complete','+25 XP',nb.map(b=>b.en[0]).join(', '));if(!$('#cpause'))return;$('#cpause').disabled=true;$('#cskip').disabled=true;$('#cstop').querySelector('span').textContent=t('close')}}

/* ============ GENERATOR ============ */
function spin(){const a=pick(ACTS.filter(x=>S.dur==='any'||x.dur===S.dur));const vals=[wn(a.w),t({quick:'q_s',mini:'m_s',deep:'d_s'}[a.dur]),{solve:'Solve',read:'Read',explore:'Explore',create:'Create'}[a.style]];
 const rs=['#r1','#r2','#r3'].map(s=>$(s));const words=[WORLDS.map(w=>w[L()]),[t('q_s'),t('m_s'),t('d_s')],['Solve','Read','Explore','Create']];
 rs.forEach((r,i)=>{r.classList.add('spin');const iv=setInterval(()=>{r.querySelector('span').textContent=pick(words[i])},90);setTimeout(()=>{clearInterval(iv);r.classList.remove('spin');r.innerHTML=`<span>${esc(vals[i])}</span>`;
  if(i===2){$('#genRes').innerHTML=`<b>${esc(tt(a.t))}</b><span class="row"><button class="btn2" id="spin">${esc(t('spin'))}</button><button class="big" data-act="${a.id}">${esc(t('play'))}</button></span>`;$('#spin').onclick=spin}},500+i*350)})}

/* ============ EVENTS ============ */
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-nav]');if(!b)return;
 if(b.dataset.nav){go(b.dataset.nav);return}
 if(b.dataset.world){go('world',b.dataset.world);return}
 if(b.dataset.act&&!b.closest('.player')){const r=S.runs[b.dataset.act];openAct(b.dataset.act,!(r&&!r.fin&&r.touched));return}
 if(b.dataset.dur){S.dur=b.dataset.dur;save();render();return}
 if(b.dataset.jf){jf=b.dataset.jf;render();return}
 if(b.dataset.cd){carDur=b.dataset.cd;render();return}
 if(b.id==='surprise'){surprise();return}
 if(b.id==='spin'){spin();return}
 if(b.id==='carGo'){carRun();return}
 if(b.id==='setBtn'){settings();return}
 if(b.id==='lvlBtn'){go('treasures');return}
 if(b.dataset.qa){const k=b.dataset.qa;
  if(k==='bored'){const c=recommend(1,a=>a.dur!=='deep')[0];openAct(c.a.id,true)}
  else if(k==='brainB')surprise(a=>['brain','mystery'].includes(a.w)&&a.style==='solve'&&a.diff>=2&&a.dur!=='deep'||a.id==='m-escape');
  else if(k==='weird')weirdSheet();
  else if(k==='somewhere'){const j=ACTS.filter(a=>a.journey);const f=j.filter(a=>!S.done[a.id]);openAct(pick(f.length?f:j).id,true)}
  else if(k==='cont'){const r=Object.entries(S.runs).filter(([id,r])=>AM[id]&&!r.fin&&r.touched).sort((a,b)=>b[1].ts-a[1].ts)[0];if(r)openAct(r[0]);else toast(t('contNone'))}}});
window.__ttsDone=id=>{const f=window.__ttsCb&&window.__ttsCb[id];if(f){delete window.__ttsCb[id];f()}};
window.__back=()=>{if($('.car')){const b=$('#cstop');b&&b.click();return true}if($('.sheet')){closeSheet();return true}if($('.player')){closePlayer();return true}if(view!=='home'){go('home');return true}return false};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('.sheet'))closeSheet();else if($('.player'))closePlayer()}});

/* ============ BOOT ============ */
function start(d){if(d&&d.v===1&&d.ts>S.ts)S=Object.assign(blank(),d);render();
 (async()=>{try{const use=window.claude&&window.claude.use;if(!use)return;
  use('tts').then(x=>{tts=x}).catch(()=>{});
  use('dictation').then(x=>{dict=x;if(x)x.onFinal(({text})=>{carHeard&&carHeard(text)})}).catch(()=>{});
  const[db,user]=await Promise.all([use('db'),use('user')]);if(!db||!user)return;
  const id=await user.id();if(!id)return;const ref=db.doc('data/users/'+id+'/state');
  const timer=setTimeout(()=>{},10000);
  const snap=await ref.get();clearTimeout(timer);dbRef=ref;
  if(snap.exists){const o=snap.data();if(o&&o.ts>S.ts){try{const s=JSON.parse(o.json);S=Object.assign(blank(),s);try{localStorage.setItem(KEY,o.json)}catch(e){}if(!$('.player')&&!$('.car'))render()}catch(e){}}else if(S.ts>(o?.ts||0))save()}
  else if(S.ts)save()}catch(e){}})()}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.hostname)){navigator.serviceWorker.register('sw.js').catch(()=>{})}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
