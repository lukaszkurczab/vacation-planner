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
 * - offline pack („Przygotuj offline”, docs/DATA.md, part 8a): `bruma-offline-v1` holds what the page pinned for a
 *   trip — map tiles seen in „Przejrzyj mapy dni” under a key WITHOUT the tile set version (`offlineKey`), the
 *   style, TileJSON, sprites and glyphs of both themes, and place thumbnails. Never trimmed here (the page removes a
 *   pack's entries, ref-counted per trip). Used when the network fails: a tile of ANY version (TileJSON points at a
 *   new weekly release ~every week), other map files and thumbnails by URL. The worker never downloads into it.
 * - Photon and OSRM: network only (not intercepted; the app handles their failures)
 * - receipt OCR (Tesseract): the worker script (`ocr/`, same origin, not precached) and, from jsDelivr,
 *   the WASM engine (`tesseract.js-core@<version>`) and language models (`@tesseract.js-data/<lang>`):
 *   cache first in `bruma-ocr-v2` after the first scan, so later scans work offline. URLs are versioned
 *   (engine) or never change content (models), so entries are not revalidated. jsDelivr files are fetched
 *   in CORS mode even when the worker asks with `importScripts` (no-cors): an opaque response hides its
 *   status, and a 503 or a captive-portal page cached as the engine would break every later scan. Only
 *   200 responses are stored; the page evicts the engine and model after a load error (`evictOcrAssets`).
 *   (v1 held opaque responses — deleted on activate.)
 * - confirmation scan PDF reader (pdf.js): `pdf/` (same origin, versioned file names, not precached) — cache first in
 *   the same `bruma-ocr-v2` after the first PDF, so later PDFs are read offline; only 200 responses are stored.
 * Runtime caches are trimmed on activate and, probabilistically, after writes.
 */

