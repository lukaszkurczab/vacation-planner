(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17135,e=>{"use strict";var t=e.i(99506),n=e.i(32751);function a(e,t){let n=t.map(e=>e.id);if(!e.travellerIds?.length)return n;let a=new Set(e.travellerIds),r=n.filter(e=>a.has(e));return r.length?r:n}function r(e,t){return a(e,t).length===t.length}function i(e,t,n){return a(e,n).includes(t)}function o(e){return"planned"===e.status}function l(e,t){if(t.length<2)return null;let n=a(e,t);return n.length===t.length?null:n.map(e=>t.find(t=>t.id===e)?.name??"").filter(Boolean).join(", ")}function s(e,t){let n=a(e,t.travellers);if(!0!==t.budget.childrenNoShare)return{ids:n,childrenOnly:!1};let r=new Set(t.travellers.filter(e=>!0===e.child).map(e=>e.id)),i=n.filter(e=>!r.has(e));return i.length?{ids:i,childrenOnly:!1}:{ids:n,childrenOnly:n.length>0}}e.s(["M",0,s,"j",0,a,"v",0,function(e,t,n){return e.filter(e=>i(e,t,n))},"p",0,function(e,t,n,r,i={}){if(r.length<2||"settlement"===e.kind||e.splitMode)return;let o=r.map(e=>e.id),l={travellers:r,budget:i},u=a(t,r),d=a(n,r);if(u.length===d.length&&u.every((e,t)=>e===d[t]))return;let p=[u,s(t,l).ids],c=s(n,l).ids,f=new Set(e.splitBetween?.length?e.splitBetween:o),g=e=>f.size===e.length&&e.every(e=>f.has(e));if(p.some(g)&&!g(c))return c},"K",0,function(e,r,i,o){let{travellers:s}=e;if(s.length<2||(0,t.E)(e))return[];let u=(0,t.y)(e),d=u[Math.floor(u.length/2)]??e.startDate,p=o?.source==="stays"&&o.stops.length>=2?o.stops:[],c=p[p.length-1],f=[];for(let e of r){if(!n.W.includes(e.type)||"car"===e.type)continue;let r=l(e,s);if(!r)continue;let o=a(e,s).length,u=(0,t.L)(e.start),p=e.end?(0,t.L)(e.end):u,g=null;if(p===i&&u!==i?g="arrive":u===i&&p!==i?g="depart":u===i&&(g=(c?i>=c.endDate:i>=d)||!e.end?"depart":"arrive"),!g)continue;let h="arrive"===g&&e.end?(0,t.e)(e.end):(0,t.e)(e.start);f.push({booking:e,kind:g,names:r,count:o,...h?{time:h}:{}})}return f.sort((e,t)=>(e.time??"99").localeCompare(t.time??"99")||e.booking.title.localeCompare(t.booking.title))},"F",0,i,"L",0,r,"x",0,function(e,t){return o(e)&&!!e.dueDate&&e.dueDate<t},"J",0,o,"k",0,function(e,t){return e&&t.some(t=>t.id===e)?e:null},"w",0,function(){return{status:void 0,responsibleId:void 0,dueDate:void 0}},"_",0,l,"c",0,function(e,t){return e.length>1&&t.some(t=>!r(t,e))},"a",0,function(e,r,i){let{travellers:o}=e;if(o.length<2||(0,t.E)(e))return[];let l=(0,t.y)(e),s=l.slice(0,-1),u=l[Math.floor(l.length/2)]??e.startDate,d=r.filter(e=>"stay"===e.type&&e.end&&e.end>e.start),p=new Map(o.map(e=>[e.id,new Set]));for(let e of d){let n=a(e,o);for(let a of function(e){if(!e.end)return[];let n=(0,t.L)(e.start);return Array.from({length:Math.max(0,(0,t.F)(n,(0,t.L)(e.end)))},(e,a)=>(0,t.b)(n,a))}(e))for(let e of n)p.get(e)?.add(a)}let c=new Set(s.filter(e=>o.some(t=>p.get(t.id)?.has(e)))),f=new Map(o.map(e=>{let t=[...p.get(e.id)??[]].sort();return[e.id,t.length?{first:t[0],last:t[t.length-1]}:null]})),g=i?.source==="stays"&&i.stops.length>=2?i.stops:[],h=g.slice(0,-1).map((e,t)=>{let n=g[t+1];return{index:e.index,from:e.endDate,to:n.startDate,transfer:{index:e.index,from:e.name,to:n.name,date:n.startDate}}}),m=g[0],A=g[g.length-1],E=r.filter(e=>n.W.includes(e.type)&&"car"!==e.type),L=(e,n)=>{let a=(0,t.L)(e.start),r=h.find(e=>e.from<=a&&a<=e.to);if(r){let e=f.get(n),t=[`transfer:${r.index}`];return e&&e.first>=r.to&&t.push("arrival"),e&&e.last<r.from&&t.push("return"),t}return m&&a<=m.startDate?["arrival"]:A&&a>=A.endDate?["return"]:[a<u?"arrival":"return"]},S=new Map(o.map(e=>[e.id,new Set]));for(let e of E)for(let t of a(e,o))for(let n of L(e,t))S.get(t)?.add(n);let B=e=>o.some(t=>S.get(t.id)?.has(e)),M=(e,t)=>{let n=f.get(e);return!n||n.first<t.from&&n.last>=t.to},k=[];for(let e of o){let n=p.get(e.id)??new Set,a=s.filter(e=>c.has(e)&&!n.has(e)),r=S.get(e.id)??new Set,i=B("arrival")&&!r.has("arrival"),o=B("return")&&!r.has("return"),l=h.filter(t=>B(`transfer:${t.index}`)&&!r.has(`transfer:${t.index}`)&&M(e.id,t)).map(e=>({...e.transfer}));(a.length||i||o||l.length)&&k.push({travellerId:e.id,nights:function(e){let n=[];for(let a of e){let e=n[n.length-1];e&&(0,t.b)(e.to,1)===a?(e.to=a,e.checkout=(0,t.b)(a,1),e.nights+=1):n.push({from:a,to:a,checkout:(0,t.b)(a,1),nights:1})}return n}(a),noArrival:i,noReturn:o,transfers:l})}return k},"u",0,function(e,t,n){if(!n.length)return!0;let r=new Set(a(t,n));return a(e,n).some(e=>r.has(e))}])},12268,e=>{"use strict";var t=e.i(99506),n=e.i(17135),a=e.i(49913),r=e.i(25395),i=e.i(32751);function o(e){return"stay"===e.type}function l(e){return i.W.includes(e.type)}function s(e){if(!e.end)return[];let n=(0,t.L)(e.start),a=(0,t.L)(e.end),r=(0,t.F)(n,a),i=[];for(let e=0;e<r;e++)i.push((0,t.b)(n,e));return i}function u(e,n){let a=e=>+!!e.travellerIds?.length;return e.filter(o).filter(e=>e.end&&(0,t.L)(e.start)<=n&&n<(0,t.L)(e.end)).sort((e,t)=>a(e)-a(t)||(e.start<t.start?-1:+(e.start>t.start)))[0]}function d(e,t,n){let a=e[t];if(a&&void 0!==a.lat&&void 0!==a.lng)return a;if("location"===t&&e.placeId&&n){let t=n.find(t=>t.id===e.placeId);if(t)return{name:a?.name??t.name,lat:t.lat,lng:t.lng}}return a}function p(e,t,n){var a;if(!t)return null;let r="stay"===e.type&&!!e.title.trim()&&e.title.trim()!==t.name&&((a=t.name).includes(",")||a.length>40);return{name:r?e.title.trim():t.name,...r&&t.name?{address:t.name}:{},...void 0!==t.lat?{lat:t.lat}:{},...void 0!==t.lng?{lng:t.lng}:{},bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:n}}function c(e,t,n){return p(e,d(e,"location",n),t)??{name:e.title.trim(),bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:t}}function f(e,t){let n="string"==typeof t?t:t.base;if(e.type&&!i.W.includes(e.type)){let a=e.startTimeZone&&e.endTimeZone||"string"==typeof t?void 0:t.bookingZone(e),r=e.startTimeZone??a??n;return{start:r,end:e.endTimeZone??e.startTimeZone??a??(e.end?n:r)}}let a=e.startTimeZone??n;return{start:a,end:e.endTimeZone??(e.end?n:a)}}function g(e,n,a="UTC"){let r="start"===n?e.start:e.end??e.start,i=f(e,a)[n];return h(r.length>=16?r:`${(0,t.L)(r)}T00:00`,i)}function h(e,n){try{let a=(0,t.R)(e,n).getTime();return Number.isFinite(a)?a:null}catch{return null}}let m=["flight","train","bus","ferry"],A={flight:{overheadMinutes:40,detour:1,kmh:800},train:{overheadMinutes:10,detour:1.25,kmh:90},bus:{overheadMinutes:15,detour:1.3,kmh:60},car:{overheadMinutes:10,detour:1.3,kmh:70},ferry:{overheadMinutes:20,detour:1.15,kmh:30}};function E(e,t){let n=A[e];return 5*Math.round((n.overheadMinutes+Math.max(0,t)*n.detour/n.kmh*60)/5)}function L(e,t){if(t&&void 0!==t.lat&&void 0!==t.lng)return{lat:t.lat,lng:t.lng};if("flight"!==e.type)return null;let n=(0,a.U)(t?.name);return n&&Number.isFinite(n.lat)&&Number.isFinite(n.lng)?{lat:n.lat,lng:n.lng}:null}function S(e){return m.includes(e)}function B(e){return S(e.type)&&void 0!==(0,t.e)(e.start)&&(!e.end||void 0===(0,t.e)(e.end))}let M=new WeakSet,k=new WeakMap;function C(e,n){let i=e.type;if(!S(i)||!B(e))return e;let o=k.get(e);if(o&&o.key===n)return o.value;let l=e,s=L(e,e.from),u=L(e,e.to),d=f(e,n).start,p=s&&u?h(e.start,d):null;if(s&&u&&null!==p){let o="flight"===i?(0,a.U)(e.to?.name)?.timeZone:void 0,d=e.endTimeZone??o??("string"==typeof n?n:n.base);try{let n=(0,t.g)(new Date(p+6e4*E(i,(0,r._)(s,u))),d);e.end&&(0,t.L)(e.end)!==(0,t.L)(n)||(l={...e,end:n,endTimeZone:d},M.add(l))}catch{l=e}}return k.set(e,{key:n,value:l}),l}function y(e,t){let n=!1,a=e.map(e=>{let a=C(e,t);return a!==e&&(n=!0),a});return n?a:e}function T(e,n,a,r){let i=e=>"start"===a?e.start:e.end??e.start;return e.filter(l).filter(e=>"start"===a?(0,t.L)(e.start)===n:e.end?(0,t.L)(e.end)===n:(0,t.L)(e.start)===n).sort((e,t)=>{let n=g(e,a,r),o=g(t,a,r);return null!==n&&null!==o&&n!==o?n-o:i(e)<i(t)?-1:+(i(e)>i(t))})}e.s(["W",0,{stay:"bed",flight:"plane",train:"train",bus:"bus",ferry:"ferry",car:"car",activity:"ticket",restaurant:"utensils",other:"bookings"},"R",0,A,"n",0,B,"C",0,function(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null},"i",0,g,"$",0,f,"x",0,function(e,n){let a=(0,t.y)(e).map((e,t)=>({kind:"day",date:e,dayIndex:t}));for(let e of n)a.push({kind:"booking",booking:e,date:(0,t.L)(e.start),at:e.start,edge:"start"}),o(e)&&e.end&&a.push({kind:"booking",booking:e,date:(0,t.L)(e.end),at:e.end,edge:"end"});let r=e=>{if("day"===e.kind)return`${e.date}|0`;let n=(0,t.e)(e.at)??"00:00";return`${e.date}|1|${n}|${+("end"!==e.edge)}|${e.booking.title}`};return a.sort((e,t)=>{let n=r(e),a=r(t);return n<a?-1:+(n>a)})},"Z",0,function(e,n,a,r){let i=u(n,(0,t.b)(a,-1)),o=u(n,a),l=e.timeZone??"UTC",s=y(n,l).filter(e=>"car"!==e.type),f=i?c(i,"stay",r):null;if(!f){let e=T(s,a,"end",l),n=e.filter(e=>(0,t.L)(e.start)!==a),i=n[n.length-1]??e[0];i&&(f=p(i,d(i,"to",r),"arrival"))}!f&&o&&(f=c(o,(0,t.L)(o.start)===a?"destination":"stay",r));let h=o?c(o,"stay",r):null;if(!h){let n=T(s,a,"start",l).filter(e=>f?.source!=="arrival"||f.bookingId!==e.id),i=n[n.length-1];if(i){let n=d(i,"to",r);h=a<e.endDate&&i.end&&(0,t.L)(i.end)===a&&(g(i,"end",l)??0)>=(g(i,"start",l)??0)&&n&&void 0!==n.lat&&void 0!==n.lng?p(i,n,"arrival"):p(i,d(i,"from",r),"departure")}}let m=!h&&!o&&f?.source==="stay";return h||(h=f),o?{start:f,end:h,stay:o}:m?{start:f,end:h,checkedOut:!0}:{start:f,end:h}},"k",0,function(e,a){let r=[];for(let e of a)e.end&&e.end<e.start&&!(e.endTimeZone||e.startTimeZone)&&r.push({type:"invalid-range",bookingId:e.id});let i=a.filter(o).filter(e=>e.end&&e.end>e.start);for(let t=0;t<i.length;t++)for(let a=t+1;a<i.length;a++){let o=i[t],l=i[a];if(e.travellers&&!(0,n.u)(o,l,e.travellers))continue;let u=new Set(s(l)),d=s(o).filter(e=>u.has(e));d.length>0&&r.push({type:"overlapping-stays",bookingIds:[o.id,l.id],nights:d})}let l=new Set(i.flatMap(s));for(let n of(0,t.y)(e).slice(0,-1))l.has(n)||r.push({type:"missing-stay",date:n});return r},"a",0,E,"j",0,function(e){return M.has(e)},"t",0,o,"E",0,l,"A",0,h,"T",0,s,"F",0,u,"b",0,L,"o",0,y,"q",0,C])},49913,e=>{"use strict";let t=`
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
`,n={WAW:"Warschau (Chopin)",WMI:"Warschau-Modlin",KRK:"Krakau",GDN:"Danzig",WRO:"Breslau",POZ:"Posen",SZZ:"Stettin",LIS:"Lissabon",PDL:"Ponta Delgada (Azoren)",AGP:"Málaga",SVQ:"Sevilla",TFS:"Teneriffa Süd",TFN:"Teneriffa Nord",BIA:"Bastia (Korsika)",AJA:"Ajaccio (Korsika)",NCE:"Nizza",FCO:"Rom (Fiumicino)",CIA:"Rom (Ciampino)",MXP:"Mailand (Malpensa)",LIN:"Mailand (Linate)",VCE:"Venedig",NAP:"Neapel",FLR:"Florenz",MUC:"München",DUS:"Düsseldorf",CGN:"Köln/Bonn",NUE:"Nürnberg",HAJ:"Hannover",BRU:"Brüssel",CRL:"Brüssel (Charleroi)",LUX:"Luxemburg",ZRH:"Zürich",GVA:"Genf",VIE:"Wien",CPH:"Kopenhagen",GOT:"Göteborg",TOS:"Tromsø",KEF:"Reykjavík (Keflavík)",PRG:"Prag",KSC:"Košice",BEG:"Belgrad",OTP:"Bukarest",KIV:"Chișinău",ATH:"Athen",HER:"Heraklion (Kreta)",CHQ:"Chania (Kreta)",RHO:"Rhodos",CFU:"Korfu",SAW:"Istanbul (Sabiha Gökçen)",TBS:"Tiflis",EVN:"Eriwan",CAI:"Kairo",RAK:"Marrakesch",SSH:"Scharm El-Scheich",ZNZ:"Sansibar",CPT:"Kapstadt",MEX:"Mexiko-Stadt",CUN:"Cancún",HAV:"Havanna",BOG:"Bogotá",GRU:"São Paulo",SGN:"Ho-Chi-Minh-Stadt",SIN:"Singapur",PEK:"Peking",MLE:"Malé (Malediven)"},a=new Map(`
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
`.trim().split(/[;\n]/).map(e=>{let[t="",n="",a=""]=e.trim().split(" ");return[t,[Number(n),Number(a)]]})),r=new Map(t.trim().split("\n").map(e=>{let[t="",r="",i="",o=""]=e.split("|"),[l=0/0,s=0/0]=a.get(t)??[];return[t,{code:t,city:{pl:r,en:i||r,de:n[t]??(i||r)},timeZone:o,lat:l,lng:s}]}));function i(e){return e?r.get(e.toUpperCase()):void 0}let o=/\(([A-Z]{3})\)\s*$|^([A-Z]{3})$/;e.s(["p",0,{FR:"Ryanair",RK:"Ryanair UK",W6:"Wizz Air",W4:"Wizz Air Malta",W9:"Wizz Air UK",LO:"LOT Polish Airlines",U2:"easyJet",EC:"easyJet Europe",DS:"easyJet Switzerland",LH:"Lufthansa",EW:"Eurowings",VY:"Vueling",KL:"KLM",AF:"Air France",BA:"British Airways",IB:"Iberia",TP:"TAP Air Portugal",LX:"SWISS",OS:"Austrian Airlines",SN:"Brussels Airlines",SK:"SAS",DY:"Norwegian",D8:"Norwegian",AY:"Finnair",A3:"Aegean Airlines",TK:"Turkish Airlines",PC:"Pegasus",EK:"Emirates",QR:"Qatar Airways",EY:"Etihad",LS:"Jet2",BY:"TUI Airways",X3:"TUIfly",HV:"Transavia",TO:"Transavia France",V7:"Volotea",AZ:"ITA Airways",UX:"Air Europa",NT:"Binter Canarias",BT:"airBaltic",OK:"Czech Airlines",QS:"Smartwings",RO:"TAROM",FB:"Bulgaria Air",JU:"Air Serbia",OU:"Croatia Airlines",E4:"Enter Air",XQ:"SunExpress",LG:"Luxair",EI:"Aer Lingus",FI:"Icelandair",DL:"Delta",UA:"United",AA:"American Airlines",AC:"Air Canada"},"N",0,function(e){let t=e.trim().toLowerCase();if(t)for(let e of r.values())for(let n of Object.values(e.city)){let a=n.toLowerCase();if(a===t||a.startsWith(`${t} (`))return e}},"h",0,i,"U",0,function(e){let t=o.exec(e?.trim()??"");return i(t?.[1]??t?.[2])},"O",0,function(e,t,n){let a=i(e),r=(a?.city[t]??n)?.replace(/\s*\([^)]*\)\s*$/,"");return r?`${r} (${e.toUpperCase()})`:e.toUpperCase()}])},90170,e=>{"use strict";var t=e.i(25395);function n(e){return"car"===e||"foot"===e||"bike"===e?e:null}let a=e=>(Math.round(1e5*e)/1e5+0).toFixed(5),r=(e,t)=>(e[0]-t.lng)**2+(e[1]-t.lat)**2;e.s(["l",0,function(e,t="car"){let n=new Map,a=null,r=0;for(let t of e){if("none"===t)continue;let e=(n.get(t)??0)+1;n.set(t,e),e>r&&(a=t,r=e)}return a??t},"L",0,function(e){let n=(0,t._)(e.from,e.to),a="none"===e.mode?1:t.h[e.mode].detour;return{minutes:(0,t.v)(e.from,e.to,e.mode),km:Math.round(n*a*10)/10}},"o",0,function(e,t=25){let a=[],r=null;for(let i of e){let e=n(i.mode);if(!e){r=null;continue}let o=r?.legs[r.legs.length-1];r&&o&&r.mode===e&&o.toId===i.fromId&&r.points.length<t?(r.legs.push(i),r.points.push(i.to)):(r={mode:e,legs:[i],points:[i.from,i.to]},a.push(r))}return a},"m",0,function(e,t,n){return`${n}|${a(e.lat)},${a(e.lng)}|${a(t.lat)},${a(t.lng)}`},"Z",0,n,"e",0,function(e,t){let n=t.length-1;if(n<=0)return[];let a=e=>[e.lng,e.lat];if(e.length<2)return Array.from({length:n},(e,n)=>[a(t[n]),a(t[n+1])]);let i=[0],o=0;for(let a=1;a<n;a++){let n=t[a],l=o,s=1/0;for(let t=o;t<e.length;t++){let a=r(e[t],n);a<s&&(s=a,l=t)}i.push(l),o=l}i.push(e.length-1);let l=[];for(let r=0;r<n;r++){let n=i[r],o=i[r+1],s=e.slice(n,o+1);l.push(s.length>=2?s:[a(t[r]),a(t[r+1])])}return l},"w",0,function(e){let t={car:0,foot:0,bike:0,transit:0,none:0},n=0,a=0;for(let r of e)t[r.spec.mode]+=r.minutes,n+=r.minutes,a+=r.km;return{byMode:t,minutes:n,km:Math.round(10*a)/10}}])},52344,e=>{"use strict";var t=e.i(25395);e.s(["V",0,120,"Q",0,2,"F",0,25,"E",0,function(e,n=25,a={}){let r=e.length;if(0===r)return[];let{maxRegions:i=1/0,tinyReachKm:o=0,minRegionSize:l=2}=a,s=e.map(n=>e.map(e=>(0,t._)(n,e))),u=e.map(()=>1),d=e.map(()=>!0),p=e.map((e,t)=>t),c=(e,t)=>{let n=e,a=null;for(let e=0;e<r;e++){if(!d[e])continue;let i=s[e];for(let o=e+1;o<r;o++)d[o]&&!(i[o]>=n-1e-9)&&t(e,o)&&(n=i[o],a=[e,o])}return a},f=e=>u[e]<l;for(let e=r;;e--){let t=c(n,()=>!0)??(o>0?c(o,(e,t)=>f(e)||f(t)):null)??(e>Math.max(1,i)?c(1/0,()=>!0):null);if(!t)break;let[a,l]=t,g=u[a],h=u[l];for(let e=0;e<r;e++){if(!d[e]||e===a||e===l)continue;let t=(g*s[a]?.[e]+h*s[l]?.[e])/(g+h);s[a][e]=t,s[e][a]=t}u[a]=g+h,d[l]=!1;for(let e=0;e<r;e++)p[e]===l&&(p[e]=a)}let g=new Map;return p.map(e=>(g.has(e)||g.set(e,g.size),g.get(e)))}])},10013,e=>{"use strict";var t=e.i(12268),n=e.i(41478),a=e.i(99506),r=e.i(52344),i=e.i(58162),o=e.i(25395),l=e.i(90170),s=e.i(32751);let u=r.F,d=/(?:^|\s)(?:〒\s?\d{3}-\d{4}|\d{2,4}-\d{3,4}|\d{4,6}|[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})(?=\s|$)/u,p=new Set(["MC","SG","VA","GI","HK","MO"]),c=new Set(["LU","SM"]),f=/\d|(?<!\p{L})(?:rue|route|avenue|boulevard|place|street|road|lane|stra(?:ss|ß)e|via|viale|piazza|contrada|calle|ulica)(?!\p{L})/iu;function g(e,t=[]){let a,r=(e??"").split(/[,，、]/).map(e=>e.replace(/\s+/g," ").trim()).filter(Boolean);if(0===r.length)return"";let i=function(e,t){let a=new Set(t.filter(e=>!!e).map(e=>e.trim().toLocaleLowerCase())),r=e.filter((e,t)=>!a.has(e.toLocaleLowerCase())&&!(t>0&&!/\d/.test(e)&&(0,n.A)(e,10)));for(let t of(0===r.length&&(r=[...e]),r.slice(1))){if(!d.test(t))continue;let e=t.replace(d," ").replace(/\s+/g," ").trim();if(/\p{L}/u.test(e))return e}if(1===r.length)return r[0];e.length>=3&&r.length===e.length&&(r=r.slice(0,-1));for(let e=r.length-1;e>=1;e--)if(!/\d/.test(r[e]))return r[e];return r[r.length-1]}(r,t);for(let e of r.slice(1)){let t=/\d/.test(e)?void 0:(0,n.A)(e,10);t&&(p.has(t)||c.has(t))&&(a={part:e,code:t})}return a&&i!==a.part&&(p.has(a.code)||f.test(i))?a.part:i}function h(e,t){let n=e.location;if(n&&void 0!==n.lat&&void 0!==n.lng)return{lat:n.lat,lng:n.lng};let a=e.placeId?t.find(t=>t.id===e.placeId):void 0;return a?{lat:a.lat,lng:a.lng}:null}let m=e=>e.trim().toLocaleLowerCase();function A(e){return e.length?{lat:e.reduce((e,t)=>e+t.lat,0)/e.length,lng:e.reduce((e,t)=>e+t.lng,0)/e.length}:null}let E={flight:5,train:4,ferry:3,bus:2,car:1};function L(e){return s.W.includes(e.type)&&"car"!==e.type}let S=(e,t)=>e.start<t.start?-1:e.start>t.start?1:e.id<t.id?-1:1;function B(e,t){try{let n=(0,a.R)(e,t).getTime();return Number.isFinite(n)?n:null}catch{return null}}function M(e){return e.travellerIds?.length?[...new Set(e.travellerIds)].sort().join("\0"):""}function k(e){return e.reduce((e,t)=>{let n=t.type;return!e||E[n]>E[e]?n:e},null)}function C(e,n,r,i,l=null){let s=k(e),u=function(e){let t=[...new Set(e.map(M).filter(Boolean))];if(t.length<2)return[[...e]];let n=new Set;for(let a of t)for(let t of a.split("\0")){if(n.has(t))return[[...e]];n.add(t)}return t.map(t=>e.filter(e=>{let n=M(e);return""===n||n===t}))}(e),d=u.length>1?u.find(e=>k(e)===s)??e:e,p=d.map(e=>{let n=(0,t.b)(e,e.from),a=(0,t.b)(e,e.to);return n&&a?(0,o._)(n,a):null}),c=p.every(e=>null!==e)?p.reduce((e,t)=>e+t,0):null,f=d[d.length-1],g=f?(0,t.b)(f,f.to):null;return{bookings:e,mode:s,minutes:function(e,n){let a=e[0],r=e[e.length-1];if(!a||!r?.end)return null;let i=B(a.start,(0,t.$)(a,n).start),o=B(r.end,(0,t.$)(r,n).end);return null===i||null===o||o<i?null:Math.round((o-i)/6e4)}(d,n),estimated:!1,overnight:d.some(e=>!!e.end&&(0,a.L)(e.end)>(0,a.L)(e.start)),rental:null,km:c??i,kmSource:"straight",...g&&l&&(0,o._)(g,l)>50?{endsElsewhere:!0}:{},missing:!1,date:r}}let y=e=>({spec:e,...(0,l.L)(e),status:"estimate"});e.s(["a",0,u,"S",0,function(e,t,n){return!t.length||t.length===e.bookings.length||e.rental?e:{...C(t,n,e.date,e.km),...e.endsElsewhere?{endsElsewhere:!0}:{}}},"g",0,g,"J",0,function(e){if("destination"===e.source)return[];let t=e.stops.flatMap(e=>e.point?[{name:e.name,lat:e.point.lat,lng:e.point.lng}]:[]);return t.length>=2?t:[]},"l",0,function(e){if("destination"===e.source)return[];let t=[];for(let n of e.stops){let e=n.name.trim();e&&t[t.length-1]?.toLocaleLowerCase()!==e.toLocaleLowerCase()&&t.push(e)}return t},"p",0,function(e){return e.stops.length>=2||e.gapNights>0||e.missingLegs>0},"c",0,function(e,t){let n=e.stops.findIndex(e=>e.startDate<=t&&t<e.endDate);if(n>=0)return n;let a=e.stops[e.stops.length-1];return a&&a.endDate===t?a.index:-1},"u",0,function(e){let n,s,d,{trip:p,bookings:c}=e,f=Array.from({length:Math.max(0,(0,a.F)(p.startDate,p.endDate))},(e,t)=>(0,a.b)(p.startDate,t)),E=function(e,n){let{trip:r,bookings:l}=e,s=e.places??[],d=[r.destination.country,"country"===(0,i.n)(r.destination)?r.destination.name:void 0],p=n.map(e=>({date:e,stay:(0,t.F)(l,e)}));if(!p.some(e=>e.stay))return null;let c=[],f=[],E=null,S=null,B=[],M=()=>{if(E){var e,t;let n,r=(e=E,t=f.length,n=(0,a.b)(e.lastNight,1),{id:`stop-${t}`,index:t,name:e.name,point:A(e.points),startDate:e.startDate,endDate:n,nights:(0,a.F)(e.startDate,n),stayIds:e.stayIds});f.push(r),c.push({kind:"stop",stop:r}),E=null}for(let e of B)c.push({kind:"gap",gap:e});B=[]};for(let{date:e,stay:t}of p){if(!t){if(function(e,t){return e.some(e=>L(e)&&!!e.end&&(0,a.L)(e.start)<=t&&t<(0,a.L)(e.end))}(l,e)){M(),S=null;continue}S||(S={nights:[]},E?B.push(S):c.push({kind:"gap",gap:S})),S.nights.push(e);continue}S=null;let n=h(t,s),r=function(e,t=[],n=[]){let a=e.placeId?t.find(t=>t.id===e.placeId):void 0;return g(a?.address,n)||g(e.location?.name,n)||a?.name.trim()||e.title.trim()}(t,s,d),i=E,p=null!==i&&(i.stayIds.includes(t.id)||(n&&i.anchor?(0,o._)(n,i.anchor)<=u:!n&&!i.anchor&&m(r)===m(i.name)));if(i&&p){i.lastNight=e,!i.stayIds.includes(t.id)&&(i.stayIds.push(t.id),n&&i.points.push(n));continue}M(),E={name:r,points:n?[n]:[],anchor:n,startDate:e,lastNight:e,stayIds:[t.id]}}return M(),{entries:c,stops:f}}(e,f);if(E)n="stays",{stops:s,entries:d}=E;else{let t=function(e){let{trip:t}=e,n=new Map((e.places??[]).map(e=>[e.id,e])),l=(0,a.y)(t),s=l.map(t=>(e.items??[]).filter(e=>e.date===t&&e.placeId).map(e=>n.get(e.placeId)).filter(e=>!!e&&"stay"!==e.category&&Number.isFinite(e.lat)&&Number.isFinite(e.lng))),d=l.map((e,t)=>t).filter(e=>(s[e]?.length??0)>0);if(0===d.length)return null;let p=d.map(e=>A(s[e])),c=(0,r.E)(p),f=l.map(()=>null);d.forEach((e,t)=>{f[e]=c[t]??0});for(let e=0;e<l.length;e++)null===f[e]&&e>0&&(f[e]=f[e-1]??null);for(let e=l.length-1;e>=0;e--)null===f[e]&&(f[e]=f[e+1]??0);let h=[];f.forEach((e,t)=>{let n=h[h.length-1];n&&n.region===e?n.to=t:h.push({region:e??0,from:t,to:t})}),h=h.reduce((e,t,n,a)=>{let r=e[e.length-1],i=a[n+1];return r&&i&&t.from===t.to&&r.region===i.region||r&&r.region===t.region?r.to=t.to:e.push({...t}),e},[]);let m="city"!==(0,i.n)(t.destination),E=[t.destination.country,m?t.destination.name:void 0],L={lat:t.destination.lat,lng:t.destination.lng};return h.map((e,n)=>{let r=s.slice(e.from,e.to+1).flat(),i=A(r),d=l[e.from],p=n===h.length-1?t.endDate:l[e.to+1],c="";if(!m&&i&&(0,o._)(i,L)<=u&&(c=t.destination.name),!c){let e=new Map;for(let t of r){let n=g(t.address,E);n&&e.set(n,(e.get(n)??0)+1)}c=[...e.entries()].sort((e,t)=>t[1]-e[1])[0]?.[0]??r[0]?.name??t.destination.name}return{id:`stop-${n}`,index:n,name:c,point:i,startDate:d,endDate:p,nights:(0,a.F)(d,p),stayIds:[]}})}(e);n=t?"plan":"destination",d=(s=t??[{id:"stop-0",index:0,name:p.destination.name,point:Number.isFinite(p.destination.lat)&&Number.isFinite(p.destination.lng)?{lat:p.destination.lat,lng:p.destination.lng}:null,startDate:p.startDate,endDate:p.endDate,nights:f.length,stayIds:[]}]).map(e=>({kind:"stop",stop:e}))}let B=new Set,M=e.places??[],k=e=>{let t=e?c.find(t=>t.id===e):void 0;return t?h(t,M):null};for(let t=0;t<s.length-1;t++){let n=s[t],r=s[t+1],i={from:k(n.stayIds[n.stayIds.length-1]),to:k(r.stayIds[0])};n.next=function(e,t,n,r,i,s,d){let p=e.point&&t.point?(0,o._)(e.point,t.point):null,c=n.filter(e=>L(e)&&!r.has(e.id)).filter(n=>{let r=(0,a.L)(n.start);return r>=e.endDate&&r<=t.startDate}).sort(S);if(c.length){for(let e of c)r.add(e.id);return C(c,i,t.startDate,p,t.point)}let f=n.filter(e=>"car"===e.type&&(0,a.L)(e.start)<=t.startDate&&(0,a.L)(e.end??e.start)>=t.startDate).sort(S)[0];if(f){let n=s.from??e.point,a=s.to??t.point;if(!n||!a)return{bookings:[],mode:"car",minutes:null,estimated:!1,overnight:!1,rental:f,km:p,kmSource:"straight",missing:!1,date:t.startDate};let r=d({key:(0,l.m)(n,a,"car"),fromId:e.id,toId:t.id,from:n,to:a,mode:"car"}),i="route"===r.status;return{bookings:[],mode:"car",minutes:Math.round(r.minutes),estimated:!i,overnight:!1,rental:f,km:r.km,kmSource:i?"road":"estimate",missing:!1,date:t.startDate}}let g=null!==p&&p<=u||!!e.name.trim()&&m(e.name)===m(t.name);return{bookings:[],mode:null,minutes:null,estimated:!1,overnight:!1,rental:null,km:p,kmSource:"straight",missing:!g,date:t.startDate}}(n,r,c,B,p.timeZone,i,e.resolve??y)}let T=s[0],N=s[s.length-1],b=c.filter(e=>L(e)&&!B.has(e.id)).sort(S),R=T?b.filter(e=>(0,a.L)(e.start)<=T.startDate):[],D=N?b.filter(e=>!R.includes(e)&&(0,a.L)(e.start)>=N.endDate):[],I=e=>{let t=e[e.length-1];return t?C(e,p.timeZone,(0,a.L)(t.end??t.start),null):null};return{source:n,stops:s,entries:d,inbound:I(R),outbound:I(D),gapNights:d.reduce((e,t)=>e+("gap"===t.kind?t.gap.nights.length:0),0),missingLegs:s.filter(e=>e.next?.missing).length}}])}]);