(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17135,e=>{"use strict";var r=e.i(99506),t=e.i(32751);function n(e,r){let t=r.map(e=>e.id);if(!e.travellerIds?.length)return t;let n=new Set(e.travellerIds),a=t.filter(e=>n.has(e));return a.length?a:t}function a(e,r){return n(e,r).length===r.length}function i(e,r,t){return n(e,t).includes(r)}function o(e){return"planned"===e.status}function l(e,r){if(r.length<2)return null;let t=n(e,r);return t.length===r.length?null:t.map(e=>r.find(r=>r.id===e)?.name??"").filter(Boolean).join(", ")}function u(e,r){let t=n(e,r.travellers);if(!0!==r.budget.childrenNoShare)return{ids:t,childrenOnly:!1};let a=new Set(r.travellers.filter(e=>!0===e.child).map(e=>e.id)),i=t.filter(e=>!a.has(e));return i.length?{ids:i,childrenOnly:!1}:{ids:t,childrenOnly:t.length>0}}e.s(["M",0,u,"j",0,n,"v",0,function(e,r,t){return e.filter(e=>i(e,r,t))},"p",0,function(e,r,t,a,i={}){if(a.length<2||"settlement"===e.kind||e.splitMode)return;let o=a.map(e=>e.id),l={travellers:a,budget:i},s=n(r,a),d=n(t,a);if(s.length===d.length&&s.every((e,r)=>e===d[r]))return;let c=[s,u(r,l).ids],p=u(t,l).ids,f=new Set(e.splitBetween?.length?e.splitBetween:o),m=e=>f.size===e.length&&e.every(e=>f.has(e));if(c.some(m)&&!m(p))return p},"K",0,function(e,a,i,o){let{travellers:u}=e;if(u.length<2||(0,r.E)(e))return[];let s=(0,r.y)(e),d=s[Math.floor(s.length/2)]??e.startDate,c=o?.source==="stays"&&o.stops.length>=2?o.stops:[],p=c[c.length-1],f=[];for(let e of a){if(!t.W.includes(e.type)||"car"===e.type)continue;let a=l(e,u);if(!a)continue;let o=n(e,u).length,s=(0,r.L)(e.start),c=e.end?(0,r.L)(e.end):s,m=null;if(c===i&&s!==i?m="arrive":s===i&&c!==i?m="depart":s===i&&(m=(p?i>=p.endDate:i>=d)||!e.end?"depart":"arrive"),!m)continue;let A="arrive"===m&&e.end?(0,r.e)(e.end):(0,r.e)(e.start);f.push({booking:e,kind:m,names:a,count:o,...A?{time:A}:{}})}return f.sort((e,r)=>(e.time??"99").localeCompare(r.time??"99")||e.booking.title.localeCompare(r.booking.title))},"F",0,i,"L",0,a,"x",0,function(e,r){return o(e)&&!!e.dueDate&&e.dueDate<r},"J",0,o,"k",0,function(e,r){return e&&r.some(r=>r.id===e)?e:null},"w",0,function(){return{status:void 0,responsibleId:void 0,dueDate:void 0}},"_",0,l,"c",0,function(e,r){return e.length>1&&r.some(r=>!a(r,e))},"a",0,function(e,a,i){let{travellers:o}=e;if(o.length<2||(0,r.E)(e))return[];let l=(0,r.y)(e),u=l.slice(0,-1),s=l[Math.floor(l.length/2)]??e.startDate,d=a.filter(e=>"stay"===e.type&&e.end&&e.end>e.start),c=new Map(o.map(e=>[e.id,new Set]));for(let e of d){let t=n(e,o);for(let n of function(e){if(!e.end)return[];let t=(0,r.L)(e.start);return Array.from({length:Math.max(0,(0,r.F)(t,(0,r.L)(e.end)))},(e,n)=>(0,r.b)(t,n))}(e))for(let e of t)c.get(e)?.add(n)}let p=new Set(u.filter(e=>o.some(r=>c.get(r.id)?.has(e)))),f=new Map(o.map(e=>{let r=[...c.get(e.id)??[]].sort();return[e.id,r.length?{first:r[0],last:r[r.length-1]}:null]})),m=i?.source==="stays"&&i.stops.length>=2?i.stops:[],A=m.slice(0,-1).map((e,r)=>{let t=m[r+1];return{index:e.index,from:e.endDate,to:t.startDate,transfer:{index:e.index,from:e.name,to:t.name,date:t.startDate}}}),h=m[0],g=m[m.length-1],E=a.filter(e=>t.W.includes(e.type)&&"car"!==e.type),L=(e,t)=>{let n=(0,r.L)(e.start),a=A.find(e=>e.from<=n&&n<=e.to);if(a){let e=f.get(t),r=[`transfer:${a.index}`];return e&&e.first>=a.to&&r.push("arrival"),e&&e.last<a.from&&r.push("return"),r}return h&&n<=h.startDate?["arrival"]:g&&n>=g.endDate?["return"]:[n<s?"arrival":"return"]},S=new Map(o.map(e=>[e.id,new Set]));for(let e of E)for(let r of n(e,o))for(let t of L(e,r))S.get(r)?.add(t);let k=e=>o.some(r=>S.get(r.id)?.has(e)),b=(e,r)=>{let t=f.get(e);return!t||t.first<r.from&&t.last>=r.to},B=[];for(let e of o){let t=c.get(e.id)??new Set,n=u.filter(e=>p.has(e)&&!t.has(e)),a=S.get(e.id)??new Set,i=k("arrival")&&!a.has("arrival"),o=k("return")&&!a.has("return"),l=A.filter(r=>k(`transfer:${r.index}`)&&!a.has(`transfer:${r.index}`)&&b(e.id,r)).map(e=>({...e.transfer}));(n.length||i||o||l.length)&&B.push({travellerId:e.id,nights:function(e){let t=[];for(let n of e){let e=t[t.length-1];e&&(0,r.b)(e.to,1)===n?(e.to=n,e.checkout=(0,r.b)(n,1),e.nights+=1):t.push({from:n,to:n,checkout:(0,r.b)(n,1),nights:1})}return t}(n),noArrival:i,noReturn:o,transfers:l})}return B},"u",0,function(e,r,t){if(!t.length)return!0;let a=new Set(n(r,t));return n(e,t).some(e=>a.has(e))}])},12268,e=>{"use strict";var r=e.i(99506),t=e.i(17135),n=e.i(49913),a=e.i(25395),i=e.i(32751);function o(e){return"stay"===e.type}function l(e){return i.W.includes(e.type)}function u(e){if(!e.end)return[];let t=(0,r.L)(e.start),n=(0,r.L)(e.end),a=(0,r.F)(t,n),i=[];for(let e=0;e<a;e++)i.push((0,r.b)(t,e));return i}function s(e,t){let n=e=>+!!e.travellerIds?.length;return e.filter(o).filter(e=>e.end&&(0,r.L)(e.start)<=t&&t<(0,r.L)(e.end)).sort((e,r)=>n(e)-n(r)||(e.start<r.start?-1:+(e.start>r.start)))[0]}function d(e,r,t){let n=e[r];if(n&&void 0!==n.lat&&void 0!==n.lng)return n;if("location"===r&&e.placeId&&t){let r=t.find(r=>r.id===e.placeId);if(r)return{name:n?.name??r.name,lat:r.lat,lng:r.lng}}return n}function c(e,r,t){var n;if(!r)return null;let a="stay"===e.type&&!!e.title.trim()&&e.title.trim()!==r.name&&((n=r.name).includes(",")||n.length>40);return{name:a?e.title.trim():r.name,...a&&r.name?{address:r.name}:{},...void 0!==r.lat?{lat:r.lat}:{},...void 0!==r.lng?{lng:r.lng}:{},bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:t}}function p(e,r,t){return c(e,d(e,"location",t),r)??{name:e.title.trim(),bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:r}}function f(e,r){let t="string"==typeof r?r:r.base;if(e.type&&!i.W.includes(e.type)){let n=e.startTimeZone&&e.endTimeZone||"string"==typeof r?void 0:r.bookingZone(e),a=e.startTimeZone??n??t;return{start:a,end:e.endTimeZone??e.startTimeZone??n??(e.end?t:a)}}let n=e.startTimeZone??t;return{start:n,end:e.endTimeZone??(e.end?t:n)}}function m(e,t,n="UTC"){let a="start"===t?e.start:e.end??e.start,i=f(e,n)[t];return A(a.length>=16?a:`${(0,r.L)(a)}T00:00`,i)}function A(e,t){try{let n=(0,r.R)(e,t).getTime();return Number.isFinite(n)?n:null}catch{return null}}let h=["flight","train","bus","ferry"],g={flight:{overheadMinutes:40,detour:1,kmh:800},train:{overheadMinutes:10,detour:1.25,kmh:90},bus:{overheadMinutes:15,detour:1.3,kmh:60},car:{overheadMinutes:10,detour:1.3,kmh:70},ferry:{overheadMinutes:20,detour:1.15,kmh:30}};function E(e,r){let t=g[e];return 5*Math.round((t.overheadMinutes+Math.max(0,r)*t.detour/t.kmh*60)/5)}function L(e,r){if(r&&void 0!==r.lat&&void 0!==r.lng)return{lat:r.lat,lng:r.lng};if("flight"!==e.type)return null;let t=(0,n.U)(r?.name);return t&&Number.isFinite(t.lat)&&Number.isFinite(t.lng)?{lat:t.lat,lng:t.lng}:null}function S(e){return h.includes(e)}function k(e){return S(e.type)&&void 0!==(0,r.e)(e.start)&&(!e.end||void 0===(0,r.e)(e.end))}let b=new WeakSet,B=new WeakMap;function y(e,t){let i=e.type;if(!S(i)||!k(e))return e;let o=B.get(e);if(o&&o.key===t)return o.value;let l=e,u=L(e,e.from),s=L(e,e.to),d=f(e,t).start,c=u&&s?A(e.start,d):null;if(u&&s&&null!==c){let o="flight"===i?(0,n.U)(e.to?.name)?.timeZone:void 0,d=e.endTimeZone??o??("string"==typeof t?t:t.base);try{let t=(0,r.g)(new Date(c+6e4*E(i,(0,a._)(u,s))),d);e.end&&(0,r.L)(e.end)!==(0,r.L)(t)||(l={...e,end:t,endTimeZone:d},b.add(l))}catch{l=e}}return B.set(e,{key:t,value:l}),l}function M(e,r){let t=!1,n=e.map(e=>{let n=y(e,r);return n!==e&&(t=!0),n});return t?n:e}function C(e,t,n,a){let i=e=>"start"===n?e.start:e.end??e.start;return e.filter(l).filter(e=>"start"===n?(0,r.L)(e.start)===t:e.end?(0,r.L)(e.end)===t:(0,r.L)(e.start)===t).sort((e,r)=>{let t=m(e,n,a),o=m(r,n,a);return null!==t&&null!==o&&t!==o?t-o:i(e)<i(r)?-1:+(i(e)>i(r))})}e.s(["W",0,{stay:"bed",flight:"plane",train:"train",bus:"bus",ferry:"ferry",car:"car",activity:"ticket",restaurant:"utensils",other:"bookings"},"R",0,g,"n",0,k,"C",0,function(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null},"i",0,m,"$",0,f,"x",0,function(e,t){let n=(0,r.y)(e).map((e,r)=>({kind:"day",date:e,dayIndex:r}));for(let e of t)n.push({kind:"booking",booking:e,date:(0,r.L)(e.start),at:e.start,edge:"start"}),o(e)&&e.end&&n.push({kind:"booking",booking:e,date:(0,r.L)(e.end),at:e.end,edge:"end"});let a=e=>{if("day"===e.kind)return`${e.date}|0`;let t=(0,r.e)(e.at)??"00:00";return`${e.date}|1|${t}|${+("end"!==e.edge)}|${e.booking.title}`};return n.sort((e,r)=>{let t=a(e),n=a(r);return t<n?-1:+(t>n)})},"Z",0,function(e,t,n,a){let i=s(t,(0,r.b)(n,-1)),o=s(t,n),l=e.timeZone??"UTC",u=M(t,l).filter(e=>"car"!==e.type),f=i?p(i,"stay",a):null;if(!f){let e=C(u,n,"end",l),t=e.filter(e=>(0,r.L)(e.start)!==n),i=t[t.length-1]??e[0];i&&(f=c(i,d(i,"to",a),"arrival"))}!f&&o&&(f=p(o,(0,r.L)(o.start)===n?"destination":"stay",a));let A=o?p(o,"stay",a):null;if(!A){let t=C(u,n,"start",l).filter(e=>f?.source!=="arrival"||f.bookingId!==e.id),i=t[t.length-1];if(i){let t=d(i,"to",a);A=n<e.endDate&&i.end&&(0,r.L)(i.end)===n&&(m(i,"end",l)??0)>=(m(i,"start",l)??0)&&t&&void 0!==t.lat&&void 0!==t.lng?c(i,t,"arrival"):c(i,d(i,"from",a),"departure")}}let h=!A&&!o&&f?.source==="stay";return A||(A=f),o?{start:f,end:A,stay:o}:h?{start:f,end:A,checkedOut:!0}:{start:f,end:A}},"k",0,function(e,n){let a=[];for(let e of n)e.end&&e.end<e.start&&!(e.endTimeZone||e.startTimeZone)&&a.push({type:"invalid-range",bookingId:e.id});let i=n.filter(o).filter(e=>e.end&&e.end>e.start);for(let r=0;r<i.length;r++)for(let n=r+1;n<i.length;n++){let o=i[r],l=i[n];if(e.travellers&&!(0,t.u)(o,l,e.travellers))continue;let s=new Set(u(l)),d=u(o).filter(e=>s.has(e));d.length>0&&a.push({type:"overlapping-stays",bookingIds:[o.id,l.id],nights:d})}let l=new Set(i.flatMap(u));for(let t of(0,r.y)(e).slice(0,-1))l.has(t)||a.push({type:"missing-stay",date:t});return a},"a",0,E,"j",0,function(e){return b.has(e)},"t",0,o,"E",0,l,"A",0,A,"T",0,u,"F",0,s,"b",0,L,"o",0,M,"q",0,y])},56404,e=>{"use strict";var r=e.i(99506),t=e.i(87341),n=e.i(32751);function a(e){return"settlement"===e.kind}function i(e){return e.filter(e=>!a(e))}function o(e,r,n){return(0,t.f)(e*r,n)}function l(e,r){return(0,t.f)(i(e).reduce((e,r)=>e+r.amountInTripCurrency,0),r)}function u(e,r){let a=Object.fromEntries(n.F.map(e=>[e,0]));for(let n of i(e))a[n.category]=(0,t.f)(a[n.category]+n.amountInTripCurrency,r);return a}function s(e){return!0===e.business&&!a(e)}function d(e){return e.filter(s)}let c=e=>e.filter((e,r,t)=>t.indexOf(e)===r);function p(e,r,n){let i=e.map(e=>e.id),o=(0,t.P)(n),l=new Map(i.map(e=>[e,0])),u=(e,r)=>l.set(e,(l.get(e)??0)+r);for(let e of r){if(!e.paidBy)continue;let r=Math.round(e.amountInTripCurrency*o);if(a(e)){let t=e.splitBetween?.[0];if(!t)continue;u(e.paidBy,r),u(t,-r);continue}let t=(function(e,r){if(e.splitMode&&e.splitWeights){let t=e.splitWeights,n=Object.keys(t),a=c([...r.filter(e=>n.includes(e)),...n]).map(e=>[e,t[e]??0]).filter(([,e])=>Number.isFinite(e)&&e>0);if(a.length>0)return a}return c(e.splitBetween&&e.splitBetween.length>0?e.splitBetween:r).map(e=>[e,1])})(e,i).filter(([,e])=>Number.isFinite(e)&&e>0),n=t.reduce((e,[,r])=>e+r,0);if(n>0&&Number.isFinite(n))for(let[a,i]of(u(e.paidBy,r),t))u(a,-(r*i)/n)}var s=l;let d=[...s].map(([e,r],t)=>{let n=Math.round(1e6*r)/1e6,a=Math.floor(n);return{id:e,base:a,rest:Math.round((n-a)*1e6)/1e6,index:t}}),p=Math.round(-d.reduce((e,r)=>e+r.base,0)),f=d.filter(e=>e.rest>1e-9).sort((e,r)=>r.rest-e.rest||Number(e.base>=0)-Number(r.base>=0)||e.index-r.index);for(let e=0;p>0&&f.length>0;e=(e+1)%f.length,p--)f[e].base+=1;return new Map(d.map(e=>[e.id,e.base+0]))}e.s(["b",0,function(e,r){let t=r.map(([e,r])=>[e,Number.isFinite(r)&&r>0?r:0]),n=t.reduce((e,[,r])=>e+r,0);if(!(n>0)||!Number.isFinite(n))return null;let a=e<0?-1:1,i=Math.abs(Math.round(e)),o=t.map(([e,r],t)=>{let a=i*r/n,o=Math.floor(a);return{id:e,base:o,rest:a-o,weight:r,index:t}}),l=i-o.reduce((e,r)=>e+r.base,0),u=o.filter(e=>e.weight>0).sort((e,r)=>r.rest-e.rest||e.index-r.index);for(let e=u.length-1;l<0;e=(e-1+u.length)%u.length){let r=u[e];r.base>0&&(r.base-=1,l++)}for(let e=0;l>0;e=(e+1)%u.length,l--)u[e].base+=1;let s=new Map;for(let e of o)s.set(e.id,(s.get(e.id)??0)+(0===e.base?0:a*e.base));return s},"o",0,function(e,r,n){let a=(0,t.P)(n);return Object.fromEntries([...p(e,r,n)].map(([e,r])=>[e,(0,t.f)(r/a,n)]))},"N",0,function(e,n,a){let o=r=>(0,t.f)(r,e.currency),l=(0,r.a)(e,a),u=(0,r.Q)(e),s="before"===l.phase?0:"after"===l.phase?u:(l.dayIndex??0)+1,d=0,c=0,p=0;for(let r of i(n))r.date<e.startDate?d+=r.amountInTripCurrency:r.date<=e.endDate?c+=r.amountInTripCurrency:p+=r.amountInTripCurrency;let f=o(d+c+p),m=s>0?o(c/s):0,A=Math.max(0,u-s),h=o(f+(s>0?m*A:0)),g=e.budget.total??null,E=null!==g&&u>0?o((g-d)/u):null,L="no-budget";return null!==g&&(L=h>1.02*g?"over":h<.9*g?"under":"on-track"),{spent:f,prepaid:o(d),onTrip:o(c),budget:g,remaining:null!==g?o(g-f):null,daysTotal:u,daysElapsed:s,dailyAverage:m,budgetPace:E,projected:h,status:L}},"y",0,d,"V",0,function(e,r){let n=d(e),a=new Map;for(let e of n){let r=a.get(e.currency)??{amount:0,inTrip:0};a.set(e.currency,{amount:(0,t.f)(r.amount+e.amount,e.currency),inTrip:r.inTrip+e.amountInTripCurrency})}return{total:l(n,r),count:n.length,byPayer:function(e,r){let n={};for(let a of i(e)){let e=a.paidBy??"";n[e]=(0,t.f)((n[e]??0)+a.amountInTripCurrency,r)}return n}(n,r),byCurrency:[...a].sort(([e,r],[t,n])=>n.inTrip-r.inTrip||(e<t?-1:1)).map(([e,r])=>({currency:e,amount:r.amount}))}},"B",0,function(e,r){let t=u(r,e.currency);return n.F.map(r=>({category:r,spent:t[r],limit:e.budget.byCategory?.[r]??null}))},"t",0,function(e,r,n,a){let i=Object.values(r).filter(e=>Number.isFinite(e)),o=i.reduce((e,r)=>e+r,0),l="exact"===e?(0,t.f)(o,a):(0,t.G)(o),u="exact"===e?(0,t.f)(n-o,a):"percent"===e?(0,t.G)(100-o):0;return i.some(e=>e<0)?{ok:!1,issue:"negative",sum:l,remaining:u}:i.some(e=>e>0)?"exact"===e&&0!==u?{ok:!1,issue:"exact-mismatch",sum:l,remaining:u}:"percent"===e&&Math.abs(100-o)>.005?{ok:!1,issue:"percent-mismatch",sum:l,remaining:u}:{ok:!0,sum:l,remaining:u}:{ok:!1,issue:"no-people",sum:l,remaining:u}},"h",0,function(e,r){let t=e.budget;return r>0||void 0!==t.total||Object.keys(t.byCategory??{}).length>0||void 0!==t.settled},"c",0,function(e){let r=e.travellers.map(e=>e.id);if(!0!==e.budget.childrenNoShare)return r;let t=e.travellers.filter(e=>!0!==e.child).map(e=>e.id);return t.length?t:r},"C",0,s,"u",0,a,"l",0,function(e,r,n,a={}){let u=i(r),s=new Map;for(let e of u)e.bookingId&&s.set(e.bookingId,(s.get(e.bookingId)??0)+e.amountInTripCurrency);let d=[],c=0,p=0,f=0,m=0,A=0;for(let r of e){if(!r.price||!(r.price.amount>0))continue;let e=r.price.currency===n?1:a[r.price.currency],i=e&&e>0?o(r.price.amount,e,n):null,l=(0,t.f)(s.get(r.id)??0,n);if(d.push({bookingId:r.id,amount:r.price.amount,currency:r.price.currency,inTripCurrency:i,paid:l}),A+=l,null===i){m++;continue}c+=i,s.has(r.id)?p+=i:f+=i}let h=l(u,n);return{items:d,planned:(0,t.f)(c,n),plannedPaid:(0,t.f)(p,n),toPay:(0,t.f)(f,n),unconverted:m,spent:h,unplanned:(0,t.f)(h-A,n),forecast:(0,t.f)(h+f,n)}},"Y",0,function(e,r,t){if(!(t>0)||!Number.isFinite(t))throw RangeError(`Invalid cross rate: ${t}`);let n=e.currency===r?1:e.rate*t;return{rate:n,amountInTripCurrency:o(e.amount,n,r)}},"d",0,function(e,r,n){if(!(r>0)||!Number.isFinite(r))throw RangeError(`Invalid cross rate: ${r}`);let a={...e};return void 0!==e.total&&(a.total=(0,t.f)(e.total*r,n)),e.byCategory&&(a.byCategory=Object.fromEntries(Object.entries(e.byCategory).map(([e,a])=>[e,void 0===a?a:(0,t.f)(a*r,n)]))),e.settled&&(a.settled={...e.settled,total:(0,t.f)(e.settled.total*r,n)}),a},"O",0,function(e,r,n){let a=(0,t.P)(n),i=e=>(function(e,r,n){let a=e.filter(e=>e.cents>0).map(e=>({...e})),i=e.filter(e=>e.cents<0).map(e=>({...e,cents:-e.cents})),o=[];a.sort((e,r)=>r.cents-e.cents||(e.id<r.id?-1:1)),i.sort((e,r)=>r.cents-e.cents||(e.id<r.id?-1:1));let l=0,u=0;for(;l<i.length&&u<a.length;){let e=i[l],s=a[u],d=Math.min(e.cents,s.cents);d>0&&o.push({from:e.id,to:s.id,amount:(0,t.f)(d/r,n)}),e.cents-=d,s.cents-=d,0===e.cents&&l++,0===s.cents&&u++}return o})(e,a,n),o=[...p(e,r,n)].filter(([,e])=>0!==e).map(([e,r])=>({id:e,cents:r})),l=o.length;if(0===l)return[];if(l>16)return i(o);let u=(1<<l)-1,s=Array(u+1).fill(0);for(let e=1;e<=u;e++){let r=e&-e,t=31-Math.clz32(r);s[e]=(s[e^r]??0)+(o[t]?.cents??0)}let d=Array(u+1).fill(0),c=Array(u+1).fill(-1);for(let e=1;e<=u;e++){let r=-1,t=-1;for(let n=0;n<l;n++){if(!(e&1<<n))continue;let a=d[e^1<<n]??0;a>r&&(r=a,t=n)}d[e]=r+ +(0===s[e]),c[e]=t}let f=[],m=[],A=u;for(;A;){let e=c[A]??-1;if(e<0)break;m.push(o[e]),0===s[A^=1<<e]&&(f.push(m),m=[])}return m.length&&f.push(m),f.flatMap(i)},"K",0,function(e){return e.filter(a)},"M",0,i,"s",0,function(e){return e.splitMode&&e.splitWeights?e.splitMode:"equal"},"P",0,function(e,r){let t={};for(let r of[...e].sort((e,r)=>e.date===r.date?e.updatedAt<r.updatedAt?-1:1:e.date<r.date?-1:1))r.rate>0&&Number.isFinite(r.rate)&&(t[r.currency]=r.rate);return t[r]=1,t},"e",0,o,"W",0,l,"v",0,u])},41758,e=>{"use strict";var r=e.i(12268),t=e.i(99506),n=e.i(32751);let a=(e,r)=>`booking:${e}:${r}`,i={activity:120,restaurant:90,other:60};function o(e,r){let n=(0,t.e)(e)??r;return n&&(0,t.t)(n)?(0,t.J)(n):null}function l(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null}function u(e,r){let t=l(e.location);if(t)return{point:t,...e.location?.name?{name:e.location.name}:{}};let n=e.placeId?r.find(r=>r.id===e.placeId):void 0;return n?{point:{lat:n.lat,lng:n.lng},name:e.location?.name??n.name}:{point:null,...e.location?.name?{name:e.location.name}:{}}}let s=e=>(e??"").trim().toLowerCase();e.s(["t",0,function(e,d,c=[],p=[],f="UTC"){let m=p.filter(e=>e.date===d),A=new Set(m.filter(e=>"place"!==e.kind).map(e=>s(e.title)).filter(Boolean)),h=new Set(m.map(e=>e.placeId).filter(e=>!!e)),g=[];for(let p of(0,r.o)(e,f)){if("stay"!==p.type&&A.has(s(p.title)))continue;let e=(0,t.L)(p.start),f=p.end?(0,t.L)(p.end):e,m={booking:p};if("stay"===p.type){let r=u(p,c),t={point:r.point,blocking:!1,moves:!1,...r.name?{placeName:r.name}:{}};if(e===d){let e=o(p.start,"15:00");null!==e&&g.push({...m,...t,id:a(p.id,"checkin"),kind:"checkin",start:e,end:e})}if(p.end&&f===d&&f!==e){let e=o(p.end,"11:00");null!==e&&g.push({...m,...t,id:a(p.id,"checkout"),kind:"checkout",start:e,end:e})}continue}if(p.placeId&&h.has(p.placeId))continue;let E={...p.from?.name?{fromName:p.from.name}:{},...p.to?.name?{toName:p.to.name}:{}};if("car"===p.type){let r=l(p.from)??l(p.location),t=l(p.to)??l(p.location)??r;if(e===d){let e=o(p.start,null);null!==e&&g.push({...m,...E,id:a(p.id,"pickup"),kind:"pickup",start:e,end:e,point:r,blocking:!0,moves:!1,...p.from?.name??p.location?.name?{placeName:p.from?.name??p.location?.name}:{}})}if(p.end&&f===d){let e=o(p.end,null);null!==e&&g.push({...m,...E,id:a(p.id,"dropoff"),kind:"dropoff",start:e,end:e,point:t,blocking:!0,moves:!1,...p.to?.name??p.location?.name?{placeName:p.to?.name??p.location?.name}:{}})}continue}if(n.W.includes(p.type)){let t=(0,r.b)(p,p.from),n=(0,r.b)(p,p.to),i=o(p.start,null),l=p.end?o(p.end,null):null,u=(0,r.j)(p)?{estimated:!0}:{},s=e=>({...m,...E,...u,id:a(p.id,"departure"),kind:"departure",start:e,end:e,point:t,after:null,blocking:!0,moves:!0}),c=e=>({...m,...E,...u,id:a(p.id,"arrival"),kind:"arrival",start:e,end:e,point:null,after:n,blocking:!0,moves:!0});if(e===d&&f===d){if(null===i)continue;null===l||l>=i?g.push({...m,...E,...u,id:a(p.id,"transport"),kind:"transport",start:i,end:l??i,point:t,after:p.end?n:t,blocking:!0,moves:!!p.end}):g.push(s(i),c(l))}else e===d?null!==i&&g.push(s(i)):f===d&&null!==l&&g.push(c(l));continue}if(e!==d)continue;let L=o(p.start,null);if(null===L)continue;let S=p.end&&f===d?o(p.end,null):null,k=u(p,c),b=null!==S&&S>L?S:L+(i[p.type]??60);g.push({...m,id:a(p.id,"booking"),kind:"booking",start:L,end:b,point:k.point,blocking:!0,moves:!1,...k.name?{placeName:k.name}:{}})}let E={arrival:0,checkout:1,dropoff:2,transport:3,departure:3,pickup:4,booking:5,checkin:6},L=new Map(g.map(e=>{let n,a,i;return[e,(n="arrival"===e.kind||"checkout"===e.kind||"dropoff"===e.kind,a=(0,r.$)(e.booking,f),i=`${d}T${(0,t.z)(e.start)}`,(0,r.A)(i,n?a.end:a.start)??(0,r.A)(i,"UTC")??0)]}));return g.sort((e,r)=>L.get(e)-L.get(r)||e.start-r.start||E[e.kind]-E[r.kind]||(e.id<r.id?-1:+(e.id>r.id)))},"r",0,function(e,t){let n=(0,r.$)(e.booking,t);return"arrival"===e.kind||"checkout"===e.kind||"dropoff"===e.kind?{start:n.end,end:n.end}:"transport"===e.kind?n:{start:n.start,end:n.start}},"m",0,e=>e.startsWith("booking:")])},49913,e=>{"use strict";let r=`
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
`,t={WAW:"Warschau (Chopin)",WMI:"Warschau-Modlin",KRK:"Krakau",GDN:"Danzig",WRO:"Breslau",POZ:"Posen",SZZ:"Stettin",LIS:"Lissabon",PDL:"Ponta Delgada (Azoren)",AGP:"Málaga",SVQ:"Sevilla",TFS:"Teneriffa Süd",TFN:"Teneriffa Nord",BIA:"Bastia (Korsika)",AJA:"Ajaccio (Korsika)",NCE:"Nizza",FCO:"Rom (Fiumicino)",CIA:"Rom (Ciampino)",MXP:"Mailand (Malpensa)",LIN:"Mailand (Linate)",VCE:"Venedig",NAP:"Neapel",FLR:"Florenz",MUC:"München",DUS:"Düsseldorf",CGN:"Köln/Bonn",NUE:"Nürnberg",HAJ:"Hannover",BRU:"Brüssel",CRL:"Brüssel (Charleroi)",LUX:"Luxemburg",ZRH:"Zürich",GVA:"Genf",VIE:"Wien",CPH:"Kopenhagen",GOT:"Göteborg",TOS:"Tromsø",KEF:"Reykjavík (Keflavík)",PRG:"Prag",KSC:"Košice",BEG:"Belgrad",OTP:"Bukarest",KIV:"Chișinău",ATH:"Athen",HER:"Heraklion (Kreta)",CHQ:"Chania (Kreta)",RHO:"Rhodos",CFU:"Korfu",SAW:"Istanbul (Sabiha Gökçen)",TBS:"Tiflis",EVN:"Eriwan",CAI:"Kairo",RAK:"Marrakesch",SSH:"Scharm El-Scheich",ZNZ:"Sansibar",CPT:"Kapstadt",MEX:"Mexiko-Stadt",CUN:"Cancún",HAV:"Havanna",BOG:"Bogotá",GRU:"São Paulo",SGN:"Ho-Chi-Minh-Stadt",SIN:"Singapur",PEK:"Peking",MLE:"Malé (Malediven)"},n=new Map(`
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
`.trim().split(/[;\n]/).map(e=>{let[r="",t="",n=""]=e.trim().split(" ");return[r,[Number(t),Number(n)]]})),a=new Map(r.trim().split("\n").map(e=>{let[r="",a="",i="",o=""]=e.split("|"),[l=0/0,u=0/0]=n.get(r)??[];return[r,{code:r,city:{pl:a,en:i||a,de:t[r]??(i||a)},timeZone:o,lat:l,lng:u}]}));function i(e){return e?a.get(e.toUpperCase()):void 0}let o=/\(([A-Z]{3})\)\s*$|^([A-Z]{3})$/;e.s(["p",0,{FR:"Ryanair",RK:"Ryanair UK",W6:"Wizz Air",W4:"Wizz Air Malta",W9:"Wizz Air UK",LO:"LOT Polish Airlines",U2:"easyJet",EC:"easyJet Europe",DS:"easyJet Switzerland",LH:"Lufthansa",EW:"Eurowings",VY:"Vueling",KL:"KLM",AF:"Air France",BA:"British Airways",IB:"Iberia",TP:"TAP Air Portugal",LX:"SWISS",OS:"Austrian Airlines",SN:"Brussels Airlines",SK:"SAS",DY:"Norwegian",D8:"Norwegian",AY:"Finnair",A3:"Aegean Airlines",TK:"Turkish Airlines",PC:"Pegasus",EK:"Emirates",QR:"Qatar Airways",EY:"Etihad",LS:"Jet2",BY:"TUI Airways",X3:"TUIfly",HV:"Transavia",TO:"Transavia France",V7:"Volotea",AZ:"ITA Airways",UX:"Air Europa",NT:"Binter Canarias",BT:"airBaltic",OK:"Czech Airlines",QS:"Smartwings",RO:"TAROM",FB:"Bulgaria Air",JU:"Air Serbia",OU:"Croatia Airlines",E4:"Enter Air",XQ:"SunExpress",LG:"Luxair",EI:"Aer Lingus",FI:"Icelandair",DL:"Delta",UA:"United",AA:"American Airlines",AC:"Air Canada"},"N",0,function(e){let r=e.trim().toLowerCase();if(r)for(let e of a.values())for(let t of Object.values(e.city)){let n=t.toLowerCase();if(n===r||n.startsWith(`${r} (`))return e}},"h",0,i,"U",0,function(e){let r=o.exec(e?.trim()??"");return i(r?.[1]??r?.[2])},"O",0,function(e,r,t){let n=i(e),a=(n?.city[r]??t)?.replace(/\s*\([^)]*\)\s*$/,"");return a?`${a} (${e.toUpperCase()})`:e.toUpperCase()}])}]);