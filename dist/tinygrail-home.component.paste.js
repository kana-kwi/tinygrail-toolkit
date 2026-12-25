/**
 * 小圣杯首页助手 · Bangumi 超合金组件 v1.0.4
 * 只负责首页个人功能面板：折叠 + 换肤 + 买单 / 卖单 / 竞拍打开站点原生「资产记录」对应分页
 */
(function () {
  'use strict';
  if (window.__TGH__) return;
  window.__TGH__ = true;
  const TGH_VERSION = '1.0.4';
  const HOST = (() => {
    try {
      const t = window.top;
      if (t && t !== window && t.document && t.document.body) return { doc: t.document, win: t };
    } catch (e) {}
    return { doc: document, win: window };
  })();
  const HDOC = HOST.doc;
  const HWIN = HOST.win;
  function allDocs() {
    const out = [];
    const push = (d) => { try { if (d && d.body && out.indexOf(d) < 0) out.push(d); } catch (e) {} };
    push(HDOC);
    push(document);
    try {
      for (let i = 0; i < window.frames.length; i++) {
        try { push(window.frames[i].document); } catch (e) {}
      }
    } catch (e) {}
    return out;
  }
  const TG_HOME_LS = 'tgtk:homefold:v1';
const TG_HOME_ICO = {
    check: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /><path d="M9 12l2 2l4 -4" />',
    swords: '<path d="M21 3v5l-11 9l-4 4l-3 -3l4 -4l9 -11z" /><path d="M5 13l6 6" /><path d="M14.32 17.32l3.68 3.68l3 -3l-3.365 -3.365" /><path d="M10 5.5l-2 -2.5h-5v5l3 2.5" />',
    wand: '<path d="M6 21l15 -15l-3 -3l-15 15l3 3" /><path d="M15 6l3 3" /><path d="M9 3a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2" /><path d="M19 13a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2" />',
    buy: '<path d="M12 7v14" /><path d="M9 18l3 3l3 -3" /><path d="M12 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" />',
    sell: '<path d="M12 17v-14" /><path d="M15 6l-3 -3l-3 3" /><path d="M12 17a2 2 0 1 0 0 4a2 2 0 0 0 0 -4" />',
    gavel: '<path d="M13 10l7.383 7.418c.823 .82 .823 2.148 0 2.967a2.11 2.11 0 0 1 -2.976 0l-7.407 -7.385" /><path d="M6 9l4 4" /><path d="M13 10l-4 -4" /><path d="M3 21h7" /><path d="M6.793 15.793l-3.586 -3.586a1 1 0 0 1 0 -1.414l2.293 -2.293l.5 .5l3 -3l-.5 -.5l2.293 -2.293a1 1 0 0 1 1.414 0l3.586 3.586a1 1 0 0 1 0 1.414l-2.293 2.293l-.5 -.5l-3 3l.5 .5l-2.293 2.293a1 1 0 0 1 -1.414 0z" />',
    star: '<path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />',
    moon: '<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />',
    history: '<path d="M12 8l0 4l2 2" /><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />',
    chev: '<path d="M6 9l6 6l6 -6" />',
    refresh: '<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" /><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />',
    ticket: '<path d="M15 5l0 2" /><path d="M15 11l0 2" /><path d="M15 17l0 2" /><path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2" />',
    coins: '<path d="M9 14c0 1.657 2.686 3 6 3s6 -1.343 6 -3s-2.686 -3 -6 -3s-6 1.343 -6 3z" /><path d="M9 14v4c0 1.656 2.686 3 6 3s6 -1.344 6 -3v-4" /><path d="M3 6c0 1.072 1.144 2.062 3 2.598s4.144 .536 6 0c1.856 -.536 3 -1.526 3 -2.598c0 -1.072 -1.144 -2.062 -3 -2.598s-4.144 -.536 -6 0c-1.856 .536 -3 1.526 -3 2.598z" /><path d="M3 6v10c0 .888 .772 1.45 2 2" /><path d="M3 11c0 .888 .772 1.45 2 2" />',
    gift: '<path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z" /><path d="M12 8l0 13" /><path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5" />',
    x: '<path d="M18 6l-12 12" /><path d="M6 6l12 12" />',
    receipt: '<path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2" />',
  };
  const TGH_WEALTH_CSS = `
#mine{touch-action:manipulation}
#mine.tgh-wfold-off{display:none!important}
#mine > .tgh-wfold{position:absolute;top:12px;right:14px;z-index:3}
#mine .line{padding-right:74px!important}
.tgh-wfold{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;
  height:26px!important;min-height:0!important;min-width:0!important;width:auto!important;padding:0 9px 0 10px!important;
  border-radius:999px!important;box-sizing:border-box!important;
  border:1px solid rgba(255,255,255,.32)!important;background:rgba(255,255,255,.12)!important;color:#fff!important;
  font:600 11px/1 -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif!important;letter-spacing:.01em!important;
  white-space:nowrap!important;cursor:pointer!important;box-shadow:none!important;text-shadow:none!important;
  transition:background .15s,border-color .15s!important;
}
.tgh-wfold:hover{background:rgba(255,255,255,.22)!important;border-color:rgba(255,255,255,.48)!important}
.tgh-wfold svg{width:11px!important;height:11px!important;flex:none!important;color:inherit!important;transition:transform .2s ease!important}
.tgh-wfold[data-open="1"] svg{transform:rotate(180deg)!important}
#mine .tgh-wsum{display:none!important;align-items:center!important;gap:6px!important;flex-wrap:wrap!important}
#mine.tgh-wfold-off .tgh-wsum{display:flex!important;padding-right:66px!important}
#mine.tgh-wfold-off .tgh-wsum > *{min-width:0}
#mine.tgh-wfold-off .tgh-wsum span:first-child{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;max-width:100%!important}
#mine.tgh-wfold-off{padding:14px 16px!important;min-height:0!important;display:block!important}
#mine.tgh-wfold-off .tgh-wsum b{font-size:15px!important;font-weight:650!important;letter-spacing:-.2px!important;margin:0!important}
#mine.tgh-wfold-off .tgh-wsum span{color:#ced4f7!important;font-size:12px!important}
#mine.tgh-wfold-off > .trophy,
#mine.tgh-wfold-off > div:not(.tgh-wsum){display:none!important}
`;
  const TG_HOME_CSS = `
#tg-rakuen-home-user-info-box{
  position:relative!important;display:block!important;box-sizing:border-box!important;
  min-height:0!important;height:auto!important;padding:0!important;column-gap:0!important;
  background:radial-gradient(120% 180% at 0 0,rgba(245,204,223,.18),rgba(245,204,223,0) 55%),radial-gradient(120% 180% at 100% 100%,rgba(184,214,236,.20),rgba(184,214,236,0) 55%),#fff!important;
  border:1px solid rgba(108,97,175,.14)!important;border-radius:14px!important;
  color:#2F2B45!important;
  box-shadow:0 1px 2px rgba(97,80,150,.04),0 4px 14px rgba(97,80,150,.05)!important;
  overflow:hidden!important;margin:8px 0!important;
  font-family:-apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif!important;
  text-align:left!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info{
  width:100%!important;min-height:0!important;height:auto!important;box-sizing:border-box!important;
  display:flex!important;align-items:center!important;gap:10px!important;
  padding:7px 78px 7px 12px!important;
}
#tg-rakuen-home-user-info-box #tg-user-avatar{
  width:40px!important;height:40px!important;flex:none!important;border-radius:50%!important;
  border:2px solid rgba(255,255,255,.95)!important;box-sizing:border-box!important;
  box-shadow:0 0 0 1px rgba(108,97,175,.16),0 2px 6px rgba(97,80,150,.10)!important;
  background:linear-gradient(135deg,#F3D7E4 0%,#D9D4F2 55%,#C9E1F4 100%)!important;
  overflow:hidden!important;position:relative!important;
}
#tg-rakuen-home-user-info-box #tg-user-avatar .tg-avatar{
  display:block!important;width:36px!important;height:36px!important;border-radius:50%!important;margin:0!important;
  background-size:cover!important;background-position:center!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info > .min-w-0{
  min-width:0!important;flex:1 1 auto!important;overflow:hidden!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info .mb-1{
  display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:5px!important;
  margin-bottom:2px!important;min-width:0!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info a.tg-link{
  display:inline-flex!important;align-items:center!important;gap:4px!important;
  color:#2F2B45!important;font-family:inherit!important;font-size:13.5px!important;font-weight:700!important;line-height:1.2!important;
  text-decoration:none!important;overflow:hidden!important;max-width:100%!important;min-width:0!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info a.tg-link:hover{color:#A8487A!important}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-info a.tg-link svg{
  width:12px!important;height:12px!important;flex:none!important;color:#A6A0BC!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-test-button{
  flex:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;
  height:19px!important;min-height:0!important;padding:0 7px!important;border-radius:999px!important;box-sizing:border-box!important;
  border:1px solid rgba(168,72,122,.22)!important;background:rgba(255,255,255,.72)!important;
  color:#A8487A!important;font-family:inherit!important;font-size:10px!important;font-weight:600!important;line-height:1!important;
  letter-spacing:.01em!important;white-space:nowrap!important;cursor:pointer!important;
  box-shadow:none!important;text-shadow:none!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-test-button:hover{
  background:#fff!important;border-color:rgba(168,72,122,.38)!important;color:#8F3662!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance{
  display:inline-flex!important;align-items:baseline!important;border:0!important;background:transparent!important;padding:0!important;min-height:0!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance > span{
  color:#2F2B45!important;font-family:inherit!important;font-size:14px!important;font-weight:700!important;line-height:1.15!important;
  letter-spacing:-.01em!important;text-shadow:none!important;font-variant-numeric:tabular-nums!important;overflow:visible!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance:hover > span{color:#2F2B45!important}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance-toggle{
  width:18px!important;height:18px!important;min-height:0!important;margin-left:1px!important;border-radius:50%!important;
  color:#A6A0BC!important;background:transparent!important;border:0!important;padding:0!important;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance-toggle:hover{background:rgba(108,97,175,.08)!important;color:#6C61AF!important}
#tg-rakuen-home-user-info-box #tg-rakuen-home-balance-toggle svg{width:11px!important;height:11px!important;color:inherit!important}
#tg-rakuen-home-user-info-box #tg-rakuen-home-user-actions,
#tg-rakuen-home-user-info-box #tg-rakuen-home-recap{
  position:absolute!important;left:-9999px!important;top:0!important;width:1px!important;height:1px!important;
  overflow:hidden!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important;
}
#tg-rakuen-home-user-info-box > #tgtk-home-toggle{
  position:absolute!important;top:50%!important;right:10px!important;transform:translateY(-50%)!important;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;
  height:28px!important;min-height:0!important;padding:0 8px 0 10px!important;border-radius:999px!important;box-sizing:border-box!important;
  border:1px solid rgba(108,97,175,.15)!important;background:#fff!important;color:#3E3957!important;
  font-family:inherit!important;font-size:11px!important;font-weight:600!important;line-height:1!important;letter-spacing:.01em!important;
  white-space:nowrap!important;cursor:pointer!important;box-shadow:0 1px 2px rgba(97,80,150,.05)!important;
  transition:background .15s,box-shadow .15s,color .15s!important;text-shadow:none!important;
}
#tg-rakuen-home-user-info-box > #tgtk-home-toggle:hover{background:#FBF9FE!important;color:#2F2B45!important;box-shadow:0 2px 7px rgba(97,80,150,.10)!important}
#tg-rakuen-home-user-info-box > #tgtk-home-toggle .tgtk-hchev{width:11px!important;height:11px!important;color:#8D87A8!important;transition:transform .2s ease!important}
#tg-rakuen-home-user-info-box[data-tgh-open="1"] > #tgtk-home-toggle .tgtk-hchev{transform:rotate(180deg)!important}
#tgtk-home-bar{display:none!important;width:100%!important;box-sizing:border-box!important;padding:0 12px 12px!important}
#tg-rakuen-home-user-info-box[data-tgh-open="1"] #tgtk-home-bar{display:block!important}
#tgtk-home-sep{
  height:1px!important;margin:0 0 10px!important;
  background:linear-gradient(90deg,rgba(108,97,175,.13),rgba(108,97,175,.03) 60%,rgba(108,97,175,0))!important;
}
#tgtk-home-actions{
  display:flex!important;align-items:center!important;gap:3px!important;flex-wrap:nowrap!important;
  overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important;padding:1px!important;
}
#tgtk-home-actions::-webkit-scrollbar{display:none!important}
#tgtk-home-actions .tgtk-hsep{flex:none!important;width:1px!important;height:13px!important;margin:0 1px!important;background:rgba(108,97,175,.14)!important;border-radius:1px!important}
#tgtk-home-actions .tgtk-hbtn{
  flex:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;
  height:29px!important;min-height:0!important;min-width:0!important;width:auto!important;padding:0 6px 0 5px!important;
  border-radius:999px!important;border:1px solid rgba(255,255,255,.95)!important;background:rgba(255,255,255,.76)!important;
  color:#3E3957!important;font-family:inherit!important;font-size:10.5px!important;font-weight:600!important;line-height:1!important;
  letter-spacing:.01em!important;white-space:nowrap!important;cursor:pointer!important;margin:0!important;box-sizing:border-box!important;
  text-transform:none!important;text-shadow:none!important;float:none!important;
  box-shadow:0 1px 2px rgba(97,80,150,.05),inset 0 0 0 1px rgba(108,97,175,.09)!important;
  transition:transform .14s ease,box-shadow .14s ease,background .14s ease,border-color .14s ease!important;
}
#tgtk-home-actions .tgtk-hbtn svg{width:12px!important;height:12px!important;flex:none!important}
#tgtk-home-actions .tgtk-hbtn:hover{background:#fff!important;border-color:rgba(108,97,175,.2)!important;transform:translateY(-1px)!important;box-shadow:0 3px 8px rgba(97,80,150,.10),inset 0 0 0 1px rgba(108,97,175,.10)!important}
#tgtk-home-actions .tgtk-hbtn:active{transform:translateY(0)!important}
#tgtk-home-actions .tgtk-hbtn:focus-visible{outline:2px solid rgba(168,72,122,.45)!important;outline-offset:1px!important}
#tgtk-home-actions .tgtk-hbtn.dim{color:#9690AC!important}
#tgtk-home-actions .tgtk-hbtn.pri{
  border-color:transparent!important;color:#fff!important;padding:0 7px 0 6px!important;
  background:linear-gradient(135deg,#BE6E9A 0%,#9F7DCC 100%)!important;
  box-shadow:0 3px 9px rgba(150,110,190,.22),inset 0 1px 0 rgba(255,255,255,.24)!important;
}
#tgtk-home-actions .tgtk-hbtn.pri svg{color:#fff!important}
#tgtk-home-actions .tgtk-hbtn.pri:hover{background:linear-gradient(135deg,#B4608E 0%,#9170C2 100%)!important;box-shadow:0 4px 11px rgba(150,110,190,.27),inset 0 1px 0 rgba(255,255,255,.26)!important}
#tgtk-home-actions .tgtk-hbtn.soft{
  background:rgba(108,97,175,.14)!important;border-color:rgba(108,97,175,.26)!important;color:#403A70!important;
  box-shadow:0 1px 2px rgba(97,80,150,.05),inset 0 0 0 1px rgba(108,97,175,.05)!important;
}
#tgtk-home-actions .tgtk-hbtn.soft:hover{background:rgba(108,97,175,.19)!important;border-color:rgba(108,97,175,.34)!important;box-shadow:0 3px 8px rgba(97,80,150,.10)!important}
#tgtk-home-actions .tgtk-hbtn svg.i-sage{color:#57988A!important}
#tgtk-home-actions .tgtk-hbtn svg.i-iris{color:#5F55A6!important}
#tgtk-home-actions .tgtk-hbtn svg.i-rose{color:#B2537F!important}
#tgtk-home-actions .tgtk-hbtn svg.i-steel{color:#4E7EA8!important}
#tgtk-home-actions .tgtk-hbtn svg.i-bronze{color:#AA783D!important}
#tgtk-home-actions .tgtk-hbtn svg.i-gold{color:#AE8A30!important}
#tgtk-home-actions .tgtk-hbtn svg.i-violet{color:#7D69C7!important}
#tgtk-home-actions .tgtk-hbtn svg.i-mauve{color:#9C5F8E!important}
html[data-theme="dark"] #tg-rakuen-home-user-info-box{
  background:radial-gradient(120% 180% at 0 0,rgba(190,110,154,.14),rgba(190,110,154,0) 55%),radial-gradient(120% 180% at 100% 100%,rgba(120,160,210,.14),rgba(120,160,210,0) 55%),#252332!important;
  border-color:rgba(255,255,255,.10)!important;color:#ECE9F7!important;box-shadow:0 4px 14px rgba(0,0,0,.25)!important;
}
html[data-theme="dark"] #tg-rakuen-home-user-info-box #tg-rakuen-home-user-info a.tg-link,
html[data-theme="dark"] #tg-rakuen-home-user-info-box #tg-rakuen-home-balance > span{color:#ECE9F7!important}
html[data-theme="dark"] #tg-rakuen-home-user-info-box #tg-rakuen-home-test-button{background:rgba(255,255,255,.06)!important;border-color:rgba(214,120,164,.35)!important;color:#EFA3C5!important}
html[data-theme="dark"] #tg-rakuen-home-user-info-box > #tgtk-home-toggle{background:rgba(255,255,255,.07)!important;border-color:rgba(255,255,255,.12)!important;color:#E6E2F4!important;box-shadow:none!important}
html[data-theme="dark"] #tgtk-home-actions .tgtk-hbtn{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.10)!important;color:#DAD5EE!important;box-shadow:none!important}
html[data-theme="dark"] #tgtk-home-actions .tgtk-hbtn:hover{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.16)!important;box-shadow:none!important}
html[data-theme="dark"] #tgtk-home-actions .tgtk-hbtn.soft{background:rgba(156,140,240,.20)!important;border-color:rgba(156,140,240,.36)!important;color:#E4DFFF!important}
html[data-theme="dark"] #tgtk-home-actions .tgtk-hbtn.pri{background:linear-gradient(135deg,#BE6E9A 0%,#9F7DCC 100%)!important;color:#fff!important;border-color:transparent!important}
`;
  function tghOpen() {
    try { return HWIN.localStorage.getItem(TG_HOME_LS) === '1'; } catch (e) { return false; }
  }
  function tghSave(v) {
    try { HWIN.localStorage.setItem(TG_HOME_LS, v ? '1' : '0'); } catch (e) {}
  }
  function tghStyle(doc) {
    const apply = (d) => {
      try {
        if (!d || !d.head || d.getElementById('tgtk-home-style')) return;
        const st = d.createElement('style');
        st.id = 'tgtk-home-style';
        st.textContent = TG_HOME_CSS;
        d.head.appendChild(st);
      } catch (e) {}
    };
    apply(doc);
    try { if (HDOC !== doc) apply(HDOC); } catch (e) {}
  }
  function tghSvg(doc, name) {
    const wrap = doc.createElement('span');
    wrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TG_HOME_ICO[name] || '') + '</svg>';
    return wrap.firstChild;
  }
  const TG_HOME_BTNS = [
    { k: 'bonus', src: 'tg-rakuen-home-bonus-button', icon: 'check', tone: 'sage', dyn: true },
    { k: 'scratch', src: 'tg-rakuen-home-scratch-button', icon: 'ticket', tone: 'bronze', dyn: true },
    { k: 'weekly', src: 'tg-rakuen-home-share-bonus-button', icon: 'coins', tone: 'gold', dyn: true },
    { k: 'holiday', src: 'tg-rakuen-home-holiday-bonus-button', icon: 'gift', tone: 'mauve', dyn: true },
    { k: 'duel', src: 'tg-rakuen-home-temple-duel', icon: 'swords', label: '开始对战', pri: true },
    { k: 'magic', icon: 'wand', label: '道具', soft: true, tone: 'iris' },
    { sep: true },
    { k: 'bid', own: 'bid', icon: 'buy', label: '买单', tone: 'rose' },
    { k: 'ask', own: 'ask', icon: 'sell', label: '卖单', tone: 'steel' },
    { k: 'auction', own: 'auction', icon: 'gavel', label: '竞拍', tone: 'bronze' },
    { k: 'log', own: 'log', icon: 'receipt', label: '资金日志', tone: 'sage' },
    { sep: true },
    { k: 'fav', src: 'tg-rakuen-home-favorite-button', icon: 'star', label: '收藏夹', tone: 'gold' },
    { k: 'tarot', src: 'tg-rakuen-home-tarot-button', icon: 'moon', label: '塔罗占卜', tone: 'violet' },
    { k: 'recap', src: 'tg-rakuen-home-recap', icon: 'history', label: '年度回顾', tone: 'mauve' },
  ];
  function tghSrc(doc, item) {
    try {
      if (item.k === 'magic') {
        return doc.getElementById('tg-magic-5') || doc.getElementById('tg-magic-6') || doc.getElementById('tg-magic-1') || null;
      }
      if (item.src) {
        const hit = doc.getElementById(item.src);
        if (hit) return hit;
      }
      if (item.k === 'recap') {
        const r = doc.getElementById('tg-rakuen-home-recap');
        if (r) return r;
      }
      let re = null;
      if (item.k === 'bonus') re = /签到/;
      else if (item.k === 'scratch') re = /刮/;
      else if (item.k === 'weekly') re = /分红/;
      else if (item.k === 'holiday') re = /福利/;
      else if (item.k === 'duel') re = /对战/;
      else if (item.k === 'fav') re = /收藏/;
      else if (item.k === 'tarot') re = /塔罗/;
      else if (item.k === 'recap') re = /年度回顾/;
      if (!re) return null;
      const box = doc.getElementById('tg-rakuen-home-user-info-box');
      const scope = item.k === 'recap' ? box : (doc.getElementById('tg-rakuen-home-user-actions') || box);
      if (!scope) return null;
      const list = scope.querySelectorAll('button');
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (b.closest && b.closest('#tgtk-home-bar')) continue;
        if (re.test(String(b.textContent || '').trim())) return b;
      }
    } catch (e) {}
    return null;
  }
  function tghLabel(item, src) {
    let t = String((src && src.textContent) || '').replace(/\s+/g, ' ').trim();
    if (item.k === 'bonus') {
      if (/签到奖励|每日签到/.test(t)) t = '签到';
      else if (/已领取|已签到/.test(t)) t = '已签到';
      else if (/明天再来/.test(t)) t = '明天再来';
    }
    return t || item.label || '';
  }
  function tghApplyFold(doc, box, open) {
    try {
      const want = !!open;
      const cur = box.getAttribute('data-tgh-open');
      const v = want ? '1' : '0';
      if (cur !== v) box.setAttribute('data-tgh-open', v);
      const b = box.querySelector('#tgtk-home-toggle');
      if (b) {
        const t = b.querySelector('.tgtk-htxt');
        const label = want ? '收起' : '功能';
        if (t && t.textContent !== label) t.textContent = label;
        const aria = want ? 'true' : 'false';
        if (b.getAttribute('aria-expanded') !== aria) b.setAttribute('aria-expanded', aria);
      }
    } catch (e) {}
  }
  function tghMakeToggle(doc, box) {
    const b = doc.createElement('button');
    b.id = 'tgtk-home-toggle';
    b.type = 'button';
    b.setAttribute('aria-controls', 'tgtk-home-bar');
    const txt = doc.createElement('span');
    txt.className = 'tgtk-htxt';
    txt.textContent = '功能';
    b.appendChild(txt);
    const ic = tghSvg(doc, 'chev');
    if (ic) {
      ic.setAttribute('class', 'tgtk-hchev');
      b.appendChild(ic);
    }
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const nv = !tghOpen();
      tghSave(nv);
      tghApplyFold(doc, box, nv);
    });
    return b;
  }
  function tghMakeBar(doc) {
    const bar = doc.createElement('div');
    bar.id = 'tgtk-home-bar';
    const sep = doc.createElement('div');
    sep.id = 'tgtk-home-sep';
    const row = doc.createElement('div');
    row.id = 'tgtk-home-actions';
    bar.appendChild(sep);
    bar.appendChild(row);
    return bar;
  }
  function tghSyncBar(doc, box) {
    const bar = box.querySelector('#tgtk-home-bar');
    const row = bar && bar.querySelector('#tgtk-home-actions');
    if (!row) return;
    const raw = [];
    for (const item of TG_HOME_BTNS) {
      if (item.sep) { raw.push({ sep: true }); continue; }
      let src = null;
      if (!item.own) {
        src = tghSrc(doc, item);
        if (!src) continue; // 原按钮不存在（或当前用户不显示）→ 我们也不显示
      }
      let label = item.label || '';
      if (item.dyn) label = tghLabel(item, src);
      if (src) {
        try {
          const cs = doc.defaultView && doc.defaultView.getComputedStyle ? doc.defaultView.getComputedStyle(src) : null;
          if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) continue;
        } catch (e) {}
      }
      raw.push({ item, label, dim: !!(item.dyn && /已领取|已签到|明天再来/.test(label)) });
    }
    const out = [];
    let hasPrev = false, pendingSep = false;
    for (const x of raw) {
      if (x.sep) { if (hasPrev) pendingSep = true; continue; }
      if (pendingSep && hasPrev) out.push({ sep: true });
      pendingSep = false;
      hasPrev = true;
      out.push(x);
    }
    const sig = out.map((x) => (x.sep ? '|' : x.item.k + ':' + x.label + (x.dim ? '*' : ''))).join(',');
    if (row.dataset.tghSig === sig) return;
    row.dataset.tghSig = sig;
    row.textContent = '';
    for (const x of out) {
      if (x.sep) {
        const s = doc.createElement('span');
        s.className = 'tgtk-hsep';
        s.setAttribute('aria-hidden', 'true');
        row.appendChild(s);
        continue;
      }
      const it = x.item;
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'tgtk-hbtn' + (it.pri ? ' pri' : '') + (it.soft ? ' soft' : '') + (x.dim ? ' dim' : '');
      b.dataset.k = it.k;
      const ic = it.icon ? tghSvg(doc, it.icon) : null;
      if (ic) {
        if (it.tone && !it.pri) ic.setAttribute('class', 'i-' + it.tone);
        b.appendChild(ic);
      }
      const sp = doc.createElement('span');
      sp.textContent = x.label || '';
      b.appendChild(sp);
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (it.own) { tghAssetOpen(doc, it.own); return; }
        const src = tghSrc(doc, it);
        if (src) { try { src.click(); } catch (err) {} }
      });
      row.appendChild(b);
    }
  }
  function tghSync(doc, box) {
    const open = tghOpen();
    let tg = box.querySelector('#tgtk-home-toggle');
    if (!tg) {
      const old = doc.getElementById('tgtk-home-toggle');
      if (old && old.parentNode !== box) { try { old.remove(); } catch (e) {} }
      tg = tghMakeToggle(doc, box);
      box.appendChild(tg);
    }
    let bar = box.querySelector('#tgtk-home-bar');
    if (!bar) {
      const old = doc.getElementById('tgtk-home-bar');
      if (old && old.parentNode !== box) { try { old.remove(); } catch (e) {} }
      bar = tghMakeBar(doc);
      box.appendChild(bar);
    }
    try {
      const testBtn = box.querySelector('#tg-rakuen-home-test-button');
      if (testBtn) {
        const t = String(testBtn.textContent || '');
        if (t.indexOf('[') >= 0 && /^\s*\[?\s*股息预测\s*\]?\s*$/.test(t)) testBtn.textContent = '股息预测';
      }
    } catch (e) {}
    tghApplyFold(doc, box, open);
    tghSyncBar(doc, box);
  }
  const TGH_TAB_LABELS = {
    bid: ['我的买单', '买单'],
    ask: ['我的卖单', '卖单'],
    auction: ['我的拍卖', '我的竞拍', '竞拍'],
    log: ['资金日志'],
    item: ['我的道具', '道具'],
  };
  let tghAssetOpenSeq = 0;
  function tghAssetDialog(doc) {
    try {
      const list = doc.querySelectorAll('dialog[open]');
      for (let i = list.length - 1; i >= 0; i--) {
        const dlg = list[i];
        let nav = dlg.querySelector('#tg-tabs-nav');
        if (!nav) {
          const txt = String(dlg.textContent || '');
          if (/资金日志/.test(txt) && /我的买单|我的卖单/.test(txt)) nav = dlg;
        }
        if (!nav) continue;
        let btns = Array.from(nav.querySelectorAll('button,[role="tab"]')).filter((b) =>
          /资金日志|我的拍卖|我的买单|我的卖单|我的道具|竞拍/.test(String(b.textContent || '').trim())
        );
        if (!btns.length) continue;
        return { dlg, nav, btns };
      }
    } catch (e) {}
    return null;
  }
  function tghAssetKindOf(label) {
    const t = String(label || '').trim();
    if (/资金日志/.test(t)) return 'log';
    if (/我的拍卖|竞拍/.test(t)) return 'auction';
    if (/我的买单|^买单$/.test(t)) return 'bid';
    if (/我的卖单|^卖单$/.test(t)) return 'ask';
    if (/我的道具|^道具$/.test(t)) return 'item';
    return '';
  }
  function tghAssetOpen(doc, kind) {
    const seq = ++tghAssetOpenSeq;
    let bal = null;
    try {
      bal = doc.getElementById('tg-rakuen-home-balance');
      if (!bal) bal = doc.querySelector('#tg-rakuen-home-user-info-box button[title*="资金日志"], #tg-rakuen-home-user-info-box button[aria-label*="资金日志"]');
    } catch (e) {}
    if (!bal) return;
    try { bal.click(); } catch (e) { return; }
    const names = TGH_TAB_LABELS[kind] || TGH_TAB_LABELS.log;
    let tries = 0;
    const step = () => {
      if (seq !== tghAssetOpenSeq) return;
      tries++;
      let hit = tghAssetDialog(doc);
      if (!hit && doc !== HDOC) hit = tghAssetDialog(HDOC);
      if (hit) {
        let btn = null;
        for (const nm of names) {
          btn = hit.btns.find((b) => String(b.textContent || '').trim() === nm);
          if (btn) break;
        }
        if (!btn) {
          for (const nm of names) {
            btn = hit.btns.find((b) => String(b.textContent || '').includes(nm));
            if (btn) break;
          }
        }
        if (btn) { try { btn.click(); } catch (e) {} }
        setTimeout(() => { try { tghAssetTick(); } catch (e) {} }, 60);
        return;
      }
      if (tries < 20) setTimeout(step, 50);
    };
    setTimeout(step, 30);
  }
  const TGH_ASSET_HOOKS = { log: null, auction: null, bid: null, ask: null, item: null };
  let tghAssetMo = null, tghAssetRoot = null, tghAssetTimer = 0;
  function tghAssetActiveKind(info) {
    try {
      const on = info.btns.find((b) => {
        const cls = String(b.className || '');
        return /bgm-color|bgm-border-color/.test(cls) || b.getAttribute('aria-selected') === 'true';
      });
      const k = on ? tghAssetKindOf(on.textContent) : '';
      if (k) return { kind: k, btn: on };
    } catch (e) {}
    return { kind: '', btn: null };
  }
  function tghAssetTick() {
    const hooks = TGH_ASSET_HOOKS;
    if (!hooks.log && !hooks.auction && !hooks.bid && !hooks.ask && !hooks.item) return;
    let doc = null, info = null;
    for (const d of allDocs()) {
      info = tghAssetDialog(d);
      if (info) { doc = d; break; }
    }
    if (!info || !doc) {
      if (tghAssetMo) { try { tghAssetMo.disconnect(); } catch (e) {} tghAssetMo = null; tghAssetRoot = null; }
      return;
    }
    const act = tghAssetActiveKind(info);
    const kind = act.kind || 'log';
    info.kind = kind;
    info.tabBtn = act.btn || null;
    try { info.content = info.dlg.querySelector('#tg-tabs-content'); } catch (e) {}
    if (tghAssetRoot !== info.dlg) {
      if (tghAssetMo) { try { tghAssetMo.disconnect(); } catch (e) {} }
      tghAssetRoot = info.dlg;
      const MO = (doc.defaultView && doc.defaultView.MutationObserver) || window.MutationObserver;
      if (MO) {
        tghAssetMo = new MO(() => {
          if (tghAssetTimer) return;
          tghAssetTimer = setTimeout(() => { tghAssetTimer = 0; try { tghAssetTick(); } catch (e) {} }, 80);
        });
        try { tghAssetMo.observe(info.dlg, { childList: true, subtree: true }); } catch (e) { tghAssetMo = null; }
      }
    }
    const hook = hooks[kind];
    if (typeof hook === 'function') {
      try { hook(doc, info); } catch (e) {}
    }
  }
  const TGH_WFOLD_LS = 'tgtk:wealthfold:v1';
  function tghWealthFold() {
    try { return HWIN.localStorage.getItem(TGH_WFOLD_LS) === '1'; } catch (e) { return false; }
  }
  function tghWealthSave(v) {
    try { HWIN.localStorage.setItem(TGH_WFOLD_LS, v ? '1' : '0'); } catch (e) {}
  }
  function tghWealthSvg(doc, name) {
    const wrap = doc.createElement('span');
    wrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TG_HOME_ICO[name] || '') + '</svg>';
    return wrap.firstChild;
  }
  function tghWealthApply(doc, mine, folded) {
    try {
      const fold = !!folded;   // true = 收起
      const open = !fold;      // 展开态
      const v = fold ? '0' : '1';
      if (mine.getAttribute('data-tgh-open') !== v) mine.setAttribute('data-tgh-open', v);
      if (mine.classList.contains('tgh-wfold-off') !== fold) mine.classList.toggle('tgh-wfold-off', fold);
      const b = mine.querySelector(':scope > .tgh-wfold');
      if (b) {
        const t = b.querySelector('.tgh-wtxt');
        const label = open ? '收起' : '展开';
        if (t && t.textContent !== label) t.textContent = label;
        if (b.getAttribute('data-open') !== v) b.setAttribute('data-open', v);
        const aria = open ? 'true' : 'false';
        if (b.getAttribute('aria-expanded') !== aria) b.setAttribute('aria-expanded', aria);
      }
      const sum = mine.querySelector(':scope > .tgh-wsum');
      if (sum) {
        const tagEl = mine.querySelector('.tag');
        const totEl = mine.querySelector('.total');
        const tag = tagEl ? String(tagEl.textContent || '').trim() : '';
        const tot = totEl ? String(totEl.textContent || '').trim() : '';
        const sig = tag + '|' + tot;
        if (sum.dataset.sig !== sig) {
          sum.dataset.sig = sig;
          sum.textContent = '';
          const b1 = doc.createElement('span');
          b1.textContent = tag;
          const b2 = doc.createElement('b');
          b2.textContent = tot;
          sum.appendChild(b1); sum.appendChild(b2);
        }
      }
    } catch (e) {}
  }
  let tghWealthMo = null, tghWealthMoRoot = null, tghWealthTimer = 0;
  let tghBoxCache = null, tghBoxDoc = null, tghWealthCache = null, tghWealthDoc = null;
  function tghWealthTick() {
    let host = null, doc = null;
    if (tghWealthCache && tghWealthCache.isConnected && tghWealthCache.shadowRoot) {
      host = tghWealthCache; doc = tghWealthDoc;
    } else {
      tghWealthCache = null; tghWealthDoc = null;
      for (const d of allDocs()) {
        try {
          const h = d.getElementById('tg-home-wealth');
          if (h && h.shadowRoot) { host = h; doc = d; tghWealthCache = h; tghWealthDoc = d; break; }
        } catch (e) {}
      }
    }
    if (!host) return;
    const root = host.shadowRoot;
    try {
      const MO = (doc.defaultView && doc.defaultView.MutationObserver) || window.MutationObserver;
      if (MO && tghWealthMoRoot !== root) {
        if (tghWealthMo) { try { tghWealthMo.disconnect(); } catch (e) {} }
        tghWealthMoRoot = root;
        tghWealthMo = new MO(() => {
          if (tghWealthTimer) return;
          tghWealthTimer = setTimeout(() => { tghWealthTimer = 0; try { tghWealthTick(); } catch (e) {} }, 20);
        });
        try { tghWealthMo.observe(root, { childList: true, subtree: true }); } catch (e) { tghWealthMo = null; tghWealthMoRoot = null; }
      }
    } catch (e) {}
    try {
      if (!root.getElementById('tgh-wealth-style')) {
        const st = doc.createElement('style');
        st.id = 'tgh-wealth-style';
        st.textContent = TGH_WEALTH_CSS;
        (root.head || root).appendChild(st);
      }
    } catch (e) {}
    const mine = root.getElementById('mine');
    if (!mine) return;
    if (!mine.querySelector('.total')) return;
    let btn = mine.querySelector(':scope > .tgh-wfold');
    if (!btn) {
      btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'tgh-wfold';
      btn.title = '收起 / 展开「我的资产」面板';
      const txt = doc.createElement('span');
      txt.className = 'tgh-wtxt';
      txt.textContent = '收起';
      btn.appendChild(txt);
      const ic = tghWealthSvg(doc, 'chev');
      if (ic) btn.appendChild(ic);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nv = !tghWealthFold();
        tghWealthSave(nv);
        const ms = host.shadowRoot ? host.shadowRoot.getElementById('mine') : null;
        if (ms) tghWealthApply(doc, ms, nv);
      });
      mine.appendChild(btn);
    }
    if (!mine.querySelector(':scope > .tgh-wsum')) {
      const sum = doc.createElement('div');
      sum.className = 'tgh-wsum';
      mine.appendChild(sum);
    }
    tghWealthApply(doc, mine, tghWealthFold());
  }
  let tghMo = null, tghMoTarget = null, tghMoTimer = 0;
  function tghTick() {
    let box = null, doc = null;
    if (tghBoxCache && tghBoxCache.isConnected) {
      box = tghBoxCache; doc = tghBoxDoc;
    } else {
      tghBoxCache = null; tghBoxDoc = null;
      for (const d of allDocs()) {
        try {
          const b = d.getElementById('tg-rakuen-home-user-info-box');
          if (b) { box = b; doc = d; tghBoxCache = b; tghBoxDoc = d; break; }
        } catch (e) {}
      }
    }
    if (!box) {
      if (tghMo) { try { tghMo.disconnect(); } catch (e) {} tghMo = null; tghMoTarget = null; }
      try { tghWealthTick(); } catch (e) {}
      return;
    }
    tghStyle(doc);
    try { tghSync(doc, box); } catch (e) {}
    try {
      const MO = (doc.defaultView && doc.defaultView.MutationObserver) || window.MutationObserver;
      const wrap = box.parentNode;
      if (MO && wrap && tghMoTarget !== wrap) {
        if (tghMo) { try { tghMo.disconnect(); } catch (e) {} }
        tghMoTarget = wrap;
        tghMo = new MO(() => {
          if (tghMoTimer) return;
          tghMoTimer = setTimeout(() => { tghMoTimer = 0; try { tghTick(); } catch (e) {} }, 20);
        });
        try {
          tghMo.observe(wrap, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        } catch (e) { tghMo = null; tghMoTarget = null; }
      }
    } catch (e) {}
    try { tghAssetTick(); } catch (e) {}
    try { tghWealthTick(); } catch (e) {}
  }
  try {
    if (location.protocol === 'file:' || /(?:^|[?&])tgh-test=1/.test(location.search)) {
      window.__TGH_T__ = {
        ver: TGH_VERSION,
        fold: tghOpen,
        assetDialog: (d) => tghAssetDialog(d || HDOC),
        assetKindOf: tghAssetKindOf,
        openAsset: tghAssetOpen,
        hooks: TGH_ASSET_HOOKS,
        wealthFold: tghWealthFold,
        wealthTick: tghWealthTick,
      };
    }
  } catch (e) {}
  let tghRunning = false;
  let tghTimer = 0;
  function tghStop() {
    tghRunning = false;
    if (tghTimer) { try { clearInterval(tghTimer); } catch (e) {} tghTimer = 0; }
    if (tghMoTimer) { try { clearTimeout(tghMoTimer); } catch (e) {} tghMoTimer = 0; }
    if (tghAssetTimer) { try { clearTimeout(tghAssetTimer); } catch (e) {} tghAssetTimer = 0; }
    if (tghWealthTimer) { try { clearTimeout(tghWealthTimer); } catch (e) {} tghWealthTimer = 0; }
    try { if (tghMo) tghMo.disconnect(); } catch (e) {}
    try { if (tghAssetMo) tghAssetMo.disconnect(); } catch (e) {}
    try { if (tghWealthMo) tghWealthMo.disconnect(); } catch (e) {}
    tghMo = null; tghMoTarget = null;
    tghAssetMo = null; tghAssetRoot = null;
    tghWealthMo = null; tghWealthMoRoot = null;
    for (const d of allDocs()) {
      try { const st = d.getElementById('tgtk-home-style'); if (st) st.remove(); } catch (e) {}
      try { const st = d.getElementById('tgh-wealth-style'); if (st) st.remove(); } catch (e) {}
      try { d.querySelectorAll('#tgtk-home-toggle, #tgtk-home-bar').forEach((n) => n.remove()); } catch (e) {}
      try {
        const b = d.getElementById('tg-rakuen-home-user-info-box');
        if (b) b.removeAttribute('data-tgh-open');
      } catch (e) {}
      try {
        const tb = d.querySelector('#tg-rakuen-home-test-button');
        if (tb && String(tb.textContent || '').trim() === '股息预测') tb.textContent = '[股息预测]';
      } catch (e) {}
      try {
        const h = d.getElementById('tg-home-wealth');
        const root = h && h.shadowRoot;
        const mine = root && root.getElementById('mine');
        if (mine) {
          mine.classList.remove('tgh-wfold-off');
          mine.removeAttribute('data-tgh-open');
          mine.querySelectorAll(':scope > .tgh-wfold, :scope > .tgh-wsum').forEach((n) => n.remove());
        }
      } catch (e) {}
    }
  }
  function tghStart() {
    if (tghRunning) return;
    tghRunning = true;
    tghTick();
    if (!tghTimer) tghTimer = setInterval(() => { try { if (!HDOC.hidden) tghTick(); } catch (e) {} }, 1200);
  }
  try {
    window.__TGH_CTL__ = { version: TGH_VERSION, start: tghStart, stop: tghStop, running: () => tghRunning };
  } catch (e) {}
  tghStart();
})();
