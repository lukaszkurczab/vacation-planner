(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17135,e=>{"use strict";var t=e.i(99506),n=e.i(32751);function r(e,t){let n=t.map(e=>e.id);if(!e.travellerIds?.length)return n;let r=new Set(e.travellerIds),a=n.filter(e=>r.has(e));return a.length?a:n}function a(e,t){return r(e,t).length===t.length}function i(e,t,n){return r(e,n).includes(t)}function o(e){return"planned"===e.status}function l(e,t){if(t.length<2)return null;let n=r(e,t);return n.length===t.length?null:n.map(e=>t.find(t=>t.id===e)?.name??"").filter(Boolean).join(", ")}function u(e,t){let n=r(e,t.travellers);if(!0!==t.budget.childrenNoShare)return{ids:n,childrenOnly:!1};let a=new Set(t.travellers.filter(e=>!0===e.child).map(e=>e.id)),i=n.filter(e=>!a.has(e));return i.length?{ids:i,childrenOnly:!1}:{ids:n,childrenOnly:n.length>0}}e.s(["M",0,u,"j",0,r,"v",0,function(e,t,n){return e.filter(e=>i(e,t,n))},"p",0,function(e,t,n,a,i={}){if(a.length<2||"settlement"===e.kind||e.splitMode)return;let o=a.map(e=>e.id),l={travellers:a,budget:i},s=r(t,a),d=r(n,a);if(s.length===d.length&&s.every((e,t)=>e===d[t]))return;let p=[s,u(t,l).ids],c=u(n,l).ids,f=new Set(e.splitBetween?.length?e.splitBetween:o),g=e=>f.size===e.length&&e.every(e=>f.has(e));if(p.some(g)&&!g(c))return c},"K",0,function(e,a,i,o){let{travellers:u}=e;if(u.length<2||(0,t.E)(e))return[];let s=(0,t.y)(e),d=s[Math.floor(s.length/2)]??e.startDate,p=o?.source==="stays"&&o.stops.length>=2?o.stops:[],c=p[p.length-1],f=[];for(let e of a){if(!n.W.includes(e.type)||"car"===e.type)continue;let a=l(e,u);if(!a)continue;let o=r(e,u).length,s=(0,t.L)(e.start),p=e.end?(0,t.L)(e.end):s,g=null;if(p===i&&s!==i?g="arrive":s===i&&p!==i?g="depart":s===i&&(g=(c?i>=c.endDate:i>=d)||!e.end?"depart":"arrive"),!g)continue;let h="arrive"===g&&e.end?(0,t.e)(e.end):(0,t.e)(e.start);f.push({booking:e,kind:g,names:a,count:o,...h?{time:h}:{}})}return f.sort((e,t)=>(e.time??"99").localeCompare(t.time??"99")||e.booking.title.localeCompare(t.booking.title))},"F",0,i,"L",0,a,"x",0,function(e,t){return o(e)&&!!e.dueDate&&e.dueDate<t},"J",0,o,"k",0,function(e,t){return e&&t.some(t=>t.id===e)?e:null},"w",0,function(){return{status:void 0,responsibleId:void 0,dueDate:void 0}},"_",0,l,"c",0,function(e,t){return e.length>1&&t.some(t=>!a(t,e))},"a",0,function(e,a,i){let{travellers:o}=e;if(o.length<2||(0,t.E)(e))return[];let l=(0,t.y)(e),u=l.slice(0,-1),s=l[Math.floor(l.length/2)]??e.startDate,d=a.filter(e=>"stay"===e.type&&e.end&&e.end>e.start),p=new Map(o.map(e=>[e.id,new Set]));for(let e of d){let n=r(e,o);for(let r of function(e){if(!e.end)return[];let n=(0,t.L)(e.start);return Array.from({length:Math.max(0,(0,t.F)(n,(0,t.L)(e.end)))},(e,r)=>(0,t.b)(n,r))}(e))for(let e of n)p.get(e)?.add(r)}let c=new Set(u.filter(e=>o.some(t=>p.get(t.id)?.has(e)))),f=new Map(o.map(e=>{let t=[...p.get(e.id)??[]].sort();return[e.id,t.length?{first:t[0],last:t[t.length-1]}:null]})),g=i?.source==="stays"&&i.stops.length>=2?i.stops:[],h=g.slice(0,-1).map((e,t)=>{let n=g[t+1];return{index:e.index,from:e.endDate,to:n.startDate,transfer:{index:e.index,from:e.name,to:n.name,date:n.startDate}}}),m=g[0],A=g[g.length-1],E=a.filter(e=>n.W.includes(e.type)&&"car"!==e.type),L=(e,n)=>{let r=(0,t.L)(e.start),a=h.find(e=>e.from<=r&&r<=e.to);if(a){let e=f.get(n),t=[`transfer:${a.index}`];return e&&e.first>=a.to&&t.push("arrival"),e&&e.last<a.from&&t.push("return"),t}return m&&r<=m.startDate?["arrival"]:A&&r>=A.endDate?["return"]:[r<s?"arrival":"return"]},S=new Map(o.map(e=>[e.id,new Set]));for(let e of E)for(let t of r(e,o))for(let n of L(e,t))S.get(t)?.add(n);let B=e=>o.some(t=>S.get(t.id)?.has(e)),C=(e,t)=>{let n=f.get(e);return!n||n.first<t.from&&n.last>=t.to},M=[];for(let e of o){let n=p.get(e.id)??new Set,r=u.filter(e=>c.has(e)&&!n.has(e)),a=S.get(e.id)??new Set,i=B("arrival")&&!a.has("arrival"),o=B("return")&&!a.has("return"),l=h.filter(t=>B(`transfer:${t.index}`)&&!a.has(`transfer:${t.index}`)&&C(e.id,t)).map(e=>({...e.transfer}));(r.length||i||o||l.length)&&M.push({travellerId:e.id,nights:function(e){let n=[];for(let r of e){let e=n[n.length-1];e&&(0,t.b)(e.to,1)===r?(e.to=r,e.checkout=(0,t.b)(r,1),e.nights+=1):n.push({from:r,to:r,checkout:(0,t.b)(r,1),nights:1})}return n}(r),noArrival:i,noReturn:o,transfers:l})}return M},"u",0,function(e,t,n){if(!n.length)return!0;let a=new Set(r(t,n));return r(e,n).some(e=>a.has(e))}])},12268,e=>{"use strict";var t=e.i(99506),n=e.i(17135),r=e.i(49913),a=e.i(25395),i=e.i(32751);function o(e){return"stay"===e.type}function l(e){return i.W.includes(e.type)}function u(e){if(!e.end)return[];let n=(0,t.L)(e.start),r=(0,t.L)(e.end),a=(0,t.F)(n,r),i=[];for(let e=0;e<a;e++)i.push((0,t.b)(n,e));return i}function s(e,n){let r=e=>+!!e.travellerIds?.length;return e.filter(o).filter(e=>e.end&&(0,t.L)(e.start)<=n&&n<(0,t.L)(e.end)).sort((e,t)=>r(e)-r(t)||(e.start<t.start?-1:+(e.start>t.start)))[0]}function d(e,t,n){let r=e[t];if(r&&void 0!==r.lat&&void 0!==r.lng)return r;if("location"===t&&e.placeId&&n){let t=n.find(t=>t.id===e.placeId);if(t)return{name:r?.name??t.name,lat:t.lat,lng:t.lng}}return r}function p(e,t,n){var r;if(!t)return null;let a="stay"===e.type&&!!e.title.trim()&&e.title.trim()!==t.name&&((r=t.name).includes(",")||r.length>40);return{name:a?e.title.trim():t.name,...a&&t.name?{address:t.name}:{},...void 0!==t.lat?{lat:t.lat}:{},...void 0!==t.lng?{lng:t.lng}:{},bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:n}}function c(e,t,n){return p(e,d(e,"location",n),t)??{name:e.title.trim(),bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:t}}function f(e,t){let n="string"==typeof t?t:t.base;if(e.type&&!i.W.includes(e.type)){let r=e.startTimeZone&&e.endTimeZone||"string"==typeof t?void 0:t.bookingZone(e),a=e.startTimeZone??r??n;return{start:a,end:e.endTimeZone??e.startTimeZone??r??(e.end?n:a)}}let r=e.startTimeZone??n;return{start:r,end:e.endTimeZone??(e.end?n:r)}}function g(e,n,r="UTC"){let a="start"===n?e.start:e.end??e.start,i=f(e,r)[n];return h(a.length>=16?a:`${(0,t.L)(a)}T00:00`,i)}function h(e,n){try{let r=(0,t.R)(e,n).getTime();return Number.isFinite(r)?r:null}catch{return null}}let m=["flight","train","bus","ferry"],A={flight:{overheadMinutes:40,detour:1,kmh:800},train:{overheadMinutes:10,detour:1.25,kmh:90},bus:{overheadMinutes:15,detour:1.3,kmh:60},car:{overheadMinutes:10,detour:1.3,kmh:70},ferry:{overheadMinutes:20,detour:1.15,kmh:30}};function E(e,t){let n=A[e];return 5*Math.round((n.overheadMinutes+Math.max(0,t)*n.detour/n.kmh*60)/5)}function L(e,t){if(t&&void 0!==t.lat&&void 0!==t.lng)return{lat:t.lat,lng:t.lng};if("flight"!==e.type)return null;let n=(0,r.U)(t?.name);return n&&Number.isFinite(n.lat)&&Number.isFinite(n.lng)?{lat:n.lat,lng:n.lng}:null}function S(e){return m.includes(e)}function B(e){return S(e.type)&&void 0!==(0,t.e)(e.start)&&(!e.end||void 0===(0,t.e)(e.end))}let C=new WeakSet,M=new WeakMap;function y(e,n){let i=e.type;if(!S(i)||!B(e))return e;let o=M.get(e);if(o&&o.key===n)return o.value;let l=e,u=L(e,e.from),s=L(e,e.to),d=f(e,n).start,p=u&&s?h(e.start,d):null;if(u&&s&&null!==p){let o="flight"===i?(0,r.U)(e.to?.name)?.timeZone:void 0,d=e.endTimeZone??o??("string"==typeof n?n:n.base);try{let n=(0,t.g)(new Date(p+6e4*E(i,(0,a._)(u,s))),d);e.end&&(0,t.L)(e.end)!==(0,t.L)(n)||(l={...e,end:n,endTimeZone:d},C.add(l))}catch{l=e}}return M.set(e,{key:n,value:l}),l}function k(e,t){let n=!1,r=e.map(e=>{let r=y(e,t);return r!==e&&(n=!0),r});return n?r:e}function b(e,n,r,a){let i=e=>"start"===r?e.start:e.end??e.start;return e.filter(l).filter(e=>"start"===r?(0,t.L)(e.start)===n:e.end?(0,t.L)(e.end)===n:(0,t.L)(e.start)===n).sort((e,t)=>{let n=g(e,r,a),o=g(t,r,a);return null!==n&&null!==o&&n!==o?n-o:i(e)<i(t)?-1:+(i(e)>i(t))})}e.s(["W",0,{stay:"bed",flight:"plane",train:"train",bus:"bus",ferry:"ferry",car:"car",activity:"ticket",restaurant:"utensils",other:"bookings"},"R",0,A,"n",0,B,"C",0,function(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null},"i",0,g,"$",0,f,"x",0,function(e,n){let r=(0,t.y)(e).map((e,t)=>({kind:"day",date:e,dayIndex:t}));for(let e of n)r.push({kind:"booking",booking:e,date:(0,t.L)(e.start),at:e.start,edge:"start"}),o(e)&&e.end&&r.push({kind:"booking",booking:e,date:(0,t.L)(e.end),at:e.end,edge:"end"});let a=e=>{if("day"===e.kind)return`${e.date}|0`;let n=(0,t.e)(e.at)??"00:00";return`${e.date}|1|${n}|${+("end"!==e.edge)}|${e.booking.title}`};return r.sort((e,t)=>{let n=a(e),r=a(t);return n<r?-1:+(n>r)})},"Z",0,function(e,n,r,a){let i=s(n,(0,t.b)(r,-1)),o=s(n,r),l=e.timeZone??"UTC",u=k(n,l).filter(e=>"car"!==e.type),f=i?c(i,"stay",a):null;if(!f){let e=b(u,r,"end",l),n=e.filter(e=>(0,t.L)(e.start)!==r),i=n[n.length-1]??e[0];i&&(f=p(i,d(i,"to",a),"arrival"))}!f&&o&&(f=c(o,(0,t.L)(o.start)===r?"destination":"stay",a));let h=o?c(o,"stay",a):null;if(!h){let n=b(u,r,"start",l).filter(e=>f?.source!=="arrival"||f.bookingId!==e.id),i=n[n.length-1];if(i){let n=d(i,"to",a);h=r<e.endDate&&i.end&&(0,t.L)(i.end)===r&&(g(i,"end",l)??0)>=(g(i,"start",l)??0)&&n&&void 0!==n.lat&&void 0!==n.lng?p(i,n,"arrival"):p(i,d(i,"from",a),"departure")}}let m=!h&&!o&&f?.source==="stay";return h||(h=f),o?{start:f,end:h,stay:o}:m?{start:f,end:h,checkedOut:!0}:{start:f,end:h}},"k",0,function(e,r){let a=[];for(let e of r)e.end&&e.end<e.start&&!(e.endTimeZone||e.startTimeZone)&&a.push({type:"invalid-range",bookingId:e.id});let i=r.filter(o).filter(e=>e.end&&e.end>e.start);for(let t=0;t<i.length;t++)for(let r=t+1;r<i.length;r++){let o=i[t],l=i[r];if(e.travellers&&!(0,n.u)(o,l,e.travellers))continue;let s=new Set(u(l)),d=u(o).filter(e=>s.has(e));d.length>0&&a.push({type:"overlapping-stays",bookingIds:[o.id,l.id],nights:d})}let l=new Set(i.flatMap(u));for(let n of(0,t.y)(e).slice(0,-1))l.has(n)||a.push({type:"missing-stay",date:n});return a},"a",0,E,"j",0,function(e){return C.has(e)},"t",0,o,"E",0,l,"A",0,h,"T",0,u,"F",0,s,"b",0,L,"o",0,k,"q",0,y])},41478,e=>{"use strict";let t=new Set(["AC","CP","DG","EA","EU","EZ","IC","QO","TA","UM","UN","XA","XB","ZZ"]),n=["pl","en","es","pt","it","fr","de","nl","cs","sk","hr","sl","hu","ro","bg","el","tr","sv","da","nb","fi","is","et","lv","lt","uk","ru","sr","ga","mt","ja","zh","ko","th","vi","id","ar","he"],r="ABCDEFGHIJKLMNOPQRSTUVWXYZ";function a(e){return"string"==typeof e&&/^[A-Z]{2}$/.test(e)&&!t.has(e)}let i=new Map;function o(e){let t=i.get(e);if(void 0===t){try{t=new Intl.DisplayNames([e],{type:"region",fallback:"none"})}catch{t=null}i.set(e,t)}return t}function l(e){return e.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase("en").replace(/&/g," and ").replace(/[.'’()]/g,"").replace(/[\s\-–]+/g," ").trim()}let u=new Map(Object.entries({"czech republic":"CZ","republika czeska":"CZ","ceska republika":"CZ","united states of america":"US",usa:"US",uk:"GB","great britain":"GB",england:"GB",scotland:"GB",wales:"GB",anglia:"GB",szkocja:"GB",holland:"NL",holandia:"NL",turkey:"TR",turcja:"TR"})),s=0,d=null;function p(){if(d)return d;let e=o("en"),n=[];for(let a of r)for(let i of r){let r=a+i;if(!t.has(r))try{e?.of(r)&&Intl.getCanonicalLocales(`und-${r}`)[0]===`und-${r}`&&n.push(r)}catch{}}return d=n,n}function c(e,t=n.length){if(!e)return;let r=l(e);if(!r||r.length<2)return;let a=e.trim();if(!/^[A-Z]{2}$/.test(a))for(;;){let e=u.get(r);if(e)return e;if(s>=Math.min(t,n.length))return;!function(e){let t=o(e);if(t)for(let e of p()){let n;try{n=t.of(e)}catch{n=void 0}if(!n||n===e)continue;let r=l(n);r&&!u.has(r)&&u.set(r,e)}}(n[s]),s+=1}}e.s(["B",0,function(e){let t=(e??"").split(/[,，、]/).map(e=>e.trim()).filter(Boolean);if(!(t.length<2))return c(t[t.length-1])},"A",0,c,"N",0,function(){return p()},"F",0,function(e){let t=(e??[]).map(e=>String(e).trim()).filter(Boolean);for(let e of t)try{let t=new Intl.Locale(e).region?.toUpperCase();if(t&&a(t))return t}catch{}for(let e of t)try{let t=new Intl.Locale(e).maximize().region?.toUpperCase();if(t&&a(t))return t}catch{}},"m",0,function(e,t){try{return o(t)?.of(e)??e}catch{return e}},"G",0,function(e){let t=e.trim().toUpperCase();return/^[A-Z]{2}$/.test(t)?String.fromCodePoint(...[...t].map(e=>127462+e.charCodeAt(0)-65)):""},"Y",0,a])},58162,e=>{"use strict";var t=e.i(41478),n=e.i(25395);function r(e){if(e.kind)return e.kind;if(e.bbox){let[t,r,a,i]=e.bbox;if((0,n._)({lat:r,lng:t},{lat:i,lng:a})>150)return"region"}return"city"}function a(e,n){let a=e.name.trim(),i=e.countryCode?.trim().toUpperCase(),o=i&&n?(0,t.m)(i,n):void 0,l=(o&&o!==i?o:void 0)??e.country?.trim();return l&&"country"!==r(e)&&l.toLocaleLowerCase()!==a.toLocaleLowerCase()?`${a}, ${l}`:a}function i(e){return!!e&&e.every(Number.isFinite)&&(e[0]!==e[2]||e[1]!==e[3])}function o(e,t){let[r,a,i,o]=e,l=Math.min(o,Math.max(a,t.lat)),u=Math.min(i,Math.max(r,t.lng));return(0,n._)(t,{lat:l,lng:u})}function l(e,t){let a=r(e),l=i(e.bbox)?e.bbox:void 0;if("country"===a){if(e.countryCode&&t.countryCode)return t.countryCode.toUpperCase()!==e.countryCode.toUpperCase();if(l)return o(l,t)>50}return l?o(l,t)>300:(0,n._)(e,t)>300}e.s(["m",0,function(e){if(i(e.bbox))return{bbox:e.bbox};let t=r(e);return{center:{lat:e.lat,lng:e.lng},zoom:"country"===t?5:"region"===t?8:11}},"n",0,r,"c",0,a,"a",0,l,"h",0,function(e,t,r){return l(e,r)&&!t.some(e=>300>=(0,n._)(e,r))},"b",0,function(e){return"city"!==r(e)},"I",0,o,"E",0,function(e,n,r,i=[]){if(n.length>=2){let e=n.slice(0,3).map(e=>(0,t.m)(e,r)),a=n.length-3;return`${e.join(" · ")}${a>0?` +${a}`:""}`}return i.length>=2?`${i.slice(0,3).join(" → ")}${i.length>3?" …":""}`:a(e,r)}])},49913,e=>{"use strict";let t=`
WAW|Warszawa (Chopin)|Warsaw (Chopin)|Europe/Warsaw
WMI|Warszawa-Modlin|Warsaw Modlin|Europe/Warsaw
KRK|Krak\xf3w|Krakow|Europe/Warsaw
GDN|Gdańsk|Gdansk|Europe/Warsaw
KTW|Katowice||Europe/Warsaw
WRO|Wrocław|Wroclaw|Europe/Warsaw
POZ|Poznań|Poznan|Europe/Warsaw
RZE|Rzesz\xf3w|Rzeszow|Europe/Warsaw
SZZ|Szczecin||Europe/Warsaw
LUZ|Lublin||Europe/Warsaw
BZG|Bydgoszcz||Europe/Warsaw
LCJ|Ł\xf3dź|Lodz|Europe/Warsaw
SZY|Olsztyn-Mazury|Olsztyn-Mazury|Europe/Warsaw
IEG|Zielona G\xf3ra|Zielona Gora|Europe/Warsaw
RDO|Radom||Europe/Warsaw
LIS|Lizbona|Lisbon|Europe/Lisbon
OPO|Porto||Europe/Lisbon
FAO|Faro||Europe/Lisbon
FNC|Funchal (Madera)|Funchal (Madeira)|Atlantic/Madeira
PDL|Ponta Delgada (Azory)|Ponta Delgada (Azores)|Atlantic/Azores
MAD|Madryt|Madrid|Europe/Madrid
BCN|Barcelona||Europe/Madrid
AGP|Malaga||Europe/Madrid
ALC|Alicante||Europe/Madrid
VLC|Walencja|Valencia|Europe/Madrid
SVQ|Sewilla|Seville|Europe/Madrid
PMI|Palma de Mallorca||Europe/Madrid
IBZ|Ibiza||Europe/Madrid
MAH|Minorka|Menorca|Europe/Madrid
BIO|Bilbao||Europe/Madrid
GRO|Girona||Europe/Madrid
REU|Reus||Europe/Madrid
SCQ|Santiago de Compostela||Europe/Madrid
TFS|Teneryfa Południe|Tenerife South|Atlantic/Canary
TFN|Teneryfa P\xf3łnoc|Tenerife North|Atlantic/Canary
LPA|Gran Canaria||Atlantic/Canary
ACE|Lanzarote||Atlantic/Canary
FUE|Fuerteventura||Atlantic/Canary
SPC|La Palma||Atlantic/Canary
CDG|Paryż (Charles de Gaulle)|Paris (Charles de Gaulle)|Europe/Paris
ORY|Paryż (Orly)|Paris (Orly)|Europe/Paris
BVA|Paryż (Beauvais)|Paris (Beauvais)|Europe/Paris
NCE|Nicea|Nice|Europe/Paris
MRS|Marsylia|Marseille|Europe/Paris
LYS|Lyon||Europe/Paris
TLS|Tuluza|Toulouse|Europe/Paris
BOD|Bordeaux||Europe/Paris
NTE|Nantes||Europe/Paris
BSL|Bazylea-Miluza|Basel-Mulhouse|Europe/Paris
MLH|Bazylea-Miluza|Basel-Mulhouse|Europe/Paris
BIA|Bastia (Korsyka)|Bastia (Corsica)|Europe/Paris
AJA|Ajaccio (Korsyka)|Ajaccio (Corsica)|Europe/Paris
FCO|Rzym (Fiumicino)|Rome (Fiumicino)|Europe/Rome
CIA|Rzym (Ciampino)|Rome (Ciampino)|Europe/Rome
MXP|Mediolan (Malpensa)|Milan (Malpensa)|Europe/Rome
LIN|Mediolan (Linate)|Milan (Linate)|Europe/Rome
BGY|Bergamo||Europe/Rome
VCE|Wenecja|Venice|Europe/Rome
TSF|Treviso||Europe/Rome
BLQ|Bolonia|Bologna|Europe/Rome
NAP|Neapol|Naples|Europe/Rome
PSA|Piza|Pisa|Europe/Rome
FLR|Florencja|Florence|Europe/Rome
CTA|Katania|Catania|Europe/Rome
PMO|Palermo||Europe/Rome
BRI|Bari||Europe/Rome
BDS|Brindisi||Europe/Rome
CAG|Cagliari||Europe/Rome
OLB|Olbia||Europe/Rome
TRN|Turyn|Turin|Europe/Rome
VRN|Werona|Verona|Europe/Rome
LHR|Londyn (Heathrow)|London (Heathrow)|Europe/London
LGW|Londyn (Gatwick)|London (Gatwick)|Europe/London
STN|Londyn (Stansted)|London (Stansted)|Europe/London
LTN|Londyn (Luton)|London (Luton)|Europe/London
LCY|Londyn (City)|London (City)|Europe/London
SEN|Londyn (Southend)|London (Southend)|Europe/London
MAN|Manchester||Europe/London
EDI|Edynburg|Edinburgh|Europe/London
GLA|Glasgow||Europe/London
BHX|Birmingham||Europe/London
BRS|Bristol||Europe/London
LPL|Liverpool||Europe/London
EMA|East Midlands||Europe/London
LBA|Leeds Bradford||Europe/London
NCL|Newcastle||Europe/London
ABZ|Aberdeen||Europe/London
BFS|Belfast||Europe/London
DUB|Dublin||Europe/Dublin
ORK|Cork||Europe/Dublin
SNN|Shannon||Europe/Dublin
FRA|Frankfurt||Europe/Berlin
HHN|Frankfurt-Hahn||Europe/Berlin
MUC|Monachium|Munich|Europe/Berlin
BER|Berlin||Europe/Berlin
HAM|Hamburg||Europe/Berlin
DUS|D\xfcsseldorf|Dusseldorf|Europe/Berlin
CGN|Kolonia/Bonn|Cologne/Bonn|Europe/Berlin
STR|Stuttgart||Europe/Berlin
NUE|Norymberga|Nuremberg|Europe/Berlin
DTM|Dortmund||Europe/Berlin
HAJ|Hanower|Hanover|Europe/Berlin
LEJ|Lipsk|Leipzig|Europe/Berlin
DRS|Drezno|Dresden|Europe/Berlin
BRE|Brema|Bremen|Europe/Berlin
FMM|Memmingen||Europe/Berlin
NRN|Weeze||Europe/Berlin
AMS|Amsterdam||Europe/Amsterdam
EIN|Eindhoven||Europe/Amsterdam
RTM|Rotterdam||Europe/Amsterdam
BRU|Bruksela|Brussels|Europe/Brussels
CRL|Bruksela (Charleroi)|Brussels (Charleroi)|Europe/Brussels
LUX|Luksemburg|Luxembourg|Europe/Luxembourg
ZRH|Zurych|Zurich|Europe/Zurich
GVA|Genewa|Geneva|Europe/Zurich
VIE|Wiedeń|Vienna|Europe/Vienna
SZG|Salzburg||Europe/Vienna
INN|Innsbruck||Europe/Vienna
CPH|Kopenhaga|Copenhagen|Europe/Copenhagen
BLL|Billund||Europe/Copenhagen
ARN|Sztokholm (Arlanda)|Stockholm (Arlanda)|Europe/Stockholm
NYO|Sztokholm (Skavsta)|Stockholm (Skavsta)|Europe/Stockholm
GOT|G\xf6teborg|Gothenburg|Europe/Stockholm
OSL|Oslo||Europe/Oslo
TRF|Oslo (Torp)|Oslo (Torp)|Europe/Oslo
BGO|Bergen||Europe/Oslo
TRD|Trondheim||Europe/Oslo
TOS|Troms\xf8|Tromso|Europe/Oslo
HEL|Helsinki||Europe/Helsinki
RVN|Rovaniemi||Europe/Helsinki
KEF|Reykjav\xedk (Keflav\xedk)|Reykjavik (Keflavik)|Atlantic/Reykjavik
RIX|Ryga|Riga|Europe/Riga
VNO|Wilno|Vilnius|Europe/Vilnius
KUN|Kowno|Kaunas|Europe/Vilnius
TLL|Tallin|Tallinn|Europe/Tallinn
PRG|Praga|Prague|Europe/Prague
BUD|Budapeszt|Budapest|Europe/Budapest
BTS|Bratysława|Bratislava|Europe/Bratislava
KSC|Koszyce|Kosice|Europe/Bratislava
LJU|Lublana|Ljubljana|Europe/Ljubljana
ZAG|Zagrzeb|Zagreb|Europe/Zagreb
SPU|Split||Europe/Zagreb
DBV|Dubrownik|Dubrovnik|Europe/Zagreb
ZAD|Zadar||Europe/Zagreb
PUY|Pula||Europe/Zagreb
BEG|Belgrad|Belgrade|Europe/Belgrade
OTP|Bukareszt|Bucharest|Europe/Bucharest
CLJ|Kluż-Napoka|Cluj-Napoca|Europe/Bucharest
SOF|Sofia||Europe/Sofia
VAR|Warna|Varna|Europe/Sofia
BOJ|Burgas||Europe/Sofia
TIA|Tirana||Europe/Tirane
SKP|Skopje||Europe/Skopje
TGD|Podgorica||Europe/Podgorica
TIV|Tivat||Europe/Podgorica
SJJ|Sarajewo|Sarajevo|Europe/Sarajevo
KIV|Kiszyni\xf3w|Chisinau|Europe/Chisinau
ATH|Ateny|Athens|Europe/Athens
SKG|Saloniki|Thessaloniki|Europe/Athens
HER|Heraklion (Kreta)|Heraklion (Crete)|Europe/Athens
CHQ|Chania (Kreta)|Chania (Crete)|Europe/Athens
RHO|Rodos|Rhodes|Europe/Athens
CFU|Korfu|Corfu|Europe/Athens
JTR|Santorini||Europe/Athens
JMK|Mykonos||Europe/Athens
KGS|Kos||Europe/Athens
ZTH|Zakynthos||Europe/Athens
LCA|Larnaka|Larnaca|Asia/Nicosia
PFO|Pafos|Paphos|Asia/Nicosia
MLA|Malta||Europe/Malta
IST|Stambuł|Istanbul|Europe/Istanbul
SAW|Stambuł (Sabiha G\xf6k\xe7en)|Istanbul (Sabiha Gokcen)|Europe/Istanbul
AYT|Antalya||Europe/Istanbul
DLM|Dalaman||Europe/Istanbul
BJV|Bodrum||Europe/Istanbul
ADB|Izmir||Europe/Istanbul
TBS|Tbilisi||Asia/Tbilisi
KUT|Kutaisi||Asia/Tbilisi
EVN|Erywań|Yerevan|Asia/Yerevan
GYD|Baku||Asia/Baku
TLV|Tel Awiw|Tel Aviv|Asia/Jerusalem
AMM|Amman||Asia/Amman
DXB|Dubaj|Dubai|Asia/Dubai
AUH|Abu Zabi|Abu Dhabi|Asia/Dubai
DOH|Doha||Asia/Qatar
CAI|Kair|Cairo|Africa/Cairo
HRG|Hurghada||Africa/Cairo
SSH|Szarm el-Szejk|Sharm el-Sheikh|Africa/Cairo
RAK|Marrakesz|Marrakesh|Africa/Casablanca
CMN|Casablanca||Africa/Casablanca
AGA|Agadir||Africa/Casablanca
TUN|Tunis||Africa/Tunis
DJE|Dżerba|Djerba|Africa/Tunis
NBO|Nairobi||Africa/Nairobi
ZNZ|Zanzibar||Africa/Dar_es_Salaam
JNB|Johannesburg||Africa/Johannesburg
CPT|Kapsztad|Cape Town|Africa/Johannesburg
JFK|Nowy Jork (JFK)|New York (JFK)|America/New_York
EWR|Nowy Jork (Newark)|New York (Newark)|America/New_York
LGA|Nowy Jork (LaGuardia)|New York (LaGuardia)|America/New_York
BOS|Boston||America/New_York
IAD|Waszyngton (Dulles)|Washington (Dulles)|America/New_York
ATL|Atlanta||America/New_York
MIA|Miami||America/New_York
MCO|Orlando||America/New_York
ORD|Chicago (O'Hare)||America/Chicago
DEN|Denver||America/Denver
LAX|Los Angeles||America/Los_Angeles
SFO|San Francisco||America/Los_Angeles
SEA|Seattle||America/Los_Angeles
LAS|Las Vegas||America/Los_Angeles
YYZ|Toronto||America/Toronto
YUL|Montreal||America/Toronto
YVR|Vancouver||America/Vancouver
MEX|Meksyk|Mexico City|America/Mexico_City
CUN|Canc\xfan|Cancun|America/Cancun
HAV|Hawana|Havana|America/Havana
PUJ|Punta Cana||America/Santo_Domingo
BOG|Bogota||America/Bogota
LIM|Lima||America/Lima
GRU|S\xe3o Paulo|Sao Paulo|America/Sao_Paulo
GIG|Rio de Janeiro||America/Sao_Paulo
EZE|Buenos Aires||America/Argentina/Buenos_Aires
BKK|Bangkok||Asia/Bangkok
HKT|Phuket||Asia/Bangkok
SGN|Ho Chi Minh||Asia/Ho_Chi_Minh
HAN|Hanoi||Asia/Ho_Chi_Minh
SIN|Singapur|Singapore|Asia/Singapore
KUL|Kuala Lumpur||Asia/Kuala_Lumpur
CGK|Dżakarta|Jakarta|Asia/Jakarta
DPS|Bali (Denpasar)||Asia/Makassar
MNL|Manila||Asia/Manila
HKG|Hongkong|Hong Kong|Asia/Hong_Kong
TPE|Tajpej|Taipei|Asia/Taipei
PEK|Pekin|Beijing|Asia/Shanghai
PVG|Szanghaj|Shanghai|Asia/Shanghai
ICN|Seul|Seoul|Asia/Seoul
HND|Tokio (Haneda)|Tokyo (Haneda)|Asia/Tokyo
NRT|Tokio (Narita)|Tokyo (Narita)|Asia/Tokyo
KIX|Osaka (Kansai)||Asia/Tokyo
DEL|Delhi||Asia/Kolkata
BOM|Bombaj|Mumbai|Asia/Kolkata
CMB|Kolombo|Colombo|Asia/Colombo
MLE|Male (Malediwy)|Male (Maldives)|Indian/Maldives
SYD|Sydney||Australia/Sydney
MEL|Melbourne||Australia/Melbourne
AKL|Auckland||Pacific/Auckland
`,n={WAW:"Warschau (Chopin)",WMI:"Warschau-Modlin",KRK:"Krakau",GDN:"Danzig",WRO:"Breslau",POZ:"Posen",SZZ:"Stettin",LIS:"Lissabon",PDL:"Ponta Delgada (Azoren)",AGP:"Málaga",SVQ:"Sevilla",TFS:"Teneriffa Süd",TFN:"Teneriffa Nord",BIA:"Bastia (Korsika)",AJA:"Ajaccio (Korsika)",NCE:"Nizza",FCO:"Rom (Fiumicino)",CIA:"Rom (Ciampino)",MXP:"Mailand (Malpensa)",LIN:"Mailand (Linate)",VCE:"Venedig",NAP:"Neapel",FLR:"Florenz",MUC:"München",DUS:"Düsseldorf",CGN:"Köln/Bonn",NUE:"Nürnberg",HAJ:"Hannover",BRU:"Brüssel",CRL:"Brüssel (Charleroi)",LUX:"Luxemburg",ZRH:"Zürich",GVA:"Genf",VIE:"Wien",CPH:"Kopenhagen",GOT:"Göteborg",TOS:"Tromsø",KEF:"Reykjavík (Keflavík)",PRG:"Prag",KSC:"Košice",BEG:"Belgrad",OTP:"Bukarest",KIV:"Chișinău",ATH:"Athen",HER:"Heraklion (Kreta)",CHQ:"Chania (Kreta)",RHO:"Rhodos",CFU:"Korfu",SAW:"Istanbul (Sabiha Gökçen)",TBS:"Tiflis",EVN:"Eriwan",CAI:"Kairo",RAK:"Marrakesch",SSH:"Scharm El-Scheich",ZNZ:"Sansibar",CPT:"Kapstadt",MEX:"Mexiko-Stadt",CUN:"Cancún",HAV:"Havanna",BOG:"Bogotá",GRU:"São Paulo",SGN:"Ho-Chi-Minh-Stadt",SIN:"Singapur",PEK:"Peking",MLE:"Malé (Malediven)"},r=new Map(`
WAW 52.166 20.967;WMI 52.451 20.652;KRK 50.078 19.785;GDN 54.378 18.466;KTW 50.474 19.080;WRO 51.103 16.886
POZ 52.421 16.826;RZE 50.110 22.019;SZZ 53.585 14.902;LUZ 51.240 22.714;BZG 53.097 17.978;LCJ 51.722 19.398
SZY 53.482 20.938;IEG 52.139 15.799;RDO 51.389 21.213;LIS 38.774 -9.134;OPO 41.248 -8.681;FAO 37.014 -7.966
FNC 32.698 -16.775;PDL 37.741 -25.698;MAD 40.472 -3.561;BCN 41.297 2.078;AGP 36.675 -4.499;ALC 38.282 -0.558
VLC 39.489 -0.482;SVQ 37.418 -5.893;PMI 39.552 2.739;IBZ 38.873 1.373;MAH 39.863 4.219;BIO 43.301 -2.911
GRO 41.901 2.760;REU 41.147 1.167;SCQ 42.896 -8.415;TFS 28.044 -16.573;TFN 28.483 -16.342;LPA 27.932 -15.387
ACE 28.946 -13.605;FUE 28.453 -13.864;SPC 28.626 -17.756;CDG 49.010 2.548;ORY 48.723 2.379;BVA 49.454 2.113
NCE 43.658 7.216;MRS 43.439 5.221;LYS 45.726 5.091;TLS 43.629 1.364;BOD 44.828 -0.716;NTE 47.153 -1.611
BSL 47.590 7.529;MLH 47.590 7.529;BIA 42.553 9.484;AJA 41.924 8.803;FCO 41.800 12.239;CIA 41.799 12.595
MXP 45.630 8.723;LIN 45.445 9.277;BGY 45.674 9.704;VCE 45.505 12.352;TSF 45.648 12.194;BLQ 44.535 11.289
NAP 40.886 14.291;PSA 43.684 10.393;FLR 43.810 11.205;CTA 37.467 15.066;PMO 38.176 13.091;BRI 41.139 16.761
BDS 40.658 17.947;CAG 39.251 9.054;OLB 40.899 9.517;TRN 45.201 7.650;VRN 45.396 10.889;LHR 51.470 -0.454
LGW 51.148 -0.190;STN 51.885 0.235;LTN 51.875 -0.368;LCY 51.505 0.055;SEN 51.571 0.696;MAN 53.354 -2.275
EDI 55.950 -3.373;GLA 55.872 -4.433;BHX 52.454 -1.748;BRS 51.383 -2.719;LPL 53.334 -2.850;EMA 52.831 -1.328
LBA 53.866 -1.661;NCL 55.038 -1.692;ABZ 57.202 -2.198;BFS 54.658 -6.216;DUB 53.421 -6.270;ORK 51.841 -8.491
SNN 52.702 -8.925;FRA 50.034 8.562;HHN 49.949 7.264;MUC 48.354 11.786;BER 52.366 13.503;HAM 53.630 9.988
DUS 51.289 6.767;CGN 50.866 7.143;STR 48.690 9.222;NUE 49.499 11.078;DTM 51.518 7.612;HAJ 52.461 9.685
LEJ 51.432 12.242;DRS 51.133 13.767;BRE 53.047 8.787;FMM 47.989 10.239;NRN 51.602 6.142;AMS 52.310 4.768
EIN 51.450 5.375;RTM 51.957 4.437;BRU 50.901 4.484;CRL 50.459 4.453;LUX 49.626 6.212;ZRH 47.458 8.548
GVA 46.238 6.109;VIE 48.110 16.570;SZG 47.793 13.004;INN 47.260 11.344;CPH 55.618 12.656;BLL 55.740 9.152
ARN 59.650 17.919;NYO 58.789 16.912;GOT 57.663 12.280;OSL 60.194 11.100;TRF 59.187 10.259;BGO 60.294 5.218
TRD 63.458 10.924;TOS 69.683 18.919;HEL 60.317 24.963;RVN 66.565 25.830;KEF 63.985 -22.606;RIX 56.924 23.971
VNO 54.634 25.286;KUN 54.964 24.085;TLL 59.413 24.833;PRG 50.101 14.260;BUD 47.437 19.256;BTS 48.170 17.213
KSC 48.663 21.241;LJU 46.224 14.458;ZAG 45.743 16.069;SPU 43.539 16.298;DBV 42.561 18.268;ZAD 44.108 15.347
PUY 44.894 13.922;BEG 44.818 20.309;OTP 44.571 26.085;CLJ 46.785 23.686;SOF 42.697 23.411;VAR 43.232 27.825
BOJ 42.570 27.515;TIA 41.415 19.721;SKP 41.962 21.621;TGD 42.359 19.252;TIV 42.405 18.723;SJJ 43.825 18.331
KIV 46.928 28.931;ATH 37.936 23.947;SKG 40.520 22.971;HER 35.340 25.180;CHQ 35.532 24.150;RHO 36.405 28.086
CFU 39.602 19.912;JTR 36.399 25.479;JMK 37.435 25.348;KGS 36.793 27.092;ZTH 37.751 20.884;LCA 34.875 33.625
PFO 34.718 32.486;MLA 35.857 14.477;IST 41.262 28.742;SAW 40.899 29.309;AYT 36.899 30.800;DLM 36.713 28.793
BJV 37.250 27.664;ADB 38.292 27.157;TBS 41.669 44.955;KUT 42.177 42.483;EVN 40.147 44.396;GYD 40.468 50.047
TLV 32.011 34.887;AMM 31.723 35.993;DXB 25.253 55.364;AUH 24.433 54.651;DOH 25.273 51.608;CAI 30.122 31.406
HRG 27.178 33.799;SSH 27.977 34.395;RAK 31.607 -8.036;CMN 33.367 -7.590;AGA 30.325 -9.413;TUN 36.851 10.227
DJE 33.875 10.776;NBO -1.319 36.928;ZNZ -6.222 39.225;JNB -26.134 28.242;CPT -33.965 18.602;JFK 40.641 -73.778
EWR 40.690 -74.175;LGA 40.777 -73.873;BOS 42.366 -71.010;IAD 38.953 -77.456;ATL 33.641 -84.427;MIA 25.796 -80.287
MCO 28.431 -81.308;ORD 41.974 -87.907;DEN 39.856 -104.674;LAX 33.942 -118.408;SFO 37.621 -122.379;SEA 47.450 -122.309
LAS 36.084 -115.154;YYZ 43.677 -79.625;YUL 45.470 -73.741;YVR 49.195 -123.184;MEX 19.436 -99.072;CUN 21.037 -86.877
HAV 22.989 -82.409;PUJ 18.567 -68.364;BOG 4.702 -74.147;LIM -12.022 -77.114;GRU -23.432 -46.470;GIG -22.810 -43.251
EZE -34.822 -58.536;BKK 13.690 100.750;HKT 8.113 98.317;SGN 10.819 106.652;HAN 21.221 105.807;SIN 1.364 103.991
KUL 2.746 101.710;CGK -6.126 106.656;DPS -8.748 115.167;MNL 14.509 121.020;HKG 22.308 113.918;TPE 25.080 121.233
PEK 40.080 116.585;PVG 31.143 121.805;ICN 37.460 126.441;HND 35.549 139.780;NRT 35.772 140.393;KIX 34.427 135.244
DEL 28.556 77.100;BOM 19.089 72.868;CMB 7.181 79.884;MLE 4.192 73.529;SYD -33.946 151.177;MEL -37.669 144.841
AKL -37.008 174.792
`.trim().split(/[;\n]/).map(e=>{let[t="",n="",r=""]=e.trim().split(" ");return[t,[Number(n),Number(r)]]})),a=new Map(t.trim().split("\n").map(e=>{let[t="",a="",i="",o=""]=e.split("|"),[l=0/0,u=0/0]=r.get(t)??[];return[t,{code:t,city:{pl:a,en:i||a,de:n[t]??(i||a)},timeZone:o,lat:l,lng:u}]}));function i(e){return e?a.get(e.toUpperCase()):void 0}let o=/\(([A-Z]{3})\)\s*$|^([A-Z]{3})$/;e.s(["p",0,{FR:"Ryanair",RK:"Ryanair UK",W6:"Wizz Air",W4:"Wizz Air Malta",W9:"Wizz Air UK",LO:"LOT Polish Airlines",U2:"easyJet",EC:"easyJet Europe",DS:"easyJet Switzerland",LH:"Lufthansa",EW:"Eurowings",VY:"Vueling",KL:"KLM",AF:"Air France",BA:"British Airways",IB:"Iberia",TP:"TAP Air Portugal",LX:"SWISS",OS:"Austrian Airlines",SN:"Brussels Airlines",SK:"SAS",DY:"Norwegian",D8:"Norwegian",AY:"Finnair",A3:"Aegean Airlines",TK:"Turkish Airlines",PC:"Pegasus",EK:"Emirates",QR:"Qatar Airways",EY:"Etihad",LS:"Jet2",BY:"TUI Airways",X3:"TUIfly",HV:"Transavia",TO:"Transavia France",V7:"Volotea",AZ:"ITA Airways",UX:"Air Europa",NT:"Binter Canarias",BT:"airBaltic",OK:"Czech Airlines",QS:"Smartwings",RO:"TAROM",FB:"Bulgaria Air",JU:"Air Serbia",OU:"Croatia Airlines",E4:"Enter Air",XQ:"SunExpress",LG:"Luxair",EI:"Aer Lingus",FI:"Icelandair",DL:"Delta",UA:"United",AA:"American Airlines",AC:"Air Canada"},"N",0,function(e){let t=e.trim().toLowerCase();if(t)for(let e of a.values())for(let n of Object.values(e.city)){let r=n.toLowerCase();if(r===t||r.startsWith(`${t} (`))return e}},"h",0,i,"U",0,function(e){let t=o.exec(e?.trim()??"");return i(t?.[1]??t?.[2])},"O",0,function(e,t,n){let r=i(e),a=(r?.city[t]??n)?.replace(/\s*\([^)]*\)\s*$/,"");return a?`${a} (${e.toUpperCase()})`:e.toUpperCase()}])},90170,e=>{"use strict";var t=e.i(25395);function n(e){return"car"===e||"foot"===e||"bike"===e?e:null}let r=e=>(Math.round(1e5*e)/1e5+0).toFixed(5),a=(e,t)=>(e[0]-t.lng)**2+(e[1]-t.lat)**2;e.s(["l",0,function(e,t="car"){let n=new Map,r=null,a=0;for(let t of e){if("none"===t)continue;let e=(n.get(t)??0)+1;n.set(t,e),e>a&&(r=t,a=e)}return r??t},"L",0,function(e){let n=(0,t._)(e.from,e.to),r="none"===e.mode?1:t.h[e.mode].detour;return{minutes:(0,t.v)(e.from,e.to,e.mode),km:Math.round(n*r*10)/10}},"o",0,function(e,t=25){let r=[],a=null;for(let i of e){let e=n(i.mode);if(!e){a=null;continue}let o=a?.legs[a.legs.length-1];a&&o&&a.mode===e&&o.toId===i.fromId&&a.points.length<t?(a.legs.push(i),a.points.push(i.to)):(a={mode:e,legs:[i],points:[i.from,i.to]},r.push(a))}return r},"m",0,function(e,t,n){return`${n}|${r(e.lat)},${r(e.lng)}|${r(t.lat)},${r(t.lng)}`},"Z",0,n,"e",0,function(e,t){let n=t.length-1;if(n<=0)return[];let r=e=>[e.lng,e.lat];if(e.length<2)return Array.from({length:n},(e,n)=>[r(t[n]),r(t[n+1])]);let i=[0],o=0;for(let r=1;r<n;r++){let n=t[r],l=o,u=1/0;for(let t=o;t<e.length;t++){let r=a(e[t],n);r<u&&(u=r,l=t)}i.push(l),o=l}i.push(e.length-1);let l=[];for(let a=0;a<n;a++){let n=i[a],o=i[a+1],u=e.slice(n,o+1);l.push(u.length>=2?u:[r(t[a]),r(t[a+1])])}return l},"w",0,function(e){let t={car:0,foot:0,bike:0,transit:0,none:0},n=0,r=0;for(let a of e)t[a.spec.mode]+=a.minutes,n+=a.minutes,r+=a.km;return{byMode:t,minutes:n,km:Math.round(10*r)/10}}])},52344,e=>{"use strict";var t=e.i(25395);e.s(["V",0,120,"Q",0,2,"F",0,25,"E",0,function(e,n=25,r={}){let a=e.length;if(0===a)return[];let{maxRegions:i=1/0,tinyReachKm:o=0,minRegionSize:l=2}=r,u=e.map(n=>e.map(e=>(0,t._)(n,e))),s=e.map(()=>1),d=e.map(()=>!0),p=e.map((e,t)=>t),c=(e,t)=>{let n=e,r=null;for(let e=0;e<a;e++){if(!d[e])continue;let i=u[e];for(let o=e+1;o<a;o++)d[o]&&!(i[o]>=n-1e-9)&&t(e,o)&&(n=i[o],r=[e,o])}return r},f=e=>s[e]<l;for(let e=a;;e--){let t=c(n,()=>!0)??(o>0?c(o,(e,t)=>f(e)||f(t)):null)??(e>Math.max(1,i)?c(1/0,()=>!0):null);if(!t)break;let[r,l]=t,g=s[r],h=s[l];for(let e=0;e<a;e++){if(!d[e]||e===r||e===l)continue;let t=(g*u[r]?.[e]+h*u[l]?.[e])/(g+h);u[r][e]=t,u[e][r]=t}s[r]=g+h,d[l]=!1;for(let e=0;e<a;e++)p[e]===l&&(p[e]=r)}let g=new Map;return p.map(e=>(g.has(e)||g.set(e,g.size),g.get(e)))}])},10013,e=>{"use strict";var t=e.i(12268),n=e.i(41478),r=e.i(99506),a=e.i(52344),i=e.i(58162),o=e.i(25395),l=e.i(90170),u=e.i(32751);let s=a.F,d=/(?:^|\s)(?:〒\s?\d{3}-\d{4}|\d{2,4}-\d{3,4}|\d{4,6}|[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})(?=\s|$)/u,p=new Set(["MC","SG","VA","GI","HK","MO"]),c=new Set(["LU","SM"]),f=/\d|(?<!\p{L})(?:rue|route|avenue|boulevard|place|street|road|lane|stra(?:ss|ß)e|via|viale|piazza|contrada|calle|ulica)(?!\p{L})/iu;function g(e,t=[]){let r,a=(e??"").split(/[,，、]/).map(e=>e.replace(/\s+/g," ").trim()).filter(Boolean);if(0===a.length)return"";let i=function(e,t){let r=new Set(t.filter(e=>!!e).map(e=>e.trim().toLocaleLowerCase())),a=e.filter((e,t)=>!r.has(e.toLocaleLowerCase())&&!(t>0&&!/\d/.test(e)&&(0,n.A)(e,10)));for(let t of(0===a.length&&(a=[...e]),a.slice(1))){if(!d.test(t))continue;let e=t.replace(d," ").replace(/\s+/g," ").trim();if(/\p{L}/u.test(e))return e}if(1===a.length)return a[0];e.length>=3&&a.length===e.length&&(a=a.slice(0,-1));for(let e=a.length-1;e>=1;e--)if(!/\d/.test(a[e]))return a[e];return a[a.length-1]}(a,t);for(let e of a.slice(1)){let t=/\d/.test(e)?void 0:(0,n.A)(e,10);t&&(p.has(t)||c.has(t))&&(r={part:e,code:t})}return r&&i!==r.part&&(p.has(r.code)||f.test(i))?r.part:i}function h(e,t){let n=e.location;if(n&&void 0!==n.lat&&void 0!==n.lng)return{lat:n.lat,lng:n.lng};let r=e.placeId?t.find(t=>t.id===e.placeId):void 0;return r?{lat:r.lat,lng:r.lng}:null}let m=e=>e.trim().toLocaleLowerCase();function A(e){return e.length?{lat:e.reduce((e,t)=>e+t.lat,0)/e.length,lng:e.reduce((e,t)=>e+t.lng,0)/e.length}:null}let E={flight:5,train:4,ferry:3,bus:2,car:1};function L(e){return u.W.includes(e.type)&&"car"!==e.type}let S=(e,t)=>e.start<t.start?-1:e.start>t.start?1:e.id<t.id?-1:1;function B(e,t){try{let n=(0,r.R)(e,t).getTime();return Number.isFinite(n)?n:null}catch{return null}}function C(e){return e.travellerIds?.length?[...new Set(e.travellerIds)].sort().join("\0"):""}function M(e){return e.reduce((e,t)=>{let n=t.type;return!e||E[n]>E[e]?n:e},null)}function y(e,n,a,i,l=null){let u=M(e),s=function(e){let t=[...new Set(e.map(C).filter(Boolean))];if(t.length<2)return[[...e]];let n=new Set;for(let r of t)for(let t of r.split("\0")){if(n.has(t))return[[...e]];n.add(t)}return t.map(t=>e.filter(e=>{let n=C(e);return""===n||n===t}))}(e),d=s.length>1?s.find(e=>M(e)===u)??e:e,p=d.map(e=>{let n=(0,t.b)(e,e.from),r=(0,t.b)(e,e.to);return n&&r?(0,o._)(n,r):null}),c=p.every(e=>null!==e)?p.reduce((e,t)=>e+t,0):null,f=d[d.length-1],g=f?(0,t.b)(f,f.to):null;return{bookings:e,mode:u,minutes:function(e,n){let r=e[0],a=e[e.length-1];if(!r||!a?.end)return null;let i=B(r.start,(0,t.$)(r,n).start),o=B(a.end,(0,t.$)(a,n).end);return null===i||null===o||o<i?null:Math.round((o-i)/6e4)}(d,n),estimated:!1,overnight:d.some(e=>!!e.end&&(0,r.L)(e.end)>(0,r.L)(e.start)),rental:null,km:c??i,kmSource:"straight",...g&&l&&(0,o._)(g,l)>50?{endsElsewhere:!0}:{},missing:!1,date:a}}let k=e=>({spec:e,...(0,l.L)(e),status:"estimate"});e.s(["a",0,s,"S",0,function(e,t,n){return!t.length||t.length===e.bookings.length||e.rental?e:{...y(t,n,e.date,e.km),...e.endsElsewhere?{endsElsewhere:!0}:{}}},"g",0,g,"J",0,function(e){if("destination"===e.source)return[];let t=e.stops.flatMap(e=>e.point?[{name:e.name,lat:e.point.lat,lng:e.point.lng}]:[]);return t.length>=2?t:[]},"l",0,function(e){if("destination"===e.source)return[];let t=[];for(let n of e.stops){let e=n.name.trim();e&&t[t.length-1]?.toLocaleLowerCase()!==e.toLocaleLowerCase()&&t.push(e)}return t},"p",0,function(e){return e.stops.length>=2||e.gapNights>0||e.missingLegs>0},"c",0,function(e,t){let n=e.stops.findIndex(e=>e.startDate<=t&&t<e.endDate);if(n>=0)return n;let r=e.stops[e.stops.length-1];return r&&r.endDate===t?r.index:-1},"u",0,function(e){let n,u,d,{trip:p,bookings:c}=e,f=Array.from({length:Math.max(0,(0,r.F)(p.startDate,p.endDate))},(e,t)=>(0,r.b)(p.startDate,t)),E=function(e,n){let{trip:a,bookings:l}=e,u=e.places??[],d=[a.destination.country,"country"===(0,i.n)(a.destination)?a.destination.name:void 0],p=n.map(e=>({date:e,stay:(0,t.F)(l,e)}));if(!p.some(e=>e.stay))return null;let c=[],f=[],E=null,S=null,B=[],C=()=>{if(E){var e,t;let n,a=(e=E,t=f.length,n=(0,r.b)(e.lastNight,1),{id:`stop-${t}`,index:t,name:e.name,point:A(e.points),startDate:e.startDate,endDate:n,nights:(0,r.F)(e.startDate,n),stayIds:e.stayIds});f.push(a),c.push({kind:"stop",stop:a}),E=null}for(let e of B)c.push({kind:"gap",gap:e});B=[]};for(let{date:e,stay:t}of p){if(!t){if(function(e,t){return e.some(e=>L(e)&&!!e.end&&(0,r.L)(e.start)<=t&&t<(0,r.L)(e.end))}(l,e)){C(),S=null;continue}S||(S={nights:[]},E?B.push(S):c.push({kind:"gap",gap:S})),S.nights.push(e);continue}S=null;let n=h(t,u),a=function(e,t=[],n=[]){let r=e.placeId?t.find(t=>t.id===e.placeId):void 0;return g(r?.address,n)||g(e.location?.name,n)||r?.name.trim()||e.title.trim()}(t,u,d),i=E,p=null!==i&&(i.stayIds.includes(t.id)||(n&&i.anchor?(0,o._)(n,i.anchor)<=s:!n&&!i.anchor&&m(a)===m(i.name)));if(i&&p){i.lastNight=e,!i.stayIds.includes(t.id)&&(i.stayIds.push(t.id),n&&i.points.push(n));continue}C(),E={name:a,points:n?[n]:[],anchor:n,startDate:e,lastNight:e,stayIds:[t.id]}}return C(),{entries:c,stops:f}}(e,f);if(E)n="stays",{stops:u,entries:d}=E;else{let t=function(e){let{trip:t}=e,n=new Map((e.places??[]).map(e=>[e.id,e])),l=(0,r.y)(t),u=l.map(t=>(e.items??[]).filter(e=>e.date===t&&e.placeId).map(e=>n.get(e.placeId)).filter(e=>!!e&&"stay"!==e.category&&Number.isFinite(e.lat)&&Number.isFinite(e.lng))),d=l.map((e,t)=>t).filter(e=>(u[e]?.length??0)>0);if(0===d.length)return null;let p=d.map(e=>A(u[e])),c=(0,a.E)(p),f=l.map(()=>null);d.forEach((e,t)=>{f[e]=c[t]??0});for(let e=0;e<l.length;e++)null===f[e]&&e>0&&(f[e]=f[e-1]??null);for(let e=l.length-1;e>=0;e--)null===f[e]&&(f[e]=f[e+1]??0);let h=[];f.forEach((e,t)=>{let n=h[h.length-1];n&&n.region===e?n.to=t:h.push({region:e??0,from:t,to:t})}),h=h.reduce((e,t,n,r)=>{let a=e[e.length-1],i=r[n+1];return a&&i&&t.from===t.to&&a.region===i.region||a&&a.region===t.region?a.to=t.to:e.push({...t}),e},[]);let m="city"!==(0,i.n)(t.destination),E=[t.destination.country,m?t.destination.name:void 0],L={lat:t.destination.lat,lng:t.destination.lng};return h.map((e,n)=>{let a=u.slice(e.from,e.to+1).flat(),i=A(a),d=l[e.from],p=n===h.length-1?t.endDate:l[e.to+1],c="";if(!m&&i&&(0,o._)(i,L)<=s&&(c=t.destination.name),!c){let e=new Map;for(let t of a){let n=g(t.address,E);n&&e.set(n,(e.get(n)??0)+1)}c=[...e.entries()].sort((e,t)=>t[1]-e[1])[0]?.[0]??a[0]?.name??t.destination.name}return{id:`stop-${n}`,index:n,name:c,point:i,startDate:d,endDate:p,nights:(0,r.F)(d,p),stayIds:[]}})}(e);n=t?"plan":"destination",d=(u=t??[{id:"stop-0",index:0,name:p.destination.name,point:Number.isFinite(p.destination.lat)&&Number.isFinite(p.destination.lng)?{lat:p.destination.lat,lng:p.destination.lng}:null,startDate:p.startDate,endDate:p.endDate,nights:f.length,stayIds:[]}]).map(e=>({kind:"stop",stop:e}))}let B=new Set,C=e.places??[],M=e=>{let t=e?c.find(t=>t.id===e):void 0;return t?h(t,C):null};for(let t=0;t<u.length-1;t++){let n=u[t],a=u[t+1],i={from:M(n.stayIds[n.stayIds.length-1]),to:M(a.stayIds[0])};n.next=function(e,t,n,a,i,u,d){let p=e.point&&t.point?(0,o._)(e.point,t.point):null,c=n.filter(e=>L(e)&&!a.has(e.id)).filter(n=>{let a=(0,r.L)(n.start);return a>=e.endDate&&a<=t.startDate}).sort(S);if(c.length){for(let e of c)a.add(e.id);return y(c,i,t.startDate,p,t.point)}let f=n.filter(e=>"car"===e.type&&(0,r.L)(e.start)<=t.startDate&&(0,r.L)(e.end??e.start)>=t.startDate).sort(S)[0];if(f){let n=u.from??e.point,r=u.to??t.point;if(!n||!r)return{bookings:[],mode:"car",minutes:null,estimated:!1,overnight:!1,rental:f,km:p,kmSource:"straight",missing:!1,date:t.startDate};let a=d({key:(0,l.m)(n,r,"car"),fromId:e.id,toId:t.id,from:n,to:r,mode:"car"}),i="route"===a.status;return{bookings:[],mode:"car",minutes:Math.round(a.minutes),estimated:!i,overnight:!1,rental:f,km:a.km,kmSource:i?"road":"estimate",missing:!1,date:t.startDate}}let g=null!==p&&p<=s||!!e.name.trim()&&m(e.name)===m(t.name);return{bookings:[],mode:null,minutes:null,estimated:!1,overnight:!1,rental:null,km:p,kmSource:"straight",missing:!g,date:t.startDate}}(n,a,c,B,p.timeZone,i,e.resolve??k)}let b=u[0],N=u[u.length-1],T=c.filter(e=>L(e)&&!B.has(e.id)).sort(S),R=b?T.filter(e=>(0,r.L)(e.start)<=b.startDate):[],D=N?T.filter(e=>!R.includes(e)&&(0,r.L)(e.start)>=N.endDate):[],v=e=>{let t=e[e.length-1];return t?y(e,p.timeZone,(0,r.L)(t.end??t.start),null):null};return{source:n,stops:u,entries:d,inbound:v(R),outbound:v(D),gapNights:d.reduce((e,t)=>e+("gap"===t.kind?t.gap.nights.length:0),0),missingLegs:u.filter(e=>e.next?.missing).length}}])}]);