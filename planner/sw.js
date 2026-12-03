/*
 * Bruma Planner service worker.
 *
 * Build-time values (`BUILD`, `PRECACHE`) are injected into out/sw.js by
 * scripts/build-sw-manifest.mjs after `next build`. The copy in public/ keeps the
 * placeholders and is only registered in production builds.
 *
 * Strategies:
 * - navigations: network first, fallback to the route HTML precached for THIS build
 *   (/, /trip/, /share/…). Network responses are never written to the cache: HTML from a newer
 *   deploy would point at chunks this build's cache does not have.
 * - app assets (_next/static, icons, fonts, manifest): cache first (precached per build)
 * - RSC payloads and other same-origin GETs: network first, cache fallback; precached entries
 *   are never overwritten at runtime
 * - photos (local and Wikimedia, loaded with crossOrigin): cache first at runtime, capped
 * - Wikipedia/Wikidata/Commons API: stale-while-revalidate, capped
 * - Open-Meteo and Frankfurter: network only — forecasts and rates must not be served stale;
 *   the app keeps its own `kv` cache with an offline fallback and labels its source
 * - OpenFreeMap tiles/styles/fonts: only what was viewed, cache first, capped (no prefetching)
 * - Photon and OSRM: network only (not intercepted; the app handles their failures)
 * - receipt OCR (Tesseract): the worker script (`ocr/`, same origin, not precached) and, from jsDelivr,
 *   the WASM engine (`tesseract.js-core@<version>`) and language models (`@tesseract.js-data/<lang>`):
 *   cache first in `bruma-ocr-v2` after the first scan, so later scans work offline. URLs are versioned
 *   (engine) or never change content (models), so entries are not revalidated. jsDelivr files are fetched
 *   in CORS mode even when the worker asks with `importScripts` (no-cors): an opaque response hides its
 *   status, and a 503 or a captive-portal page cached as the engine would break every later scan. Only
 *   200 responses are stored; the page evicts the engine and model after a load error (`evictOcrAssets`).
 *   (v1 held opaque responses — deleted on activate.)
 * Runtime caches are trimmed on activate and, probabilistically, after writes.
 */

