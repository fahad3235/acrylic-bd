"use strict";
/* Acrylic BD core data + pure logic. Works in browser (window.AcrylicCore) and Node (module.exports). */
const FACTS=[
{id:"definition",en:{t:"The 85% rule",b:"Acrylic is a synthetic fibre of polyacrylonitrile (PAN): by law at least 85% of the polymer must be acrylonitrile units. Below that (35–85%) the fibre is modacrylic, a different generic name.",s:"EU Regulation 1007/2011 Annex I; US FTC 16 CFR 303.7 (via Textile School)"},bn:{t:"৮৫% নিয়ম",b:"অ্যাক্রিলিক পলিঅ্যাক্রিলোনাইট্রাইল (PAN) দিয়ে তৈরি কৃত্রিম তন্তু: আইন অনুযায়ী পলিমারের অন্তত ৮৫% অ্যাক্রিলোনাইট্রাইল হতে হয়। এর কম (৩৫–৮৫%) হলে তন্তুটি মোডাক্রিলিক — আলাদা নাম।",s:"EU Regulation 1007/2011; US FTC 16 CFR 303.7"}},
{id:"density",en:{t:"Light for its bulk",b:"Density is about 1.16–1.18 g/cm³, well below polyester (about 1.38), so a kilo of acrylic covers more volume — the reason sweaters and blankets feel lofty yet light.",s:"CAMEO acrylic fiber; Vardhman Acrylics data (via Textile School)"},bn:{t:"আয়তনের তুলনায় হালকা",b:"ঘনত্ব প্রায় ১.১৬–১.১৮ গ্রাম/ঘনসেমি, পলিয়েস্টারের (প্রায় ১.৩৮) চেয়ে অনেক কম — তাই এক কেজি অ্যাক্রিলিকে বেশি আয়তন ঢাকে, সোয়েটার ও কম্বল ফোলা অথচ হালকা লাগে।",s:"CAMEO; Vardhman Acrylics"}},
{id:"moisture",en:{t:"Holds almost no water",b:"Moisture regain is only about 1.5–2.0%, against wool's roughly 13.6%. Acrylic dries fast and keeps its shape, but can feel clammy in warmth and builds static in dry knitting rooms.",s:"Vardhman; EU commercial allowance 2.00% (via Textile School)"},bn:{t:"প্রায় পানি ধরে না",b:"আর্দ্রতা ধারণ মাত্র প্রায় ১.৫–২.০%, যেখানে পশমের প্রায় ১৩.৬%। অ্যাক্রিলিক দ্রুত শুকায় ও আকার ধরে রাখে, তবে গরমে চটচটে লাগতে পারে এবং শুকনো বুননঘরে স্থির বিদ্যুৎ জমে।",s:"Vardhman; EU allowance ২.০০%"}},
{id:"heat",en:{t:"No true melting point",b:"PAN decomposes before it melts, so acrylic cannot be melt-spun; it is solution-spun (wet or dry). The fibre softens around 220–240 °C, so keep irons low (about 110 °C ceiling) or the surface glazes.",s:"Vardhman; CAMEO soften 215–255 °C (via Textile School)"},bn:{t:"সত্যিকারের গলনাঙ্ক নেই",b:"PAN গলার আগেই ভেঙে যায়, তাই অ্যাক্রিলিক গলিয়ে স্পিন করা যায় না; দ্রবণ থেকে স্পিন করা হয় (ওয়েট/ড্রাই)। তন্তু প্রায় ২২০–২৪০ °সে.-এ নরম হয় — ইস্ত্রি কম তাপে (প্রায় ১১০ °সে. সর্বোচ্চ) না হলে উপরিভাগ চকচকে হয়ে যায়।",s:"Vardhman; CAMEO"}},
{id:"fire-care",en:{t:"Flammable; wash cool",b:"Acrylic burns readily (limiting oxygen index about 18) and pills as fibres work to the surface. Care guidance: wash at 40 °C maximum on a mild cycle; anti-pill yarn grades reduce the balling.",s:"Rosa et al. 2024 LOI; GINETEX care guidance (via Textile School)"},bn:{t:"দাহ্য; ঠান্ডা পানিতে ধুতে হয়",b:"অ্যাক্রিলিক সহজে জ্বলে (লিমিটিং অক্সিজেন ইনডেক্স প্রায় ১৮) এবং তন্তু উপরে উঠে গুটি (পিলিং) তৈরি করে। যত্ন: সর্বোচ্চ ৪০ °সে.-এ মৃদু সাইকেলে ধুতে হয়; অ্যান্টি-পিল সুতা গুটি কমায়।",s:"Rosa et al. 2024; GINETEX"}},
{id:"bd-imports",en:{t:"Bangladesh imports the yarn",b:"Commercial trade data put Bangladesh acrylic staple-fibre yarn imports (HS 55096900) at about US$85.69 million in Nov 2025–Oct 2026, about 93% from China, with Chattogram handling about 61% of value. Treat as commercial-data estimate, not official statistics.",s:"ExportGenius HS 55096900 summary, refreshed 31 Oct 2026"},bn:{t:"বাংলাদেশ সুতা আমদানি করে",b:"বাণিজ্যিক তথ্য অনুযায়ী বাংলাদেশের অ্যাক্রিলিক স্টেপল-তন্তু সুতা (HS 55096900) আমদানি নভে ২০২৫–অক্টো ২০২৬-এ প্রায় ৮৫.৬৯ মিলিয়ন মার্কিন ডলার, প্রায় ৯৩% চীন থেকে, চট্টগ্রাম দিয়ে প্রায় ৬১% মূল্য। এটি বাণিজ্যিক তথ্যের হিসাব, সরকারি পরিসংখ্যান নয়।",s:"ExportGenius HS 55096900, ৩১ অক্টো ২০২৬"}},
{id:"bd-sweater",en:{t:"Flat-knit sweater staple",b:"Bangladeshi knitwear makers flat-knit acrylic and anti-pill acrylic (often blended with wool or cotton) into sweaters, cardigans, beanies, scarves and gloves; one Dhaka maker lists 300 pieces/style minimums and 30–45 day bulk lead times.",s:"SDF Clothing acrylic manufacturer page, updated 13 Dec 2026"},bn:{t:"ফ্ল্যাট-নিট সোয়েটারের মূল সুতা",b:"বাংলাদেশি নিটওয়্যার কারখানায় অ্যাক্রিলিক ও অ্যান্টি-পিল অ্যাক্রিলিক (প্রায়ই পশম/তুলার মিশ্রণে) ফ্ল্যাট-নিট করে সোয়েটার, কার্ডিগান, টুপি, স্কার্ফ ও গ্লাভস তৈরি হয়; এক ঢাকার প্রস্তুতকারক প্রতি স্টাইলে ৩০০ পিস ন্যূনতম ও ৩০–৪৫ দিন বাল্ক সময় উল্লেখ করে।",s:"SDF Clothing, ১৩ ডিসে ২০২৬"}},
{id:"dye-sun",en:{t:"Bright colour, sun-fast",b:"Acrylic takes bright shades with cationic (basic) dyes and resists sunlight and weather well, which is why it also serves in awnings, outdoor cushions, blankets and faux fur — not only knitwear.",s:"CAMEO; Encyclopedia.com acrylic & modacrylic fibers"},bn:{t:"উজ্জ্বল রং, রোদে টেকসই",b:"অ্যাক্রিলিক ক্যাটায়নিক (বেসিক) রঙে উজ্জ্বল শেড নেয় এবং রোদ ও আবহাওয়া ভালো সহ্য করে — তাই শুধু নিটওয়্যার নয়, ছাউনি, বাইরের কুশন, কম্বল ও নকল পশমেও ব্যবহৃত হয়।",s:"CAMEO; Encyclopedia.com"}}
];
const FORMS=[
{id:"staple",kind:"fibre",en:{n:"Acrylic staple fibre",d:"Cut-length PAN fibre (tow converted to staple) spun on woollen/worsted systems into sweater yarn. The form Bangladesh mostly imports as yarn, not fibre."},bn:{n:"অ্যাক্রিলিক স্টেপল তন্তু",d:"কাটা দৈর্ঘ্যের PAN তন্তু, উলেন/ওয়ার্স্টেড পদ্ধতিতে সোয়েটারের সুতা হয়। বাংলাদেশ মূলত সুতা আকারে আমদানি করে, তন্তু নয়।"}},
{id:"tow",kind:"fibre",en:{n:"Acrylic tow",d:"Continuous filament bundle before cutting; stretch-breaking tow gives staple with a wool-like length distribution for high-bulk yarn."},bn:{n:"অ্যাক্রিলিক টো",d:"কাটার আগের অবিচ্ছিন্ন ফিলামেন্ট গুচ্ছ; স্ট্রেচ-ব্রেকিং টো থেকে পশমের মতো দৈর্ঘ্য-বণ্টনের স্টেপল পাওয়া যায়।"}},
{id:"highbulk",kind:"yarn",en:{n:"High-bulk (HB) yarn",d:"Blend of shrinkable and already-shrunk acrylic fibres; steaming bulks the yarn up for lofty, warm knitwear at low weight."},bn:{n:"হাই-বাল্ক (HB) সুতা",d:"সংকোচনযোগ্য ও আগেই সংকুচিত তন্তুর মিশ্রণ; বাষ্প দিলে সুতা ফুলে ওঠে — হালকা ওজনে ফোলা, উষ্ণ নিটওয়্যার।"}},
{id:"antipill",kind:"yarn",en:{n:"Anti-pill yarn",d:"Acrylic yarn engineered (fibre fineness, twist, finish) to resist surface balling — a common buyer requirement for sweaters."},bn:{n:"অ্যান্টি-পিল সুতা",d:"গুটি প্রতিরোধের জন্য তৈরি অ্যাক্রিলিক সুতা (তন্তুর সূক্ষ্মতা, প্যাঁচ, ফিনিশ) — সোয়েটারে ক্রেতার সাধারণ শর্ত।"}},
{id:"dyed",kind:"yarn",en:{n:"Dyed / solution-dyed yarn",d:"Package-dyed with cationic dyes, or coloured in the spinning solution for deep, even shades and strong light fastness."},bn:{n:"রঙিন / সলিউশন-ডাইড সুতা",d:"ক্যাটায়নিক রঙে প্যাকেজ-ডাই, অথবা স্পিনিং দ্রবণেই রং — গভীর, সমান শেড ও শক্ত আলো-স্থায়িত্ব।"}},
{id:"nm-yarn",kind:"yarn",en:{n:"Nm-count sweater yarn",d:"Acrylic knit yarn is traded by metric count (Nm): Nm 28/2 means two plies of Nm 28. Use the converter tab to get tex/denier."},bn:{n:"Nm-কাউন্ট সোয়েটার সুতা",d:"অ্যাক্রিলিক নিট সুতা মেট্রিক কাউন্টে (Nm) কেনাবেচা হয়: Nm 28/2 মানে Nm 28-এর দুই প্লাই। টেক্স/ডেনিয়ার পেতে কনভার্টার ট্যাব ব্যবহার করুন।"}},
{id:"wool-blend",kind:"blend",en:{n:"Wool–acrylic blend",d:"Acrylic bulks and cheapens wool yarn while keeping a wool-like hand; common in Bangladeshi sweater programmes. Label must state both fibres."},bn:{n:"পশম–অ্যাক্রিলিক মিশ্রণ",d:"অ্যাক্রিলিক পশমের সুতাকে ফোলা ও সস্তা করে, হাতে পশমের মতো অনুভূতি রাখে; বাংলাদেশি সোয়েটারে প্রচলিত। লেবেলে দুই তন্তুই লিখতে হয়।"}},
{id:"cotton-blend",kind:"blend",en:{n:"Cotton–acrylic blend",d:"Cotton adds moisture comfort, acrylic adds bulk and colour brightness; used in lighter knitwear and socks."},bn:{n:"তুলা–অ্যাক্রিলিক মিশ্রণ",d:"তুলা আর্দ্রতা-আরাম দেয়, অ্যাক্রিলিক ফোলাভাব ও রঙের উজ্জ্বলতা; হালকা নিটওয়্যার ও মোজায় ব্যবহৃত।"}},
{id:"modacrylic",kind:"not",en:{n:"Modacrylic — NOT acrylic",d:"35–85% acrylonitrile with flame-retardant comonomers (e.g. vinyl chloride). Different generic name, used in wigs and protective fabrics."},bn:{n:"মোডাক্রিলিক — অ্যাক্রিলিক নয়",d:"৩৫–৮৫% অ্যাক্রিলোনাইট্রাইল ও অগ্নি-প্রতিরোধী সহ-মনোমার। আলাদা নাম; পরচুলা ও সুরক্ষা কাপড়ে ব্যবহৃত।"}},
{id:"wool",kind:"not",en:{n:"Wool — NOT acrylic",d:"Natural protein fibre, about 13.6% moisture regain vs acrylic's 1.5–2%. Similar look and warmth, completely different chemistry and care."},bn:{n:"পশম — অ্যাক্রিলিক নয়",d:"প্রাকৃতিক প্রোটিন তন্তু, আর্দ্রতা ধারণ প্রায় ১৩.৬% বনাম অ্যাক্রিলিকের ১.৫–২%। দেখতে ও উষ্ণতায় মিল, রসায়ন ও যত্ন সম্পূর্ণ আলাদা।"}},
{id:"polyester",kind:"not",en:{n:"Polyester — NOT acrylic",d:"PET fibre, denser (about 1.38 g/cm³) and melt-spun. Often confused in blends; check the label — acrylic is PAN, polyester is PET."},bn:{n:"পলিয়েস্টার — অ্যাক্রিলিক নয়",d:"PET তন্তু, ঘনত্ব বেশি (প্রায় ১.৩৮ গ্রাম/ঘনসেমি) ও গলিয়ে স্পিন করা। মিশ্রণে প্রায়ই গুলিয়ে যায়; লেবেল দেখুন — অ্যাক্রিলিক PAN, পলিয়েস্টার PET।"}}
];
const QUIZ=[
{q:{en:"Minimum acrylonitrile share for the name 'acrylic'?",bn:"‘অ্যাক্রিলিক’ নামের জন্য ন্যূনতম অ্যাক্রিলোনাইট্রাইল কত?"},o:[{en:"50%",bn:"৫০%"},{en:"85%",bn:"৮৫%"},{en:"35%",bn:"৩৫%"}],a:1},
{q:{en:"Acrylic moisture regain is about…",bn:"অ্যাক্রিলিকের আর্দ্রতা ধারণ প্রায়…"},o:[{en:"1.5–2%",bn:"১.৫–২%"},{en:"13.6%",bn:"১৩.৬%"},{en:"8%",bn:"৮%"}],a:0},
{q:{en:"Why is acrylic solution-spun, not melt-spun?",bn:"অ্যাক্রিলিক গলিয়ে নয়, দ্রবণ থেকে স্পিন কেন?"},o:[{en:"It is cheaper",bn:"সস্তা বলে"},{en:"PAN decomposes before melting",bn:"PAN গলার আগেই ভেঙে যায়"},{en:"It dissolves in water",bn:"পানিতে গলে বলে"}],a:1},
{q:{en:"Acrylic density is about…",bn:"অ্যাক্রিলিকের ঘনত্ব প্রায়…"},o:[{en:"1.38 g/cm³",bn:"১.৩৮ গ্রাম/ঘনসেমি"},{en:"1.17 g/cm³",bn:"১.১৭ গ্রাম/ঘনসেমি"},{en:"1.52 g/cm³",bn:"১.৫২ গ্রাম/ঘনসেমি"}],a:1},
{q:{en:"Maximum recommended wash temperature?",bn:"ধোয়ার সর্বোচ্চ সুপারিশকৃত তাপমাত্রা?"},o:[{en:"40 °C",bn:"৪০ °সে."},{en:"60 °C",bn:"৬০ °সে."},{en:"95 °C",bn:"৯৫ °সে."}],a:0},
{q:{en:"High-bulk yarn bulks up when…",bn:"হাই-বাল্ক সুতা ফুলে ওঠে যখন…"},o:[{en:"Frozen",bn:"জমিয়ে রাখলে"},{en:"Steamed (shrinkable fibres contract)",bn:"বাষ্প দিলে (সংকোচনযোগ্য তন্তু সংকুচিত হয়)"},{en:"Dyed black",bn:"কালো রং করলে"}],a:1},
{q:{en:"Modacrylic differs from acrylic because it has…",bn:"মোডাক্রিলিক অ্যাক্রিলিক থেকে আলাদা কারণ এতে…"},o:[{en:"35–85% acrylonitrile + flame-retardant comonomers",bn:"৩৫–৮৫% অ্যাক্রিলোনাইট্রাইল + অগ্নি-প্রতিরোধী সহ-মনোমার"},{en:"More wool",bn:"বেশি পশম"},{en:"No polymer",bn:"পলিমার নেই"}],a:0},
{q:{en:"Nm 28 yarn equals about how many tex?",bn:"Nm 28 সুতা প্রায় কত টেক্স?"},o:[{en:"28 tex",bn:"২৮ টেক্স"},{en:"35.7 tex",bn:"৩৫.৭ টেক্স"},{en:"14 tex",bn:"১৪ টেক্স"}],a:1}
];
const LOG_KINDS=["staple","yarn","highbulk","antipill","dyed","blend","other"];
function num(v,name){const n=Number(v);if(!Number.isFinite(n))throw new Error(name+" must be a number");return n;}
function planYarn(pieces,gramsPerPiece,acrylicPct,lossPct,coneKg){
  pieces=num(pieces,"pieces");gramsPerPiece=num(gramsPerPiece,"gramsPerPiece");
  acrylicPct=num(acrylicPct,"acrylicPct");lossPct=num(lossPct,"lossPct");coneKg=num(coneKg,"coneKg");
  if(!Number.isInteger(pieces)||pieces<1)throw new Error("pieces must be a positive whole number");
  if(gramsPerPiece<=0||gramsPerPiece>10000)throw new Error("gramsPerPiece out of range");
  if(acrylicPct<=0||acrylicPct>100)throw new Error("acrylicPct must be 1-100");
  if(lossPct<0||lossPct>89)throw new Error("lossPct must be 0-89");
  if(coneKg<=0||coneKg>100)throw new Error("coneKg out of range");
  const garmentKg=pieces*gramsPerPiece/1000;
  const inGarment=garmentKg*acrylicPct/100;
  const otherKg=garmentKg-inGarment;
  const input=inGarment/(1-lossPct/100);
  const cones=input/coneKg;
  return{garmentKg,inGarment,otherKg,input,cones,conesWhole:Math.ceil(cones)};
}
function convertCount(value,from){
  value=num(value,"value");
  if(value<=0)throw new Error("value must be positive");
  let tex;
  if(from==="tex")tex=value;
  else if(from==="denier")tex=value/9;
  else if(from==="nm")tex=1000/value;
  else if(from==="ne")tex=590.5/value;
  else throw new Error("unknown unit");
  return{tex,denier:tex*9,nm:1000/tex,ne:590.5/tex};
}
function validLogEntry(e,today){
  if(!e||typeof e!=="object")return false;
  if(typeof e.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e.date))return false;
  if(today&&e.date>today)return false;
  if(!LOG_KINDS.includes(e.kind))return false;
  const kg=Number(e.kg);
  if(!Number.isFinite(kg)||kg<=0||kg>1000000)return false;
  if(e.note!==undefined&&(typeof e.note!=="string"||e.note.length>200))return false;
  return true;
}
function parseImport(text,today){
  const data=JSON.parse(text);
  if(!Array.isArray(data))throw new Error("import must be a JSON array");
  for(const e of data)if(!validLogEntry(e,today))throw new Error("invalid entry in import");
  return data.map(e=>({date:e.date,kind:e.kind,kg:Number(e.kg),note:e.note||""}));
}
const api={FACTS,FORMS,QUIZ,LOG_KINDS,planYarn,convertCount,validLogEntry,parseImport};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")window.AcrylicCore=api;
