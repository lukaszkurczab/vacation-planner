/*
 * Bruma Planner service worker.
 *
 * Build-time values (`BUILD`, `PRECACHE`) are injected into out/sw.js by
 * scripts/build-sw-manifest.mjs after `next build`. The copy in public/ keeps the
 * placeholders and is only registered in production builds.
 *
 * Precache in groups (docs/DATA.md, part 8a; docs/ROZBUDOWA.md, decision 40): install fetches `shell` (pages, their
 * first-load scripts and styles, fonts, icons) and `sections` (the trip sections' chunk groups), plus the dictionaries
 * (`l10n-<locale>`) of the device language and of every language a page asked for. `rest` (dialogs, the map engine,
 * rare features, the design guide) is cached when first used, or all at once when the page asks for it
 * („Przygotuj offline”, `PRECACHE` message). With „Data Saver” (`saveData`) install fetches the shell only. What pages
 * asked for is remembered in `bruma-meta-v1` and fetched again by the next version's install. Content-hashed files
 * (`_next/static/`) already cached by an older version are copied instead of downloaded again, and so are the files an
 * older version cached on use (`carryOver`). Files the page loaded
 * before the worker controlled it (`CACHE_LOADED`: chunks every page loads lazily) are cached from the HTTP cache.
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
 * - „Udostępnij → Bruma” (manifest `share_target`, `POST` multipart; docs/DATA.md, part 32): a POST to
 *   `share-target/` is answered here. Shared files go to `bruma-share-inbox-v1` (on this device only, under
 *   `__bruma/share-inbox/<id>/<n>`, kept at most a day) and the page is redirected to `share-target/?files=<id>`
 *   („Co to jest?”); a share with only a title, text or link is redirected to `share-target/?title=…&text=…&url=…`
 *   as before. Nothing is saved to the trips here: the page asks first. Same names: src/services/sharedFiles.ts.
 * Runtime caches are trimmed on activate and, probabilistically, after writes.
 */

