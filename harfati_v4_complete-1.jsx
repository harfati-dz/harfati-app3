import { useState, useEffect, useRef } from "react";

const T = {
  clay:"#B5451B", clayLt:"#D4622D", sand:"#F5EFE6", sandDk:"#EDE4D6",
  ink:"#1C1917", inkLt:"#3D3530", cream:"#FDFAF6", sage:"#4A7C59",
  gold:"#C9973A", fog:"#8A7F78", white:"#FFFFFF",
};

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const CATS = [
  { id:"all",      ar:"الكل",           emoji:"✦" },
  { id:"tebriz",   ar:"تطريز",          emoji:"🪡" },
  { id:"fakhkhar", ar:"فخار",           emoji:"🏺" },
  { id:"jouhar",   ar:"مجوهرات",        emoji:"💍" },
  { id:"nasij",    ar:"نسيج وزرابي",    emoji:"🧶" },
  { id:"outar",    ar:"عطور طبيعية",    emoji:"🌿" },
  { id:"nejara",   ar:"نجارة تقليدية", emoji:"🪵" },
];

const WILAYAS = ["الجزائر","وهران","قسنطينة","عنابة","بجاية","تلمسان","تيزي وزو","سطيف","ورقلة","غرداية"];

const ARTISANS = [
  { id:1, name:"فاطمة بن علي",    wilaya:"قسنطينة",  craft:"تطريز تقليدي",       prods:24, stars:4.9, sales:1240, since:"2023", verified:true,
    img:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80",
    story:"ورثت فاطمة فن التطريز عن جدتها في قسنطينة. تُعلّم اليوم أكثر من 12 فتاة في حيّها هذا الفن العريق، وتؤمن أن كل غرزة تحكي قصة.",
    lat:36.365, lng:6.614 },
  { id:2, name:"يوسف أمزيان",     wilaya:"بجاية",    craft:"فخار أمازيغي",        prods:18, stars:4.7, sales:876,  since:"2023", verified:true,
    img:"https://images.unsplash.com/photo-1552058544-f2b08422138a?w=300&q=80",
    story:"يوسف يصنع الفخار بيديه منذ عمر 14 سنة في ورشته الصغيرة ببجاية. كل إناء يصنعه يحمل نقوشاً أمازيغية توارثها عن أجداده.",
    lat:36.752, lng:5.056 },
  { id:3, name:"خديجة معزوز",     wilaya:"تلمسان",   craft:"مجوهرات فضية",        prods:31, stars:5.0, sales:2100, since:"2022", verified:true,
    img:"https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&q=80",
    story:"خديجة تعمل في مجوهرات الفضة التلمسانية منذ 8 سنوات. تستلهم تصاميمها من الهندسة المعمارية لمدينة تلمسان العتيقة.",
    lat:34.878, lng:-1.315 },
  { id:4, name:"مريم شاوي",       wilaya:"عنابة",    craft:"نسيج وزرابي",         prods:12, stars:4.8, sales:543,  since:"2024", verified:false,
    img:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80",
    story:"مريم بدأت في نسج الزرابي في سن الثانية عشرة. اليوم تُنتج زرابي يدوية 100% بألوان طبيعية مستخرجة من نباتات المنطقة.",
    lat:36.897, lng:7.765 },
  { id:5, name:"أمينة بوزيدي",    wilaya:"الجزائر",  craft:"عطور طبيعية",         prods:20, stars:4.6, sales:1890, since:"2022", verified:true,
    img:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
    story:"أمينة تُعدّ العطور التقليدية من مكوّنات طبيعية 100% تجمعها من مناطق مختلفة في الجزائر. تخصصها العود والمسك والورد الجزائري.",
    lat:36.737, lng:3.086 },
  { id:6, name:"محمد بن يوسف",   wilaya:"تيزي وزو",  craft:"نجارة تقليدية",      prods:9,  stars:4.9, sales:432,  since:"2023", verified:true,
    img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
    story:"محمد نجار يتخصص في الأثاث الأمازيغي المنحوت من خشب الزيتون. كل قطعة تستغرق أسابيع من العمل اليدوي الدقيق.",
    lat:36.712, lng:4.045 },
];

const PRODUCTS = [
  { id:1,  name:"طقم تطريز قسنطينة",    cat:"tebriz",   price:4800,  artisanId:1, wilaya:"قسنطينة",  stars:4.9, reviews:127, tag:"الأكثر مبيعاً", sold:340,
    img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&q=80",
    desc:"طقم تطريز يدوي أصيل من قسنطينة، مصنوع بخيوط حرير طبيعي بأنماط تقليدية توارثتها الحرفيات جيلاً بعد جيل.",
    story:"هذا الطقم استغرق صنعه 3 أسابيع. كل غرزة نُسجت بإبرة واحدة وخيط حرير طبيعي. النمط مستوحى من زخارف قصبة قسنطينة.",
    origin:"قسنطينة — الجزائر الشرقية",
    craft_age:"توارثت منذ أكثر من 200 سنة",
    material:"حرير طبيعي، قطن مصري",
    steps:["اختيار الخيوط الطبيعية","رسم النمط على القماش","التطريز يدوياً غرزة بغرزة","التشطيب والغسيل"] },
  { id:2,  name:"إناء فخاري أمازيغي",   cat:"fakhkhar", price:2200,  artisanId:2, wilaya:"بجاية",    stars:4.7, reviews:89,  tag:"موثق",          sold:212,
    img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80",
    desc:"إناء فخاري أمازيغي مصنوع يدوياً من طين منطقة بجاية، محروق بالطريقة التقليدية.",
    story:"الطين جُمع من وادي الصومام. شُكّل على الدولاب اليدوي ثم نُقش بالزخارف الأمازيغية القديمة قبل الحرق في الفرن التقليدي.",
    origin:"بجاية — منطقة القبائل",
    craft_age:"حضارة أمازيغية عمرها آلاف السنين",
    material:"طين طبيعي، أصباغ معدنية طبيعية",
    steps:["جمع الطين من الوادي","تشكيله على الدولاب","نقش الزخارف الأمازيغية","الحرق في الفرن التقليدي"] },
  { id:3,  name:"خاتم فضة تلمسان",      cat:"jouhar",   price:3500,  artisanId:3, wilaya:"تلمسان",   stars:5.0, reviews:203, tag:"مميز",          sold:519,
    img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
    desc:"خاتم فضة 925 مصنوع يدوياً بالطريقة التلمسانية العريقة، محلّى بنقوش هندسية تقليدية.",
    story:"الفضة جاءت من تجار موثوقين في تلمسان. النقش يستلهم من قوسين الزيانيين في المدينة العتيقة. كل خاتم قطعة فنية فريدة.",
    origin:"تلمسان — عاصمة الثقافة",
    craft_age:"فن إسلامي-أمازيغي عريق",
    material:"فضة 925، أحجار طبيعية",
    steps:["صهر الفضة الخالصة","السبك في القالب","النقش اليدوي بالإزميل","التلميع والتشطيب"] },
  { id:4,  name:"زربية عنابة يدوية",    cat:"nasij",    price:12000, artisanId:4, wilaya:"عنابة",    stars:4.8, reviews:67,  tag:"موثق",          sold:145,
    img:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=80",
    desc:"زربية يدوية 100% من منطقة عنابة، منسوجة على النول التقليدي بصوف طبيعي مصبوغ بألوان نباتية.",
    story:"الصوف جُزّ من أغنام المنطقة في ربيع 2024. صُبغ بالنيلة والحناء والزعفران. نُسج على نول خشبي تقليدي خلال 6 أسابيع.",
    origin:"عنابة — الجزائر الشمالية الشرقية",
    craft_age:"تقليد بربري قديم جداً",
    material:"صوف طبيعي، أصباغ نباتية",
    steps:["جز الصوف الطبيعي","الغزل اليدوي","الصباغة بألوان نباتية","النسج على النول التقليدي"] },
  { id:5,  name:"عطر مسك جزائري",       cat:"outar",    price:1800,  artisanId:5, wilaya:"الجزائر",  stars:4.6, reviews:312, tag:"الأكثر مبيعاً", sold:890,
    img:"https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=500&q=80",
    desc:"عطر مسك جزائري أصيل مستخلص من مكوّنات طبيعية 100%. يدوم أكثر من 12 ساعة.",
    story:"المسك جُلب من أسواق غرداية. مُزج مع ورد الطائف وعود كمبودي. العملية تستغرق أسبوعاً كاملاً من النقع والتقطير.",
    origin:"الجزائر العاصمة",
    craft_age:"فن العطارة الأندلسي الجزائري",
    material:"مسك طبيعي، عود، ورد، زيوت نباتية",
    steps:["اختيار المكوّنات الطبيعية","النقع لمدة أسبوع","التقطير التقليدي","التعبئة في زجاجة تراثية"] },
  { id:6,  name:"طاولة زيتون منحوتة",   cat:"nejara",   price:18500, artisanId:6, wilaya:"تيزي وزو", stars:4.9, reviews:44,  tag:"مميز",          sold:78,
    img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    desc:"طاولة قهوة منحوتة يدوياً من خشب الزيتون الأطلسي، بزخارف أمازيغية تقليدية.",
    story:"الخشب من شجرة زيتون عمرها 80 عاماً قُطعت طبيعياً في جبال جرجرة. جُفف 3 أشهر ثم نُحت بالأزميل لمدة 3 أسابيع.",
    origin:"تيزي وزو — القبائل الكبرى",
    craft_age:"نجارة أمازيغية تقليدية",
    material:"خشب زيتون أطلسي، زيت بذر الكتان",
    steps:["اختيار الخشب وتجفيفه","رسم الزخارف الأمازيغية","النحت اليدوي بالأزميل","التشطيب بالزيوت الطبيعية"] },
  { id:7,  name:"وشاح حرير تلمسان",     cat:"tebriz",   price:3200,  artisanId:3, wilaya:"تلمسان",   stars:4.8, reviews:156, tag:"موثق",          sold:423,
    img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80",
    desc:"وشاح حرير طبيعي مطرز بأنماط تلمسانية أصيلة، الألوان من أصباغ نباتية طبيعية.",
    story:"الحرير جاء من مزرعة دود القز في سكيكدة. صُبغ بالزعفران والنيلة والرمان. التطريز استغرق 10 أيام.",
    origin:"تلمسان — المدينة العتيقة",
    craft_age:"موروث أندلسي-تلمساني",
    material:"حرير طبيعي، أصباغ نباتية",
    steps:["استيراد الحرير الطبيعي","الصباغة بألوان نباتية","التطريز يدوياً","التشطيب والكي"] },
  { id:8,  name:"طبق فخار مرسوم",       cat:"fakhkhar", price:1500,  artisanId:2, wilaya:"تيزي وزو", stars:4.5, reviews:91,  tag:"موثق",          sold:267,
    img:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=80",
    desc:"طبق فخاري مرسوم يدوياً بألوان طبيعية، تصميم أمازيغي أصيل. قطر 30 سم.",
    story:"رُسم هذا الطبق بفرشاة شعر الحصان. الأصباغ مستخرجة من تربة الأطلس. كل طبق مختلف — لا يوجد اثنان متطابقان.",
    origin:"تيزي وزو — القبائل",
    craft_age:"رسم فخاري أمازيغي",
    material:"فخار طبيعي، أصباغ معدنية",
    steps:["صنع الفخار وتجفيفه","الرسم بالفرشاة التقليدية","الحرق لتثبيت الألوان","التلميع بالشمع الطبيعي"] },
  { id:9,  name:"قلادة مرجان سطيف",     cat:"jouhar",   price:5500,  artisanId:3, wilaya:"سطيف",     stars:4.9, reviews:178, tag:"مميز",          sold:634,
    img:"https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=500&q=80",
    desc:"قلادة مرجان طبيعي من منطقة سطيف، مع خرز عقيق وفضة مشغولة يدوياً.",
    story:"المرجان جُلب من أعماق البحر المتوسط. كل حبة ثُقبت يدوياً بمثقب رفيع. الفضة مشغولة بتقنية الفيليغران التلمسانية.",
    origin:"سطيف — الهضاب العليا",
    craft_age:"مجوهرات بربرية تقليدية",
    material:"مرجان طبيعي، عقيق، فضة 925",
    steps:["جمع المرجان الطبيعي","الثقب اليدوي لكل حبة","تصميم الخيط والترتيب","إضافة قفل الفضة المشغولة"] },
];