const BUILD = "cdd37e77941a";
const PRECACHE = ["404.html","404/","__next.__PAGE__.txt","__next._full.txt","__next._index.txt","__next._tree.txt","_next/static/b50MeXrZrvWz_aQ7uceZc/_buildManifest.js","_next/static/b50MeXrZrvWz_aQ7uceZc/_clientMiddlewareManifest.js","_next/static/b50MeXrZrvWz_aQ7uceZc/_ssgManifest.js","_next/static/chunks/0-2kzr3n3-o-b.js","_next/static/chunks/0-5d_jht71-e8.css","_next/static/chunks/0-j-rjhj8_k_9.js","_next/static/chunks/0-jipn8xdi0zq.js","_next/static/chunks/0-va7e_3e4l_f.js","_next/static/chunks/00-gc-2x0aa0o.js","_next/static/chunks/004tecr9n0hto.js","_next/static/chunks/006j757asuuvs.js","_next/static/chunks/00op16v83zbcq.js","_next/static/chunks/00zbb6qa95ara.js","_next/static/chunks/014xvxh7pfuao.js","_next/static/chunks/01t0sz5y7l-am.js","_next/static/chunks/025dm22xme1p-.js","_next/static/chunks/026t5n0jtuzn5.js","_next/static/chunks/02bcurub-j3t-.js","_next/static/chunks/0325e7hsyfv6i.js","_next/static/chunks/03575brlxxjxp.js","_next/static/chunks/0358uwg05zeb2.js","_next/static/chunks/03db6f8w4ngqy.js","_next/static/chunks/03gsh7-k-3xmm.js","_next/static/chunks/03ybus5mphs0c.js","_next/static/chunks/0443_5a3ccnpj.js","_next/static/chunks/04emu-d0hc3cx.js","_next/static/chunks/04ontb1oge40e.css","_next/static/chunks/04v8zhxkjiygg.js","_next/static/chunks/05py3ffr6inlp.js","_next/static/chunks/068ap4abxguh1.js","_next/static/chunks/073q82osjk6fb.js","_next/static/chunks/07ec3so6arrpi.js","_next/static/chunks/07f54-8pzund9.js","_next/static/chunks/07ppvypjq8xj2.js","_next/static/chunks/07uuvj4bdn2sh.js","_next/static/chunks/07xdicrah5rqi.js","_next/static/chunks/07z20demhzgq2.js","_next/static/chunks/095cfrr80tn-j.js","_next/static/chunks/0_9bdht7h32rj.js","_next/static/chunks/0ah4hb72jo0lz.js","_next/static/chunks/0baaxon3pl5db.js","_next/static/chunks/0bcj-c2t9yd6j.css","_next/static/chunks/0bymvz2xv0i6e.js","_next/static/chunks/0c22n2q5xnzfp.js","_next/static/chunks/0cd_47hh_eplo.js","_next/static/chunks/0coym842ybnly.js","_next/static/chunks/0cz1d0mv5g_q7.js","_next/static/chunks/0d2b7migh2r6l.js","_next/static/chunks/0dfhkegr9kddz.js","_next/static/chunks/0dstbau2si-ln.css","_next/static/chunks/0erj2z3y2zgcy.js","_next/static/chunks/0f-evdm8mp_4d.js","_next/static/chunks/0hce7yc35091p.js","_next/static/chunks/0hj-wg-f81s2w.js","_next/static/chunks/0hobrb6ckibm9.js","_next/static/chunks/0hyahzs37eus6.js","_next/static/chunks/0i7d9q9pglmvz.css","_next/static/chunks/0i955kjppzsk9.js","_next/static/chunks/0i9ixphtjt440.js","_next/static/chunks/0icl6vf1saqkp.js","_next/static/chunks/0idj8e09gvm0y.js","_next/static/chunks/0k3mq1sg2dr5e.js","_next/static/chunks/0k95pjrl75txm.js","_next/static/chunks/0kw70hr_1uhk4.js","_next/static/chunks/0le5vo97sfs_9.js","_next/static/chunks/0le6qkyv85y23.js","_next/static/chunks/0lq7n4pqvzq7g.js","_next/static/chunks/0lurszzxd5-ej.js","_next/static/chunks/0m95444m-tzt_.js","_next/static/chunks/0mnd6wmlc253k.js","_next/static/chunks/0n1xcow7d4a0s.js","_next/static/chunks/0n5uo8zbg4157.css","_next/static/chunks/0og7uzlpsoong.js","_next/static/chunks/0ox1mmytkjtbg.css","_next/static/chunks/0qcod6eiz08mn.js","_next/static/chunks/0qlg9ogx2qprb.js","_next/static/chunks/0r1qtl1gtp_q5.js","_next/static/chunks/0r3_1btvz7qwv.js","_next/static/chunks/0r6u6nsliicbm.js","_next/static/chunks/0r7mehsg560r7.js","_next/static/chunks/0rdw8y3sq-s-l.css","_next/static/chunks/0rm_56fukrapp.js","_next/static/chunks/0rriy92kecvb2.js","_next/static/chunks/0s07tynspau76.js","_next/static/chunks/0sxen2mql_02k.js","_next/static/chunks/0szm7_rfb4hs4.js","_next/static/chunks/0t1l5t0k8626b.js","_next/static/chunks/0tafizl1nfvel.css","_next/static/chunks/0trwvtu95w3tv.js","_next/static/chunks/0tzpa6cg_qjg6.js","_next/static/chunks/0u6-_0e10-cf_.js","_next/static/chunks/0usqww-o2rfa3.js","_next/static/chunks/0vb0hrrtisteg.js","_next/static/chunks/0w70evw-e2nut.js","_next/static/chunks/0wixl_ubxq_v1.js","_next/static/chunks/0wt7r8l2jbqmu.js","_next/static/chunks/0x2e6hw0pg_ha.js","_next/static/chunks/0xfjy48m4nhid.js","_next/static/chunks/0xgf3b9imsaq9.js","_next/static/chunks/0y4vumb6jxpj8.js","_next/static/chunks/0y6-him1_odcm.js","_next/static/chunks/0yc5wu91bhqoq.js","_next/static/chunks/0yj0px-s7ubnd.js","_next/static/chunks/0yjqygexaz5kg.js","_next/static/chunks/0z8m9_-hg-747.js","_next/static/chunks/0zo_5c1liwzrl.js","_next/static/chunks/0zy-3whwaho10.js","_next/static/chunks/1-h_qco1ptvpl.js","_next/static/chunks/1-o9icquqeu8j.js","_next/static/chunks/101_rgkhnibm6.js","_next/static/chunks/10ly3hwx4jso9.js","_next/static/chunks/114key5q3kilw.js","_next/static/chunks/119-3oxa1cgym.js","_next/static/chunks/11wpqvy7cy2q_.js","_next/static/chunks/1298ud6stivrb.js","_next/static/chunks/12_gnc4fygts6.js","_next/static/chunks/12vd2jv_vwmi-.js","_next/static/chunks/1364y8_2ni_jm.js","_next/static/chunks/13bzm40obsfy9.js","_next/static/chunks/14_fecld1yf6_.js","_next/static/chunks/1661dh4m7-fl4.js","_next/static/chunks/16k7_98pvap5d.js","_next/static/chunks/16rgz8g-469ez.js","_next/static/chunks/16vkfn4_25-1s.js","_next/static/chunks/184rab6n7gqgc.js","_next/static/chunks/18n3-sem-0vh8.css","_next/static/chunks/1931oj1j-iee5.js","_next/static/chunks/198cce1iascqb.js","_next/static/chunks/1_2-1ja46rg3i.js","_next/static/chunks/1_3qsbf5zkrn_.js","_next/static/chunks/1_h8mra311kdy.js","_next/static/chunks/1_m18x70mv2ws.js","_next/static/chunks/1a_lp9ybejup_.js","_next/static/chunks/1az6fjcl5vmym.js","_next/static/chunks/1b2p_dtezsj82.js","_next/static/chunks/1cb8jn04k0ftb.js","_next/static/chunks/1cgyn9l_nh2sl.js","_next/static/chunks/1dub64qh_4j2_.css","_next/static/chunks/1e63mc0jzlxvj.js","_next/static/chunks/1fbnn7e3fm8v0.css","_next/static/chunks/1fd7l81y8frc_.js","_next/static/chunks/1fhziqyklojbs.js","_next/static/chunks/1gidbuac_s3jd.js","_next/static/chunks/1gmf7if9wlddb.js","_next/static/chunks/1gufkauqf7doh.js","_next/static/chunks/1i0scm7akhye2.js","_next/static/chunks/1i3yfjjgy_nun.js","_next/static/chunks/1idupourw45on.js","_next/static/chunks/1iogr89del102.css","_next/static/chunks/1ioxrbk6aj5k-.js","_next/static/chunks/1j0nhfnv2rb9l.js","_next/static/chunks/1jf8a4qk1k2ud.js","_next/static/chunks/1jmkf835zl48o.js","_next/static/chunks/1jzahlnnlvm79.css","_next/static/chunks/1k4m14n15k3o9.js","_next/static/chunks/1kax39xbejpel.js","_next/static/chunks/1lfrmbq1xy47a.js","_next/static/chunks/1lr6x0ew7eqeg.js","_next/static/chunks/1mg2qiex00ue0.js","_next/static/chunks/1ms3kf1usdad8.css","_next/static/chunks/1noahl0ddbxit.js","_next/static/chunks/1ns24wn7hemyj.js","_next/static/chunks/1o-4bs2pglmr5.css","_next/static/chunks/1oemvqt072fa5.js","_next/static/chunks/1oenx79pg37ut.js","_next/static/chunks/1pi0cz_1871eq.js","_next/static/chunks/1pm9yzpw5-q61.js","_next/static/chunks/1pn8xw229bk01.js","_next/static/chunks/1py3di7kyjwpp.js","_next/static/chunks/1pyo1gi36uod8.css","_next/static/chunks/1som718rftrmk.css","_next/static/chunks/1sqo76b5rt561.js","_next/static/chunks/1t2vkgci2pa36.js","_next/static/chunks/1t62o24kbqwwo.js","_next/static/chunks/1t_iv4rfhblyi.js","_next/static/chunks/1tiq9krg1jnm-.js","_next/static/chunks/1tvsk9gmevlwi.js","_next/static/chunks/1u2n95rc6q-a6.js","_next/static/chunks/1u4zl8syv8qcc.css","_next/static/chunks/1ur_k0qde43t1.js","_next/static/chunks/1vwu4lcznk2bo.js","_next/static/chunks/1vx0zfrne1vxr.js","_next/static/chunks/1w114y0olc504.js","_next/static/chunks/1w378ztxtei58.js","_next/static/chunks/1wg0f9p6dt7x4.js","_next/static/chunks/1wliwdb4eum28.js","_next/static/chunks/1wy1pnt4f6ngu.js","_next/static/chunks/1x8gj-fcm5sop.js","_next/static/chunks/1xm2bqag4tkax.js","_next/static/chunks/1xrpq8y_mc9lt.js","_next/static/chunks/1xshpg8ycs72v.js","_next/static/chunks/1xsqmpnt4mdug.js","_next/static/chunks/1yc7q_tgd5vzi.js","_next/static/chunks/1zne-00vn_t2u.js","_next/static/chunks/2-2l4z6m_edo9.js","_next/static/chunks/2-k_ie2-qa5vl.js","_next/static/chunks/2-kaqpo6adxah.css","_next/static/chunks/2-kcnmkvb71rt.js","_next/static/chunks/20ct9thr4aqu-.js","_next/static/chunks/20k5rnpfa-yfs.js","_next/static/chunks/20n2-xj6dfdvg.js","_next/static/chunks/20qoqy_g_nmq-.css","_next/static/chunks/21-0ptn3dxzie.css","_next/static/chunks/21blxyrjld9i7.css","_next/static/chunks/21ogkh2n4r-qq.css","_next/static/chunks/21qeaywr94sak.js","_next/static/chunks/21rwpmjcqamqq.js","_next/static/chunks/21wu7tottx_2b.js","_next/static/chunks/22qpkln5_ovtd.js","_next/static/chunks/22xd_qb240unu.js","_next/static/chunks/237vjokxj-z81.js","_next/static/chunks/23e7u3ctjpn1x.css","_next/static/chunks/23h-fm8g-pbnx.js","_next/static/chunks/23nbdmrus1519.js","_next/static/chunks/23rnj4-xl28hc.js","_next/static/chunks/23ui9i9g06hrn.js","_next/static/chunks/23zvcdpne2sda.js","_next/static/chunks/24_yl7kd9ty56.js","_next/static/chunks/24ip_5d1mist1.js","_next/static/chunks/24p2f7lm799n_.js","_next/static/chunks/2546xbfbv_-yy.js","_next/static/chunks/25g65n46zx9y6.js","_next/static/chunks/25in01zl2_ud2.js","_next/static/chunks/25sckljmg23db.js","_next/static/chunks/27_-apzkh-0g8.js","_next/static/chunks/27j17h2kvmcq4.js","_next/static/chunks/27m2i7vjbslpz.css","_next/static/chunks/28kxqkh63o2am.js","_next/static/chunks/28pw8wb500xij.js","_next/static/chunks/29hajwau0c_s9.js","_next/static/chunks/2_51bvbvkoa8_.js","_next/static/chunks/2_eh-76bd275-.js","_next/static/chunks/2_h8vqqjdmeyh.js","_next/static/chunks/2adpl0h0vdgcx.js","_next/static/chunks/2amyjjotxlrxe.js","_next/static/chunks/2as-8lg_yj26_.js","_next/static/chunks/2aulcm-vozggv.css","_next/static/chunks/2b95ixb82tcrp.js","_next/static/chunks/2b9mdvrqzx-yg.js","_next/static/chunks/2c2gttxd3kavs.css","_next/static/chunks/2cicd9nqopv_c.js","_next/static/chunks/2d98xn9fk6bm2.js","_next/static/chunks/2dbjhdrihnr4o.js","_next/static/chunks/2dg5pb_c_gtyo.js","_next/static/chunks/2dgm2e2btwq60.js","_next/static/chunks/2djd8t4r_c0vt.js","_next/static/chunks/2epy00upiogq1.js","_next/static/chunks/2fncbw8z7xlog.js","_next/static/chunks/2fx3z8gbicbk6.js","_next/static/chunks/2g5qe83sgm0f9.js","_next/static/chunks/2gt8o7lkbapm5.js","_next/static/chunks/2gxvbc50k7r7l.js","_next/static/chunks/2hzd3juecyaax.js","_next/static/chunks/2hzr5bpbpn95o.js","_next/static/chunks/2i4fdhdxahsyx.js","_next/static/chunks/2icu6ijzj4s8c.css","_next/static/chunks/2iom76qxqdtvg.js","_next/static/chunks/2jpcawr8r472m.js","_next/static/chunks/2jv3b71-5ini8.js","_next/static/chunks/2jxyp1ay5zdqv.js","_next/static/chunks/2k16-il-gkurz.js","_next/static/chunks/2k9wvz16-qxvv.js","_next/static/chunks/2k_wg6ufpossj.js","_next/static/chunks/2l-a14u4ajh4z.js","_next/static/chunks/2l6qryy4pkwcs.js","_next/static/chunks/2metojjatohuq.js","_next/static/chunks/2nnvcz8-031u9.css","_next/static/chunks/2noga3bws4vkb.js","_next/static/chunks/2nwup03qhzs4q.js","_next/static/chunks/2p_uhb9erloix.js","_next/static/chunks/2pb_4dwbm53u7.js","_next/static/chunks/2pdz2xhmbqcih.js","_next/static/chunks/2po_6jk00mutq.js","_next/static/chunks/2pq66_0-2whcn.js","_next/static/chunks/2pyh45t-0c_zb.js","_next/static/chunks/2qc9qhsr342n1.js","_next/static/chunks/2qhymmxww9-os.css","_next/static/chunks/2qms8_ar1bo2d.js","_next/static/chunks/2r8nw__6-6-l9.css","_next/static/chunks/2r9hcbm5r5utc.js","_next/static/chunks/2rc52qey9q1d5.js","_next/static/chunks/2rm937unrqo3k.js","_next/static/chunks/2rv5jvl35qh22.js","_next/static/chunks/2s3krefxtdgx-.js","_next/static/chunks/2s61crlp0fktx.js","_next/static/chunks/2snkf_gz_b1zw.js","_next/static/chunks/2souwrvus2sbl.js","_next/static/chunks/2t20wb4yihova.js","_next/static/chunks/2t90ffajdg6_h.js","_next/static/chunks/2td65k5bdrmr-.js","_next/static/chunks/2tge9uclmsx-s.js","_next/static/chunks/2tje7pswmlij9.js","_next/static/chunks/2toj-o8xbseml.js","_next/static/chunks/2u-f2dn6zrv7o.js","_next/static/chunks/2us9zwwxbtsz6.js","_next/static/chunks/2uxe9ryml46-u.css","_next/static/chunks/2xs6z_vsnhbw8.js","_next/static/chunks/2ygq7yfboyn9q.js","_next/static/chunks/2ylylz4z600u6.js","_next/static/chunks/2yn8bba6md6fm.js","_next/static/chunks/2yqsgr03tj__l.css","_next/static/chunks/2yy46obq5tmo6.js","_next/static/chunks/2z3w2yeyu2jky.js","_next/static/chunks/2zgor5johp2ho.js","_next/static/chunks/2zu7nxtejuxro.js","_next/static/chunks/3-0y44oppm95f.js","_next/static/chunks/3-2ktdgnym7uu.js","_next/static/chunks/3-b_v9ajzc4gx.js","_next/static/chunks/3-utn6-mvtc-g.css","_next/static/chunks/3037q68kxmif8.js","_next/static/chunks/30dhty69zk-1b.js","_next/static/chunks/30h6vz0imuzx-.js","_next/static/chunks/30lahex3s76re.js","_next/static/chunks/30ptn90f7k5sc.js","_next/static/chunks/3179r62_b8cu_.js","_next/static/chunks/31_h8b-vgf6oz.css","_next/static/chunks/31dqk5v75-tf-.js","_next/static/chunks/31dx9-v4pixdo.js","_next/static/chunks/32yx4dpzy8uqc.js","_next/static/chunks/33av93h5l0xzt.js","_next/static/chunks/33wty2qp-x20y.js","_next/static/chunks/3410iptw0p2mv.js","_next/static/chunks/3414j9eyssdmy.js","_next/static/chunks/3451sc8ku1lss.js","_next/static/chunks/34oif8e9a0uyk.js","_next/static/chunks/354n2lni1n7oo.js","_next/static/chunks/36hrr_2p8bkf2.css","_next/static/chunks/36hto5g3x14k6.js","_next/static/chunks/36uh298mq7889.js","_next/static/chunks/37_e8q_f_poto.js","_next/static/chunks/38yv-evacwmp9.css","_next/static/chunks/3953vz275tgrn.js","_next/static/chunks/39_j1bdzreq0m.js","_next/static/chunks/39qjvi1d1u68f.js","_next/static/chunks/39unui_i28yoc.js","_next/static/chunks/39utbofm9mk80.js","_next/static/chunks/3_12-5o92-j48.js","_next/static/chunks/3_df2w8p-fmo6.css","_next/static/chunks/3acg5r61ep0u5.js","_next/static/chunks/3b_00fs320pys.js","_next/static/chunks/3be-_kpu1y4dj.js","_next/static/chunks/3bl25u35152wg.js","_next/static/chunks/3c-xl_vodr3_f.js","_next/static/chunks/3c8wuxi0p-7r1.js","_next/static/chunks/3cnkjflxc2y6y.js","_next/static/chunks/3co8jpdbhlz2n.js","_next/static/chunks/3cytn0vjyeags.js","_next/static/chunks/3dlev3fs7kuhz.js","_next/static/chunks/3ero51yj40c7e.css","_next/static/chunks/3ewk9-ys9wfzr.js","_next/static/chunks/3fi7y9hfyf4ed.js","_next/static/chunks/3fm83q2e_5qs5.js","_next/static/chunks/3fqsqjut86nec.js","_next/static/chunks/3g-gfaprzi_0n.js","_next/static/chunks/3g5lh4i3p91-d.js","_next/static/chunks/3h_xg_37qh3li.js","_next/static/chunks/3hfwujk_v6o03.js","_next/static/chunks/3hsm89qs5vv7v.js","_next/static/chunks/3ihdssxr_iw39.js","_next/static/chunks/3iqgzfl9sqge8.js","_next/static/chunks/3ivdjknd8ryzi.js","_next/static/chunks/3lkbfjd_czs0y.js","_next/static/chunks/3ltd99szoougt.js","_next/static/chunks/3lzpikja1x_c4.js","_next/static/chunks/3mtrszki2uo-d.js","_next/static/chunks/3n0hzdt9-s3qs.js","_next/static/chunks/3naqmue9i-2yf.js","_next/static/chunks/3oebq9_g_0ady.css","_next/static/chunks/3ok65v-2fx__-.js","_next/static/chunks/3oxml0pwv64-4.js","_next/static/chunks/3pfzrebt1ft26.js","_next/static/chunks/3px5gxm33j2om.css","_next/static/chunks/3pxw47xccxg-h.js","_next/static/chunks/3qfy96eoyh-ek.js","_next/static/chunks/3rkkbwsp03yi1.js","_next/static/chunks/3rlg61wj7-1kh.js","_next/static/chunks/3rp-ood0uld-f.js","_next/static/chunks/3s_uftl064pgv.js","_next/static/chunks/3stsym1m0fwqc.js","_next/static/chunks/3sz-ff_tmbuo5.js","_next/static/chunks/3ta5xls_r8yid.js","_next/static/chunks/3trk62z-le-bz.js","_next/static/chunks/3tzzg2-dgk4rd.js","_next/static/chunks/3u3qgiqfa6e4b.js","_next/static/chunks/3uqf5mk5xn9-3.js","_next/static/chunks/3uvj-pz2peew5.js","_next/static/chunks/3vcl44kj5lojn.js","_next/static/chunks/3vo8w8q9xqvo-.js","_next/static/chunks/3vrktbfhhmdnw.js","_next/static/chunks/3w17irkgmp4j1.js","_next/static/chunks/3whjgtgg5vsb9.js","_next/static/chunks/3wk-uruqu0621.js","_next/static/chunks/3wwop38_2ybu5.css","_next/static/chunks/3x4i3ikg3fvwz.js","_next/static/chunks/3x813v_g4613w.js","_next/static/chunks/3x94wy1i6w_d2.js","_next/static/chunks/3xdk9ryaryxpc.js","_next/static/chunks/3xhac22n1v2u1.js","_next/static/chunks/3xtmyaivljp0_.js","_next/static/chunks/3y2r_1rep63-3.js","_next/static/chunks/3y705tc4v-41-.js","_next/static/chunks/3z4h-39o55jnr.js","_next/static/chunks/3z5qvvkruydkd.js","_next/static/chunks/3zq5zswh02dxv.js","_next/static/chunks/3ztxny-zi24ee.js","_next/static/chunks/3zzh285dkfq4j.js","_next/static/chunks/3zzj7ouzf8jw1.js","_next/static/chunks/40036fy2uzl-1.css","_next/static/chunks/400hv10o-kw6z.js","_next/static/chunks/404lh92o-egln.js","_next/static/chunks/4092qa583ipm4.js","_next/static/chunks/40i84-2gob2lw.js","_next/static/chunks/40y-5fonudfb3.js","_next/static/chunks/413i6zp85he-1.css","_next/static/chunks/417h3t-9h7-g8.js","_next/static/chunks/41iy6m3volq5f.js","_next/static/chunks/41mcyr7yml52r.js","_next/static/chunks/42cfvm1eoj79k.js","_next/static/chunks/42u1l1fnn_8q6.js","_next/static/chunks/43epv666hngaa.css","_next/static/chunks/447wiqt1ej339.css","_next/static/chunks/44q0se1599csn.js","_next/static/chunks/4547s9j2c4ckp.css","_next/static/chunks/turbopack-308e7-tcyrhux.js","_next/static/media/DMSans-s.p.15u0enhwmk2k7.woff2","_next/static/media/SpaceGrotesk-s.p.0zhyqmcl79vnu.woff2","_next/static/media/SpaceGrotesk_ext.2gevz4epbk9e8.woff2","_next/static/media/apple-icon.42w5hz13l8o6a.png","_next/static/media/favicon.3hu9x0l1h6px8.ico","_next/static/media/icon.0vi7k2ndz45f6.svg","_next/static/media/maplibre-gl-worker.3mxi4ruoxp5-c.mjs","_next/static/media/maplibre-gl.00_z8_aw3rt8v.css","_not-found/__next._full.txt","_not-found/__next._index.txt","_not-found/__next._not-found.__PAGE__.txt","_not-found/__next._tree.txt","_not-found/","_not-found/index.txt","apple-icon.png","design/__next._full.txt","design/__next._index.txt","design/__next._tree.txt","design/__next.design.__PAGE__.txt","design/","design/index.txt","favicon.ico","help/__next._full.txt","help/__next._index.txt","help/__next._tree.txt","help/__next.help.__PAGE__.txt","help/","help/index.txt","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","./","index.txt","manifest.webmanifest","share-target/__next._full.txt","share-target/__next._index.txt","share-target/__next._tree.txt","share-target/__next.share-target.__PAGE__.txt","share-target/","share-target/index.txt","share/__next._full.txt","share/__next._index.txt","share/__next._tree.txt","share/__next.share.__PAGE__.txt","share/","share/index.txt","trip/__next._full.txt","trip/__next._index.txt","trip/__next._tree.txt","trip/__next.trip.__PAGE__.txt","trip/","trip/index.txt"];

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
/** Offline packs (written by the page, never trimmed by the worker); outside `RUNTIME` on purpose. */
const OFFLINE_CACHE = `${PREFIX}offline-v1`;
const LIMITS = { [RUNTIME.tiles]: 2000, [RUNTIME.api]: 300, [RUNTIME.media]: 200, [RUNTIME.ocr]: 40 };
const NAV_TIMEOUT_MS = 6000;
const PROBE_PARAM = '__bruma_probe';