const BUILD = "42c06942245a";
const PRECACHE = ["404.html","404/","__next.__PAGE__.txt","__next._full.txt","__next._tree.txt","_next/static/chunks/0-5d_jht71-e8.css","_next/static/chunks/0-ydk3jbsj_2a.js","_next/static/chunks/00ku9o3ge04wf.js","_next/static/chunks/00oe-ie43wxy_.js","_next/static/chunks/01dfbmf-mmdh8.js","_next/static/chunks/01wx3w0737552.js","_next/static/chunks/0235suvn0c5o4.js","_next/static/chunks/03575brlxxjxp.js","_next/static/chunks/038tw5rzemny1.js","_next/static/chunks/03eomh181e6fi.js","_next/static/chunks/03i9_yyhroxpk.js","_next/static/chunks/03kd1142b0f3f.js","_next/static/chunks/041ksm6tn2zv2.js","_next/static/chunks/04_r7d8zj7f3z.js","_next/static/chunks/04e5b083861hk.js","_next/static/chunks/04ontb1oge40e.css","_next/static/chunks/04v290b2432-b.js","_next/static/chunks/056e5dfx2b--l.js","_next/static/chunks/05p2kucogdcwo.js","_next/static/chunks/05py3ffr6inlp.js","_next/static/chunks/06chbfknjxdib.js","_next/static/chunks/06v65w70f7vkz.css","_next/static/chunks/073s34xqt0cj2.css","_next/static/chunks/07cvc38gk2hmc.js","_next/static/chunks/07f54-8pzund9.js","_next/static/chunks/07ppvypjq8xj2.js","_next/static/chunks/07uuvj4bdn2sh.js","_next/static/chunks/07z20demhzgq2.js","_next/static/chunks/086ubphfki0m4.css","_next/static/chunks/08h_dm0snla8u.css","_next/static/chunks/08s7i9oral1_j.js","_next/static/chunks/090p04-pmjgxa.js","_next/static/chunks/094-6efb8e528.js","_next/static/chunks/0_23x0tgck3yl.js","_next/static/chunks/0_9bdht7h32rj.js","_next/static/chunks/0_ye778ls_x_h.js","_next/static/chunks/0a8bixwjsm_u-.css","_next/static/chunks/0aa0oa3zw_4hd.js","_next/static/chunks/0aml4hnd-zuyf.js","_next/static/chunks/0azyw34ddbiqg.js","_next/static/chunks/0bfo1m63f7xpj.js","_next/static/chunks/0bzagunbqjdf0.js","_next/static/chunks/0cbere7nb3man.js","_next/static/chunks/0cz1d0mv5g_q7.js","_next/static/chunks/0d2b7migh2r6l.js","_next/static/chunks/0erhzc1g0m4jx.js","_next/static/chunks/0fm2ua-km0vva.js","_next/static/chunks/0fomkaqjok0iz.css","_next/static/chunks/0fq3qf6wzg76w.js","_next/static/chunks/0fsfok7acbf2o.js","_next/static/chunks/0hji3e8wcpmdd.js","_next/static/chunks/0hnfn8u5jzon8.js","_next/static/chunks/0hyahzs37eus6.js","_next/static/chunks/0i2qm_80k669m.js","_next/static/chunks/0izzh3bg_32no.js","_next/static/chunks/0k3mq1sg2dr5e.js","_next/static/chunks/0k8qfcspx69r9.js","_next/static/chunks/0kw70hr_1uhk4.js","_next/static/chunks/0m-wg_wpq6o1d.js","_next/static/chunks/0n1xcow7d4a0s.js","_next/static/chunks/0nm51r3j2xoij.js","_next/static/chunks/0ox1mmytkjtbg.css","_next/static/chunks/0pjdfa--eihuz.js","_next/static/chunks/0pxfegj723glo.js","_next/static/chunks/0qcod6eiz08mn.js","_next/static/chunks/0rdw8y3sq-s-l.css","_next/static/chunks/0rm_56fukrapp.js","_next/static/chunks/0rriy92kecvb2.js","_next/static/chunks/0szm7_rfb4hs4.js","_next/static/chunks/0t1l5t0k8626b.js","_next/static/chunks/0t5l9vcp6oz8l.js","_next/static/chunks/0toy5s9szl200.js","_next/static/chunks/0troje-soqz21.js","_next/static/chunks/0tzpa6cg_qjg6.js","_next/static/chunks/0u1bx6zsyue4i.js","_next/static/chunks/0v24-sglx9-jp.js","_next/static/chunks/0vi-hunyulrgp.js","_next/static/chunks/0vy2v02ti2j85.js","_next/static/chunks/0wyt6bum1sta2.js","_next/static/chunks/0x-i3j2ctrdww.js","_next/static/chunks/0x4b2r9rajkxy.js","_next/static/chunks/0xk1as2k6_bah.js","_next/static/chunks/0xvn70ax0tb2f.js","_next/static/chunks/0y8j7gdhjd--h.js","_next/static/chunks/0yagpzl7sk0a1.js","_next/static/chunks/0z1up3554i-n2.js","_next/static/chunks/0z6kvsleubaq6.js","_next/static/chunks/0zswjwn-s1res.js","_next/static/chunks/0zy7fiq4z3wef.js","_next/static/chunks/1-r2ok2wrtca9.js","_next/static/chunks/101_rgkhnibm6.js","_next/static/chunks/10ly3hwx4jso9.js","_next/static/chunks/117ycnw38ffrh.js","_next/static/chunks/118trg026-d22.js","_next/static/chunks/11ll23g5nx409.js","_next/static/chunks/1229ls0q_zvqm.js","_next/static/chunks/13-6ayg6rke6n.js","_next/static/chunks/1493n53l8uriv.js","_next/static/chunks/14b3n2d6_cc8n.js","_next/static/chunks/14q-1xjfrf69k.js","_next/static/chunks/1525k-smrfsf7.css","_next/static/chunks/1591t_mf5ok6z.css","_next/static/chunks/1601xqljvq617.js","_next/static/chunks/16951xoqeuaqh.js","_next/static/chunks/16hqbpf_mi6py.js","_next/static/chunks/16j_3et-94q_1.js","_next/static/chunks/17jsg6y3wcvft.js","_next/static/chunks/17omn6lfc7f60.js","_next/static/chunks/184rab6n7gqgc.js","_next/static/chunks/18_cycka2omed.js","_next/static/chunks/18h_qwly6eghk.js","_next/static/chunks/19310jq_058-i.js","_next/static/chunks/19w8hwqgs20t0.js","_next/static/chunks/19zir555ew9zs.js","_next/static/chunks/1_3qsbf5zkrn_.js","_next/static/chunks/1__u7iq4eaft1.js","_next/static/chunks/1ambi5it-_1q6.js","_next/static/chunks/1bkk_xuw4xw52.css","_next/static/chunks/1cakgxo5718sv.js","_next/static/chunks/1cgyn9l_nh2sl.js","_next/static/chunks/1cnw_gub5f90l.css","_next/static/chunks/1cwq5pvl5tth5.js","_next/static/chunks/1d-komt2c-oof.js","_next/static/chunks/1d4hwn345cwa4.js","_next/static/chunks/1d4mz73zesiu9.js","_next/static/chunks/1eisgujxrgl_6.js","_next/static/chunks/1f3_f0987yrgf.js","_next/static/chunks/1f5ig9k8wozbi.js","_next/static/chunks/1fd7l81y8frc_.js","_next/static/chunks/1g24qz_m8pmkw.js","_next/static/chunks/1gnvvxoyxucnq.js","_next/static/chunks/1h4_n8_2wp1k_.js","_next/static/chunks/1hm81wi3851f2.js","_next/static/chunks/1hpaiixa4n8dt.js","_next/static/chunks/1i52ru1skwdck.js","_next/static/chunks/1i88io94pzkhs.js","_next/static/chunks/1idupourw45on.js","_next/static/chunks/1ilpx_ryh1g0i.js","_next/static/chunks/1ivbe86g8psqk.js","_next/static/chunks/1ix1j30c-rk4_.js","_next/static/chunks/1jj-r-q1c2n-0.js","_next/static/chunks/1jmqb0iur6k0n.js","_next/static/chunks/1jnnnrn2duigl.js","_next/static/chunks/1jzahlnnlvm79.css","_next/static/chunks/1k4m14n15k3o9.js","_next/static/chunks/1k69cxzsla1o5.js","_next/static/chunks/1kcvzy-enbo08.js","_next/static/chunks/1krb5544-qmdp.js","_next/static/chunks/1ku7o9q40ggbq.js","_next/static/chunks/1m4c3ns61cbvn.js","_next/static/chunks/1mbkv_zuy33so.js","_next/static/chunks/1ms3kf1usdad8.css","_next/static/chunks/1n9ibn2ze58rn.js","_next/static/chunks/1nch7r61-akj_.js","_next/static/chunks/1ncme94dmvk91.js","_next/static/chunks/1oemvqt072fa5.js","_next/static/chunks/1oenx79pg37ut.js","_next/static/chunks/1pqijpxt9qjrg.js","_next/static/chunks/1qp4cf4vs11y_.js","_next/static/chunks/1r8wwynz0wu4h.js","_next/static/chunks/1rc-e2__0_-z3.js","_next/static/chunks/1rgfrckdigxcl.js","_next/static/chunks/1sic7lmm6y8td.js","_next/static/chunks/1som718rftrmk.css","_next/static/chunks/1sqo76b5rt561.js","_next/static/chunks/1ssczznldbm2z.js","_next/static/chunks/1t0es3orbz42l.js","_next/static/chunks/1t62o24kbqwwo.js","_next/static/chunks/1ttjx9pi3biy1.js","_next/static/chunks/1v8rdhah09i6i.js","_next/static/chunks/1vrv_zzl4xuy2.js","_next/static/chunks/1vx0zfrne1vxr.js","_next/static/chunks/1w4r-q4hlit03.js","_next/static/chunks/1wliwdb4eum28.js","_next/static/chunks/1wvlz4-7bghpp.js","_next/static/chunks/1x00a5jrp4ffl.js","_next/static/chunks/1x6fjh4l_-009.js","_next/static/chunks/1xp_bjwuob0mq.js","_next/static/chunks/1xshpg8ycs72v.js","_next/static/chunks/1xsqmpnt4mdug.js","_next/static/chunks/1yanvutp5ffyu.js","_next/static/chunks/1yfomgb-i9k7d.css","_next/static/chunks/1zd5phe7gf3i7.js","_next/static/chunks/21086k7_5e0_z.js","_next/static/chunks/2195b0kgbm4_b.css","_next/static/chunks/21ogkh2n4r-qq.css","_next/static/chunks/21qeaywr94sak.js","_next/static/chunks/21ql2b39e7f3w.css","_next/static/chunks/220s2ykr97jnp.js","_next/static/chunks/235bn0i0u08s2.js","_next/static/chunks/23n_3_40lzpvz.js","_next/static/chunks/23rnj4-xl28hc.js","_next/static/chunks/23zofz26l-9xo.js","_next/static/chunks/24yqsso6dpic9.js","_next/static/chunks/25-nog7sumdz0.js","_next/static/chunks/25in01zl2_ud2.js","_next/static/chunks/25mvzier-el8w.js","_next/static/chunks/26njf7uxff_4p.css","_next/static/chunks/28-6-znv_g0ri.css","_next/static/chunks/28949_snodv70.css","_next/static/chunks/28pw8wb500xij.js","_next/static/chunks/292phhyxmebs2.js","_next/static/chunks/2_pja313l5hzs.js","_next/static/chunks/2_qm5bcu47584.js","_next/static/chunks/2b95ixb82tcrp.js","_next/static/chunks/2bqdpd30ig7qp.js","_next/static/chunks/2cgmbo09l2sd9.css","_next/static/chunks/2chrjzdgaij5t.js","_next/static/chunks/2cicd9nqopv_c.js","_next/static/chunks/2cpjmvpcnl1v7.js","_next/static/chunks/2d98xn9fk6bm2.js","_next/static/chunks/2dg5pb_c_gtyo.js","_next/static/chunks/2dgm2e2btwq60.js","_next/static/chunks/2etw_hu26bsb9.js","_next/static/chunks/2fditlyg2wak4.css","_next/static/chunks/2fzaf4kv98mze.js","_next/static/chunks/2icu6ijzj4s8c.css","_next/static/chunks/2ig4myhiyomjn.js","_next/static/chunks/2iom76qxqdtvg.js","_next/static/chunks/2iwhvo59-h0ry.js","_next/static/chunks/2j732vkg3n_21.js","_next/static/chunks/2js2znywq_px3.js","_next/static/chunks/2k16-il-gkurz.js","_next/static/chunks/2k1u_uxyvot-l.js","_next/static/chunks/2k9wvz16-qxvv.js","_next/static/chunks/2ka7mbus7tdq3.css","_next/static/chunks/2kjft_e0ui58y.css","_next/static/chunks/2ldj5g8xjn39x.js","_next/static/chunks/2liobc1v616g2.js","_next/static/chunks/2metojjatohuq.js","_next/static/chunks/2mldw9vpe6wc3.js","_next/static/chunks/2om1e9j-_ntm4.js","_next/static/chunks/2ov9b5oswm47_.css","_next/static/chunks/2owd6uq07c_dz.css","_next/static/chunks/2popf8wxzwqcy.js","_next/static/chunks/2pridaia_ibut.js","_next/static/chunks/2psbvqgs90y52.js","_next/static/chunks/2pyh45t-0c_zb.js","_next/static/chunks/2rc52qey9q1d5.js","_next/static/chunks/2rjom-0chwk1d.js","_next/static/chunks/2rotosqs0wg66.js","_next/static/chunks/2rv5jvl35qh22.js","_next/static/chunks/2sfxagbbj56h5.js","_next/static/chunks/2t-qq5dr6ntyt.js","_next/static/chunks/2t_ixu6uhsvr7.js","_next/static/chunks/2td65k5bdrmr-.js","_next/static/chunks/2txrlgpgmejbj.js","_next/static/chunks/2uby96sb_zcc4.js","_next/static/chunks/2w3gmrd71js3j.js","_next/static/chunks/2w64p5hypx6gt.js","_next/static/chunks/2wj344dbu5wph.js","_next/static/chunks/2y89bu9ucc4fi.css","_next/static/chunks/2yqsgr03tj__l.css","_next/static/chunks/2zg2g0dajysf4.js","_next/static/chunks/2zhfzfiyv4_7d.css","_next/static/chunks/3-0y44oppm95f.js","_next/static/chunks/3-ax8ftu_tlun.js","_next/static/chunks/30lahex3s76re.js","_next/static/chunks/3179r62_b8cu_.js","_next/static/chunks/31_h8b-vgf6oz.css","_next/static/chunks/31dqk5v75-tf-.js","_next/static/chunks/31dx9-v4pixdo.js","_next/static/chunks/322uwv1iaceyo.js","_next/static/chunks/32yx4dpzy8uqc.js","_next/static/chunks/340yiw094tihd.js","_next/static/chunks/3410iptw0p2mv.js","_next/static/chunks/34oif8e9a0uyk.js","_next/static/chunks/35gwc_pbyyack.css","_next/static/chunks/360brdiy2vjox.js","_next/static/chunks/36p54c9i4wh3h.css","_next/static/chunks/37860c76n2kw0.js","_next/static/chunks/37p1wf860wrb6.js","_next/static/chunks/38df6mlvtrq-m.js","_next/static/chunks/394jejyg4h7oj.js","_next/static/chunks/39_j1bdzreq0m.js","_next/static/chunks/39g3ozs5j49ue.js","_next/static/chunks/3_4b6nm51yxra.js","_next/static/chunks/3a-ijm9l8964j.js","_next/static/chunks/3b_acgi1pyf3f.js","_next/static/chunks/3biqn9oyc7d5b.js","_next/static/chunks/3bvccd-ehtv1b.js","_next/static/chunks/3c37dpzmky-nz.js","_next/static/chunks/3co8jpdbhlz2n.js","_next/static/chunks/3cytn0vjyeags.js","_next/static/chunks/3dugh5x16j-zw.js","_next/static/chunks/3ed3ohdb7-_f5.js","_next/static/chunks/3ek__ubzg27xi.js","_next/static/chunks/3eo4g19m5r8q2.js","_next/static/chunks/3eu9ue2gwpe8-.js","_next/static/chunks/3f7xfva9y3nxj.js","_next/static/chunks/3fte5a-yohumm.js","_next/static/chunks/3h4k-t3tuu1tu.css","_next/static/chunks/3hsm89qs5vv7v.js","_next/static/chunks/3i9-x5hk_o0ft.js","_next/static/chunks/3ihdssxr_iw39.js","_next/static/chunks/3j940uqod_sp-.js","_next/static/chunks/3jubvyrnfjcnp.js","_next/static/chunks/3jx3uprzpi9id.js","_next/static/chunks/3ke0zdyp4ts6l.js","_next/static/chunks/3lkbfjd_czs0y.js","_next/static/chunks/3ltd99szoougt.js","_next/static/chunks/3mojt2lvmz0lu.js","_next/static/chunks/3n0hzdt9-s3qs.js","_next/static/chunks/3p1__7517ee4y.js","_next/static/chunks/3pfzrebt1ft26.js","_next/static/chunks/3pvi-vwhpb7ik.js","_next/static/chunks/3qfy96eoyh-ek.js","_next/static/chunks/3rkkbwsp03yi1.js","_next/static/chunks/3s5ne2irk37hg.js","_next/static/chunks/3vlw1ys3v-y5b.js","_next/static/chunks/3x3qtc_fjhkho.js","_next/static/chunks/3xhac22n1v2u1.js","_next/static/chunks/3y705tc4v-41-.js","_next/static/chunks/3yqzluj5m1zje.js","_next/static/chunks/3z5qvvkruydkd.js","_next/static/chunks/3z_unkjjkkn15.js","_next/static/chunks/3zucciif9ica-.js","_next/static/chunks/3zzj7ouzf8jw1.js","_next/static/chunks/40036fy2uzl-1.css","_next/static/chunks/400x4jdfb959w.css","_next/static/chunks/40i84-2gob2lw.js","_next/static/chunks/410ayu59egxok.js","_next/static/chunks/413s2ubgoibsh.js","_next/static/chunks/42olt_g_qy_07.js","_next/static/chunks/436sg4kq3ht_5.js","_next/static/chunks/44xnlcsu9l8e4.js","_next/static/chunks/turbopack-308e7-tcyrhux.js","_next/static/dinXDB9fBaTQzPSJMFVql/_buildManifest.js","_next/static/dinXDB9fBaTQzPSJMFVql/_clientMiddlewareManifest.js","_next/static/dinXDB9fBaTQzPSJMFVql/_ssgManifest.js","_next/static/media/DMSans-s.p.15u0enhwmk2k7.woff2","_next/static/media/SpaceGrotesk-s.p.0zhyqmcl79vnu.woff2","_next/static/media/SpaceGrotesk_ext.2gevz4epbk9e8.woff2","_next/static/media/apple-icon.42w5hz13l8o6a.png","_next/static/media/favicon.3hu9x0l1h6px8.ico","_next/static/media/icon.0vi7k2ndz45f6.svg","_next/static/media/maplibre-gl-worker.3mxi4ruoxp5-c.mjs","_next/static/media/maplibre-gl.00_z8_aw3rt8v.css","_not-found/__next._full.txt","_not-found/__next._not-found.__PAGE__.txt","_not-found/__next._tree.txt","_not-found/","_not-found/index.txt","apple-icon.png","design/__next._full.txt","design/__next._tree.txt","design/__next.design.__PAGE__.txt","design/","design/index.txt","favicon.ico","help/__next._full.txt","help/__next._tree.txt","help/__next.help.__PAGE__.txt","help/","help/index.txt","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","./","index.txt","manifest.webmanifest","share-target/__next._full.txt","share-target/__next._tree.txt","share-target/__next.share-target.__PAGE__.txt","share-target/","share-target/index.txt","share/__next._full.txt","share/__next._tree.txt","share/__next.share.__PAGE__.txt","share/","share/index.txt","trip/__next._full.txt","trip/__next._tree.txt","trip/__next.trip.__PAGE__.txt","trip/","trip/index.txt"];