const REVIEWS = {
  1: [{user:"سارة م.",   stars:5, text:"جودة استثنائية! وصل في وقته وتغليف رائع.",           date:"منذ 3 أيام"},
      {user:"ليلى خ.",   stars:5, text:"أجمل هدية أهديتها لأمي. شكراً فاطمة!",               date:"منذ أسبوع"},
      {user:"إيمان ب.",  stars:4, text:"جميل جداً، الألوان أجمل مما في الصورة.",              date:"منذ أسبوعين"}],
  2: [{user:"كريم د.",   stars:5, text:"قطعة فنية حقيقية. الجودة تفوق التوقعات.",            date:"منذ يومين"},
      {user:"نادية ر.",  stars:4, text:"جميل لكن التوصيل تأخر يوماً.",                        date:"منذ أسبوع"}],
  3: [{user:"أسماء ل.",  stars:5, text:"خاتم رائع! بالضبط كما في الصورة.",                   date:"أمس"},
      {user:"هناء م.",   stars:5, text:"زوجي أحبه كثيراً. سأطلب منك مجدداً.",               date:"منذ 4 أيام"},
      {user:"رانيا ع.",  stars:5, text:"الجودة ممتازة والشغل دقيق جداً.",                    date:"منذ أسبوع"}],
};

const CHAT_INIT = {
  1: [{from:"artisan", text:"أهلاً! كيف يمكنني مساعدتك؟ 😊", time:"10:30"},
      {from:"artisan", text:"يمكنني تصنيع طقم مخصص بألوانك المفضلة.", time:"10:31"}],
  2: [{from:"artisan", text:"مرحباً بك في متجري. لدي تشكيلة جديدة قادمة الأسبوع القادم.", time:"9:00"}],
};

const TAG_COLOR = {"موثق":T.sage,"مميز":"#1565C0","الأكثر مبيعاً":T.clay};
const fmt = n => n.toLocaleString("ar-DZ") + " دج";
const stars = r => "★".repeat(Math.floor(r)) + "☆".repeat(5-Math.floor(r));

/* ══════════════════════════════════════
   MICRO COMPONENTS
══════════════════════════════════════ */
function Tag({label}){
  return <span style={{background:TAG_COLOR[label]||T.fog,color:"#fff",fontSize:10,fontWeight:800,padding:"3px 9px",borderRadius:99}}>{label}</span>;
}
function Stars({r,count}){
  return <span style={{fontSize:12,color:T.gold}}>{stars(r)}{count!==undefined&&<span style={{color:T.fog,fontSize:11,marginRight:4}}>{r} ({count})</span>}</span>;
}
function Btn({children,variant="primary",onClick,style={},small,disabled}){
  const base={fontFamily:"inherit",fontWeight:800,cursor:disabled?"not-allowed":"pointer",border:"none",borderRadius:10,transition:"all .18s",fontSize:small?12:14,padding:small?"7px 16px":"13px 26px",opacity:disabled?.5:1};
  const variants={primary:{background:T.clay,color:"#fff"},outline:{background:"transparent",color:T.clay,border:`1.5px solid ${T.clay}`},ghost:{background:T.sand,color:T.inkLt},dark:{background:T.ink,color:"#fff"},sage:{background:T.sage,color:"#fff"},gold:{background:T.gold,color:"#fff"}};
  return <button onClick={disabled?undefined:onClick} style={{...base,...variants[variant],...style}}
    onMouseOver={e=>{if(!disabled){e.currentTarget.style.opacity=".85";e.currentTarget.style.transform="translateY(-1px)";}}}
    onMouseOut={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform="none";}}>{children}</button>;
}
function Toast({msg}){
  if(!msg)return null;
  return <div style={{position:"fixed",bottom:28,right:28,zIndex:9999,background:T.sage,color:"#fff",padding:"13px 22px",borderRadius:12,fontWeight:700,fontSize:13,fontFamily:"inherit",boxShadow:"0 8px 32px rgba(0,0,0,.22)"}}>{msg}</div>;
}
function ArtisanAvatar({a,size=48}){
  return <div style={{width:size,height:size,borderRadius:"50%",overflow:"hidden",border:`2px solid ${T.sandDk}`,flexShrink:0}}>
    <img src={a.img} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
  </div>;
}

