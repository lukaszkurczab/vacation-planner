(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,12268,e=>{"use strict";var a=e.i(99506),r=e.i(49913),n=e.i(25395),t=e.i(32751);function i(e){return"stay"===e.type}function o(e){return t.W.includes(e.type)}function l(e){if(!e.end)return[];let r=(0,a.L)(e.start),n=(0,a.L)(e.end),t=(0,a.F)(r,n),i=[];for(let e=0;e<t;e++)i.push((0,a.b)(r,e));return i}function u(e,r){return e.filter(i).filter(e=>e.end&&(0,a.L)(e.start)<=r&&r<(0,a.L)(e.end)).sort((e,a)=>e.start<a.start?-1:+(e.start>a.start))[0]}function s(e,a,r){let n=e[a];if(n&&void 0!==n.lat&&void 0!==n.lng)return n;if("location"===a&&e.placeId&&r){let a=r.find(a=>a.id===e.placeId);if(a)return{name:n?.name??a.name,lat:a.lat,lng:a.lng}}return n}function d(e,a,r){var n;if(!a)return null;let t="stay"===e.type&&!!e.title.trim()&&e.title.trim()!==a.name&&((n=a.name).includes(",")||n.length>40);return{name:t?e.title.trim():a.name,...t&&a.name?{address:a.name}:{},...void 0!==a.lat?{lat:a.lat}:{},...void 0!==a.lng?{lng:a.lng}:{},bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:r}}function p(e,a,r){return d(e,s(e,"location",r),a)??{name:e.title.trim(),bookingId:e.id,...e.placeId?{placeId:e.placeId}:{},source:a}}function c(e,a){let r="string"==typeof a?a:a.base;if(e.type&&!t.W.includes(e.type)){let n=e.startTimeZone&&e.endTimeZone||"string"==typeof a?void 0:a.bookingZone(e),t=e.startTimeZone??n??r;return{start:t,end:e.endTimeZone??e.startTimeZone??n??(e.end?r:t)}}let n=e.startTimeZone??r;return{start:n,end:e.endTimeZone??(e.end?r:n)}}function A(e,r,n="UTC"){let t="start"===r?e.start:e.end??e.start,i=c(e,n)[r];return f(t.length>=16?t:`${(0,a.L)(t)}T00:00`,i)}function f(e,r){try{let n=(0,a.K)(e,r).getTime();return Number.isFinite(n)?n:null}catch{return null}}let m=["flight","train","bus","ferry"],E={flight:{overheadMinutes:40,detour:1,kmh:800},train:{overheadMinutes:10,detour:1.25,kmh:90},bus:{overheadMinutes:15,detour:1.3,kmh:60},car:{overheadMinutes:10,detour:1.3,kmh:70},ferry:{overheadMinutes:20,detour:1.15,kmh:30}};function g(e,a){let r=E[e];return 5*Math.round((r.overheadMinutes+Math.max(0,a)*r.detour/r.kmh*60)/5)}function h(e,a){if(a&&void 0!==a.lat&&void 0!==a.lng)return{lat:a.lat,lng:a.lng};if("flight"!==e.type)return null;let n=(0,r.U)(a?.name);return n&&Number.isFinite(n.lat)&&Number.isFinite(n.lng)?{lat:n.lat,lng:n.lng}:null}function L(e){return m.includes(e)}function S(e){return L(e.type)&&void 0!==(0,a.e)(e.start)&&(!e.end||void 0===(0,a.e)(e.end))}let k=new WeakSet,B=new WeakMap;function b(e,t){let i=e.type;if(!L(i)||!S(e))return e;let o=B.get(e);if(o&&o.key===t)return o.value;let l=e,u=h(e,e.from),s=h(e,e.to),d=c(e,t).start,p=u&&s?f(e.start,d):null;if(u&&s&&null!==p){let o="flight"===i?(0,r.U)(e.to?.name)?.timeZone:void 0,d=e.endTimeZone??o??("string"==typeof t?t:t.base);try{let r=(0,a.c)(new Date(p+6e4*g(i,(0,n._)(u,s))),d);e.end&&(0,a.L)(e.end)!==(0,a.L)(r)||(l={...e,end:r,endTimeZone:d},k.add(l))}catch{l=e}}return B.set(e,{key:t,value:l}),l}function M(e,a){let r=!1,n=e.map(e=>{let n=b(e,a);return n!==e&&(r=!0),n});return r?n:e}function y(e,r,n,t){let i=e=>"start"===n?e.start:e.end??e.start;return e.filter(o).filter(e=>"start"===n?(0,a.L)(e.start)===r:e.end?(0,a.L)(e.end)===r:(0,a.L)(e.start)===r).sort((e,a)=>{let r=A(e,n,t),o=A(a,n,t);return null!==r&&null!==o&&r!==o?r-o:i(e)<i(a)?-1:+(i(e)>i(a))})}e.s(["W",0,{stay:"bed",flight:"plane",train:"train",bus:"bus",ferry:"ferry",car:"car",activity:"ticket",restaurant:"utensils",other:"bookings"},"R",0,E,"n",0,S,"C",0,function(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null},"i",0,A,"$",0,c,"x",0,function(e,r){let n=(0,a.y)(e).map((e,a)=>({kind:"day",date:e,dayIndex:a}));for(let e of r)n.push({kind:"booking",booking:e,date:(0,a.L)(e.start),at:e.start,edge:"start"}),i(e)&&e.end&&n.push({kind:"booking",booking:e,date:(0,a.L)(e.end),at:e.end,edge:"end"});let t=e=>{if("day"===e.kind)return`${e.date}|0`;let r=(0,a.e)(e.at)??"00:00";return`${e.date}|1|${r}|${+("end"!==e.edge)}|${e.booking.title}`};return n.sort((e,a)=>{let r=t(e),n=t(a);return r<n?-1:+(r>n)})},"Z",0,function(e,r,n,t){let i=u(r,(0,a.b)(n,-1)),o=u(r,n),l=e.timeZone??"UTC",c=M(r,l).filter(e=>"car"!==e.type),f=i?p(i,"stay",t):null;if(!f){let e=y(c,n,"end",l),r=e.filter(e=>(0,a.L)(e.start)!==n),i=r[r.length-1]??e[0];i&&(f=d(i,s(i,"to",t),"arrival"))}!f&&o&&(f=p(o,(0,a.L)(o.start)===n?"destination":"stay",t));let m=o?p(o,"stay",t):null;if(!m){let r=y(c,n,"start",l).filter(e=>f?.source!=="arrival"||f.bookingId!==e.id),i=r[r.length-1];if(i){let r=s(i,"to",t);m=n<e.endDate&&i.end&&(0,a.L)(i.end)===n&&(A(i,"end",l)??0)>=(A(i,"start",l)??0)&&r&&void 0!==r.lat&&void 0!==r.lng?d(i,r,"arrival"):d(i,s(i,"from",t),"departure")}}return m||(m=f),o?{start:f,end:m,stay:o}:{start:f,end:m}},"k",0,function(e,r){let n=[];for(let e of r)e.end&&e.end<e.start&&!(e.endTimeZone||e.startTimeZone)&&n.push({type:"invalid-range",bookingId:e.id});let t=r.filter(i).filter(e=>e.end&&e.end>e.start);for(let e=0;e<t.length;e++)for(let a=e+1;a<t.length;a++){let r=t[e],i=t[a],o=new Set(l(i)),u=l(r).filter(e=>o.has(e));u.length>0&&n.push({type:"overlapping-stays",bookingIds:[r.id,i.id],nights:u})}let o=new Set(t.flatMap(l));for(let r of(0,a.y)(e).slice(0,-1))o.has(r)||n.push({type:"missing-stay",date:r});return n},"a",0,g,"j",0,function(e){return k.has(e)},"t",0,i,"E",0,o,"A",0,f,"T",0,l,"F",0,u,"b",0,h,"o",0,M,"q",0,b])},56404,e=>{"use strict";var a=e.i(99506),r=e.i(87341),n=e.i(32751);function t(e){return"settlement"===e.kind}function i(e){return e.filter(e=>!t(e))}function o(e,a,n){return(0,r.f)(e*a,n)}function l(e,a){return(0,r.f)(i(e).reduce((e,a)=>e+a.amountInTripCurrency,0),a)}function u(e,a){let t=Object.fromEntries(n.F.map(e=>[e,0]));for(let n of i(e))t[n.category]=(0,r.f)(t[n.category]+n.amountInTripCurrency,a);return t}let s=e=>e.filter((e,a,r)=>r.indexOf(e)===a);function d(e,a,n){let i=e.map(e=>e.id),o=(0,r.P)(n),l=new Map(i.map(e=>[e,0])),u=(e,a)=>l.set(e,(l.get(e)??0)+a);for(let e of a){if(!e.paidBy)continue;let a=Math.round(e.amountInTripCurrency*o);if(t(e)){let r=e.splitBetween?.[0];if(!r)continue;u(e.paidBy,a),u(r,-a);continue}let r=(function(e,a){if(e.splitMode&&e.splitWeights){let r=e.splitWeights,n=Object.keys(r),t=s([...a.filter(e=>n.includes(e)),...n]).map(e=>[e,r[e]??0]).filter(([,e])=>Number.isFinite(e)&&e>0);if(t.length>0)return t}return s(e.splitBetween&&e.splitBetween.length>0?e.splitBetween:a).map(e=>[e,1])})(e,i).filter(([,e])=>Number.isFinite(e)&&e>0),n=r.reduce((e,[,a])=>e+a,0);if(n>0&&Number.isFinite(n))for(let[t,i]of(u(e.paidBy,a),r))u(t,-(a*i)/n)}var d=l;let p=[...d].map(([e,a],r)=>{let n=Math.round(1e6*a)/1e6,t=Math.floor(n);return{id:e,base:t,rest:Math.round((n-t)*1e6)/1e6,index:r}}),c=Math.round(-p.reduce((e,a)=>e+a.base,0)),A=p.filter(e=>e.rest>1e-9).sort((e,a)=>a.rest-e.rest||Number(e.base>=0)-Number(a.base>=0)||e.index-a.index);for(let e=0;c>0&&A.length>0;e=(e+1)%A.length,c--)A[e].base+=1;return new Map(p.map(e=>[e.id,e.base+0]))}e.s(["b",0,function(e,a){let r=a.map(([e,a])=>[e,Number.isFinite(a)&&a>0?a:0]),n=r.reduce((e,[,a])=>e+a,0);if(!(n>0)||!Number.isFinite(n))return null;let t=e<0?-1:1,i=Math.abs(Math.round(e)),o=r.map(([e,a],r)=>{let t=i*a/n,o=Math.floor(t);return{id:e,base:o,rest:t-o,weight:a,index:r}}),l=i-o.reduce((e,a)=>e+a.base,0),u=o.filter(e=>e.weight>0).sort((e,a)=>a.rest-e.rest||e.index-a.index);for(let e=u.length-1;l<0;e=(e-1+u.length)%u.length){let a=u[e];a.base>0&&(a.base-=1,l++)}for(let e=0;l>0;e=(e+1)%u.length,l--)u[e].base+=1;let s=new Map;for(let e of o)s.set(e.id,(s.get(e.id)??0)+(0===e.base?0:t*e.base));return s},"o",0,function(e,a,n){let t=(0,r.P)(n);return Object.fromEntries([...d(e,a,n)].map(([e,a])=>[e,(0,r.f)(a/t,n)]))},"N",0,function(e,n,t){let o=a=>(0,r.f)(a,e.currency),l=(0,a.a)(e,t),u=(0,a.Q)(e),s="before"===l.phase?0:"after"===l.phase?u:(l.dayIndex??0)+1,d=0,p=0,c=0;for(let a of i(n))a.date<e.startDate?d+=a.amountInTripCurrency:a.date<=e.endDate?p+=a.amountInTripCurrency:c+=a.amountInTripCurrency;let A=o(d+p+c),f=s>0?o(p/s):0,m=Math.max(0,u-s),E=o(A+(s>0?f*m:0)),g=e.budget.total??null,h=null!==g&&u>0?o((g-d)/u):null,L="no-budget";return null!==g&&(L=E>1.02*g?"over":E<.9*g?"under":"on-track"),{spent:A,prepaid:o(d),onTrip:o(p),budget:g,remaining:null!==g?o(g-A):null,daysTotal:u,daysElapsed:s,dailyAverage:f,budgetPace:h,projected:E,status:L}},"B",0,function(e,a){let r=u(a,e.currency);return n.F.map(a=>({category:a,spent:r[a],limit:e.budget.byCategory?.[a]??null}))},"t",0,function(e,a,n,t){let i=Object.values(a).filter(e=>Number.isFinite(e)),o=i.reduce((e,a)=>e+a,0),l="exact"===e?(0,r.f)(o,t):(0,r.G)(o),u="exact"===e?(0,r.f)(n-o,t):"percent"===e?(0,r.G)(100-o):0;return i.some(e=>e<0)?{ok:!1,issue:"negative",sum:l,remaining:u}:i.some(e=>e>0)?"exact"===e&&0!==u?{ok:!1,issue:"exact-mismatch",sum:l,remaining:u}:"percent"===e&&Math.abs(100-o)>.005?{ok:!1,issue:"percent-mismatch",sum:l,remaining:u}:{ok:!0,sum:l,remaining:u}:{ok:!1,issue:"no-people",sum:l,remaining:u}},"h",0,function(e,a){let r=e.budget;return a>0||void 0!==r.total||Object.keys(r.byCategory??{}).length>0||void 0!==r.settled},"u",0,t,"l",0,function(e,a,n,t={}){let u=i(a),s=new Map;for(let e of u)e.bookingId&&s.set(e.bookingId,(s.get(e.bookingId)??0)+e.amountInTripCurrency);let d=[],p=0,c=0,A=0,f=0,m=0;for(let a of e){if(!a.price||!(a.price.amount>0))continue;let e=a.price.currency===n?1:t[a.price.currency],i=e&&e>0?o(a.price.amount,e,n):null,l=(0,r.f)(s.get(a.id)??0,n);if(d.push({bookingId:a.id,amount:a.price.amount,currency:a.price.currency,inTripCurrency:i,paid:l}),m+=l,null===i){f++;continue}p+=i,s.has(a.id)?c+=i:A+=i}let E=l(u,n);return{items:d,planned:(0,r.f)(p,n),plannedPaid:(0,r.f)(c,n),toPay:(0,r.f)(A,n),unconverted:f,spent:E,unplanned:(0,r.f)(E-m,n),forecast:(0,r.f)(E+A,n)}},"Y",0,function(e,a,r){if(!(r>0)||!Number.isFinite(r))throw RangeError(`Invalid cross rate: ${r}`);let n=e.currency===a?1:e.rate*r;return{rate:n,amountInTripCurrency:o(e.amount,n,a)}},"c",0,function(e,a,n){if(!(a>0)||!Number.isFinite(a))throw RangeError(`Invalid cross rate: ${a}`);let t={...e};return void 0!==e.total&&(t.total=(0,r.f)(e.total*a,n)),e.byCategory&&(t.byCategory=Object.fromEntries(Object.entries(e.byCategory).map(([e,t])=>[e,void 0===t?t:(0,r.f)(t*a,n)]))),e.settled&&(t.settled={...e.settled,total:(0,r.f)(e.settled.total*a,n)}),t},"O",0,function(e,a,n){let t=(0,r.P)(n),i=e=>(function(e,a,n){let t=e.filter(e=>e.cents>0).map(e=>({...e})),i=e.filter(e=>e.cents<0).map(e=>({...e,cents:-e.cents})),o=[];t.sort((e,a)=>a.cents-e.cents||(e.id<a.id?-1:1)),i.sort((e,a)=>a.cents-e.cents||(e.id<a.id?-1:1));let l=0,u=0;for(;l<i.length&&u<t.length;){let e=i[l],s=t[u],d=Math.min(e.cents,s.cents);d>0&&o.push({from:e.id,to:s.id,amount:(0,r.f)(d/a,n)}),e.cents-=d,s.cents-=d,0===e.cents&&l++,0===s.cents&&u++}return o})(e,t,n),o=[...d(e,a,n)].filter(([,e])=>0!==e).map(([e,a])=>({id:e,cents:a})),l=o.length;if(0===l)return[];if(l>16)return i(o);let u=(1<<l)-1,s=Array(u+1).fill(0);for(let e=1;e<=u;e++){let a=e&-e,r=31-Math.clz32(a);s[e]=(s[e^a]??0)+(o[r]?.cents??0)}let p=Array(u+1).fill(0),c=Array(u+1).fill(-1);for(let e=1;e<=u;e++){let a=-1,r=-1;for(let n=0;n<l;n++){if(!(e&1<<n))continue;let t=p[e^1<<n]??0;t>a&&(a=t,r=n)}p[e]=a+ +(0===s[e]),c[e]=r}let A=[],f=[],m=u;for(;m;){let e=c[m]??-1;if(e<0)break;f.push(o[e]),0===s[m^=1<<e]&&(A.push(f),f=[])}return f.length&&A.push(f),A.flatMap(i)},"K",0,function(e){return e.filter(t)},"M",0,i,"s",0,function(e){return e.splitMode&&e.splitWeights?e.splitMode:"equal"},"P",0,function(e,a){let r={};for(let a of[...e].sort((e,a)=>e.date===a.date?e.updatedAt<a.updatedAt?-1:1:e.date<a.date?-1:1))a.rate>0&&Number.isFinite(a.rate)&&(r[a.currency]=a.rate);return r[a]=1,r},"d",0,o,"V",0,l,"v",0,u])},41758,e=>{"use strict";var a=e.i(12268),r=e.i(99506),n=e.i(32751);let t=(e,a)=>`booking:${e}:${a}`,i={activity:120,restaurant:90,other:60};function o(e,a){let n=(0,r.e)(e)??a;return n&&(0,r.t)(n)?(0,r.J)(n):null}function l(e){return e&&void 0!==e.lat&&void 0!==e.lng?{lat:e.lat,lng:e.lng}:null}function u(e,a){let r=l(e.location);if(r)return{point:r,...e.location?.name?{name:e.location.name}:{}};let n=e.placeId?a.find(a=>a.id===e.placeId):void 0;return n?{point:{lat:n.lat,lng:n.lng},name:e.location?.name??n.name}:{point:null,...e.location?.name?{name:e.location.name}:{}}}let s=e=>(e??"").trim().toLowerCase();e.s(["t",0,function(e,d,p=[],c=[],A="UTC"){let f=c.filter(e=>e.date===d),m=new Set(f.filter(e=>"place"!==e.kind).map(e=>s(e.title)).filter(Boolean)),E=new Set(f.map(e=>e.placeId).filter(e=>!!e)),g=[];for(let c of(0,a.o)(e,A)){if("stay"!==c.type&&m.has(s(c.title)))continue;let e=(0,r.L)(c.start),A=c.end?(0,r.L)(c.end):e,f={booking:c};if("stay"===c.type){let a=u(c,p),r={point:a.point,blocking:!1,moves:!1,...a.name?{placeName:a.name}:{}};if(e===d){let e=o(c.start,"15:00");null!==e&&g.push({...f,...r,id:t(c.id,"checkin"),kind:"checkin",start:e,end:e})}if(c.end&&A===d&&A!==e){let e=o(c.end,"11:00");null!==e&&g.push({...f,...r,id:t(c.id,"checkout"),kind:"checkout",start:e,end:e})}continue}if(c.placeId&&E.has(c.placeId))continue;let h={...c.from?.name?{fromName:c.from.name}:{},...c.to?.name?{toName:c.to.name}:{}};if("car"===c.type){let a=l(c.from)??l(c.location),r=l(c.to)??l(c.location)??a;if(e===d){let e=o(c.start,null);null!==e&&g.push({...f,...h,id:t(c.id,"pickup"),kind:"pickup",start:e,end:e,point:a,blocking:!0,moves:!1,...c.from?.name??c.location?.name?{placeName:c.from?.name??c.location?.name}:{}})}if(c.end&&A===d){let e=o(c.end,null);null!==e&&g.push({...f,...h,id:t(c.id,"dropoff"),kind:"dropoff",start:e,end:e,point:r,blocking:!0,moves:!1,...c.to?.name??c.location?.name?{placeName:c.to?.name??c.location?.name}:{}})}continue}if(n.W.includes(c.type)){let r=(0,a.b)(c,c.from),n=(0,a.b)(c,c.to),i=o(c.start,null),l=c.end?o(c.end,null):null,u=(0,a.j)(c)?{estimated:!0}:{},s=e=>({...f,...h,...u,id:t(c.id,"departure"),kind:"departure",start:e,end:e,point:r,after:null,blocking:!0,moves:!0}),p=e=>({...f,...h,...u,id:t(c.id,"arrival"),kind:"arrival",start:e,end:e,point:null,after:n,blocking:!0,moves:!0});if(e===d&&A===d){if(null===i)continue;null===l||l>=i?g.push({...f,...h,...u,id:t(c.id,"transport"),kind:"transport",start:i,end:l??i,point:r,after:c.end?n:r,blocking:!0,moves:!!c.end}):g.push(s(i),p(l))}else e===d?null!==i&&g.push(s(i)):A===d&&null!==l&&g.push(p(l));continue}if(e!==d)continue;let L=o(c.start,null);if(null===L)continue;let S=c.end&&A===d?o(c.end,null):null,k=u(c,p),B=null!==S&&S>L?S:L+(i[c.type]??60);g.push({...f,id:t(c.id,"booking"),kind:"booking",start:L,end:B,point:k.point,blocking:!0,moves:!1,...k.name?{placeName:k.name}:{}})}let h={arrival:0,checkout:1,dropoff:2,transport:3,departure:3,pickup:4,booking:5,checkin:6},L=new Map(g.map(e=>{let n,t,i;return[e,(n="arrival"===e.kind||"checkout"===e.kind||"dropoff"===e.kind,t=(0,a.$)(e.booking,A),i=`${d}T${(0,r.z)(e.start)}`,(0,a.A)(i,n?t.end:t.start)??(0,a.A)(i,"UTC")??0)]}));return g.sort((e,a)=>L.get(e)-L.get(a)||e.start-a.start||h[e.kind]-h[a.kind]||(e.id<a.id?-1:+(e.id>a.id)))},"r",0,function(e,r){let n=(0,a.$)(e.booking,r);return"arrival"===e.kind||"checkout"===e.kind||"dropoff"===e.kind?{start:n.end,end:n.end}:"transport"===e.kind?n:{start:n.start,end:n.start}},"m",0,e=>e.startsWith("booking:")])},49913,e=>{"use strict";let a=`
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
`,r={WAW:"Warschau (Chopin)",WMI:"Warschau-Modlin",KRK:"Krakau",GDN:"Danzig",WRO:"Breslau",POZ:"Posen",SZZ:"Stettin",LIS:"Lissabon",PDL:"Ponta Delgada (Azoren)",AGP:"Málaga",SVQ:"Sevilla",TFS:"Teneriffa Süd",TFN:"Teneriffa Nord",BIA:"Bastia (Korsika)",AJA:"Ajaccio (Korsika)",NCE:"Nizza",FCO:"Rom (Fiumicino)",CIA:"Rom (Ciampino)",MXP:"Mailand (Malpensa)",LIN:"Mailand (Linate)",VCE:"Venedig",NAP:"Neapel",FLR:"Florenz",MUC:"München",DUS:"Düsseldorf",CGN:"Köln/Bonn",NUE:"Nürnberg",HAJ:"Hannover",BRU:"Brüssel",CRL:"Brüssel (Charleroi)",LUX:"Luxemburg",ZRH:"Zürich",GVA:"Genf",VIE:"Wien",CPH:"Kopenhagen",GOT:"Göteborg",TOS:"Tromsø",KEF:"Reykjavík (Keflavík)",PRG:"Prag",KSC:"Košice",BEG:"Belgrad",OTP:"Bukarest",KIV:"Chișinău",ATH:"Athen",HER:"Heraklion (Kreta)",CHQ:"Chania (Kreta)",RHO:"Rhodos",CFU:"Korfu",SAW:"Istanbul (Sabiha Gökçen)",TBS:"Tiflis",EVN:"Eriwan",CAI:"Kairo",RAK:"Marrakesch",SSH:"Scharm El-Scheich",ZNZ:"Sansibar",CPT:"Kapstadt",MEX:"Mexiko-Stadt",CUN:"Cancún",HAV:"Havanna",BOG:"Bogotá",GRU:"São Paulo",SGN:"Ho-Chi-Minh-Stadt",SIN:"Singapur",PEK:"Peking",MLE:"Malé (Malediven)"},n=new Map(`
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
`.trim().split(/[;\n]/).map(e=>{let[a="",r="",n=""]=e.trim().split(" ");return[a,[Number(r),Number(n)]]})),t=new Map(a.trim().split("\n").map(e=>{let[a="",t="",i="",o=""]=e.split("|"),[l=0/0,u=0/0]=n.get(a)??[];return[a,{code:a,city:{pl:t,en:i||t,de:r[a]??(i||t)},timeZone:o,lat:l,lng:u}]}));function i(e){return e?t.get(e.toUpperCase()):void 0}let o=/\(([A-Z]{3})\)\s*$|^([A-Z]{3})$/;e.s(["p",0,{FR:"Ryanair",RK:"Ryanair UK",W6:"Wizz Air",W4:"Wizz Air Malta",W9:"Wizz Air UK",LO:"LOT Polish Airlines",U2:"easyJet",EC:"easyJet Europe",DS:"easyJet Switzerland",LH:"Lufthansa",EW:"Eurowings",VY:"Vueling",KL:"KLM",AF:"Air France",BA:"British Airways",IB:"Iberia",TP:"TAP Air Portugal",LX:"SWISS",OS:"Austrian Airlines",SN:"Brussels Airlines",SK:"SAS",DY:"Norwegian",D8:"Norwegian",AY:"Finnair",A3:"Aegean Airlines",TK:"Turkish Airlines",PC:"Pegasus",EK:"Emirates",QR:"Qatar Airways",EY:"Etihad",LS:"Jet2",BY:"TUI Airways",X3:"TUIfly",HV:"Transavia",TO:"Transavia France",V7:"Volotea",AZ:"ITA Airways",UX:"Air Europa",NT:"Binter Canarias",BT:"airBaltic",OK:"Czech Airlines",QS:"Smartwings",RO:"TAROM",FB:"Bulgaria Air",JU:"Air Serbia",OU:"Croatia Airlines",E4:"Enter Air",XQ:"SunExpress",LG:"Luxair",EI:"Aer Lingus",FI:"Icelandair",DL:"Delta",UA:"United",AA:"American Airlines",AC:"Air Canada"},"N",0,function(e){let a=e.trim().toLowerCase();if(a)for(let e of t.values())for(let r of Object.values(e.city)){let n=r.toLowerCase();if(n===a||n.startsWith(`${a} (`))return e}},"h",0,i,"U",0,function(e){let a=o.exec(e?.trim()??"");return i(a?.[1]??a?.[2])},"O",0,function(e,a,r){let n=i(e),t=(n?.city[a]??r)?.replace(/\s*\([^)]*\)\s*$/,"");return t?`${t} (${e.toUpperCase()})`:e.toUpperCase()}])},40966,e=>{"use strict";e.S([88749,"tripSetupStats,f",0,8188,"setupCandidate,n,setupSteps,H"])},88749,e=>{"use strict";var a=e.i(12268),r=e.i(56404),n=e.i(41758),t=e.i(26944);e.s(["f",0,function(e,i,o,l,u=[]){let s=(0,t.G)(e,o,i),d=s.days.filter(t.F),p=s.days.filter(e=>!(0,t.F)(e)&&(0,n.t)(u,e.date,i,o).length>0),c=(0,r.V)(l,e.currency),A=e.budget.total&&e.budget.total>0?e.budget.total:null;return{places:i.filter(e=>"stay"!==e.category).length,plannedDays:d.length,itemDays:d.length,bookingOnlyDays:p.length,missingStayNights:(0,a.k)(e,u).filter(e=>"missing-stay"===e.type).length,totalDays:s.days.length,spent:c,budget:A,budgetRatio:null===A?null:c/A}}])}]);