const TRIM_PROBABILITY = 1 / 25;

const API_HOSTS = new Set(['www.wikidata.org', 'commons.wikimedia.org']);
/** Fresh data only: the app caches these itself (`kv`) and shows its own offline fallback. */
const NETWORK_ONLY_HOSTS = new Set(['api.open-meteo.com', 'archive-api.open-meteo.com', 'api.frankfurter.dev']);
/** Wikimedia Commons; the Wikipedia API serves thumbnails from `thumb.wikimedia.org` since December 2026. */
const MEDIA_HOSTS = new Set(['upload.wikimedia.org', 'thumb.wikimedia.org']);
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
      const keep = new Set([STATIC_CACHE, OFFLINE_CACHE, ...Object.values(RUNTIME)]);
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
    if (rel.startsWith('photos/')) return event.respondWith(mediaAsset(event, request));
    if (rel.startsWith('ocr/') || rel.startsWith('pdf/')) return event.respondWith(cacheFirst(event, request, RUNTIME.ocr));
    if (isStaticAsset(rel)) return event.respondWith(staticAsset(event, request));
    return event.respondWith(networkFirst(event, request));
  }

  if (url.protocol !== 'https:') return;
  if (url.hostname === TILE_HOST) return event.respondWith(tiles(event, request, url));
  if (url.hostname === OCR_HOST && OCR_PATHS.some((p) => url.pathname.startsWith(p))) {
    return event.respondWith(ocrAsset(event, request));
  }
  if (NETWORK_ONLY_HOSTS.has(url.hostname)) return event.respondWith(networkOnly(request));
  if (MEDIA_HOSTS.has(url.hostname)) return event.respondWith(mediaAsset(event, request));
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
 * A hit is re-inserted so frequently viewed tiles survive trimming (LRU-ish). When the network fails, the
 * offline pack answers (`pinned`): a tile by `z/x/y` of any tile set version, other files by URL.
 */