const SCOPE = new URL(self.registration.scope);
const PREFIX = 'bruma-';
const STATIC_CACHE = `${PREFIX}static-${BUILD}`;
const RUNTIME = {
  tiles: `${PREFIX}tiles-v1`,
  // v2: v1 also held Open-Meteo/Frankfurter responses, which are network-only now.
  api: `${PREFIX}api-v2`,
  media: `${PREFIX}media-v1`,
  // v2: v1 could hold opaque (possibly failed) engine responses.
  ocr: `${PREFIX}ocr-v2`,
};
const LIMITS = { [RUNTIME.tiles]: 2000, [RUNTIME.api]: 300, [RUNTIME.media]: 200, [RUNTIME.ocr]: 40 };
const NAV_TIMEOUT_MS = 6000;
const PROBE_PARAM = '__bruma_probe';

const TRIM_PROBABILITY = 1 / 25;

const API_HOSTS = new Set(['www.wikidata.org', 'commons.wikimedia.org']);
/** Fresh data only: the app caches these itself (`kv`) and shows its own offline fallback. */
const NETWORK_ONLY_HOSTS = new Set(['api.open-meteo.com', 'archive-api.open-meteo.com', 'api.frankfurter.dev']);
const MEDIA_HOSTS = new Set(['upload.wikimedia.org']);
const TILE_HOST = 'tiles.openfreemap.org';
const OCR_HOST = 'cdn.jsdelivr.net';
const OCR_PATHS = ['/npm/tesseract.js-core@', '/npm/@tesseract.js-data/'];