/* ══════════════════════════════════════
   CART DRAWER
══════════════════════════════════════ */
function CartDrawer({open,onClose,cart,onRemove}){
  const total=cart.reduce((s,p)=>s+p.price,0);
  return <>
    {open&&<div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.4)",zIndex:300}}/>}
    <div style={{position:"fixed",top:0,left:open?0:"-100%",width:340,height:"100%",background:T.cream,zIndex:400,transition:"left .3s",boxShadow:"4px 0 32px rgba(0,0,0,.18)",display:"flex",flexDirection:"column"}}>
      <div style={{padding:"20px 24px",borderBottom:`1px solid ${T.sandDk}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontWeight:900,fontSize:18,color:T.ink}}>سلة المشتريات</span>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:T.fog}}>✕</button>
      </div>
      <div style={{flex:1,overflowY:"auto"}}>
        {cart.length===0?<div style={{padding:40,textAlign:"center",color:T.fog}}>السلة فارغة 🛒</div>:
          cart.map((p,i)=><div key={i} style={{padding:"16px 24px",borderBottom:`1px solid ${T.sand}`,display:"flex",gap:12,alignItems:"center"}}>
            <div style={{width:50,height:50,borderRadius:12,overflow:"hidden",flexShrink:0}}>
              <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:13,color:T.ink}}>{p.name}</div>
              <div style={{fontWeight:700,fontSize:13,color:T.clay}}>{fmt(p.price)}</div>
            </div>
            <button onClick={()=>onRemove(i)} style={{background:"none",border:"none",color:T.fog,cursor:"pointer",fontSize:18}}>✕</button>
          </div>)
        }
      </div>
      {cart.length>0&&<div style={{padding:"20px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",fontWeight:900,fontSize:16,color:T.ink,marginBottom:16}}>
          <span>المجموع</span><span style={{color:T.clay}}>{fmt(total)}</span>
        </div>
        <Btn variant="primary" style={{width:"100%",marginBottom:10}}>إتمام الشراء الآمن 🔒</Btn>
        <div style={{textAlign:"center",fontSize:11,color:T.fog}}>CIB · Edahabia · الدفع عند الاستلام</div>
      </div>}
    </div>
  </>;
}

/* ══════════════════════════════════════
   PRODUCT CARD
══════════════════════════════════════ */
function ProductCard({p,onAdd,inCart,onOpen}){
  const [hov,setHov]=useState(false);
  const artisan=ARTISANS.find(a=>a.id===p.artisanId);
  return <div onClick={()=>onOpen(p)} onMouseOver={()=>setHov(true)} onMouseOut={()=>setHov(false)}
    style={{background:T.white,borderRadius:18,overflow:"hidden",border:`1.5px solid ${hov?T.clay:"#EDE4D6"}`,boxShadow:hov?"0 16px 48px rgba(181,69,27,.15)":"0 2px 12px rgba(0,0,0,.06)",transform:hov?"translateY(-5px)":"none",transition:"all .28s",cursor:"pointer"}}>
    <div style={{height:180,position:"relative",overflow:"hidden"}}>
      <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}}
        onMouseOver={e=>e.target.style.transform="scale(1.05)"} onMouseOut={e=>e.target.style.transform="scale(1)"}/>
      <div style={{position:"absolute",top:10,right:10}}><Tag label={p.tag}/></div>
      {/* Storytelling badge */}
      <div style={{position:"absolute",bottom:10,left:10,background:"rgba(28,25,23,.75)",color:"#fff",fontSize:9,padding:"3px 8px",borderRadius:99,backdropFilter:"blur(4px)"}}>
        📖 قصة الحرفة
      </div>
    </div>
    <div style={{padding:"14px 16px 16px"}}>
      <div style={{fontWeight:800,fontSize:15,color:T.ink,marginBottom:3}}>{p.name}</div>
      {artisan&&<div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
        <ArtisanAvatar a={artisan} size={22}/>
        <span style={{fontSize:11,color:T.fog}}>{p.artisanId?ARTISANS.find(a=>a.id===p.artisanId)?.name:""} · {p.wilaya}</span>
      </div>}
      <Stars r={p.stars} count={p.reviews}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12}}>
        <span style={{fontWeight:900,fontSize:17,color:T.clay}}>{fmt(p.price)}</span>
        <Btn small variant={inCart?"sage":"primary"} onClick={e=>{e.stopPropagation();onAdd(p);}}>{inCart?"✓ في السلة":"أضف +"}</Btn>
      </div>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   PRODUCT MODAL — with Storytelling
══════════════════════════════════════ */
function ProductModal({p,onClose,onAdd,inCart,onArtisan,onChat}){
  const [tab,setTab]=useState("info");
  if(!p)return null;
  const artisan=ARTISANS.find(a=>a.id===p.artisanId);
  const revs=REVIEWS[p.id]||[];
  return <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:500,background:"rgba(28,25,23,.6)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div onClick={e=>e.stopPropagation()} style={{background:T.cream,borderRadius:24,width:"100%",maxWidth:520,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 32px 96px rgba(0,0,0,.35)"}}>
      {/* Image */}
      <div style={{height:240,position:"relative",overflow:"hidden",borderRadius:"24px 24px 0 0"}}>
        <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        <button onClick={onClose} style={{position:"absolute",top:14,left:14,background:"rgba(255,255,255,.85)",border:"none",borderRadius:"50%",width:38,height:38,cursor:"pointer",fontSize:18,fontWeight:900}}>✕</button>
        <div style={{position:"absolute",top:14,right:14}}><Tag label={p.tag}/></div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",borderBottom:`1px solid ${T.sandDk}`,background:T.white}}>
        {[["info","المنتج"],["story","القصة"],["steps","طريقة الصنع"],["reviews","التقييمات"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:"12px 4px",border:"none",background:"none",cursor:"pointer",fontFamily:"inherit",fontSize:12,fontWeight:tab===k?900:500,color:tab===k?T.clay:T.fog,borderBottom:tab===k?`2.5px solid ${T.clay}`:"2.5px solid transparent",transition:"all .2s"}}>{l}</button>
        ))}
      </div>

      <div style={{padding:"20px 24px 24px"}}>
        {/* TAB: INFO */}
        {tab==="info"&&<>
          <div style={{fontWeight:900,fontSize:20,color:T.ink,marginBottom:4}}>{p.name}</div>
          {artisan&&<div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,cursor:"pointer"}} onClick={()=>{onClose();onArtisan(artisan);}}>
            <ArtisanAvatar a={artisan} size={36}/>
            <div>
              <div style={{fontWeight:700,fontSize:13,color:T.inkLt}}>{artisan.name}</div>
              <div style={{fontSize:11,color:T.fog}}>{artisan.craft} · {artisan.wilaya}</div>
            </div>
            <span style={{marginRight:"auto",fontSize:11,color:T.clay,fontWeight:700}}>زيارة المتجر ←</span>
          </div>}
          <Stars r={p.stars} count={p.reviews}/>
          <div style={{fontSize:12,color:T.fog,marginBottom:16,marginTop:4}}>{p.sold} وحدة مُباعة</div>
          <div style={{fontSize:14,color:T.inkLt,lineHeight:1.8,marginBottom:16}}>{p.desc}</div>
          <div style={{background:T.sand,borderRadius:12,padding:"14px 16px",marginBottom:16,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><div style={{fontSize:10,color:T.fog}}>المنشأ</div><div style={{fontSize:12,fontWeight:700,color:T.inkLt}}>{p.origin}</div></div>
            <div><div style={{fontSize:10,color:T.fog}}>المادة</div><div style={{fontSize:12,fontWeight:700,color:T.inkLt}}>{p.material}</div></div>
            <div style={{gridColumn:"1/-1"}}><div style={{fontSize:10,color:T.fog}}>عمر الحرفة</div><div style={{fontSize:12,fontWeight:700,color:T.inkLt}}>{p.craft_age}</div></div>
          </div>
          <div style={{background:T.sand,borderRadius:14,padding:"16px 20px",marginBottom:16}}>
            <div style={{fontWeight:900,fontSize:22,color:T.clay}}>{fmt(p.price)}</div>
            <div style={{fontSize:11,color:T.fog}}>شامل الرسوم · الدفع الآمن مضمون</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
            {[["🔒","دفع آمن"],["🚚","توصيل لكل الولايات"],["↩️","استرجاع 7 أيام"],["✅","حرفي موثق"]].map(([ic,t])=>(
              <div key={t} style={{background:T.white,borderRadius:10,padding:"8px 10px",border:`1px solid ${T.sandDk}`,fontSize:11,fontWeight:700,color:T.inkLt}}>{ic} {t}</div>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            <Btn variant={inCart?"sage":"primary"} style={{flex:1}} onClick={()=>onAdd(p)}>{inCart?"✓ في السلة":"أضف للسلة"}</Btn>
            {artisan&&<Btn variant="outline" style={{flex:1}} onClick={()=>{onClose();onChat(artisan);}}>💬 تواصل مع الحرفي</Btn>}
          </div>
        </>}

        {/* TAB: STORY */}
        {tab==="story"&&<>
          <div style={{fontWeight:900,fontSize:17,color:T.ink,marginBottom:12}}>📖 قصة هذا المنتج</div>
          <div style={{background:`linear-gradient(135deg,${T.clay}15,${T.gold}15)`,borderRadius:14,padding:"18px 16px",marginBottom:16,borderRight:`3px solid ${T.clay}`}}>
            <div style={{fontSize:15,color:T.inkLt,lineHeight:2}}>{p.story}</div>
          </div>
          {artisan&&<>
            <div style={{fontWeight:800,fontSize:14,color:T.ink,marginBottom:10}}>عن الحرفي</div>
            <div style={{display:"flex",gap:12,alignItems:"flex-start",background:T.white,borderRadius:14,padding:16,border:`1px solid ${T.sandDk}`}}>
              <ArtisanAvatar a={artisan} size={52}/>
              <div>
                <div style={{fontWeight:800,fontSize:14,color:T.ink}}>{artisan.name}</div>
                <div style={{fontSize:12,color:T.fog,marginBottom:8}}>{artisan.craft} · منذ {artisan.since}</div>
                <div style={{fontSize:13,color:T.inkLt,lineHeight:1.7}}>{artisan.story}</div>
              </div>
            </div>
          </>}
        </>}

        {/* TAB: STEPS */}
        {tab==="steps"&&<>
          <div style={{fontWeight:900,fontSize:17,color:T.ink,marginBottom:16}}>🔨 خطوات الصنع</div>
          {p.steps.map((s,i)=>(
            <div key={i} style={{display:"flex",gap:14,marginBottom:16,alignItems:"flex-start"}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:T.clay,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:14,flexShrink:0}}>{i+1}</div>
              <div style={{flex:1,paddingTop:4}}>
                <div style={{fontSize:14,color:T.inkLt,fontWeight:600,lineHeight:1.6}}>{s}</div>
                {i<p.steps.length-1&&<div style={{height:1,background:T.sandDk,marginTop:14}}/>}
              </div>
            </div>
          ))}
          <div style={{background:`${T.sage}15`,borderRadius:12,padding:"12px 16px",marginTop:8,border:`1px solid ${T.sage}40`}}>
            <div style={{fontSize:12,color:T.sage,fontWeight:700}}>✓ كل منتج مصنوع بالكامل يدوياً بدون آلات صناعية</div>
          </div>
        </>}

        {/* TAB: REVIEWS */}
        {tab==="reviews"&&<>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:36,fontWeight:900,color:T.clay}}>{p.stars}</div>
              <Stars r={p.stars}/>
              <div style={{fontSize:11,color:T.fog,marginTop:2}}>{p.reviews} تقييم</div>
            </div>
            <div style={{flex:1}}>
              {[5,4,3,2,1].map(n=>{
                const pct=n===5?70:n===4?20:n===3?7:n===2?2:1;
                return <div key={n} style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                  <span style={{fontSize:10,color:T.fog,width:8}}>{n}</span>
                  <div style={{flex:1,height:6,background:T.sandDk,borderRadius:99,overflow:"hidden"}}>
                    <div style={{width:`${pct}%`,height:"100%",background:T.gold,borderRadius:99}}/>
                  </div>
                </div>;
              })}
            </div>
          </div>
          {revs.length>0?revs.map((r,i)=>(
            <div key={i} style={{borderTop:`1px solid ${T.sandDk}`,paddingTop:14,marginTop:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontWeight:700,fontSize:13,color:T.ink}}>{r.user}</span>
                <span style={{fontSize:11,color:T.fog}}>{r.date}</span>
              </div>
              <Stars r={r.stars}/>
              <div style={{fontSize:13,color:T.inkLt,marginTop:6,lineHeight:1.6}}>{r.text}</div>
            </div>
          )):<div style={{textAlign:"center",color:T.fog,padding:20}}>لا توجد تقييمات بعد</div>}
        </>}
      </div>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   CUSTOM ORDER MODAL — ميزة 6
══════════════════════════════════════ */
function CustomOrderModal({artisan,onClose}){
  const [form,setForm]=useState({color:"",size:"",design:"",note:""});
  const [sent,setSent]=useState(false);
  if(!artisan)return null;
  return <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:600,background:"rgba(0,0,0,.6)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div onClick={e=>e.stopPropagation()} style={{background:T.cream,borderRadius:20,width:"100%",maxWidth:440,padding:28,boxShadow:"0 24px 80px rgba(0,0,0,.3)"}}>
      {!sent?<>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
          <ArtisanAvatar a={artisan} size={44}/>
          <div>
            <div style={{fontWeight:900,fontSize:16,color:T.ink}}>طلب مخصص</div>
            <div style={{fontSize:12,color:T.fog}}>{artisan.name} · {artisan.craft}</div>
          </div>
          <button onClick={onClose} style={{marginRight:"auto",background:"none",border:"none",fontSize:18,cursor:"pointer",color:T.fog}}>✕</button>
        </div>
        {[
          ["اللون المفضل","color","مثال: أزرق، أحمر تراثي، ذهبي..."],
          ["الحجم","size","مثال: صغير 20سم، كبير 50سم..."],
          ["التصميم","design","مثال: نقش أمازيغي، هندسي، زهري..."],
        ].map(([label,key,ph])=>(
          <div key={key} style={{marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:700,color:T.inkLt,marginBottom:6}}>{label}</div>
            <input value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={ph}
              style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,color:T.ink,background:T.white,outline:"none",direction:"rtl"}}/>
          </div>
        ))}
        <div style={{marginBottom:18}}>
          <div style={{fontSize:12,fontWeight:700,color:T.inkLt,marginBottom:6}}>ملاحظات إضافية</div>
          <textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="أي تفاصيل أخرى تريد إضافتها..."
            style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,color:T.ink,background:T.white,outline:"none",direction:"rtl",height:80,resize:"none"}}/>
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn variant="primary" style={{flex:1}} onClick={()=>setSent(true)}>إرسال الطلب</Btn>
          <Btn variant="ghost" style={{flex:1}} onClick={onClose}>إلغاء</Btn>
        </div>
      </>:<div style={{textAlign:"center",padding:"20px 0"}}>
        <div style={{fontSize:48,marginBottom:12}}>✅</div>
        <div style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:8}}>تم إرسال طلبك!</div>
        <div style={{fontSize:13,color:T.fog,marginBottom:20,lineHeight:1.7}}>سيتواصل معك {artisan.name} خلال 24 ساعة لتأكيد التفاصيل والسعر.</div>
        <Btn variant="primary" onClick={onClose}>حسناً</Btn>
      </div>}
    </div>
  </div>;
}

/* ══════════════════════════════════════
   CHAT PAGE — ميزة 7
══════════════════════════════════════ */
function PageChat({artisan,onBack}){
  const [msgs,setMsgs]=useState(CHAT_INIT[artisan?.id]||[{from:"artisan",text:"أهلاً! كيف يمكنني مساعدتك؟",time:"الآن"}]);
  const [input,setInput]=useState("");
  const bottomRef=useRef();
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  function send(){
    if(!input.trim())return;
    const now=new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"});
    setMsgs(m=>[...m,{from:"user",text:input,time:now}]);
    const q=input; setInput("");
    setTimeout(()=>{
      const replies=["سأبدأ العمل على طلبك فوراً 😊","شكراً على اهتمامك بمنتجاتي!","يمكنني تصنيع ذلك خلال أسبوع.","السعر يتوقف على الحجم والتصميم. ما رأيك بـ 3500 دج؟","بالتأكيد! أرسل لي الصور التي تريدها."];
      setMsgs(m=>[...m,{from:"artisan",text:replies[Math.floor(Math.random()*replies.length)],time:new Date().toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"})}]);
    },1000);
  }
  if(!artisan)return null;
  return <div style={{background:T.cream,minHeight:"80vh",display:"flex",flexDirection:"column"}}>
    {/* Header */}
    <div style={{background:T.ink,padding:"16px 24px",display:"flex",alignItems:"center",gap:12}}>
      <button onClick={onBack} style={{background:"none",border:"none",color:"#fff",fontSize:20,cursor:"pointer",padding:"0 4px"}}>←</button>
      <ArtisanAvatar a={artisan} size={44}/>
      <div>
        <div style={{fontWeight:800,fontSize:15,color:"#fff"}}>{artisan.name}</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.6)"}}>🟢 متاح الآن · {artisan.craft}</div>
      </div>
    </div>
    {/* Messages */}
    <div style={{flex:1,overflowY:"auto",padding:"20px 16px",display:"flex",flexDirection:"column",gap:12}}>
      {msgs.map((m,i)=>(
        <div key={i} style={{display:"flex",justifyContent:m.from==="user"?"flex-start":"flex-end",alignItems:"flex-end",gap:8}}>
          {m.from==="artisan"&&<ArtisanAvatar a={artisan} size={30}/>}
          <div>
            <div style={{maxWidth:260,padding:"10px 14px",borderRadius:m.from==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",background:m.from==="user"?T.sand:T.clay,color:m.from==="user"?T.ink:"#fff",fontSize:13,lineHeight:1.6,fontWeight:500}}>
              {m.text}
            </div>
            <div style={{fontSize:10,color:T.fog,marginTop:3,textAlign:m.from==="user"?"right":"left"}}>{m.time}</div>
          </div>
        </div>
      ))}
      <div ref={bottomRef}/>
    </div>
    {/* Input */}
    <div style={{padding:"12px 16px",borderTop:`1px solid ${T.sandDk}`,display:"flex",gap:8,background:T.white}}>
      <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
        placeholder="اكتب رسالتك..." style={{flex:1,padding:"10px 14px",borderRadius:24,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,outline:"none",direction:"rtl",background:T.cream}}/>
      <button onClick={send} style={{width:44,height:44,borderRadius:"50%",background:T.clay,border:"none",color:"#fff",fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>↑</button>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   MAP PAGE — ميزة 5
══════════════════════════════════════ */
function PageMap({go}){
  const [selected,setSelected]=useState(null);
  const mapPoints=[
    {wilaya:"الجزائر",    x:52,  y:28, artisans:ARTISANS.filter(a=>a.wilaya==="الجزائر")},
    {wilaya:"قسنطينة",   x:72,  y:22, artisans:ARTISANS.filter(a=>a.wilaya==="قسنطينة")},
    {wilaya:"عنابة",     x:80,  y:18, artisans:ARTISANS.filter(a=>a.wilaya==="عنابة")},
    {wilaya:"بجاية",     x:60,  y:24, artisans:ARTISANS.filter(a=>a.wilaya==="بجاية")},
    {wilaya:"تلمسان",    x:18,  y:28, artisans:ARTISANS.filter(a=>a.wilaya==="تلمسان")},
    {wilaya:"تيزي وزو",  x:56,  y:26, artisans:ARTISANS.filter(a=>a.wilaya==="تيزي وزو")},
    {wilaya:"سطيف",      x:67,  y:27, artisans:ARTISANS.filter(a=>a.wilaya==="سطيف")},
    {wilaya:"ورقلة",     x:62,  y:60, artisans:[]},
    {wilaya:"غرداية",    x:52,  y:55, artisans:[]},
  ];
  return <div style={{background:T.cream,minHeight:"80vh"}}>
    <div style={{background:`linear-gradient(160deg,${T.ink},#2C1810)`,padding:"40px 32px 32px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:.1}}>
        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=40" alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
      </div>
      <div style={{position:"relative",zIndex:1}}>
        <h2 style={{color:"#fff",fontSize:24,fontWeight:900,margin:"0 0 8px"}}>خريطة الحرفيين</h2>
        <p style={{color:"rgba(255,255,255,.65)",fontSize:13,margin:0}}>اكتشف الحرفيين في ولايتك</p>
      </div>
    </div>

    {/* SVG Map of Algeria */}
    <div style={{padding:"24px 16px"}}>
      <div style={{background:T.white,borderRadius:20,padding:20,border:`1.5px solid ${T.sandDk}`,position:"relative",overflow:"hidden"}}>
        <svg viewBox="0 0 100 80" style={{width:"100%",height:"auto"}}>
          {/* Algeria outline simplified */}
          <path d="M15,15 L85,15 L90,25 L88,45 L80,65 L70,75 L30,75 L20,65 L10,45 L10,30 Z"
                fill={`${T.sand}`} stroke={T.sandDk} strokeWidth="0.5"/>
          {/* Mediterranean coast */}
          <path d="M15,15 L85,15" stroke="#4A90D9" strokeWidth="1.5" fill="none" strokeDasharray="2,1"/>
          <text x="50" y="12" textAnchor="middle" fontSize="4" fill="#4A90D9" fontWeight="600">البحر الأبيض المتوسط</text>
          {/* Sahara label */}
          <text x="50" y="65" textAnchor="middle" fontSize="5" fill={T.fog}>الصحراء الكبرى</text>

          {/* Map points */}
          {mapPoints.map((pt,i)=>(
            <g key={i} onClick={()=>setSelected(selected?.wilaya===pt.wilaya?null:pt)} style={{cursor:"pointer"}}>
              <circle cx={pt.x} cy={pt.y} r={pt.artisans.length>0?3.5:2}
                      fill={pt.artisans.length>0?T.clay:T.fog} opacity={pt.artisans.length>0?1:.4}
                      stroke={selected?.wilaya===pt.wilaya?"#fff":pt.artisans.length>0?T.clayLt:"none"} strokeWidth="0.8"/>
              {pt.artisans.length>0&&<circle cx={pt.x} cy={pt.y} r={5.5} fill={`${T.clay}25`}/>}
              <text x={pt.x} y={pt.y+8} textAnchor="middle" fontSize="3.2" fill={T.inkLt} fontWeight={pt.artisans.length>0?"700":"400"}>
                {pt.wilaya}
              </text>
              {pt.artisans.length>0&&<text x={pt.x} y={pt.y-5} textAnchor="middle" fontSize="3" fill={T.clay} fontWeight="800">
                {pt.artisans.length}
              </text>}
            </g>
          ))}
        </svg>

        {/* Legend */}
        <div style={{display:"flex",gap:16,marginTop:8,justifyContent:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:T.fog}}>
            <div style={{width:10,height:10,borderRadius:"50%",background:T.clay}}/> يوجد حرفيون
          </div>
          <div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:T.fog}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:T.fog,opacity:.4}}/> قريباً
          </div>
        </div>
      </div>

      {/* Selected wilaya artisans */}
      {selected&&selected.artisans.length>0&&(
        <div style={{marginTop:16}}>
          <h3 style={{fontWeight:900,fontSize:16,color:T.ink,marginBottom:12}}>حرفيو {selected.wilaya}</h3>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {selected.artisans.map(a=>(
              <div key={a.id} onClick={()=>go("artisan",a)} style={{background:T.white,borderRadius:14,padding:"14px 16px",border:`1.5px solid ${T.sandDk}`,display:"flex",alignItems:"center",gap:12,cursor:"pointer"}}>
                <ArtisanAvatar a={a} size={48}/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:14,color:T.ink}}>{a.name}</div>
                  <div style={{fontSize:12,color:T.fog}}>{a.craft}</div>
                  <Stars r={a.stars}/>
                </div>
                <span style={{color:T.clay,fontSize:18}}>←</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {selected&&selected.artisans.length===0&&(
        <div style={{marginTop:16,background:T.white,borderRadius:14,padding:20,textAlign:"center",border:`1.5px solid ${T.sandDk}`}}>
          <div style={{fontSize:13,color:T.fog}}>لا يوجد حرفيون في {selected.wilaya} حتى الآن</div>
          <Btn small variant="outline" style={{marginTop:10}}>سجّل كأول حرفي هنا</Btn>
        </div>
      )}
    </div>
  </div>;
}

/* ══════════════════════════════════════
   HOME PAGE
══════════════════════════════════════ */
function PageHome({go}){
  return <div>
    {/* Hero */}
    <section style={{background:`linear-gradient(160deg,${T.ink} 0%,#2C1810 60%,#3D2008 100%)`,padding:"80px 32px 64px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,zIndex:0}}>
        <img src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1400&q=60" alt="" style={{width:"100%",height:"100%",objectFit:"cover",opacity:.18}}/>
      </div>
      <div style={{position:"relative",zIndex:1}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:`${T.clay}25`,border:`1px solid ${T.clay}60`,color:"#FF9270",padding:"7px 20px",borderRadius:99,fontSize:12,fontWeight:700,marginBottom:24}}>
          🚀 مؤسسة ناشئة معتمدة — القرار الوزاري 1275
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:16}}>
          {["https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=120&q=70",
            "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=120&q=70",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=120&q=70",
            "https://images.unsplash.com/photo-1600166898405-da9535204843?w=120&q=70",
          ].map((src,i)=>(
            <div key={i} style={{width:52,height:52,borderRadius:12,overflow:"hidden",border:"2px solid rgba(255,255,255,.2)",transform:i%2===1?"translateY(-8px)":"none"}}>
              <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
          ))}
        </div>
        <h1 style={{color:"#fff",fontSize:"clamp(52px,8vw,80px)",fontWeight:900,margin:"0 0 6px",lineHeight:1,letterSpacing:-2}}>حرفتي</h1>
        <p style={{color:T.gold,fontSize:12,letterSpacing:3,margin:"0 0 16px",fontWeight:600}}>Harfati · Algerian Artisan Marketplace</p>
        <p style={{color:"rgba(255,255,255,.65)",fontSize:16,maxWidth:480,margin:"0 auto 32px",lineHeight:1.8}}>أول سوق رقمي جزائري يربط الحرفي بالزبون مباشرة — مع قصة كل منتج وهويته التراثية</p>
        <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginBottom:48}}>
          <Btn onClick={()=>go("products")}>تصفح المنتجات →</Btn>
          <Btn variant="ghost" onClick={()=>go("map")} style={{background:"rgba(255,255,255,.1)",color:"#fff"}}>🗺️ خريطة الحرفيين</Btn>
          <Btn variant="outline" onClick={()=>go("artisans")} style={{borderColor:"rgba(255,255,255,.35)",color:"#fff"}}>اكتشف الحرفيين</Btn>
        </div>
        <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:40,paddingTop:32,borderTop:"1px solid rgba(255,255,255,.1)"}}>
          {[["٣٢٠+","حرفي موثق"],["٨٤٠٠","منتج أصيل"],["٤٨","ولاية مغطاة"],["٩٢٪","معدل رضا الزبائن"]].map(([v,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{color:T.clay,fontSize:30,fontWeight:900}}>{v}</div>
              <div style={{color:"rgba(255,255,255,.45)",fontSize:11}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section style={{padding:"48px 24px",background:T.white}}>
      <h2 style={{textAlign:"center",fontSize:24,fontWeight:900,color:T.ink,marginBottom:8}}>كيف يعمل حرفتي؟</h2>
      <p style={{textAlign:"center",color:T.fog,fontSize:13,marginBottom:32}}>ربط مباشر بين الحرفي والزبون — بدون وسيط</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:16,maxWidth:700,margin:"0 auto"}}>
        {[["🛍️","تصفح المنتجات","اكتشف آلاف المنتجات الحرفية الأصيلة"],
          ["📖","اقرأ القصة","تعرف على قصة كل منتج وحرفته"],
          ["💬","تواصل مباشر","تحدث مع الحرفي مباشرة"],
          ["📦","استلم في البيت","توصيل لكل الجزائر"]].map(([ic,t,s])=>(
          <div key={t} style={{textAlign:"center",padding:"20px 12px",background:T.sand,borderRadius:16,border:`1px solid ${T.sandDk}`}}>
            <div style={{fontSize:32,marginBottom:8}}>{ic}</div>
            <div style={{fontWeight:800,fontSize:13,color:T.ink,marginBottom:4}}>{t}</div>
            <div style={{fontSize:11,color:T.fog,lineHeight:1.5}}>{s}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Featured products */}
    <section style={{padding:"40px 24px",background:T.cream}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h2 style={{fontSize:22,fontWeight:900,color:T.ink,margin:0}}>المنتجات المميزة</h2>
        <Btn small variant="outline" onClick={()=>go("products")}>عرض الكل</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
        {PRODUCTS.filter(p=>p.tag==="مميز"||p.tag==="الأكثر مبيعاً").slice(0,4).map(p=>(
          <div key={p.id} onClick={()=>go("product",p)} style={{background:T.white,borderRadius:16,overflow:"hidden",cursor:"pointer",border:`1px solid ${T.sandDk}`}}>
            <div style={{height:150,overflow:"hidden"}}>
              <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <div style={{padding:"12px 14px"}}>
              <Tag label={p.tag}/>
              <div style={{fontWeight:700,fontSize:14,color:T.ink,margin:"6px 0 2px"}}>{p.name}</div>
              <div style={{fontSize:11,color:T.fog,marginBottom:6}}>{p.wilaya}</div>
              <div style={{fontWeight:900,fontSize:16,color:T.clay}}>{fmt(p.price)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Categories */}
    <section style={{padding:"40px 24px",background:T.white}}>
      <h2 style={{fontSize:22,fontWeight:900,color:T.ink,marginBottom:20,textAlign:"center"}}>تصفح حسب الفئة</h2>
      <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
        {CATS.slice(1).map(c=>(
          <button key={c.id} onClick={()=>go("products",c.id)} style={{background:T.sand,border:`1.5px solid ${T.sandDk}`,borderRadius:14,padding:"12px 20px",cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:13,color:T.inkLt,display:"flex",alignItems:"center",gap:8,transition:"all .2s"}}
            onMouseOver={e=>{e.currentTarget.style.borderColor=T.clay;e.currentTarget.style.background=T.sandDk;}}
            onMouseOut={e=>{e.currentTarget.style.borderColor=T.sandDk;e.currentTarget.style.background=T.sand;}}>
            {c.emoji} {c.ar}
          </button>
        ))}
      </div>
    </section>

    {/* Cultural discovery */}
    <section style={{padding:"40px 24px",background:`linear-gradient(135deg,${T.ink},#2C1810)`,textAlign:"center"}}>
      <div style={{position:"relative",display:"flex",gap:12,justifyContent:"center",marginBottom:20}}>
        {ARTISANS.slice(0,4).map(a=>(
          <div key={a.id} style={{width:56,height:56,borderRadius:"50%",overflow:"hidden",border:"3px solid rgba(255,255,255,.3)"}}>
            <img src={a.img} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
          </div>
        ))}
      </div>
      <h2 style={{color:"#fff",fontSize:22,fontWeight:900,marginBottom:8}}>اكتشف التراث الجزائري</h2>
      <p style={{color:"rgba(255,255,255,.65)",fontSize:13,maxWidth:420,margin:"0 auto 24px",lineHeight:1.8}}>
        كل منتج قصة. كل حرفي موروث. كل شراء دعم لاقتصادنا المحلي.
      </p>
      <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
        <Btn onClick={()=>go("map")}>🗺️ اكتشف الخريطة</Btn>
        <Btn variant="outline" onClick={()=>go("artisans")} style={{borderColor:"rgba(255,255,255,.4)",color:"#fff"}}>تعرف على الحرفيين</Btn>
      </div>
    </section>
  </div>;
}

/* ══════════════════════════════════════
   PRODUCTS PAGE
══════════════════════════════════════ */
function PageProducts({cart,onAdd,initCat,onOpen}){
  const [cat,setCat]=useState(initCat||"all");
  const [q,setQ]=useState("");
  const [wilaya,setWilaya]=useState("all");
  const list=PRODUCTS.filter(p=>(cat==="all"||p.cat===cat)&&(wilaya==="all"||p.wilaya===wilaya)&&(p.name.includes(q)||p.wilaya.includes(q)||ARTISANS.find(a=>a.id===p.artisanId)?.name.includes(q)));
  return <div style={{background:T.cream,minHeight:"80vh",padding:"24px 20px"}}>
    {/* Search */}
    <div style={{marginBottom:16,position:"relative"}}>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="ابحث بالاسم، الولاية، أو اسم الحرفي..."
        style={{width:"100%",padding:"12px 44px 12px 16px",borderRadius:14,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,background:T.white,outline:"none",direction:"rtl",color:T.ink}}/>
      <span style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",color:T.fog,fontSize:16}}>🔍</span>
    </div>

    {/* Filters */}
    <div style={{display:"flex",gap:8,marginBottom:16,overflowX:"auto",paddingBottom:4}}>
      {CATS.map(c=>(
        <button key={c.id} onClick={()=>setCat(c.id)} style={{whiteSpace:"nowrap",padding:"8px 14px",borderRadius:99,border:`1.5px solid ${cat===c.id?T.clay:T.sandDk}`,background:cat===c.id?T.clay:T.white,color:cat===c.id?"#fff":T.inkLt,fontFamily:"inherit",fontWeight:700,fontSize:12,cursor:"pointer"}}>
          {c.emoji} {c.ar}
        </button>
      ))}
    </div>

    {/* Wilaya filter */}
    <select value={wilaya} onChange={e=>setWilaya(e.target.value)}
      style={{width:"100%",padding:"10px 14px",borderRadius:12,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,color:T.inkLt,background:T.white,marginBottom:20,direction:"rtl",outline:"none"}}>
      <option value="all">كل الولايات</option>
      {WILAYAS.map(w=><option key={w} value={w}>{w}</option>)}
    </select>

    <div style={{fontSize:12,color:T.fog,marginBottom:16}}>{list.length} منتج</div>

    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
      {list.map(p=><ProductCard key={p.id} p={p} onAdd={onAdd} inCart={cart.some(c=>c.id===p.id)} onOpen={onOpen}/>)}
    </div>
    {list.length===0&&<div style={{textAlign:"center",padding:60,color:T.fog}}>
      <div style={{fontSize:40,marginBottom:12}}>🔍</div>
      <div style={{fontWeight:700,fontSize:16}}>لا توجد نتائج</div>
    </div>}
  </div>;
}

/* ══════════════════════════════════════
   ARTISANS PAGE
══════════════════════════════════════ */
function PageArtisans({go}){
  const [q,setQ]=useState("");
  const list=ARTISANS.filter(a=>a.name.includes(q)||a.craft.includes(q)||a.wilaya.includes(q));
  return <div style={{background:T.cream,minHeight:"80vh"}}>
    <div style={{background:`linear-gradient(160deg,${T.ink},#2C1810)`,padding:"48px 32px 32px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,display:"flex",opacity:.12}}>
        {ARTISANS.slice(0,4).map((a,i)=><img key={i} src={a.img} alt="" style={{flex:1,objectFit:"cover",height:"100%"}}/>)}
      </div>
      <div style={{position:"relative",zIndex:1}}>
        <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:14}}>
          {ARTISANS.slice(0,4).map(a=>(
            <div key={a.id} style={{width:50,height:50,borderRadius:"50%",overflow:"hidden",border:`2.5px solid ${T.clay}`}}>
              <img src={a.img} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
            </div>
          ))}
        </div>
        <h2 style={{color:"#fff",fontSize:26,fontWeight:900,margin:"0 0 8px",textAlign:"center"}}>مجتمع الحرفيين الجزائريين</h2>
        <p style={{color:"rgba(255,255,255,.6)",fontSize:13,maxWidth:400,margin:"0 auto 20px",lineHeight:1.8,textAlign:"center"}}>أكثر من ٣٢٠ حرفي موثق — كل منتج يحمل قصة وتراثاً</p>
        <div style={{position:"relative",maxWidth:380,margin:"0 auto"}}>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="ابحث عن حرفي..."
            style={{width:"100%",padding:"12px 44px 12px 16px",borderRadius:14,border:"none",fontFamily:"inherit",fontSize:13,background:"rgba(255,255,255,.15)",color:"#fff",outline:"none",direction:"rtl"}}/>
          <span style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",color:"rgba(255,255,255,.6)",fontSize:16}}>🔍</span>
        </div>
      </div>
    </div>

    <div style={{padding:"32px 20px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20,marginBottom:40}}>
        {list.map(a=>(
          <div key={a.id} onClick={()=>go("artisan",a)} style={{background:T.white,borderRadius:20,overflow:"hidden",border:`1.5px solid ${T.sandDk}`,cursor:"pointer",transition:"all .2s"}}
            onMouseOver={e=>{e.currentTarget.style.boxShadow=`0 8px 32px rgba(181,69,27,.15)`;e.currentTarget.style.borderColor=T.clay;}}
            onMouseOut={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor=T.sandDk;}}>
            <div style={{height:120,overflow:"hidden",position:"relative"}}>
              <img src={a.img} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
              {a.verified&&<div style={{position:"absolute",top:8,right:8,background:T.sage,color:"#fff",fontSize:9,padding:"2px 8px",borderRadius:99,fontWeight:700}}>✓ موثق</div>}
            </div>
            <div style={{padding:"16px 16px 20px",textAlign:"center"}}>
              <div style={{width:56,height:56,borderRadius:"50%",overflow:"hidden",border:`3px solid ${T.white}`,margin:"-36px auto 10px",boxShadow:"0 4px 12px rgba(0,0,0,.15)"}}>
                <img src={a.img} alt={a.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
              </div>
              <div style={{fontWeight:900,fontSize:15,color:T.ink,marginBottom:2}}>{a.name}</div>
              <div style={{fontSize:12,color:T.fog,marginBottom:8}}>{a.craft} · {a.wilaya}</div>
              <Stars r={a.stars}/>
              <div style={{display:"flex",justifyContent:"space-around",margin:"12px 0 14px",paddingTop:12,borderTop:`1px solid ${T.sand}`}}>
                {[["منتج",a.prods],["مبيعة",a.sales]].map(([l,v])=>(
                  <div key={l} style={{textAlign:"center"}}>
                    <div style={{fontWeight:900,fontSize:18,color:T.clay}}>{v}</div>
                    <div style={{fontSize:10,color:T.fog}}>{l}</div>
                  </div>
                ))}
              </div>
              <Btn small variant="outline" style={{width:"100%"}}>زيارة المتجر ←</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   ARTISAN PROFILE PAGE — ميزة 3
══════════════════════════════════════ */
function PageArtisanProfile({artisan,go,cart,onAdd,onChat,onCustomOrder}){
  if(!artisan)return null;
  const prods=PRODUCTS.filter(p=>p.artisanId===artisan.id);
  return <div style={{background:T.cream,minHeight:"80vh"}}>
    {/* Cover */}
    <div style={{height:160,overflow:"hidden",position:"relative"}}>
      <img src={artisan.img} alt="" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.5)"}}/>
      <button onClick={()=>go("artisans")} style={{position:"absolute",top:16,right:16,background:"rgba(255,255,255,.2)",border:"none",borderRadius:99,padding:"6px 14px",color:"#fff",cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:12,backdropFilter:"blur(4px)"}}>← رجوع</button>
    </div>

    {/* Profile */}
    <div style={{padding:"0 24px"}}>
      <div style={{display:"flex",alignItems:"flex-end",gap:16,marginTop:-36,marginBottom:20}}>
        <div style={{width:80,height:80,borderRadius:"50%",overflow:"hidden",border:`4px solid ${T.white}`,boxShadow:"0 4px 16px rgba(0,0,0,.2)"}}>
          <img src={artisan.img} alt={artisan.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
        </div>
        <div style={{paddingBottom:8}}>
          <div style={{display:"flex",alignItems:"center",gap:6}}>
            <div style={{fontWeight:900,fontSize:18,color:T.ink}}>{artisan.name}</div>
            {artisan.verified&&<span style={{background:T.sage,color:"#fff",fontSize:9,padding:"2px 7px",borderRadius:99,fontWeight:700}}>✓ موثق</span>}
          </div>
          <div style={{fontSize:12,color:T.fog}}>{artisan.craft} · {artisan.wilaya} · منذ {artisan.since}</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}>
        {[["⭐",artisan.stars,"تقييم"],["📦",artisan.prods,"منتج"],["🛒",artisan.sales,"مبيعة"]].map(([ic,v,l])=>(
          <div key={l} style={{background:T.white,borderRadius:14,padding:"14px 10px",textAlign:"center",border:`1px solid ${T.sandDk}`}}>
            <div style={{fontSize:18,marginBottom:4}}>{ic}</div>
            <div style={{fontWeight:900,fontSize:18,color:T.clay}}>{v}</div>
            <div style={{fontSize:10,color:T.fog}}>{l}</div>
          </div>
        ))}
      </div>

      {/* Story */}
      <div style={{background:T.white,borderRadius:16,padding:"18px 20px",marginBottom:20,border:`1.5px solid ${T.sandDk}`}}>
        <div style={{fontWeight:900,fontSize:14,color:T.ink,marginBottom:10}}>📖 قصة الحرفي</div>
        <div style={{fontSize:13,color:T.inkLt,lineHeight:1.9}}>{artisan.story}</div>
      </div>

      {/* Action buttons */}
      <div style={{display:"flex",gap:8,marginBottom:24}}>
        <Btn variant="primary" style={{flex:1}} onClick={()=>onChat(artisan)}>💬 تواصل مباشر</Btn>
        <Btn variant="outline" style={{flex:1}} onClick={()=>onCustomOrder(artisan)}>🎨 طلب مخصص</Btn>
      </div>

      {/* Products */}
      <div style={{fontWeight:900,fontSize:16,color:T.ink,marginBottom:16}}>منتجات {artisan.name}</div>
      {prods.length>0?(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12,marginBottom:32}}>
          {prods.map(p=>(
            <div key={p.id} onClick={()=>go("product",p)} style={{background:T.white,borderRadius:14,overflow:"hidden",cursor:"pointer",border:`1px solid ${T.sandDk}`}}>
              <div style={{height:120,overflow:"hidden"}}>
                <img src={p.img} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
              </div>
              <div style={{padding:"10px 12px"}}>
                <div style={{fontWeight:700,fontSize:13,color:T.ink,marginBottom:4}}>{p.name}</div>
                <div style={{fontWeight:900,fontSize:14,color:T.clay}}>{fmt(p.price)}</div>
              </div>
            </div>
          ))}
        </div>
      ):<div style={{textAlign:"center",color:T.fog,padding:20}}>لا توجد منتجات بعد</div>}
    </div>
  </div>;
}

/* ══════════════════════════════════════
   ADD PRODUCT — ميزة 9: 3 خطوات فقط
══════════════════════════════════════ */
function AddProductModal({onClose}){
  const [step,setStep]=useState(1);
  const [img,setImg]=useState("");
  const [price,setPrice]=useState("");
  const [name,setName]=useState("");
  const [cat,setCat]=useState("fakhkhar");
  const [desc,setDesc]=useState("");
  const [done,setDone]=useState(false);

  const SAMPLE_IMGS=[
    "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80",
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80",
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    "https://images.unsplash.com/photo-1600166898405-da9535204843?w=400&q=80",
    "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&q=80",
  ];

  return <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:700,background:"rgba(0,0,0,.6)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div onClick={e=>e.stopPropagation()} style={{background:T.cream,borderRadius:24,width:"100%",maxWidth:460,padding:28,boxShadow:"0 32px 80px rgba(0,0,0,.3)"}}>
      {!done?<>
        {/* Steps indicator */}
        <div style={{display:"flex",alignItems:"center",marginBottom:24}}>
          {[1,2,3].map((s,i)=><>
            <div key={s} style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,background:step>=s?T.clay:T.sandDk,color:step>=s?"#fff":T.fog,transition:"all .3s"}}>{s}</div>
            {i<2&&<div style={{flex:1,height:2,background:step>s?T.clay:T.sandDk,transition:"all .3s"}}/>}
          </>)}
        </div>

        {/* Step 1: Photo */}
        {step===1&&<>
          <div style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:4}}>📸 الخطوة 1: صورة المنتج</div>
          <div style={{fontSize:12,color:T.fog,marginBottom:16}}>اختر صورة من المكتبة أو أدخل رابط صورتك</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:16}}>
            {SAMPLE_IMGS.map((src,i)=>(
              <div key={i} onClick={()=>setImg(src)} style={{height:80,borderRadius:12,overflow:"hidden",cursor:"pointer",border:`2.5px solid ${img===src?T.clay:"transparent"}`,transition:"border .2s"}}>
                <img src={src} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
              </div>
            ))}
          </div>
          <div style={{fontSize:11,color:T.fog,textAlign:"center",marginBottom:16}}>أو أدخل رابط صورة خاصة</div>
          <input value={img} onChange={e=>setImg(e.target.value)} placeholder="https://... رابط الصورة"
            style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:12,direction:"ltr",outline:"none",marginBottom:16}}/>
          {img&&<div style={{height:120,borderRadius:14,overflow:"hidden",marginBottom:16}}>
            <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
          </div>}
          <Btn variant="primary" style={{width:"100%"}} onClick={()=>img&&setStep(2)} disabled={!img}>التالي: السعر →</Btn>
        </>}

        {/* Step 2: Price */}
        {step===2&&<>
          <div style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:4}}>💰 الخطوة 2: السعر</div>
          <div style={{fontSize:12,color:T.fog,marginBottom:20}}>حدد سعر منتجك بالدينار الجزائري</div>
          <div style={{height:80,borderRadius:14,overflow:"hidden",marginBottom:16}}>
            <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          <input value={price} onChange={e=>setPrice(e.target.value.replace(/\D/g,""))} placeholder="مثال: 2500"
            type="number" style={{width:"100%",padding:"14px 16px",borderRadius:12,border:`2px solid ${price?T.clay:T.sandDk}`,fontFamily:"inherit",fontSize:20,fontWeight:900,color:T.clay,textAlign:"center",outline:"none",marginBottom:8}}/>
          <div style={{textAlign:"center",fontSize:12,color:T.fog,marginBottom:16}}>{price?`${Number(price).toLocaleString("ar-DZ")} دينار جزائري`:""}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20,justifyContent:"center"}}>
            {[500,1000,1500,2000,3000,5000].map(v=>(
              <button key={v} onClick={()=>setPrice(String(v))} style={{padding:"6px 14px",borderRadius:99,border:`1.5px solid ${price==v?T.clay:T.sandDk}`,background:price==v?`${T.clay}15`:T.white,fontFamily:"inherit",fontSize:12,fontWeight:700,color:price==v?T.clay:T.fog,cursor:"pointer"}}>
                {v.toLocaleString("ar-DZ")} دج
              </button>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            <Btn variant="ghost" style={{flex:1}} onClick={()=>setStep(1)}>← رجوع</Btn>
            <Btn variant="primary" style={{flex:2}} onClick={()=>price&&setStep(3)} disabled={!price}>التالي: الوصف →</Btn>
          </div>
        </>}

        {/* Step 3: Description */}
        {step===3&&<>
          <div style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:4}}>📝 الخطوة 3: الوصف</div>
          <div style={{fontSize:12,color:T.fog,marginBottom:16}}>اسم المنتج وفئته ووصف مختصر</div>
          <div style={{display:"flex",gap:10,marginBottom:12}}>
            <div style={{width:80,height:80,borderRadius:12,overflow:"hidden",flexShrink:0}}>
              <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <div style={{fontWeight:900,fontSize:24,color:T.clay,display:"flex",alignItems:"center"}}>{price&&`${Number(price).toLocaleString("ar-DZ")} دج`}</div>
          </div>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="اسم المنتج — مثال: إناء فخاري أمازيغي"
            style={{width:"100%",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,direction:"rtl",outline:"none",marginBottom:10,color:T.ink}}/>
          <select value={cat} onChange={e=>setCat(e.target.value)}
            style={{width:"100%",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,direction:"rtl",outline:"none",marginBottom:10,color:T.ink,background:T.white}}>
            {CATS.slice(1).map(c=><option key={c.id} value={c.id}>{c.emoji} {c.ar}</option>)}
          </select>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="وصف قصير للمنتج — ما يميزه، مادته، منطقته..."
            style={{width:"100%",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${T.sandDk}`,fontFamily:"inherit",fontSize:13,direction:"rtl",outline:"none",height:90,resize:"none",marginBottom:16,color:T.ink}}/>
          <div style={{display:"flex",gap:8}}>
            <Btn variant="ghost" style={{flex:1}} onClick={()=>setStep(2)}>← رجوع</Btn>
            <Btn variant="primary" style={{flex:2}} onClick={()=>name&&setDone(true)} disabled={!name}>نشر المنتج ✓</Btn>
          </div>
        </>}
      </>:<div style={{textAlign:"center",padding:"16px 0"}}>
        <div style={{fontSize:56,marginBottom:12}}>🎉</div>
        <div style={{fontWeight:900,fontSize:20,color:T.ink,marginBottom:8}}>تم نشر منتجك!</div>
        <div style={{height:100,borderRadius:14,overflow:"hidden",margin:"0 auto 16px",maxWidth:200}}>
          <img src={img} alt={name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        </div>
        <div style={{fontWeight:800,fontSize:16,color:T.ink,marginBottom:4}}>{name}</div>
        <div style={{fontWeight:900,fontSize:18,color:T.clay,marginBottom:6}}>{Number(price).toLocaleString("ar-DZ")} دج</div>
        <div style={{fontSize:12,color:T.fog,marginBottom:20}}>منتجك الآن مرئي لآلاف الزبائن على حرفتي ✨</div>
        <Btn variant="primary" onClick={onClose}>رائع! 🚀</Btn>
      </div>}
    </div>
  </div>;
}

/* ══════════════════════════════════════
   CULTURAL DISCOVERY PAGE — ميزة 12
══════════════════════════════════════ */
function PageCulture({go}){
  const regions=[
    { name:"القبائل الكبرى", wilayas:"بجاية · تيزي وزو",
      img:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80",
      crafts:["فخار أمازيغي","نسيج قبائلي","مجوهرات فضية"],
      desc:"منطقة القبائل، قلب الحضارة الأمازيغية، تزخر بحرف توارثتها الأجيال منذ آلاف السنين." },
    { name:"الغرب الجزائري", wilayas:"تلمسان · وهران",
      img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
      crafts:["مجوهرات تلمسانية","تطريز أندلسي","فخار مزخرف"],
      desc:"تلمسان عروس الغرب، حاملة الإرث الأندلسي والإسلامي في فنون الحرف والمجوهرات." },
    { name:"الشرق الجزائري", wilayas:"قسنطينة · عنابة · سطيف",
      img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=500&q=80",
      crafts:["تطريز قسنطيني","زرابي عنابية","مجوهرات مرجانية"],
      desc:"الشرق الجزائري بمدنه العريقة يجمع بين التطريز الدقيق والمجوهرات البربرية الأصيلة." },
    { name:"الصحراء الكبرى", wilayas:"غرداية · ورقلة · تمنراست",
      img:"https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=80",
      crafts:["جلود مزخرفة","نسيج صحراوي","فضة تواريق"],
      desc:"حرف الصحراء تعكس جمال البيئة القاسية — بساطة في الشكل وعمق في الروح والمعنى." },
  ];

  const heritage=[
    { icon:"🏺", title:"الفخار", age:"أكثر من 8000 سنة", desc:"أقدم الحرف الإنسانية في شمال أفريقيا" },
    { icon:"🪡", title:"التطريز", age:"أكثر من 500 سنة", desc:"فن أندلسي بربري فريد في الجزائر" },
    { icon:"💍", title:"المجوهرات", age:"أكثر من 3000 سنة", desc:"موروث بربري يتحدث لغة الهوية" },
    { icon:"🧶", title:"النسيج", age:"أكثر من 2000 سنة", desc:"نول وأصابع تنسج قصص الأجداد" },
    { icon:"🪵", title:"النجارة", age:"أكثر من 1000 سنة", desc:"خشب الزيتون ينحت أجمل الحكايات" },
    { icon:"🌿", title:"العطارة", age:"أكثر من 1500 سنة", desc:"طبيعة الجزائر في قارورة أصيلة" },
  ];

  return <div style={{background:T.cream,minHeight:"80vh"}}>
    {/* Hero */}
    <div style={{background:`linear-gradient(160deg,${T.ink},#2C1810)`,padding:"52px 32px 40px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:.15}}>
        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=40" alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
      </div>
      <div style={{position:"relative",zIndex:1}}>
        <div style={{fontSize:44,marginBottom:8}}>🇩🇿</div>
        <h2 style={{color:"#fff",fontSize:28,fontWeight:900,margin:"0 0 10px"}}>اكتشف التراث الجزائري</h2>
        <p style={{color:"rgba(255,255,255,.65)",fontSize:13,maxWidth:440,margin:"0 auto",lineHeight:1.9}}>
          الجزائر أرض الحضارات — كل حرفة تحكي قصة شعب، كل منتج جزء من هوية عمرها آلاف السنين
        </p>
      </div>
    </div>

    <div style={{padding:"32px 20px"}}>

      {/* Heritage timeline */}
      <h3 style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:6}}>عمر الحرف الجزائرية</h3>
      <p style={{fontSize:12,color:T.fog,marginBottom:20}}>كل حرفة قصة ضاربة في جذور التاريخ</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:12,marginBottom:40}}>
        {heritage.map(h=>(
          <div key={h.title} style={{background:T.white,borderRadius:16,padding:"16px 14px",textAlign:"center",border:`1.5px solid ${T.sandDk}`,cursor:"pointer",transition:"all .2s"}}
            onMouseOver={e=>{e.currentTarget.style.borderColor=T.clay;e.currentTarget.style.transform="translateY(-3px)";}}
            onMouseOut={e=>{e.currentTarget.style.borderColor=T.sandDk;e.currentTarget.style.transform="none";}}>
            <div style={{fontSize:32,marginBottom:8}}>{h.icon}</div>
            <div style={{fontWeight:900,fontSize:14,color:T.ink,marginBottom:4}}>{h.title}</div>
            <div style={{fontSize:10,fontWeight:700,color:T.clay,background:`${T.clay}12`,padding:"3px 8px",borderRadius:99,marginBottom:6}}>{h.age}</div>
            <div style={{fontSize:11,color:T.fog,lineHeight:1.5}}>{h.desc}</div>
          </div>
        ))}
      </div>

      {/* Regions */}
      <h3 style={{fontWeight:900,fontSize:18,color:T.ink,marginBottom:6}}>الحرف حسب المنطقة</h3>
      <p style={{fontSize:12,color:T.fog,marginBottom:20}}>اكتشف الحرف الفريدة لكل منطقة جزائرية</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:20,marginBottom:40}}>
        {regions.map(r=>(
          <div key={r.name} style={{background:T.white,borderRadius:20,overflow:"hidden",border:`1.5px solid ${T.sandDk}`,cursor:"pointer",transition:"all .25s"}}
            onMouseOver={e=>{e.currentTarget.style.boxShadow=`0 12px 40px rgba(181,69,27,.15)`;e.currentTarget.style.borderColor=T.clay;}}
            onMouseOut={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor=T.sandDk;}}>
            <div style={{height:160,overflow:"hidden",position:"relative"}}>
              <img src={r.img} alt={r.name} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}}
                onMouseOver={e=>e.target.style.transform="scale(1.05)"} onMouseOut={e=>e.target.style.transform="scale(1)"}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(to top, rgba(28,25,23,.6) 0%, transparent 50%)"}}/>
              <div style={{position:"absolute",bottom:12,right:12}}>
                <div style={{color:"#fff",fontWeight:900,fontSize:16}}>{r.name}</div>
                <div style={{color:"rgba(255,255,255,.7)",fontSize:11}}>{r.wilayas}</div>
              </div>
            </div>
            <div style={{padding:"16px 18px"}}>
              <div style={{fontSize:13,color:T.inkLt,lineHeight:1.7,marginBottom:12}}>{r.desc}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14}}>
                {r.crafts.map(c=>(
                  <span key={c} style={{background:T.sand,borderRadius:99,padding:"4px 10px",fontSize:11,fontWeight:700,color:T.clay}}>{c}</span>
                ))}
              </div>
              <Btn small variant="outline" style={{width:"100%"}} onClick={()=>go("products")}>
                تصفح منتجات {r.name} ←
              </Btn>
            </div>
          </div>
        ))}
      </div>

      {/* Did you know */}
      <div style={{background:`linear-gradient(135deg,${T.clay}15,${T.gold}10)`,borderRadius:20,padding:"24px 20px",marginBottom:32,border:`1.5px solid ${T.clay}30`}}>
        <div style={{fontWeight:900,fontSize:16,color:T.ink,marginBottom:16}}>💡 هل تعلم؟</div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {[
            "الجزائر تمتلك أكثر من 360 نوعاً من الحرف التقليدية الموثقة",
            "أكثر من 300,000 حرفي في الجزائر يعملون في قطاع الحرف التقليدية",
            "الزربية الجزائرية مصنفة ضمن التراث الثقافي غير المادي لليونسكو",
            "مدينة تلمسان عاصمة المجوهرات التقليدية في الجزائر",
            "الفخار الأمازيغي يستخدم تقنيات لم تتغير منذ أكثر من 3000 سنة",
          ].map((fact,i)=>(
            <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
              <div style={{width:24,height:24,borderRadius:"50%",background:T.clay,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,flexShrink:0,marginTop:1}}>{i+1}</div>
              <div style={{fontSize:13,color:T.inkLt,lineHeight:1.6}}>{fact}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{background:`linear-gradient(135deg,${T.ink},#2C1810)`,borderRadius:20,padding:"24px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,opacity:.1}}>
          <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=40" alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
        </div>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:36,marginBottom:8}}>🤝</div>
          <div style={{fontWeight:900,fontSize:18,color:"#fff",marginBottom:8}}>ادعم الاقتصاد المحلي</div>
          <div style={{fontSize:12,color:"rgba(255,255,255,.65)",marginBottom:20,lineHeight:1.8,maxWidth:320,margin:"0 auto 20px"}}>
            كل شراء من حرفتي هو دعم مباشر لحرفي جزائري وحفاظ على تراثنا الوطني
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
            <Btn onClick={()=>go("products")}>تسوق الآن</Btn>
            <Btn variant="outline" style={{borderColor:"rgba(255,255,255,.4)",color:"#fff"}} onClick={()=>go("artisans")}>تعرف على الحرفيين</Btn>
          </div>
        </div>
      </div>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   DASHBOARD PAGE
══════════════════════════════════════ */
function PageDashboard({onAddProduct}){
  const me=ARTISANS[0];
  const [wsMsg,setWsMsg]=useState("جارٍ الاتصال...");
  useEffect(()=>{
    const msgs=["🟢 طلب جديد من سارة م. — طقم تطريز","📦 تم شحن طلب #٠٠١٢٣","⭐ تقييم جديد: 5 نجوم من ليلى خ.","💬 رسالة جديدة من كريم د."];
    let i=0;
    const t=setInterval(()=>{setWsMsg(msgs[i%msgs.length]);i++;},3000);
    return ()=>clearInterval(t);
  },[]);

  return <div style={{background:T.cream,minHeight:"80vh",padding:"24px 20px"}}>
    {/* Header */}
    <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:24}}>
      <div style={{width:56,height:56,borderRadius:"50%",overflow:"hidden",border:`2.5px solid ${T.clay}`}}>
        <img src={me.img} alt={me.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
      </div>
      <div>
        <h2 style={{fontSize:20,fontWeight:900,color:T.ink,margin:"0 0 2px"}}>لوحة التحكم</h2>
        <p style={{color:T.fog,fontSize:12,margin:0}}>أهلاً، {me.name} · {me.craft}</p>
      </div>
    </div>

    {/* Live notification */}
    <div style={{background:`${T.clay}15`,border:`1.5px solid ${T.clay}40`,borderRadius:12,padding:"10px 16px",marginBottom:20,display:"flex",alignItems:"center",gap:10}}>
      <span style={{width:8,height:8,borderRadius:"50%",background:T.clay,animation:"pulse 2s infinite",flexShrink:0}}/>
      <span style={{fontSize:13,color:T.clay,fontWeight:600}}>{wsMsg}</span>
    </div>

    {/* Metrics */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:24}}>
      {[["مبيعات الشهر","124,500 دج","+18٪ ↑",true],["طلبات جارية","12","+3 جديدة",true],["تقييمي","4.8 ★","89 تقييم",true],["مشاهدات","2,340","+34٪ ↑",true]].map(([l,v,d,up])=>(
        <div key={l} style={{background:T.white,borderRadius:16,padding:"18px 16px",border:`1.5px solid ${T.sandDk}`}}>
          <div style={{fontSize:11,color:T.fog,marginBottom:6}}>{l}</div>
          <div style={{fontWeight:900,fontSize:20,color:T.ink,marginBottom:4}}>{v}</div>
          <div style={{fontSize:11,fontWeight:700,color:up?T.sage:T.clay}}>{d}</div>
        </div>
      ))}
    </div>

    {/* Orders */}
    <div style={{background:T.white,borderRadius:16,padding:"18px 16px",marginBottom:20,border:`1.5px solid ${T.sandDk}`}}>
      <div style={{fontWeight:900,fontSize:15,color:T.ink,marginBottom:14}}>آخر الطلبات</div>
      {[["#٠٠١٢٣","طقم تطريز قسنطينة","سارة م.","قيد التوصيل",4800,"اليوم"],
        ["#٠٠١٢٢","وشاح حرير تلمسان","ليلى خ.","مكتمل",3200,"أمس"],
        ["#٠٠١٢١","طقم تطريز قسنطينة","إيمان ب.","مكتمل",4800,"3 أيام"]].map(([id,prod,buyer,status,price,date])=>(
        <div key={id} style={{borderTop:`1px solid ${T.sand}`,paddingTop:12,marginTop:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
            <div>
              <div style={{fontWeight:700,fontSize:13,color:T.ink}}>{prod}</div>
              <div style={{fontSize:11,color:T.fog}}>{buyer} · {date}</div>
            </div>
            <div style={{textAlign:"end"}}>
              <div style={{fontWeight:700,fontSize:13,color:T.clay}}>{fmt(price)}</div>
              <span style={{fontSize:10,fontWeight:700,color:status==="مكتمل"?T.sage:T.gold}}>{status}</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Add product CTA */}
    <div style={{background:`linear-gradient(135deg,${T.clay},${T.gold})`,borderRadius:16,padding:"20px 20px",color:"#fff",textAlign:"center"}}>
      <div style={{fontWeight:900,fontSize:16,marginBottom:6}}>أضف منتجاً جديداً</div>
      <div style={{fontSize:12,opacity:.85,marginBottom:4}}>3 خطوات فقط: صورة + سعر + وصف</div>
      <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:14}}>
        {["📸 صورة","💰 سعر","📝 وصف"].map((s,i)=>(
          <div key={i} style={{background:"rgba(255,255,255,.2)",borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:700}}>
            {s}
          </div>
        ))}
      </div>
      <Btn variant="dark" small onClick={onAddProduct}>+ إضافة منتج الآن</Btn>
    </div>
  </div>;
}

/* ══════════════════════════════════════
   APP ROOT
══════════════════════════════════════ */
export default function App(){
  const [page,setPage]=useState("home");
  const [pageData,setPageData]=useState(null);
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [toast,setToast]=useState("");
  const [modalProd,setModalProd]=useState(null);
  const [chatArtisan,setChatArtisan]=useState(null);
  const [customArtisan,setCustomArtisan]=useState(null);
  const [addProductOpen,setAddProductOpen]=useState(false);

  function go(p,data=null){setPage(p);setPageData(data);window.scrollTo(0,0);}
  function addToCart(p){
    if(!cart.some(c=>c.id===p.id)){setCart(c=>[...c,p]);showToast(`✓ ${p.name} أُضيف للسلة`);}
  }
  function showToast(m){setToast(m);setTimeout(()=>setToast(""),2800);}

  const PAGES=[
    {id:"home",    label:"🏠 الرئيسية"},
    {id:"products",label:"🛍️ المنتجات"},
    {id:"artisans",label:"👩‍🎨 الحرفيون"},
    {id:"map",     label:"🗺️ الخريطة"},
    {id:"culture", label:"🏛️ التراث"},
    {id:"dashboard",label:"📊 لوحتي"},
  ];

  if(chatArtisan) return <>
    <style>{`*{box-sizing:border-box;font-family:'Noto Kufi Arabic','Segoe UI',sans-serif;direction:rtl;} body{margin:0;}`}</style>
    <PageChat artisan={chatArtisan} onBack={()=>setChatArtisan(null)}/>
  </>;

  return <>
    <style>{`
      *{box-sizing:border-box;font-family:'Noto Kufi Arabic','Segoe UI',sans-serif;direction:rtl;}
      body{margin:0;background:#FDFAF6;}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
      ::-webkit-scrollbar{width:4px;height:4px}
      ::-webkit-scrollbar-track{background:#f1f1f1}
      ::-webkit-scrollbar-thumb{background:${T.clay}88;border-radius:99px}
    `}</style>

    {/* NAVBAR */}
    <nav style={{position:"sticky",top:0,zIndex:200,background:"rgba(253,250,246,.96)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${T.sandDk}`,padding:"0 16px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:56}}>
        <div style={{display:"flex",gap:2,overflowX:"auto",paddingBottom:2}}>
          {PAGES.map(p=>(
            <button key={p.id} onClick={()=>go(p.id)} style={{whiteSpace:"nowrap",padding:"6px 10px",borderRadius:8,border:"none",background:page===p.id?`${T.clay}18`:"transparent",color:page===p.id?T.clay:T.fog,fontFamily:"inherit",fontWeight:page===p.id?800:500,fontSize:12,cursor:"pointer",transition:"all .18s"}}>
              {p.label}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
          <button onClick={()=>setCartOpen(true)} style={{background:"none",border:"none",cursor:"pointer",position:"relative",padding:4}}>
            <span style={{fontSize:20}}>🛒</span>
            {cart.length>0&&<span style={{position:"absolute",top:-2,right:-2,background:T.clay,color:"#fff",borderRadius:"50%",width:16,height:16,fontSize:10,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center"}}>{cart.length}</span>}
          </button>
          <span style={{fontWeight:900,fontSize:18,color:T.clay,cursor:"pointer"}} onClick={()=>go("home")}>حرفتي</span>
        </div>
      </div>
    </nav>

    {/* PAGES */}
    {page==="home"     && <PageHome go={go}/>}
    {page==="products" && <PageProducts cart={cart} onAdd={addToCart} initCat={pageData} onOpen={p=>setModalProd(p)}/>}
    {page==="artisans" && <PageArtisans go={go}/>}
    {page==="artisan"  && <PageArtisanProfile artisan={pageData} go={go} cart={cart} onAdd={addToCart} onChat={a=>setChatArtisan(a)} onCustomOrder={a=>setCustomArtisan(a)}/>}
    {page==="map"      && <PageMap go={go}/>}
    {page==="culture"  && <PageCulture go={go}/>}
    {page==="dashboard"&& <PageDashboard onAddProduct={()=>setAddProductOpen(true)}/>}
    {page==="product"  && pageData && (
      <div style={{padding:20}}>
        <button onClick={()=>go("products")} style={{marginBottom:16,background:"none",border:"none",color:T.clay,cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:13}}>← رجوع للمنتجات</button>
        <ProductCard p={pageData} onAdd={addToCart} inCart={cart.some(c=>c.id===pageData.id)} onOpen={p=>setModalProd(p)}/>
      </div>
    )}

    {/* MODALS */}
    <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} onRemove={i=>setCart(c=>c.filter((_,j)=>j!==i))}/>
    <ProductModal p={modalProd} onClose={()=>setModalProd(null)} onAdd={addToCart}
      inCart={modalProd&&cart.some(c=>c.id===modalProd.id)}
      onArtisan={a=>{setModalProd(null);go("artisan",a);}}
      onChat={a=>{setModalProd(null);setChatArtisan(a);}}/>
    <CustomOrderModal artisan={customArtisan} onClose={()=>setCustomArtisan(null)}/>
    {addProductOpen && <AddProductModal onClose={()=>setAddProductOpen(false)}/>}
    <Toast msg={toast}/>
  </>;
}
