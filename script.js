:root{--bg:#0b0c10;--s1:#13151c;--s2:#1b1e28;--ln:#272b38;--tx:#f4efe6;--mu:#9a968d;--gold:#e2b96f;--mint:#7fd1b9;--rose:#e8837c;--hd:'DM Serif Display',serif}
*{box-sizing:border-box}html{color-scheme:dark}
body{margin:0;color:var(--tx);font:15px/1.6 'Plus Jakarta Sans',sans-serif;background:var(--bg);background-image:radial-gradient(ellipse 70% 35% at 50% -10%,#e2b96f1c,transparent)}
button,input,textarea,select{font:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
h1,h2,h3{font-family:var(--hd);font-weight:400;margin:0;letter-spacing:.01em}
.nav{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:28px;padding:0 5%;height:68px;background:#0b0c10ec;backdrop-filter:blur(14px);border-bottom:1px solid var(--ln)}
.logo{font:400 26px var(--hd);white-space:nowrap}.logo span{color:var(--gold)}
nav{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin-left:auto}nav::-webkit-scrollbar{display:none}
nav button{border:0;background:none;color:var(--mu);padding:10px 14px;font-weight:600;border-radius:10px;white-space:nowrap;transition:.2s}
nav button:hover{color:var(--tx)}nav button.active{color:var(--gold);background:#e2b96f18}
.wrap{max-width:880px;margin:0 auto;padding:0 5%}
.head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:30px 0 22px}
#today{font:400 24px var(--hd);color:var(--tx)}
.top-actions{display:flex;gap:12px;align-items:center}#save-status{font-size:12px;color:var(--mint)}
.ghost,.gold{border-radius:11px;padding:10px 16px;font-weight:700;transition:.2s}
.ghost{background:transparent;border:1px solid var(--ln);color:var(--tx)}.ghost:hover{border-color:var(--gold);color:var(--gold)}
.gold{border:0;background:var(--gold);color:#17130a}.gold:hover{filter:brightness(1.08);transform:translateY(-1px)}
#content{display:flex;flex-direction:column;gap:28px;padding-bottom:50px;animation:in .4s ease}
@keyframes in{from{opacity:0;transform:translateY(8px)}}
.panel{background:var(--s1);border:1px solid var(--ln);border-radius:20px;padding:28px}
.panel>h2{font-size:24px;margin-bottom:4px}.sub{color:var(--mu);margin:0 0 18px}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px}
input,select,textarea{width:100%;background:var(--bg);border:1px solid var(--ln);border-radius:11px;padding:12px;color:var(--tx);margin:6px 0 14px}
input:focus,textarea:focus,select:focus{border-color:var(--gold);outline:0}
textarea{min-height:110px;resize:vertical}label{font-size:12px;color:var(--mu)}
input[type=checkbox]{width:22px;height:22px;margin:0;accent-color:var(--gold);flex:none}
.li{display:flex;align-items:flex-start;gap:14px;padding:16px 0;border-bottom:1px solid var(--ln)}.li:last-child{border:0}
.em{font-size:24px;line-height:1.3}.tx{flex:1;min-width:0}.tx b{font-weight:600;transition:.25s}
.tx small{display:block;color:var(--mu)}.note{color:var(--gold);font-size:13px;margin:4px 0 0;white-space:pre-wrap}
.li.done .tx b{text-decoration:line-through;text-decoration-thickness:2px;color:var(--mu)}.li.done .em{opacity:.45}
.late small{color:var(--rose)}
.tag{font-size:11px;padding:2px 9px;border-radius:20px;background:#e2b96f1f;color:var(--gold);margin-left:6px}.tag.High{background:#e8837c26;color:var(--rose)}
.dots{border:0;background:none;color:var(--mu);font-size:20px;padding:0 8px;border-radius:8px}.dots:hover{color:var(--tx);background:var(--s2)}
#menu{position:absolute;display:none;z-index:40;background:var(--s2);border:1px solid var(--ln);border-radius:12px;padding:6px;min-width:140px;box-shadow:0 14px 40px #000a}
#menu button{border:0;background:none;color:var(--tx);text-align:left;padding:10px 12px;border-radius:8px}#menu button:hover{background:#ffffff10}
.card{border:1px solid var(--ln);border-radius:16px;padding:20px;background:var(--bg)}.grid2{display:grid;gap:18px}
.card h3{font-size:20px}.card textarea{min-height:90px;margin-bottom:10px}
.saveline{display:flex;align-items:center;gap:12px}.badge{font-size:12px;color:var(--mint)}.badge.un{color:var(--rose)}
footer{text-align:center;color:var(--mu);font-size:12px;padding:10px 0 30px}
/* mood */
.moods{display:flex;gap:10px;flex-wrap:wrap}
.moods button{flex:1;min-width:96px;background:var(--s2);border:1px solid var(--ln);color:var(--tx);padding:11px;border-radius:12px;font-weight:600;transition:.2s}
.moods button:hover,.moods button.on{border-color:var(--c);box-shadow:0 0 22px -8px var(--c)}
.mood-msg{margin:22px 0 0;text-align:center;font:400 22px/1.4 var(--hd);color:var(--tx);min-height:32px}
.mood-msg.show{animation:in .5s ease}
.stage{position:relative;width:min(240px,100%);aspect-ratio:1;margin:14px auto 0;--c:var(--gold);--dur:.9s;--ease:ease-in;--ring:lock}
.stage i{position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px;transform:rotate(var(--a)) translateX(108px);color:var(--c);opacity:.25}
.stage svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transform:rotate(180deg)}
.ring{position:absolute;inset:27%;border-radius:50%;border:2px solid var(--c);display:grid;place-items:center;font-size:38px;box-shadow:0 0 36px -8px var(--c)}
.ring::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid var(--c);opacity:0}
.stage.go .ring{animation:ringin .5s ease both,var(--ring) .7s ease calc(.5s + var(--dur)*.9)}
.stage.go .ring::after{animation:ripple .9s ease-out calc(.5s + var(--dur)*.9)}
.stage.go .ring b{animation:pop .5s calc(.5s + var(--dur)*.9) both}
.stage.go i{animation:fly var(--dur) var(--ease) .5s both}
.stage.go i:nth-child(3n){animation-delay:calc(.5s + var(--dur)*.25)}
@keyframes ringin{from{transform:scale(0);opacity:0}}
@keyframes fly{0%{transform:rotate(var(--a)) translateX(115px);opacity:0}20%{opacity:1}88%{opacity:1}100%{transform:rotate(var(--a)) translateX(68px);opacity:0}}
@keyframes ripple{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.7);opacity:0}}
@keyframes pop{from{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}to{transform:scale(1);opacity:1}}
@keyframes lock{40%{transform:scale(.9)}70%{transform:scale(1.06)}}
@keyframes breathe{50%{transform:scale(1.15)}}
@keyframes bounce{40%{transform:scale(1.2)}60%{transform:scale(.94)}80%{transform:scale(1.07)}}
@keyframes sink{50%{transform:scale(.92);opacity:.55}}
@keyframes shake{10%,30%{transform:translateX(-7px)}20%,40%{transform:translateX(7px)}}
/* full-screen mood effects */
#fx{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:60}
#fx span{position:absolute;left:var(--x);top:-12%;font-size:var(--s);line-height:1;opacity:0;will-change:transform;animation:var(--k) var(--d) linear var(--w) forwards}
#fx span.up{top:auto;bottom:-12%}
#fx svg{width:1em;height:1em;display:block;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
#fx .dn svg{transform:rotate(90deg)}
@keyframes rain{0%{transform:translateY(0);opacity:0}10%{opacity:.95}100%{transform:translateY(125vh);opacity:.95}}
@keyframes conf{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(125vh) rotate(720deg);opacity:1}}
@keyframes leaf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:.9}30%{transform:translate(40px,38vh) rotate(90deg)}60%{transform:translate(-30px,75vh) rotate(180deg)}100%{transform:translate(20px,125vh) rotate(300deg);opacity:.9}}
@keyframes rise{0%{transform:translate(0,0);opacity:0}15%{opacity:.85}85%{opacity:.85}100%{transform:translate(var(--sw,0),-125vh);opacity:0}}
/* timer */
.timer{display:grid;place-items:center;gap:14px;text-align:center}
.dial{position:relative;width:190px;height:190px}.dial svg{transform:rotate(-90deg)}
.dial circle{fill:none;stroke-width:7}.dial .bg{stroke:#ffffff12}.dial .fg{stroke:var(--gold);stroke-linecap:round;transition:stroke-dashoffset .5s linear}
#t-time{position:absolute;inset:0;display:grid;place-items:center;font:400 42px var(--hd);font-variant-numeric:tabular-nums}
.presets{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.presets button{background:var(--s2);border:1px solid var(--ln);color:var(--tx);border-radius:9px;padding:7px 12px;font-size:13px}.presets button.on{border-color:var(--gold);color:var(--gold)}
/* calendar */
.calhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center}
.cal .wd{font-size:12px;color:var(--mu);padding:6px 0}
.day{aspect-ratio:1;border-radius:12px;border:1px solid var(--ln);background:var(--bg);color:var(--tx);font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;touch-action:manipulation;user-select:none;transition:.15s}
.day:hover{border-color:var(--gold)}.day.now{background:var(--gold);color:#17130a;border-color:var(--gold)}
.day u{width:6px;height:6px;border-radius:50%;background:var(--mint);margin-top:3px;display:block}.day.now u{background:#17130a}
#toasts{position:fixed;right:16px;top:80px;z-index:70;display:grid;gap:10px}
.toast{background:var(--s2);border:1px solid var(--gold);border-radius:12px;padding:14px 18px;max-width:320px;animation:slide .4s cubic-bezier(.2,1.2,.4,1);box-shadow:0 12px 30px #000a}
@keyframes slide{from{transform:translateX(120%);opacity:0}}
.modal{display:none;position:fixed;inset:0;background:#000c;z-index:30;align-items:center;justify-content:center;padding:16px}.modal.show{display:flex}
.modal-box{background:var(--s1);border:1px solid var(--ln);border-radius:20px;padding:26px;width:min(500px,100%);max-height:90vh;overflow:auto;animation:in .25s}
.close{float:right;border:0;background:none;color:var(--tx);font-size:20px}
hr{border:0;border-top:1px solid var(--ln);margin:22px 0}
@media(max-width:760px){.nav{gap:12px;height:60px}.logo{font-size:22px}nav{margin-left:0}#today{font-size:20px}.panel{padding:20px}.head{padding:22px 0 16px}#save-status{display:none}.mood-msg{font-size:19px}}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