const isBuilt = !BUILD.startsWith('__');
/** Absolute URLs precached for this build; runtime responses never overwrite them. */
const PRECACHED = new Set(PRECACHE.map((path) => new URL(path, SCOPE).href));

/* ───────────── lifecycle ───────────── */

self.addEventListener('install', (event) => {
  event.waitUntil(precache());
  // No automatic skipWaiting: the page shows "new version — reload" and sends SKIP_WAITING.
});

async function precache() {
  if (!isBuilt) return;
  const cache = await caches.open(STATIC_CACHE);
  const urls = PRECACHE.map((path) => new URL(path, SCOPE).href);
  const missing = [];
  for (const url of urls) if (!(await cache.match(url))) missing.push(url);
  // Small batches keep memory low; any failure aborts install, and the browser retries later.
  for (let i = 0; i < missing.length; i += 16) {
    await Promise.all(
      missing.slice(i, i + 16).map(async (url) => {
        const response = await fetch(new Request(url, { cache: 'reload', credentials: 'same-origin' }));
        if (!response.ok) throw new Error(`precache ${url}: ${response.status}`);
        await cache.put(url, response);
      }),
    );
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // This build's precache may be incomplete (deleted by another worker's activate, evicted):
      // re-verify it and fetch what is missing before taking over tabs. Failures (offline, a newer
      // deploy on the server) are not fatal — navigation falls back to the network.
      await precache().catch(() => undefined);
      // Take over open tabs (they reload on `controllerchange`), then drop every cache of older
      // builds — including caches of workers that installed but never activated.
      await self.clients.claim();
      // A newer worker is installing or waiting: its `bruma-static-*` precache must survive. Static
      // caches are left alone now; the newest worker cleans them up when it activates.
      const newer = Boolean(self.registration.installing || self.registration.waiting);
      const keep = new Set([STATIC_CACHE, ...Object.values(RUNTIME)]);
      const names = await caches.keys();
      const stale = names.filter((name) => name.startsWith(PREFIX) && !keep.has(name) && !(newer && name.startsWith(`${PREFIX}static-`)));
      await Promise.all(stale.map((name) => caches.delete(name)));
      await Promise.all(Object.values(RUNTIME).map(async (name) => trim(await caches.open(name), LIMITS[name] || 200).catch(() => undefined)));
    })(),
  );
});