const BUILD = "d08c1cfa7c5b";
/** Precache groups: `shell`, `sections`, `l10n-<locale>`, `rest` → paths relative to the scope. */
const PRECACHE = {"shell":["404.html","404/","__next.__PAGE__.txt","__next._full.txt","__next._index.txt","__next._tree.txt","_next/static/chunks/046c34ghiigce.js","_next/static/chunks/0922i-g9af-o5.js","_next/static/chunks/0be3su7j9q6gg.js","_next/static/chunks/0gga16hpgu3cq.css","_next/static/chunks/0o0z_gzw1n8kn.js","_next/static/chunks/0qcod6eiz08mn.js","_next/static/chunks/10xawdt7_qs86.js","_next/static/chunks/17l0ighkghr8p.css","_next/static/chunks/182eftpa6f_rh.css","_next/static/chunks/1_f20igkj-rpp.js","_next/static/chunks/1hqa5der99epv.css","_next/static/chunks/1ktsxjnj10vfy.js","_next/static/chunks/1mqi-mo0982cg.js","_next/static/chunks/1q_87gm8cahw9.css","_next/static/chunks/1u4zl8syv8qcc.css","_next/static/chunks/1xzly1f31nesi.js","_next/static/chunks/1z5etomoh-wgf.js","_next/static/chunks/230mvi4yh7w1i.js","_next/static/chunks/24660ali3pnz4.css","_next/static/chunks/280njy88s0niz.js","_next/static/chunks/2f8jbcpcncm1h.js","_next/static/chunks/2gvgms5ov-zno.js","_next/static/chunks/2lgsue5rm1tjq.css","_next/static/chunks/2nnvcz8-031u9.css","_next/static/chunks/2q7xuei_b3ejf.css","_next/static/chunks/2qwwu696ujd8o.js","_next/static/chunks/2rv5jvl35qh22.js","_next/static/chunks/2wtuljddjye6g.js","_next/static/chunks/334yu66zj-ojd.js","_next/static/chunks/36weejrm_q_rt.js","_next/static/chunks/39_j1bdzreq0m.js","_next/static/chunks/3_ug_2_ewml5z.css","_next/static/chunks/3fxjvgok9yrlz.js","_next/static/chunks/3h4izori5-4qn.js","_next/static/chunks/3oebq9_g_0ady.css","_next/static/chunks/3oycq5wt42mxl.css","_next/static/chunks/3y705tc4v-41-.js","_next/static/chunks/41h54nuonzxke.js","_next/static/chunks/447wiqt1ej339.css","_next/static/chunks/turbopack-308e7-tcyrhux.js","_next/static/media/DMSans-s.p.15u0enhwmk2k7.woff2","_next/static/media/SpaceGrotesk-s.p.0zhyqmcl79vnu.woff2","_next/static/media/SpaceGrotesk_ext.2gevz4epbk9e8.woff2","_not-found/__next._full.txt","_not-found/__next._index.txt","_not-found/__next._not-found.__PAGE__.txt","_not-found/__next._tree.txt","_not-found/","_not-found/index.txt","apple-icon.png","favicon.ico","help/__next._full.txt","help/__next._index.txt","help/__next._tree.txt","help/__next.help.__PAGE__.txt","help/","help/index.txt","icon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","./","index.txt","manifest.webmanifest","share-target/__next._full.txt","share-target/__next._index.txt","share-target/__next._tree.txt","share-target/__next.share-target.__PAGE__.txt","share-target/","share-target/index.txt","share/__next._full.txt","share/__next._index.txt","share/__next._tree.txt","share/__next.share.__PAGE__.txt","share/","share/index.txt","trip/__next._full.txt","trip/__next._index.txt","trip/__next._tree.txt","trip/__next.trip.__PAGE__.txt","trip/","trip/index.txt"],"sections":["_next/static/chunks/0-5d_jht71-e8.css","_next/static/chunks/048aq7z0sy43b.js","_next/static/chunks/08d4nj7y2d6n6.js","_next/static/chunks/08jgwn_ckup51.js","_next/static/chunks/09wnwhe329on8.js","_next/static/chunks/0bcj-c2t9yd6j.css","_next/static/chunks/0bdm96e-pq2gp.js","_next/static/chunks/0dstbau2si-ln.css","_next/static/chunks/0mx1_jab3y8mj.js","_next/static/chunks/0odobuvyght0x.js","_next/static/chunks/0ox1mmytkjtbg.css","_next/static/chunks/0zm-ng8-a598n.js","_next/static/chunks/125_rj92om34y.js","_next/static/chunks/14puz2mxpfd17.js","_next/static/chunks/1ay1tsek_10y1.css","_next/static/chunks/1chwphuzv1v5d.js","_next/static/chunks/1dub64qh_4j2_.css","_next/static/chunks/1fisjq1r0mfha.css","_next/static/chunks/1iogr89del102.css","_next/static/chunks/1jv45wbvz8fin.js","_next/static/chunks/1l_s5tx8p_1qw.js","_next/static/chunks/1pg3ko38llb_5.js","_next/static/chunks/1q_ku2axblg2c.js","_next/static/chunks/1ust6veda7mkb.js","_next/static/chunks/1vy4w2g6vdgfa.js","_next/static/chunks/2-kaqpo6adxah.css","_next/static/chunks/22h0dq6_pq2g0.js","_next/static/chunks/23cu9cc9o0f3m.js","_next/static/chunks/24ia7qsxkvruk.js","_next/static/chunks/29zrl-5-6_fas.js","_next/static/chunks/2af5y1wi_bxbh.js","_next/static/chunks/2bpez8x8b22g-.js","_next/static/chunks/2czuw52v6_27h.js","_next/static/chunks/2hs-idw6zbn4b.js","_next/static/chunks/2iadze6m_ikpp.js","_next/static/chunks/2k3hpzh0zkutd.js","_next/static/chunks/2metojjatohuq.js","_next/static/chunks/2uxe9ryml46-u.css","_next/static/chunks/3-0y44oppm95f.js","_next/static/chunks/34qwkm-e67adq.js","_next/static/chunks/39_nvpr7uy3mx.js","_next/static/chunks/3_hbhknj_6yfb.css","_next/static/chunks/3gphb-t3t-mef.js","_next/static/chunks/3s6npm2chzzye.js","_next/static/chunks/3uujvdww0-owx.js","_next/static/chunks/3zla7leb_z774.js","_next/static/chunks/41qsjhna75m7z.css","_next/static/chunks/42wlt3fseh_sz.js","_next/static/chunks/43_nibkv-8jsj.js"],"rest":["_next/static/2ujfEIhWZ5OWWSBU8AhX6/_buildManifest.js","_next/static/2ujfEIhWZ5OWWSBU8AhX6/_clientMiddlewareManifest.js","_next/static/2ujfEIhWZ5OWWSBU8AhX6/_ssgManifest.js","_next/static/chunks/0-5_mh8y54j07.js","_next/static/chunks/0-ns64ev4idqw.js","_next/static/chunks/0-pl_hk85c7eq.js","_next/static/chunks/0-rck9pxaoezp.js","_next/static/chunks/0-u91ixg-7yg_.js","_next/static/chunks/00xfh9s5w_f85.js","_next/static/chunks/012zmtugzokzi.js","_next/static/chunks/0191r1vln4aag.js","_next/static/chunks/01ds-dltoeq79.css","_next/static/chunks/0349pv9sv0ikm.css","_next/static/chunks/04i01gg_0uib2.js","_next/static/chunks/04md0jrggxt4x.js","_next/static/chunks/04ontb1oge40e.css","_next/static/chunks/05c0w57z19c-z.js","_next/static/chunks/07kwailqdev63.js","_next/static/chunks/089jkh3la1h1v.js","_next/static/chunks/08b7r75hl8l3-.js","_next/static/chunks/099pdv8vsl8pv.js","_next/static/chunks/0_vfx02wck134.js","_next/static/chunks/0bg7nqjqk9k3j.js","_next/static/chunks/0bvn4hh7ig-uk.js","_next/static/chunks/0bxtfn1l0oauk.js","_next/static/chunks/0d2b7migh2r6l.js","_next/static/chunks/0ddyn66d8l4-9.js","_next/static/chunks/0dntp8857bqnk.js","_next/static/chunks/0g7878xc08n-1.js","_next/static/chunks/0hiygb1vpo78n.js","_next/static/chunks/0ho5x7g65m54c.js","_next/static/chunks/0idj8e09gvm0y.js","_next/static/chunks/0k3mq1sg2dr5e.js","_next/static/chunks/0lp4zq6sj8bdo.js","_next/static/chunks/0n1xcow7d4a0s.js","_next/static/chunks/0ok1citlf08nt.js","_next/static/chunks/0p_0zsl89qv1z.js","_next/static/chunks/0r_1rp02j3agp.js","_next/static/chunks/0rdw8y3sq-s-l.css","_next/static/chunks/0ringp3_bsczh.css","_next/static/chunks/0rxsozz418_l_.css","_next/static/chunks/0s7kqd0zcvrrg.js","_next/static/chunks/0szm7_rfb4hs4.js","_next/static/chunks/0tzpa6cg_qjg6.js","_next/static/chunks/0ufkjiehpgklf.js","_next/static/chunks/0up1y8n7hi5js.js","_next/static/chunks/0uzor3fb7saqp.js","_next/static/chunks/0v_gl1y5mcesz.js","_next/static/chunks/0vvzsqohaic6u.js","_next/static/chunks/0wnt7-02_z--v.js","_next/static/chunks/0x8k5og-03b9s.js","_next/static/chunks/0yj0px-s7ubnd.js","_next/static/chunks/0z18swfxj97s4.js","_next/static/chunks/0z4i2-j7e9016.js","_next/static/chunks/107gs8i-iuq4t.js","_next/static/chunks/11o4dps0ooiy5.js","_next/static/chunks/12qbho42rsgcm.js","_next/static/chunks/12xdoh8_qlhtq.js","_next/static/chunks/13euj2umohi90.js","_next/static/chunks/13jjoos2hkx5i.js","_next/static/chunks/14kc7yvk0zzbb.js","_next/static/chunks/1687kcqlcvd9v.js","_next/static/chunks/16k7_98pvap5d.js","_next/static/chunks/183ih6me6cl1r.js","_next/static/chunks/18n3-sem-0vh8.css","_next/static/chunks/19g55cvpxlkyo.js","_next/static/chunks/19opbuxgi3how.js","_next/static/chunks/1_3qsbf5zkrn_.js","_next/static/chunks/1a2q_qcobtvjj.js","_next/static/chunks/1acd1zzl83oub.js","_next/static/chunks/1arue7e20u8q-.js","_next/static/chunks/1byuq2fhff_jt.js","_next/static/chunks/1cgssv80xzx2w.js","_next/static/chunks/1da7etxmajgv1.js","_next/static/chunks/1e8ruyc1bdzrx.js","_next/static/chunks/1hc5ubozhyxag.js","_next/static/chunks/1hp31yh01gorc.js","_next/static/chunks/1i91eryme5qze.js","_next/static/chunks/1ipbgszr0w9zj.js","_next/static/chunks/1j0gjc9ry_-r9.js","_next/static/chunks/1jgapl834a023.js","_next/static/chunks/1jzahlnnlvm79.css","_next/static/chunks/1k939kmsh3_vv.js","_next/static/chunks/1kk0sbkgux_dj.js","_next/static/chunks/1lr6x0ew7eqeg.js","_next/static/chunks/1mn5dg1bl4a_0.js","_next/static/chunks/1n8_mwtd1r90d.js","_next/static/chunks/1oc2d65hg4evd.js","_next/static/chunks/1oemvqt072fa5.js","_next/static/chunks/1pyo1gi36uod8.css","_next/static/chunks/1q4iig637chfu.js","_next/static/chunks/1qf2q0w0be9m8.js","_next/static/chunks/1qx0cizfdw9k5.js","_next/static/chunks/1rqn20nlo3bub.js","_next/static/chunks/1rtz5t919kr_j.js","_next/static/chunks/1som718rftrmk.css","_next/static/chunks/1sqo76b5rt561.js","_next/static/chunks/1twvi4pnwytdn.js","_next/static/chunks/1ucpo6ndfp9p_.js","_next/static/chunks/1ur_k0qde43t1.js","_next/static/chunks/1xi8mnulty2gy.js","_next/static/chunks/1xqdx5i1xf2_x.js","_next/static/chunks/1y14v4ns-7wgq.js","_next/static/chunks/1yamqi0p2zksh.js","_next/static/chunks/1ydk6ch8kn5_v.js","_next/static/chunks/1zo0n7mztvwe9.js","_next/static/chunks/2-5nvlc6ejqy4.js","_next/static/chunks/2-ji4948a7nmh.js","_next/static/chunks/203z63p471s58.js","_next/static/chunks/21ogkh2n4r-qq.css","_next/static/chunks/21pqqf275fu0a.js","_next/static/chunks/21to3zu738opx.js","_next/static/chunks/22c_8bypzrnf_.js","_next/static/chunks/23h-fm8g-pbnx.js","_next/static/chunks/24364lkvttn60.js","_next/static/chunks/24p2f7lm799n_.js","_next/static/chunks/26thk8__m7j3i.js","_next/static/chunks/28jwflhlrzo8_.js","_next/static/chunks/28kxqkh63o2am.js","_next/static/chunks/29ltd7eqkxl9t.js","_next/static/chunks/2_3incbumjb2g.js","_next/static/chunks/2a5vx4vlq45dw.js","_next/static/chunks/2at4ax8_fdlob.js","_next/static/chunks/2b7-0ldzwxe22.js","_next/static/chunks/2b87nwl6kkifb.js","_next/static/chunks/2bhrw2sx95irx.js","_next/static/chunks/2brit3rq-sj5h.js","_next/static/chunks/2byw-ryr7-y57.js","_next/static/chunks/2cb-s_-c0v58j.js","_next/static/chunks/2cicd9nqopv_c.js","_next/static/chunks/2cnv6-1ooyuaq.js","_next/static/chunks/2dgm2e2btwq60.js","_next/static/chunks/2ec86k56dg-c3.js","_next/static/chunks/2edm3wmvn-n66.js","_next/static/chunks/2eobfpxk0tesk.js","_next/static/chunks/2icu6ijzj4s8c.css","_next/static/chunks/2igv25emzr15-.js","_next/static/chunks/2ih-bk0qftrsa.js","_next/static/chunks/2iskdtbx7ejf7.js","_next/static/chunks/2iw_s_03-1a48.js","_next/static/chunks/2j3e4exa8l2k7.js","_next/static/chunks/2jld0kq4n_vbe.js","_next/static/chunks/2jtgmusvp4mo3.css","_next/static/chunks/2k8lmmu7ihy5g.js","_next/static/chunks/2m478ytgdig33.js","_next/static/chunks/2mfurohjc24-s.js","_next/static/chunks/2mjdbunbze6gg.js","_next/static/chunks/2nt_yh7a2lt2i.js","_next/static/chunks/2ofdqi_grncm6.js","_next/static/chunks/2qhymmxww9-os.css","_next/static/chunks/2r8nw__6-6-l9.css","_next/static/chunks/2r9vawwyrq8v7.js","_next/static/chunks/2snkf_gz_b1zw.js","_next/static/chunks/2svxjmsbqkovl.js","_next/static/chunks/2tje7pswmlij9.js","_next/static/chunks/2upxks_s5nkav.js","_next/static/chunks/2v7wyn9c53s5f.js","_next/static/chunks/2x9dpfl72rql0.js","_next/static/chunks/2xg39ttu686bp.js","_next/static/chunks/2xo_n0bkeejrz.js","_next/static/chunks/2y2q9sztciv4q.js","_next/static/chunks/2ygg0fbfkg6jo.js","_next/static/chunks/2yqsgr03tj__l.css","_next/static/chunks/2yx12l63xprz0.js","_next/static/chunks/2yyfrgrzvhv8s.js","_next/static/chunks/2z8biiyytcwbb.js","_next/static/chunks/2z94wz4269kms.js","_next/static/chunks/2zqnympnbpgiw.js","_next/static/chunks/3-px6xtrqbukp.js","_next/static/chunks/303049szhb8xn.js","_next/static/chunks/30q_k7t3uim-s.js","_next/static/chunks/31_h8b-vgf6oz.css","_next/static/chunks/31mfsas_xpmgd.js","_next/static/chunks/32biri3gys--x.js","_next/static/chunks/32wn150vm63nn.js","_next/static/chunks/33b7bx-br4-4_.js","_next/static/chunks/33i4vkl1w2gbh.js","_next/static/chunks/3451sc8ku1lss.js","_next/static/chunks/34oif8e9a0uyk.js","_next/static/chunks/3630oc3-2zmmc.js","_next/static/chunks/37a3ve_pk-k9i.js","_next/static/chunks/37w_tufmpdh8n.js","_next/static/chunks/38sbdibuvnm3k.js","_next/static/chunks/38yv-evacwmp9.css","_next/static/chunks/38zstt6h7uh70.js","_next/static/chunks/39-8t4s6ndyzu.js","_next/static/chunks/39utbofm9mk80.js","_next/static/chunks/3_6krs-ih7_i5.js","_next/static/chunks/3_df2w8p-fmo6.css","_next/static/chunks/3ag27d9mdmoti.js","_next/static/chunks/3aw1z65xhugjl.js","_next/static/chunks/3be-_kpu1y4dj.js","_next/static/chunks/3bl25u35152wg.js","_next/static/chunks/3d0yn69s2qh7r.js","_next/static/chunks/3dk7-j9gmucob.js","_next/static/chunks/3dnm9c3gf__0v.js","_next/static/chunks/3drgrix9noz4a.js","_next/static/chunks/3eq8bjmmc3hi-.js","_next/static/chunks/3h79fon_kp_8e.css","_next/static/chunks/3hfe-feje_dii.js","_next/static/chunks/3hxrx363jnaws.js","_next/static/chunks/3igja-r1nks00.js","_next/static/chunks/3ilyjxase6a9u.js","_next/static/chunks/3j5eyjo46vzie.js","_next/static/chunks/3k-oclhdpe7sq.js","_next/static/chunks/3m44k93c1674l.js","_next/static/chunks/3ma1miw6cu2i9.js","_next/static/chunks/3nh3ulx49_2uf.js","_next/static/chunks/3o2m7ivkr38t4.js","_next/static/chunks/3p6qpkj9mzt6n.js","_next/static/chunks/3pc2ne_hx8abt.js","_next/static/chunks/3px5gxm33j2om.css","_next/static/chunks/3qfy96eoyh-ek.js","_next/static/chunks/3r-pqe78_ved8.js","_next/static/chunks/3stq2puj2b530.js","_next/static/chunks/3sv6srbi9qa4_.js","_next/static/chunks/3sy3jq5je82rq.js","_next/static/chunks/3u624dp35ui44.js","_next/static/chunks/3vo8w8q9xqvo-.js","_next/static/chunks/3vqai2yn_yzod.js","_next/static/chunks/3ws027ene8omq.js","_next/static/chunks/3xs9qpyir_z3-.js","_next/static/chunks/3z6dx5aqj_x1k.js","_next/static/chunks/3zl73dbuk_prb.js","_next/static/chunks/40036fy2uzl-1.css","_next/static/chunks/41lapwg4a4u3o.js","_next/static/chunks/423ikg6hsuokj.css","_next/static/chunks/42bkk1etpkhla.js","_next/static/chunks/42txe4j-mjhyo.js","_next/static/chunks/430yf3wb_fwf3.js","_next/static/chunks/43ee5gss9cdxf.js","_next/static/chunks/43epv666hngaa.css","_next/static/chunks/43tr6ihd1ln8c.js","_next/static/media/apple-icon.42w5hz13l8o6a.png","_next/static/media/favicon.3hu9x0l1h6px8.ico","_next/static/media/icon.0vi7k2ndz45f6.svg","_next/static/media/maplibre-gl-worker.3mxi4ruoxp5-c.mjs","_next/static/media/maplibre-gl.00_z8_aw3rt8v.css","design/__next._full.txt","design/__next._index.txt","design/__next._tree.txt","design/__next.design.__PAGE__.txt","design/","design/index.txt"],"l10n-de":["_next/static/chunks/00-gc-2x0aa0o.js","_next/static/chunks/01q3jgwg4yo1u.js","_next/static/chunks/03575brlxxjxp.js","_next/static/chunks/069pyesa22idt.js","_next/static/chunks/073q82osjk6fb.js","_next/static/chunks/07f54-8pzund9.js","_next/static/chunks/07uuvj4bdn2sh.js","_next/static/chunks/07z20demhzgq2.js","_next/static/chunks/0fk74_gq6p6lm.js","_next/static/chunks/0kw70hr_1uhk4.js","_next/static/chunks/0mnd6wmlc253k.js","_next/static/chunks/0rqryrc9teb75.js","_next/static/chunks/0rriy92kecvb2.js","_next/static/chunks/0t1l5t0k8626b.js","_next/static/chunks/10ly3hwx4jso9.js","_next/static/chunks/14_fecld1yf6_.js","_next/static/chunks/1idupourw45on.js","_next/static/chunks/1jf8a4qk1k2ud.js","_next/static/chunks/1n1uimwr1jqlo.js","_next/static/chunks/1nj3vjcbq-5by.js","_next/static/chunks/1oenx79pg37ut.js","_next/static/chunks/1r8k32n8vurzj.js","_next/static/chunks/1rsaios2pmrm1.js","_next/static/chunks/1t62o24kbqwwo.js","_next/static/chunks/1t7icvaj_bozu.js","_next/static/chunks/1u642cfp4b80w.js","_next/static/chunks/1vx0zfrne1vxr.js","_next/static/chunks/1xshpg8ycs72v.js","_next/static/chunks/2-39ss96lgk0o.js","_next/static/chunks/2-ms9y48mwxz8.js","_next/static/chunks/2045owhw1j8v-.js","_next/static/chunks/20a8jx7mu_aje.js","_next/static/chunks/20k-_c0oc53tv.js","_next/static/chunks/21qeaywr94sak.js","_next/static/chunks/221pwiox6j1wa.js","_next/static/chunks/24ip_5d1mist1.js","_next/static/chunks/25iwtgk1pz5nx.js","_next/static/chunks/26k54_6wdnj2b.js","_next/static/chunks/28pw8wb500xij.js","_next/static/chunks/296e1ybt4jad_.js","_next/static/chunks/2b9mdvrqzx-yg.js","_next/static/chunks/2dg5pb_c_gtyo.js","_next/static/chunks/2iom76qxqdtvg.js","_next/static/chunks/2l-a14u4ajh4z.js","_next/static/chunks/2p25qw768l30q.js","_next/static/chunks/2qfzn_xi1egtb.js","_next/static/chunks/2qp4fi4qa59tc.js","_next/static/chunks/2qsadk21wy0f0.js","_next/static/chunks/2s7-knlw9zw3x.js","_next/static/chunks/2upfv6xgk55v0.js","_next/static/chunks/2us9zwwxbtsz6.js","_next/static/chunks/2ylylz4z600u6.js","_next/static/chunks/3-mq8b_wyu1-x.js","_next/static/chunks/3179r62_b8cu_.js","_next/static/chunks/32mheevzqriig.js","_next/static/chunks/32yx4dpzy8uqc.js","_next/static/chunks/33s-9qkw_qqc6.js","_next/static/chunks/39kpbh59vg91t.js","_next/static/chunks/3_12-5o92-j48.js","_next/static/chunks/3acg5r61ep0u5.js","_next/static/chunks/3ihdssxr_iw39.js","_next/static/chunks/3jz__axx6-uq9.js","_next/static/chunks/3ltd99szoougt.js","_next/static/chunks/3sm3fr8syzfub.js","_next/static/chunks/3v5bvo7k3e67a.js","_next/static/chunks/3vxm5meww61ff.js","_next/static/chunks/3z5qvvkruydkd.js","_next/static/chunks/40i84-2gob2lw.js","_next/static/chunks/42u1l1fnn_8q6.js","_next/static/chunks/44q0se1599csn.js"],"l10n-en":["_next/static/chunks/05py3ffr6inlp.js","_next/static/chunks/06d-xdori7v-8.js","_next/static/chunks/0_8iuva18dl8y.js","_next/static/chunks/0_9bdht7h32rj.js","_next/static/chunks/0ah4hb72jo0lz.js","_next/static/chunks/0e0efwb3-xm9m.js","_next/static/chunks/0jakdfqfmwj25.js","_next/static/chunks/0n84co38pqtsg.js","_next/static/chunks/0rm_56fukrapp.js","_next/static/chunks/0w7wam7o6e0bl.js","_next/static/chunks/101_rgkhnibm6.js","_next/static/chunks/13d92am599up6.js","_next/static/chunks/1867sigzgmwd8.js","_next/static/chunks/19awo-oqoxbpg.js","_next/static/chunks/1cgyn9l_nh2sl.js","_next/static/chunks/1e63mc0jzlxvj.js","_next/static/chunks/1fd7l81y8frc_.js","_next/static/chunks/1h9q3whznk4fl.js","_next/static/chunks/1j0nhfnv2rb9l.js","_next/static/chunks/1myn_rattf7m_.js","_next/static/chunks/1noahl0ddbxit.js","_next/static/chunks/1pi0cz_1871eq.js","_next/static/chunks/1t_iv4rfhblyi.js","_next/static/chunks/1u4u2s59b7fx-.js","_next/static/chunks/1unj82rtxd3a5.js","_next/static/chunks/1uz_0nbxirsqa.js","_next/static/chunks/1wliwdb4eum28.js","_next/static/chunks/1xsqmpnt4mdug.js","_next/static/chunks/1yrfp60houh7p.js","_next/static/chunks/2-k_ie2-qa5vl.js","_next/static/chunks/2154-ssu9p6ui.js","_next/static/chunks/23rnj4-xl28hc.js","_next/static/chunks/248ygrzpv7ggx.js","_next/static/chunks/24llws0cloe8c.js","_next/static/chunks/25in01zl2_ud2.js","_next/static/chunks/25tkur37hgn8q.js","_next/static/chunks/2_eh-76bd275-.js","_next/static/chunks/2_h8vqqjdmeyh.js","_next/static/chunks/2b95ixb82tcrp.js","_next/static/chunks/2fvqf2xmedm3n.js","_next/static/chunks/2g0ms08puo7_b.js","_next/static/chunks/2g5qe83sgm0f9.js","_next/static/chunks/2h0b5advfog49.js","_next/static/chunks/2iw_ao-t7n-8f.js","_next/static/chunks/2k16-il-gkurz.js","_next/static/chunks/2k5wxvuxmgk2s.js","_next/static/chunks/2k9wvz16-qxvv.js","_next/static/chunks/2muv__6btd4zs.js","_next/static/chunks/2nwup03qhzs4q.js","_next/static/chunks/2rc52qey9q1d5.js","_next/static/chunks/2td65k5bdrmr-.js","_next/static/chunks/2wtlz1-n5rxs5.js","_next/static/chunks/3-bucd9y9xyt0.js","_next/static/chunks/30lahex3s76re.js","_next/static/chunks/31dqk5v75-tf-.js","_next/static/chunks/31jj9msif_awj.js","_next/static/chunks/3cytn0vjyeags.js","_next/static/chunks/3hsm89qs5vv7v.js","_next/static/chunks/3lkbfjd_czs0y.js","_next/static/chunks/3nk81i4aqnkl4.js","_next/static/chunks/3nut54t0gss3y.js","_next/static/chunks/3pfzrebt1ft26.js","_next/static/chunks/3q_gc6y9aw8f1.js","_next/static/chunks/3rkkbwsp03yi1.js","_next/static/chunks/3trc6ksedcv1n.js","_next/static/chunks/3wd6_fefmfufw.js","_next/static/chunks/3x4i3ikg3fvwz.js","_next/static/chunks/3xhac22n1v2u1.js","_next/static/chunks/3zzj7ouzf8jw1.js","_next/static/chunks/40y-5fonudfb3.js"],"l10n-pl":["_next/static/chunks/455rx3jxymm3k.js"]};
/** Raw bytes per group (reported to the page for „Przygotuj offline”). */
const PRECACHE_BYTES = {"shell":1689075,"rest":6974418,"sections":1672633,"l10n-de":292252,"l10n-en":265204,"l10n-pl":54801};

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
/** Files shared to Bruma, waiting for „Co to jest?” (never trimmed by size; entries expire after a day). */
const SHARE_INBOX_CACHE = `${PREFIX}share-inbox-v1`;
const SHARE_INBOX_PATH = '__bruma/share-inbox/';
const SHARE_INBOX_TTL_MS = 24 * 60 * 60 * 1000;
/** Largest shared file kept (as the largest backup the app reads); bigger ones are skipped and reported. */
const SHARE_MAX_FILE_BYTES = 300 * 1024 * 1024;
const SHARE_MAX_FILES = 10;
/** Precache groups pages asked for (`{ locales: ['de'], full: true }`), kept across versions. */
const META_CACHE = `${PREFIX}meta-v1`;
const META_KEY = new URL('__bruma/precache-groups', self.registration.scope).href;
/** Source language: its dictionaries are in every module, its `l10n-pl` group holds only help articles. */
const SOURCE_LOCALE = 'pl';
const FALLBACK_LOCALE = 'en';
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
/** Absolute URLs that belong to this build's precache (any group); runtime responses never overwrite them. */
const PRECACHED = new Set(Object.values(PRECACHE).flat().map((path) => new URL(path, SCOPE).href));
const LOCALES = Object.keys(PRECACHE).filter((group) => group.startsWith('l10n-')).map((group) => group.slice(5));