async function tiles(event, request, url) {
  try {
    return await viewedTiles(event, request, url);
  } catch (error) {
    const saved = await pinned(url.href);
    if (saved) return saved;
    throw error;
  }
}

async function viewedTiles(event, request, url) {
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

/** Photos (local and Wikimedia): the capped runtime cache, then a thumbnail pinned by an offline pack, then the network. */
async function mediaAsset(event, request) {
  const cache = await caches.open(RUNTIME.media);
  const cached = await cache.match(request);
  if (cached) return cached;
  const saved = await pinned(request.url);
  if (saved) return saved;
  return cacheFirst(event, request, RUNTIME.media);
}

/** An entry of the offline packs (`bruma-offline-v1`), or `undefined`. */
async function pinned(href) {
  try {
    if (!(await caches.has(OFFLINE_CACHE))) return undefined;
    const cache = await caches.open(OFFLINE_CACHE);
    return await cache.match(offlineKey(href), { ignoreVary: true });
  } catch {
    return undefined;
  }
}

/* offline-key:start — the same function is src/features/offline/cacheKeys.ts (offlineCacheKey); a test keeps them equal. */
/**
 * Key of a file in the offline packs. Map tiles drop the tile set version from the path
 * (`/planet/20261122_124456_pt/14/7776/6278.pbf` → `/__offline/planet/14/7776/6278.pbf`): the TileJSON points at a
 * new weekly release, and a pack prepared on Monday must still answer the map after Friday's update. Anything else:
 * the URL without its fragment.
 */
function offlineKey(href) {
  const url = new URL(href);
  if (url.hostname === 'tiles.openfreemap.org') {
    const tile = /^\/([^/]+)\/[^/]+\/(\d+)\/(\d+)\/(\d+)\.([a-z0-9]+)$/.exec(url.pathname);
    if (tile) return `https://tiles.openfreemap.org/__offline/${tile[1]}/${tile[2]}/${tile[3]}/${tile[4]}.${tile[5]}`;
  }
  url.hash = '';
  return url.href;
}
/* offline-key:end */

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