self.addEventListener('message', (event) => {
  const type = event.data && event.data.type;
  // waitUntil keeps the worker alive until activation is scheduled (the page waits for
  // `controllerchange`, with a fallback after a few seconds).
  if (type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
  else if (type === 'GET_VERSION' && event.ports[0]) event.ports[0].postMessage({ build: BUILD });
  else if (type === 'GET_NET' && lastOnline !== null && event.source) event.source.postMessage({ type: 'bruma:net', online: lastOnline });
});

/* ───────────── connectivity reports to pages ───────────── */

let lastOnline = null;
function report(online) {
  if (lastOnline === online) return;
  lastOnline = online;
  self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
    for (const client of clients) client.postMessage({ type: 'bruma:net', online });
  });
}

/* ───────────── routing ───────────── */

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.searchParams.has(PROBE_PARAM)) return; // connectivity probe: always network

  if (url.origin === SCOPE.origin) {
    if (!url.pathname.startsWith(SCOPE.pathname)) return;
    const rel = url.pathname.slice(SCOPE.pathname.length);
    if (rel === 'sw.js' || rel === 'sw-manifest.json') return;
    if (request.mode === 'navigate') return event.respondWith(navigation(event, request, url));
    if (rel.startsWith('photos/')) return event.respondWith(cacheFirst(event, request, RUNTIME.media));
    if (rel.startsWith('ocr/')) return event.respondWith(cacheFirst(event, request, RUNTIME.ocr));
    if (isStaticAsset(rel)) return event.respondWith(staticAsset(event, request));
    return event.respondWith(networkFirst(event, request));
  }

  if (url.protocol !== 'https:') return;
  if (url.hostname === TILE_HOST) return event.respondWith(tiles(event, request, url));
  if (url.hostname === OCR_HOST && OCR_PATHS.some((p) => url.pathname.startsWith(p))) {
    return event.respondWith(ocrAsset(event, request));
  }
  if (NETWORK_ONLY_HOSTS.has(url.hostname)) return event.respondWith(networkOnly(request));
  if (MEDIA_HOSTS.has(url.hostname)) return event.respondWith(cacheFirst(event, request, RUNTIME.media));
  if (API_HOSTS.has(url.hostname) || url.hostname.endsWith('.wikipedia.org')) {
    return event.respondWith(staleWhileRevalidate(event, request, RUNTIME.api));
  }
  // Everything else (Photon, OSRM, …) goes straight to the network.
});