/* ───────────── lifecycle ───────────── */

/** First supported language of the device (as `detectLocale` in src/i18n/constants.ts). */
function deviceLocale() {
  const languages = (self.navigator && self.navigator.languages) || [];
  for (const tag of languages) {
    const primary = String(tag).split(/[-_]/)[0].toLowerCase();
    if (primary === SOURCE_LOCALE || LOCALES.includes(primary)) return primary;
  }
  return FALLBACK_LOCALE;
}

async function readWanted() {
  try {
    const response = await (await caches.open(META_CACHE)).match(META_KEY);
    const data = response ? await response.json() : {};
    return { locales: Array.isArray(data.locales) ? data.locales.filter((l) => typeof l === 'string') : [], full: data.full === true };
  } catch {
    return { locales: [], full: false };
  }
}

async function addWanted(groups) {
  const wanted = await readWanted();
  for (const group of groups) {
    if (group === 'rest') wanted.full = true;
    else if (group.startsWith('l10n-') && !wanted.locales.includes(group.slice(5))) wanted.locales.push(group.slice(5));
  }
  const body = JSON.stringify(wanted);
  await (await caches.open(META_CACHE)).put(META_KEY, new Response(body, { headers: { 'content-type': 'application/json' } }));
}

/** Groups this install fetches: shell (+ sections unless „Data Saver”), languages in use, everything after „Przygotuj offline”. */
async function installGroups() {
  const wanted = await readWanted();
  const saveData = Boolean(self.navigator && self.navigator.connection && self.navigator.connection.saveData);
  const groups = new Set(['shell']);
  if (!saveData || wanted.full) groups.add('sections');
  for (const locale of [deviceLocale(), ...wanted.locales]) if (PRECACHE[`l10n-${locale}`]) groups.add(`l10n-${locale}`);
  if (wanted.full) groups.add('rest');
  return [...groups];
}