function isStaticAsset(rel) {
  return (
    rel.startsWith('_next/static/') ||
    rel.startsWith('icons/') ||
    rel === 'icon.svg' ||
    rel === 'apple-icon.png' ||
    rel === 'manifest.webmanifest' ||
    /\.(?:woff2?|ttf|otf)$/.test(rel)
  );
}

/** Cache key of a route's HTML: the directory URL with a trailing slash, no query. */
function routeKey(url) {
  const rel = url.pathname.slice(SCOPE.pathname.length).replace(/index\.html$/, '');
  const dir = rel === '' || rel.endsWith('/') || rel.includes('.') ? rel : `${rel}/`;
  return new URL(dir, SCOPE).href;
}

async function navigation(event, request, url) {
  const key = routeKey(url);
  const cache = await caches.open(STATIC_CACHE);
  // Not written to the cache: this worker's cache belongs to its build, and the network may already
  // serve a newer deploy. The new worker precaches its own HTML at install.
  const fromNetwork = fetch(request).then(
    (response) => {
      report(true);
      return response;
    },
    (error) => {
      report(false);
      throw error;
    },
  );
  const fromCache = async () => (await cache.match(key)) || (await cache.match(key, { ignoreSearch: true })) || (await cache.match(SCOPE.href));
  try {
    return await withTimeout(fromNetwork, NAV_TIMEOUT_MS);
  } catch (error) {
    // Offline, or a very slow network: serve the cached shell if we have one, otherwise keep waiting.
    const cached = await fromCache();
    if (cached) {
      event.waitUntil(fromNetwork.catch(() => undefined));
      return cached;
    }
    return fromNetwork;
  }
}

async function staticAsset(event, request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') {
    const cache = await caches.open(STATIC_CACHE);
    event.waitUntil(cache.put(request, response.clone()));
  }
  return response;
}

async function networkFirst(event, request) {
  try {
    const response = await fetch(request);
    report(true);
    const key = new URL(request.url);
    key.search = '';
    // Precached entries (RSC payloads) belong to this build; a newer deploy must not overwrite them.
    if (response.ok && response.type === 'basic' && !PRECACHED.has(key.href)) {
      const cache = await caches.open(STATIC_CACHE);
      event.waitUntil(cache.put(key.href, response.clone()));
    }
    return response;
  } catch (error) {
    report(false);
    const cache = await caches.open(STATIC_CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}

async function networkOnly(request) {
  try {
    const response = await fetch(request);
    report(true);
    return response;
  } catch (error) {
    report(false);
    throw error;
  }
}

async function cacheFirst(event, request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (cacheable(response)) event.waitUntil(putCapped(cache, cacheName, request, response.clone()));
  return response;
}

/**
 * OCR engine and language models from jsDelivr: cache first, keyed by URL. The network fetch is always
 * CORS (jsDelivr sends `Access-Control-Allow-Origin: *`), also for the worker's no-cors `importScripts`
 * (a CORS response may answer a no-cors request), so a failed response has a visible status and is never
 * cached. A non-ok response still goes back to the worker, which reports a load error.
 */
async function ocrAsset(event, request) {
  const cache = await caches.open(RUNTIME.ocr);
  const cached = await cache.match(request.url);
  if (cached) return cached;
  const response = await fetch(request.url, { mode: 'cors', credentials: 'omit' });
  if (cacheable(response)) event.waitUntil(putCapped(cache, RUNTIME.ocr, request.url, response.clone()));
  return response;
}

async function staleWhileRevalidate(event, request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      report(true);
      if (cacheable(response)) return putCapped(cache, cacheName, request, response.clone()).then(() => response);
      return response;
    })
    .catch((error) => {
      report(false);
      throw error;
    });
  if (cached) {
    event.waitUntil(network.catch(() => undefined));
    return cached;
  }
  return network;
}