async function precache(groups) {
  if (!isBuilt) return;
  const cache = await caches.open(STATIC_CACHE);
  const urls = [...new Set(groups.flatMap((group) => PRECACHE[group] || []))].map((path) => new URL(path, SCOPE).href);
  const missing = [];
  for (const url of urls) if (!(await cache.match(url))) missing.push(url);
  // Small batches keep memory low; any failure aborts install, and the browser retries later.
  for (let i = 0; i < missing.length; i += 16) {
    await Promise.all(
      missing.slice(i, i + 16).map(async (url) => {
        // Content-hashed files never change: reuse the copy of an older version instead of downloading it again.
        const old = new URL(url).pathname.startsWith(`${SCOPE.pathname}_next/static/`) ? await caches.match(url) : undefined;
        if (old && old.ok) return cache.put(url, old);
        const response = await fetch(new Request(url, { cache: 'reload', credentials: 'same-origin' }));
        if (!response.ok) throw new Error(`precache ${url}: ${response.status}`);
        await cache.put(url, response);
      }),
    );
  }
}

/**
 * Files of this build that an older version cached when they were used (dialogs, the map engine): copied, so an
 * update keeps working offline what worked before it. Content-hashed (`_next/static/`) only; no network.
 */
async function carryOver() {
  const cache = await caches.open(STATIC_CACHE);
  for (const href of PRECACHED) {
    if (!new URL(href).pathname.startsWith(`${SCOPE.pathname}_next/static/`) || (await cache.match(href))) continue;
    const old = await caches.match(href);
    if (old && old.ok) await cache.put(href, old);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    installGroups()
      .then(precache)
      .then(() => carryOver().catch(() => undefined)),
  );
  // No automatic skipWaiting: the page shows "new version — reload" and sends SKIP_WAITING.
});