/**
 * Map data: only what the user actually viewed. Style and TileJSON documents are refreshed in the
 * background (they point at the current tile set); tiles, glyphs and sprites are immutable per URL.
 * A hit is re-inserted so frequently viewed tiles survive trimming (LRU-ish).
 */
async function tiles(event, request, url) {
  const isDocument = url.pathname.startsWith('/styles/') || /^\/[a-z_]+\/?$/.test(url.pathname);
  if (isDocument) return staleWhileRevalidate(event, request, RUNTIME.tiles);
  const cache = await caches.open(RUNTIME.tiles);
  const cached = await cache.match(request);
  if (cached) {
    event.waitUntil(touch(cache, request, cached.clone()));
    return cached;
  }
  try {
    const response = await fetch(request);
    report(true);
    if (cacheable(response)) event.waitUntil(putCapped(cache, RUNTIME.tiles, request, response.clone()));
    return response;
  } catch (error) {
    report(false);
    throw error;
  }
}

function cacheable(response) {
  return response && response.status === 200 && (response.type === 'basic' || response.type === 'cors');
}

async function touch(cache, request, response) {
  try {
    await cache.delete(request);
    await cache.put(request, response);
  } catch {
    /* quota or race: ignore */
  }
}

/**
 * Put, then trim with probability TRIM_PROBABILITY (≈ every 25 writes on average). No in-memory
 * counter: the browser stops idle workers, which would reset it before it ever reached the cap.
 */
async function putCapped(cache, cacheName, request, response) {
  try {
    await cache.put(request, response);
  } catch {
    return; // quota exceeded: skip caching
  }
  if (Math.random() < TRIM_PROBABILITY) await trim(cache, LIMITS[cacheName] || 200).catch(() => undefined);
}

/** Drops the oldest entries (Cache keys keep insertion order) above `max`. */
async function trim(cache, max) {
  const keys = await cache.keys();
  const excess = keys.length - max;
  if (excess <= 0) return;
  await Promise.all(keys.slice(0, excess + Math.floor(max * 0.05)).map((key) => cache.delete(key)));
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}