/**
 * `PRECACHE` from a page: fetch these groups now and in every later version. Replies on the port with
 * `{ ok, files, bytes }` (bytes: raw size of the groups) or `{ ok: false }` when a file failed.
 */
async function precacheOnRequest(groups) {
  const known = groups.filter((group) => typeof group === 'string' && PRECACHE[group]);
  if (!known.length) return { ok: true, files: 0, bytes: 0 };
  await addWanted(known);
  await precache(known);
  return { ok: true, files: known.reduce((n, g) => n + PRECACHE[g].length, 0), bytes: known.reduce((n, g) => n + (PRECACHE_BYTES[g] || 0), 0) };
}

/**
 * `CACHE_LOADED` from a page: files of this build it has already loaded (before this worker controlled it — the first
 * visit), e.g. chunks every page loads lazily after `load`. Fetched from the HTTP cache, so usually without a request.
 */
async function cacheLoaded(urls) {
  const cache = await caches.open(STATIC_CACHE);
  for (const href of urls) {
    if (typeof href !== 'string') continue;
    const url = new URL(href, SCOPE);
    url.search = '';
    url.hash = '';
    if (!PRECACHED.has(url.href) || (await cache.match(url.href))) continue;
    const response = await fetch(url.href, { credentials: 'same-origin' });
    if (response.ok) await cache.put(url.href, response);
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // This build's precache may be incomplete (deleted by another worker's activate, evicted):
      // re-verify it and fetch what is missing before taking over tabs. Failures (offline, a newer
      // deploy on the server) are not fatal — navigation falls back to the network.
      await installGroups().then(precache).catch(() => undefined);
      // Take over open tabs (they reload on `controllerchange`), then drop every cache of older
      // builds — including caches of workers that installed but never activated.
      await self.clients.claim();
      // A newer worker is installing or waiting: its `bruma-static-*` precache must survive. Static
      // caches are left alone now; the newest worker cleans them up when it activates.
      const newer = Boolean(self.registration.installing || self.registration.waiting);
      const keep = new Set([STATIC_CACHE, OFFLINE_CACHE, META_CACHE, SHARE_INBOX_CACHE, ...Object.values(RUNTIME)]);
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
  else if (type === 'CACHE_LOADED' && Array.isArray(event.data.urls)) event.waitUntil(cacheLoaded(event.data.urls).catch(() => undefined));
  else if (type === 'PRECACHE' && Array.isArray(event.data.groups)) {
    const port = event.ports[0];
    event.waitUntil(
      precacheOnRequest(event.data.groups).then(
        (result) => port && port.postMessage(result),
        () => port && port.postMessage({ ok: false, files: 0, bytes: 0 }),
      ),
    );
  }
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
  if (request.method === 'POST' && isShareTarget(request.url)) return event.respondWith(shareTarget(request));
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

/* ───────────── „Udostępnij → Bruma” (share_target, POST) ───────────── */

function isShareTarget(href) {
  const url = new URL(href);
  return url.origin === SCOPE.origin && (url.pathname === `${SCOPE.pathname}share-target/` || url.pathname === `${SCOPE.pathname}share-target`);
}

function shareId() {
  if (self.crypto && typeof self.crypto.randomUUID === 'function') return self.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Drops inbox entries older than a day (shares nobody finished). */
async function pruneShareInbox(cache, now) {
  for (const key of await cache.keys()) {
    const response = await cache.match(key);
    const time = Number(response && response.headers.get('x-bruma-time'));
    if (!response || !Number.isFinite(time) || now - time > SHARE_INBOX_TTL_MS) await cache.delete(key);
  }
}

/**
 * Android share sheet → POST multipart (`title`, `text`, `url`, `files`). Files are stored on this device and the
 * page asks what they are; without files the text share goes to the GET page as before. 303: the browser follows
 * with a GET navigation, so reloading the page does not post the files again.
 */
async function shareTarget(request) {
  const target = new URL('share-target/', SCOPE);
  let form;
  try {
    form = await request.formData();
  } catch {
    return Response.redirect(target.href, 303);
  }
  // an empty file field (a form without a chosen file) arrives as a nameless, empty file: not a file share
  const files = form.getAll('files').filter((value) => value && typeof value === 'object' && typeof value.arrayBuffer === 'function' && (value.name || value.size > 0));
  if (!files.length) {
    for (const name of ['title', 'text', 'url']) {
      const value = form.get(name);
      target.searchParams.set(name, typeof value === 'string' ? value : '');
    }
    return Response.redirect(target.href, 303);
  }
  const now = Date.now();
  const id = shareId();
  let stored = 0;
  let skipped = 0;
  try {
    const cache = await caches.open(SHARE_INBOX_CACHE);
    await pruneShareInbox(cache, now).catch(() => undefined);
    for (const file of files) {
      if (stored >= SHARE_MAX_FILES || file.size > SHARE_MAX_FILE_BYTES) {
        skipped += 1;
        continue;
      }
      const headers = {
        'content-type': file.type || 'application/octet-stream',
        'x-bruma-name': encodeURIComponent(file.name || ''),
        'x-bruma-time': String(now),
      };
      try {
        await cache.put(new URL(`${SHARE_INBOX_PATH}${id}/${stored}`, SCOPE).href, new Response(file, { headers }));
        stored += 1;
      } catch {
        skipped += 1; // quota
      }
    }
  } catch {
    skipped = files.length;
    stored = 0;
  }
  if (stored) target.searchParams.set('files', id);
  if (skipped) target.searchParams.set('skipped', String(skipped));
  return Response.redirect(target.href, 303);
}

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
  // `icon.svg?icon.<hash>.svg`: Next adds a query to the icons; the precache keys them without it.
  const cached = (await caches.match(request)) || (new URL(request.url).search ? await caches.match(request, { ignoreSearch: true }) : undefined);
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
