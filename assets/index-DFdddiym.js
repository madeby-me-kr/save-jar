(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();const pt=[{id:"delivery",label:"배달 야식",shortLabel:"야식",amount:22e3,tone:"rose",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0Z"/><path d="M2 13h20"/><path d="M12 5V3"/><path d="M6 17h12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z"/></svg>'},{id:"transit",label:"택시 대신 대중교통",shortLabel:"택시",amount:14e3,tone:"blue",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/><path d="M7 17l-1.5 3"/><path d="M17 17l1.5 3"/></svg>'},{id:"coffee",label:"커피 한 잔",shortLabel:"커피",amount:5500,tone:"amber",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M4 8h13v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M8 3v2"/><path d="M12 3v2"/></svg>'},{id:"snack",label:"편의점 간식",shortLabel:"간식",amount:7e3,tone:"mint",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M10 12h4"/></svg>'},{id:"shopping",label:"충동 쇼핑",shortLabel:"쇼핑",amount:39e3,tone:"violet",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 13.5 11 15l3.5-3.5"/></svg>'},{id:"drinks",label:"술자리 패스",shortLabel:"술자리",amount:45e3,tone:"indigo",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12l-1.5 9a4.5 4.5 0 0 1-9 0L6 4Z"/><path d="M12 17v4"/><path d="M8 21h8"/><path d="M7 8h10"/></svg>'},{id:"subscription",label:"안 쓰는 구독 해지",shortLabel:"구독",amount:12900,tone:"teal",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/><path d="m14 14 3 3m0-3-3 3"/></svg>'},{id:"dessert",label:"카페 디저트",shortLabel:"디저트",amount:9500,tone:"slate",iconSvg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z"/><path d="M4 14c0-3 3-5 8-5s8 2 8 5"/><circle cx="12" cy="6" r="2"/></svg>'}],N=[{level:1,title:"지갑 수습생",minAmount:0,badgeColor:"#3182F6",badgeBg:"#EBF3FE"},{level:2,title:"배달 방어자",minAmount:5e4,badgeColor:"#009E80",badgeBg:"#E8F8F4"},{level:3,title:"텅장 수호자",minAmount:15e4,badgeColor:"#2563EB",badgeBg:"#E8F0FE"},{level:4,title:"월급 지배자",minAmount:35e4,badgeColor:"#6D28D9",badgeBg:"#F3EEFF"},{level:5,title:"짠테크 전설",minAmount:7e5,badgeColor:"#B45309",badgeBg:"#FEF3C7"}],Z={chicken:22e3,tokyoFlight:35e4,smartphone:125e4},It=["일","월","화","수","목","금","토"],Mt=[3e3,5e3,1e4,3e4],O={makerFooter:"불편해서만듦 · 소비 참기 저금통",conversionDisclaimer:"현재 월간 방어 금액을 12개월로 단순 산술 환산한 참고치예요."},tt="toss-save-jar:v1:records";function C(o=new Date){const e=o.getFullYear(),t=String(o.getMonth()+1).padStart(2,"0"),n=String(o.getDate()).padStart(2,"0");return`${e}-${t}-${n}`}function At(o=new Date){const e=o.getFullYear(),t=String(o.getMonth()+1).padStart(2,"0");return`${e}-${t}`}function f(o){return`${Math.round(o).toLocaleString("ko-KR")}원`}function Ft(o){const e=new Date(o),t=String(e.getHours()).padStart(2,"0"),n=String(e.getMinutes()).padStart(2,"0");return`${t}:${n}`}function Lt(o=new Date){const e=o.getFullYear(),t=String(o.getMonth()+1).padStart(2,"0"),n=String(o.getDate()).padStart(2,"0");return`${e}.${t}.${n}`}function Dt(){try{const o=window.localStorage.getItem(tt);if(!o)return[];const e=JSON.parse(o);return Array.isArray(e)?e.filter(t=>typeof t=="object"&&t!==null&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.amount=="number"&&Number.isFinite(t.amount)&&t.amount>0&&typeof t.timestamp=="number"&&typeof t.dateKey=="string"):[]}catch{return[]}}function et(o){try{window.localStorage.setItem(tt,JSON.stringify(o))}catch{}}function Rt(){try{window.localStorage.removeItem(tt)}catch{}}function Pt(o){const e=o.now??new Date,t=o.label.trim().slice(0,24)||"직접 입력",n=(o.shortLabel??t).trim().slice(0,8)||t;return{id:`${e.getTime()}-${Math.random().toString(36).slice(2,8)}`,label:t,shortLabel:n,amount:Math.max(100,Math.round(o.amount)),categoryId:o.categoryId,timestamp:e.getTime(),dateKey:C(e)}}function Nt(o,e=new Date){const t=C(e);return o.filter(n=>n.dateKey===t).sort((n,a)=>a.timestamp-n.timestamp)}function Ht(o,e=new Date){const t=At(e);return o.filter(n=>n.dateKey.startsWith(t))}function X(o){return o.reduce((e,t)=>e+t.amount,0)}function ot(o){let e=0;for(let d=0;d<N.length;d+=1)o>=N[d].minAmount&&(e=d);const t=N[e],n=N[e+1]??null;if(!n)return{level:t.level,title:t.title,minAmount:t.minAmount,nextAmount:null,nextTitle:null,progressPercent:100,remainingAmount:0,badgeColor:t.badgeColor,badgeBg:t.badgeBg};const a=n.minAmount-t.minAmount,s=Math.max(0,o-t.minAmount),l=Math.min(100,Math.round(s/a*100)),c=Math.max(0,n.minAmount-o);return{level:t.level,title:t.title,minAmount:t.minAmount,nextAmount:n.minAmount,nextTitle:n.title,progressPercent:l,remainingAmount:c,badgeColor:t.badgeColor,badgeBg:t.badgeBg}}function ht(o){const e=Math.max(0,o)*12,t=e/Z.chicken,n=e/Z.tokyoFlight,a=Math.round(e/Z.smartphone*100);return{annualizedAmount:e,chickenCount:t,tokyoFlights:n,smartphonePercent:a}}function Q(o){return o<=0?"0":o>=10?Math.floor(o).toLocaleString("ko-KR"):o.toFixed(1).replace(/\.0$/,"")}function jt(o,e=new Date){const t=new Map;for(const a of o){const s=t.get(a.dateKey)??{amount:0,count:0};t.set(a.dateKey,{amount:s.amount+a.amount,count:s.count+1})}const n=[];for(let a=6;a>=0;a-=1){const s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-a),l=C(s),c=t.get(l);n.push({dateKey:l,dayLabel:It[s.getDay()],dayNum:s.getDate(),isToday:a===0,savedAmount:c?.amount??0,count:c?.count??0,defended:(c?.count??0)>0})}return n}function qt(o,e=new Date){const t=new Set(o.map(a=>a.dateKey));let n=0;for(let a=0;a<365;a+=1){const s=new Date(e.getFullYear(),e.getMonth(),e.getDate()-a),l=C(s);if(t.has(l))n+=1;else break}return n}const $=1080,z=1350,g='"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';function vt(o){const e=[];for(const t of o)if(e.includes(t.shortLabel)||e.push(t.shortLabel),e.length>=3)break;return e.join("·")}function bt(o){const e=ot(o.allTimeTotal),t=vt(o.todayRecords);return o.todayTotal>0?["[오늘의 텅장 방어 영수증]",`나 오늘 ${t} ${f(o.todayTotal)} 참음! 넌 오늘 얼마 방어함?`,`이번 달 누적 ${f(o.monthTotal)} · Lv.${e.level} ${e.title}`,O.makerFooter].join(`
`):["[오늘의 텅장 방어 영수증]","오늘 첫 소비 방어 도전 시작! 넌 오늘 얼마 방어함?",`이번 달 누적 ${f(o.monthTotal)} · Lv.${e.level} ${e.title}`,O.makerFooter].join(`
`)}function I(o,e,t,n,a,s){const l=Math.min(s,n/2,a/2);o.beginPath(),o.moveTo(e+l,t),o.lineTo(e+n-l,t),o.quadraticCurveTo(e+n,t,e+n,t+l),o.lineTo(e+n,t+a-l),o.quadraticCurveTo(e+n,t+a,e+n-l,t+a),o.lineTo(e+l,t+a),o.quadraticCurveTo(e,t+a,e,t+a-l),o.lineTo(e,t+l),o.quadraticCurveTo(e,t,e+l,t),o.closePath()}function dt(o,e,t,n,a,s,l,c){const d=Math.floor(n/l),p=n/d,b=t+a;o.beginPath(),o.moveTo(e+s,t),o.lineTo(e+n-s,t),o.quadraticCurveTo(e+n,t,e+n,t+s),o.lineTo(e+n,b-c);for(let r=d;r>0;r-=1){const m=e+r*p,T=m-p/2,E=m-p;o.lineTo(T,b),o.lineTo(E,b-c)}o.lineTo(e,t+s),o.quadraticCurveTo(e,t,e+s,t),o.closePath()}function ct(o,e,t,n){o.save(),o.strokeStyle="#D5DCE4",o.lineWidth=3,o.setLineDash([12,10]),o.beginPath(),o.moveTo(e,n),o.lineTo(t,n),o.stroke(),o.restore()}function H(o,e,t){if(o.measureText(e).width<=t)return e;let n=e;for(;n.length>1&&o.measureText(`${n}…`).width>t;)n=n.slice(0,-1);return`${n}…`}function Kt(o,e){o.width=$,o.height=z;const t=o.getContext("2d");if(!t)return;const n=e.now??new Date,a=ot(e.allTimeTotal),s=ht(e.monthTotal),l=t.createLinearGradient(0,0,$,z);l.addColorStop(0,"#E8F1FD"),l.addColorStop(.55,"#EEF4F8"),l.addColorStop(1,"#E3F5F0"),t.fillStyle=l,t.fillRect(0,0,$,z),t.save(),t.fillStyle="rgba(49, 130, 246, 0.10)",t.beginPath(),t.arc(980,120,220,0,Math.PI*2),t.fill(),t.fillStyle="rgba(0, 180, 147, 0.10)",t.beginPath(),t.arc(110,1260,230,0,Math.PI*2),t.fill(),t.restore();const c=76,d=64,p=928,b=1222,r=136,m=808;t.save(),t.shadowColor="rgba(25, 31, 40, 0.10)",t.shadowBlur=42,t.shadowOffsetY=18,t.fillStyle="#FFFFFF",dt(t,c,d,p,b,36,26,15),t.fill(),t.restore(),t.save(),dt(t,c,d,p,b,36,26,15),t.clip();const T=t.createLinearGradient(c,d,c+p,d);T.addColorStop(0,"#3182F6"),T.addColorStop(1,"#00B493"),t.fillStyle=T,t.fillRect(c,d,p,14),t.restore(),t.save();const E="오늘의 텅장 방어 영수증";t.font=`700 28px ${g}`;const A=t.measureText(E).width+44,S=52;I(t,r,118,A,S,26),t.fillStyle="#EBF3FE",t.fill(),t.fillStyle="#3182F6",t.textBaseline="middle",t.textAlign="left",t.fillText(E,r+22,118+S/2+1),t.fillStyle="#8B95A1",t.font=`600 26px ${g}`,t.textAlign="right",t.fillText(Lt(n),r+m,118+S/2+1),t.restore(),t.save(),t.textAlign="left",t.textBaseline="alphabetic";const F=vt(e.todayRecords),L=e.todayTotal>0?`나 오늘 ${F}`:"오늘 첫 소비 방어",D=e.todayTotal>0?`${f(e.todayTotal)} 참음!`:"지금 바로 시작!";t.fillStyle="#191F28",t.font=`800 50px ${g}`,t.fillText(H(t,L,m),r,240),t.fillStyle="#3182F6",t.font=`900 66px ${g}`,t.fillText(H(t,D,m),r,318),t.fillStyle="#00B493",t.font=`800 36px ${g}`,t.fillText("넌 오늘 얼마 방어함?",r,376),t.restore(),ct(t,r,r+m,416);const x=24,u=(m-x)/2,nt=128,W=446;[{label:"오늘 방어 금액",value:f(e.todayTotal),accent:"#3182F6"},{label:"이번 달 누적 방어",value:f(e.monthTotal),accent:"#191F28"}].forEach((v,y)=>{const P=r+y*(u+x);t.save(),I(t,P,W,u,nt,24),t.fillStyle="#F7F9FB",t.fill(),t.fillStyle="#6B7684",t.font=`600 24px ${g}`,t.textAlign="left",t.textBaseline="alphabetic",t.fillText(v.label,P+28,W+46),t.fillStyle=v.accent,t.font=`800 38px ${g}`,t.fillText(H(t,v.value,u-56),P+28,W+100),t.restore()});const at=626;t.save(),t.fillStyle="#4E5968",t.font=`700 26px ${g}`,t.textAlign="left",t.fillText("오늘 참은 항목",r,at),t.fillStyle="#8B95A1",t.font=`600 24px ${g}`,t.textAlign="right",t.fillText(`총 ${e.todayRecords.length}건`,r+m,at),t.restore();const R=5,U=678,Et=56;if(e.todayRecords.length===0)t.save(),I(t,r,U-22,m,148,22),t.fillStyle="#F9FAFB",t.fill(),t.fillStyle="#8B95A1",t.font=`600 28px ${g}`,t.textAlign="center",t.textBaseline="middle",t.fillText("버튼 한 번으로 오늘의 첫 방어를 기록해 보세요",r+m/2,U+52),t.restore();else{const v=e.todayRecords.slice(0,R),y=e.todayRecords.slice(R);(y.length>0?[...v.slice(0,R-1).map(h=>({label:h.label,amount:h.amount,isSummary:!1})),{label:`외 ${y.length+1}건 추가 방어`,amount:y.reduce((h,V)=>h+V.amount,0)+v[R-1].amount,isSummary:!0}]:v.map(h=>({label:h.label,amount:h.amount,isSummary:!1}))).forEach((h,V)=>{const _=U+V*Et;t.save(),t.fillStyle=h.isSummary?"#8B95A1":"#00B493",t.beginPath(),t.arc(r+10,_-9,6,0,Math.PI*2),t.fill(),t.fillStyle=h.isSummary?"#6B7684":"#191F28",t.font=`${h.isSummary?"600":"700"} 28px ${g}`,t.textAlign="left",t.textBaseline="alphabetic",t.fillText(H(t,h.label,m-240),r+32,_),t.fillStyle="#191F28",t.font=`800 28px ${g}`,t.textAlign="right",t.fillText(`+${f(h.amount)}`,r+m,_),t.restore()})}ct(t,r,r+m,964);const B=994,St=122;t.save(),I(t,r,B,m,St,24),t.fillStyle="#F2F7FF",t.fill(),t.strokeStyle="#DCE9FD",t.lineWidth=2,t.stroke();const st=`Lv.${a.level} ${a.title}`;t.font=`800 26px ${g}`;const xt=t.measureText(st).width+36;I(t,r+26,B+22,xt,44,22),t.fillStyle="#3182F6",t.fill(),t.fillStyle="#FFFFFF",t.textAlign="left",t.textBaseline="middle",t.fillText(st,r+44,B+45),t.fillStyle="#4E5968",t.font=`700 24px ${g}`,t.textBaseline="alphabetic";const Bt=e.streakDays>0?`연속 방어 D+${e.streakDays} 진행 중`:"오늘부터 방어 스트릭 시작";t.fillText(Bt,r+28,B+102),t.textAlign="right",t.fillStyle="#6B7684",t.font=`600 22px ${g}`,t.fillText("1년 유지 단순 환산",r+m-28,B+46),t.fillStyle="#191F28",t.font=`800 30px ${g}`;const wt=Q(s.chickenCount);t.fillText(`치킨 ${wt}마리`,r+m-28,B+94),t.restore();const Ct=1144,$t=42,it=[4,2,6,3,2,5,2,3,6,2,4,2,3,5,2,6,3,2,4,3,2,5,4,2,6,2,3,4,2,5,3,2,4],lt=320/it.reduce((v,y)=>v+y+3,0);let rt=$/2-160;t.save(),t.fillStyle="#CBD3DC";for(const v of it){const y=Math.max(2,v*lt);t.fillRect(rt,Ct,y,$t),rt+=(v+3)*lt}t.restore(),t.save(),t.fillStyle="#6B7684",t.font=`700 26px ${g}`,t.textAlign="center",t.textBaseline="alphabetic",t.fillText(O.makerFooter,$/2,1236),t.restore()}const i={records:Dt(),lastAddedId:null,displayedTodayTotal:0,displayedMonthTotal:0,activeModal:"none",resetStep:1,toastMessage:"",toastCanUndo:!1,toastVisible:!1};let J=null;const j=new Map;function q(o){return o.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ut(o,e,t,n=260){if(!o)return;const a=j.get(o);if(a!==void 0&&window.cancelAnimationFrame(a),e===t){o.textContent=f(t);return}const s=performance.now(),l=c=>{const d=Math.min(1,(c-s)/n),p=1-Math.pow(1-d,3),b=Math.round(e+(t-e)*p);o.textContent=f(b),d<1?j.set(o,window.requestAnimationFrame(l)):j.delete(o)};j.set(o,window.requestAnimationFrame(l))}function k(o,e=!1){i.toastMessage=o,i.toastCanUndo=e,i.toastVisible=!0,mt(),J!==null&&window.clearTimeout(J),J=window.setTimeout(()=>{i.toastVisible=!1,mt()},3200)}function mt(){const o=document.getElementById("toast"),e=document.getElementById("toast-message"),t=document.getElementById("toast-undo-btn");!o||!e||!t||(e.textContent=i.toastMessage,t.hidden=!i.toastCanUndo,o.classList.toggle("visible",i.toastVisible))}function Y(){const o=new Date,e=Nt(i.records,o),t=Ht(i.records,o),n=X(e),a=X(t),s=X(i.records),l=ot(s),c=ht(a),d=jt(i.records,o),p=qt(i.records,o);return{now:o,todayRecords:e,monthRecords:t,todayTotal:n,monthTotal:a,allTimeTotal:s,grade:l,conversion:c,stamps:d,streakDays:p}}function Ot(){const o=document.getElementById("app");if(!o)return;const e=pt.map(n=>`
      <button
        type="button"
        class="preset-btn"
        data-preset-id="${n.id}"
        aria-label="${q(n.label)} ${f(n.amount)} 참기"
      >
        <div class="preset-top">
          <span class="preset-icon tone-${n.tone}" aria-hidden="true">${n.iconSvg}</span>
          <span class="preset-plus" aria-hidden="true">+</span>
        </div>
        <div>
          <div class="preset-label">${q(n.label)}</div>
          <div class="preset-price">${f(n.amount)}</div>
        </div>
      </button>
    `).join(""),t=Mt.map(n=>`
      <button type="button" class="quick-chip" data-quick-add="${n}">
        +${n.toLocaleString("ko-KR")}원
      </button>
    `).join("");o.innerHTML=`
    <main class="app-shell">
      <!-- 1. Hero Defense Summary Card -->
      <section class="card hero-card" aria-label="오늘 방어 요약">
        <div class="hero-top-row">
          <span id="hero-grade-chip" class="grade-chip"></span>
          <span id="hero-streak-chip" class="streak-chip"></span>
        </div>
        <p class="hero-caption">오늘 참아서 방어한 금액</p>
        <p id="today-total-amount" class="hero-amount" data-testid="today-total">0원</p>

        <div class="hero-sub-row">
          <span class="hero-sub-label">이번 달 누적 방어액</span>
          <span id="month-total-amount" class="hero-sub-value" data-testid="month-total">0원</span>
        </div>

        <div class="hero-actions">
          <button
            type="button"
            id="open-receipt-btn"
            class="btn-primary"
            data-testid="open-receipt-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 3v18l3-2 3 2 2-2 2 2 3-2 3 2V3Z"/>
              <path d="M8 8h8"/>
              <path d="M8 12h8"/>
              <path d="M8 16h5"/>
            </svg>
            친구에게 도발 카드 보내기
          </button>
        </div>

        <div id="hero-undo-bar" class="btn-undo-bar" hidden>
          <span id="hero-undo-label">방금 기록을 추가했어요</span>
          <button type="button" id="hero-undo-btn" class="btn-undo-action">방금 기록 취소</button>
        </div>
      </section>

      <!-- 2. 1-Second One-Tap Spending Defense Presets -->
      <section class="card" aria-label="소비 참기 버튼">
        <div class="section-head">
          <h2 class="section-title">1초 소비 참기</h2>
          <span class="section-meta">누르면 바로 저금통에 기록돼요</span>
        </div>
        <div class="preset-grid" id="preset-grid">
          ${e}
        </div>
        <button
          type="button"
          id="open-custom-btn"
          class="custom-entry-btn"
          data-testid="open-custom-btn"
        >
          + 직접 금액·항목 입력하기
        </button>
      </section>

      <!-- 3. Defense Grade & 1-Year Simple Arithmetic Conversion -->
      <section class="card" aria-label="방어 등급 및 1년 환산">
        <div class="grade-header">
          <div>
            <h2 id="grade-title" class="grade-title-main" data-testid="grade-title">Lv.1 지갑 수습생</h2>
            <p id="grade-next-hint" class="grade-next-hint"></p>
          </div>
          <span id="grade-percent" class="grade-percent">0%</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="grade-progress-bar">
          <div id="grade-progress-fill" class="progress-fill" style="width: 0%"></div>
        </div>

        <div class="conversion-block">
          <div class="conversion-heading">
            <h3 class="conversion-title">1년 유지 시 현실 환산</h3>
            <span id="conversion-annual" class="conversion-annual">연 0원 페이스</span>
          </div>
          <div class="conversion-grid">
            <div class="conversion-item">
              <div class="conversion-label">치킨</div>
              <div id="conv-chicken" class="conversion-value" data-testid="conv-chicken">0마리</div>
              <div class="conversion-unit">22,000원 기준</div>
            </div>
            <div class="conversion-item">
              <div class="conversion-label">도쿄 왕복</div>
              <div id="conv-tokyo" class="conversion-value" data-testid="conv-tokyo">0장</div>
              <div class="conversion-unit">350,000원 기준</div>
            </div>
            <div class="conversion-item">
              <div class="conversion-label">최신 폰</div>
              <div id="conv-phone" class="conversion-value" data-testid="conv-phone">0%</div>
              <div class="conversion-unit">1,250,000원 기준</div>
            </div>
          </div>
          <p class="disclaimer-note">※ ${q(O.conversionDisclaimer)}</p>
        </div>
      </section>

      <section id="sj-post-record-banner" class="card sj-post-record-banner" hidden aria-label="다음 추천 안내">
        <div class="sj-post-record-title">토스에서 쓰면 더 편해요</div>
        <div class="sj-post-record-desc">토스 앱 검색창에서 <strong>‘소비참기’</strong>를 검색해 바로 열어보세요. 살까 말까 고민될 땐 야근 시급 영수증도 함께 써 보세요.</div>
        <div class="sj-post-record-actions">
          <a class="sj-post-record-btn" href="../overtime-receipt/?src=savejar" target="_blank" rel="noopener noreferrer" onclick="try{fetch('https://gtbrikxybxvgmavpfkdq.supabase.co/rest/v1/rpc/log_hub_event',{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json','apikey':'sb_publishable_YUt9P77bd1Aq2rR2TqSE3g_mLvS_LJW'},body:JSON.stringify({p_page:'/save-jar/',p_event_type:'app_banner_click',p_target:'savejar_overtime_web',p_utm_source:'savejar',p_utm_medium:'post_record',p_referrer_host:location.hostname||''})})}catch(e){}">야근 시급 영수증 열기 →</a>
        </div>
      </section>

      <!-- 4. 7-Day Defense Calendar Stamp & Recent Records -->
      <section class="card" aria-label="7일 방어 스탬프 및 오늘 기록" id="history-section">
        <div class="section-head">
          <h2 class="section-title">최근 7일 방어 스탬프</h2>
          <span id="calendar-streak-text" class="section-meta" data-testid="streak-text">연속 0일</span>
        </div>
        <div id="stamp-grid" class="stamp-grid" data-testid="stamp-grid"></div>

        <div class="section-head" style="margin-top: 20px; margin-bottom: 10px;">
          <h3 class="section-title" style="font-size: 16px;">오늘의 방어 기록</h3>
          <span id="today-count-text" class="section-meta">0건</span>
        </div>
        <div id="record-list" class="record-list" data-testid="record-list"></div>

        <div class="history-footer">
          <span class="storage-note">기기 내 자동 저장 · 서버 전송 없음 · <a class="sj-hub-link" href="../?src=savejar_footer" target="_blank" rel="noopener noreferrer" onclick="try{fetch('https://gtbrikxybxvgmavpfkdq.supabase.co/rest/v1/rpc/log_hub_event',{method:'POST',mode:'cors',credentials:'omit',keepalive:true,headers:{'Content-Type':'application/json','apikey':'sb_publishable_YUt9P77bd1Aq2rR2TqSE3g_mLvS_LJW'},body:JSON.stringify({p_page:'/save-jar/',p_event_type:'app_banner_click',p_target:'savejar_footer_web',p_utm_source:'savejar',p_utm_medium:'footer',p_referrer_host:location.hostname||''})})}catch(e){}">불편해서만듦 ↗</a></span>
          <button type="button" id="open-reset-btn" class="btn-reset-text" data-testid="open-reset-btn">
            전체 초기화
          </button>
        </div>
      </section>
    </main>

    <!-- Custom Entry Modal -->
    <div id="modal-custom" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="custom-modal-title">
      <div class="modal-sheet">
        <div class="modal-head">
          <h3 id="custom-modal-title" class="modal-title">직접 소비 참기 입력</h3>
          <button type="button" class="modal-close" data-close-modal aria-label="닫기">×</button>
        </div>
        <form id="custom-entry-form" novalidate>
          <div class="form-group">
            <label class="form-label" for="custom-label-input">참은 항목</label>
            <input
              id="custom-label-input"
              class="form-input"
              type="text"
              maxlength="24"
              placeholder="예: 편의점 맥주, 새 옷 장바구니"
              autocomplete="off"
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="custom-amount-input">방어 금액 (원)</label>
            <input
              id="custom-amount-input"
              class="form-input"
              type="number"
              inputmode="numeric"
              min="100"
              step="100"
              placeholder="예: 15000"
            />
            <div class="quick-chips">${t}</div>
          </div>
          <p id="custom-form-error" class="form-error" hidden></p>
          <button type="submit" class="btn-primary" style="width: 100%;">저금통에 기록하기</button>
        </form>
      </div>
    </div>

    <!-- Provocation Receipt Card Modal -->
    <div id="modal-receipt" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="receipt-modal-title">
      <div class="modal-sheet">
        <div class="modal-head">
          <h3 id="receipt-modal-title" class="modal-title">도발 영수증 카드</h3>
          <button type="button" class="modal-close" data-close-modal aria-label="닫기">×</button>
        </div>
        <div class="receipt-preview-wrap">
          <canvas id="receipt-canvas" class="receipt-canvas" data-testid="receipt-canvas"></canvas>
        </div>
        <div class="share-actions-stack">
          <button type="button" id="share-native-btn" class="btn-primary" style="width: 100%;">
            공유하기 (단톡방·SNS)
          </button>
          <div class="share-actions-row">
            <button type="button" id="download-png-btn" class="btn-secondary">
              이미지 저장 (PNG)
            </button>
            <button type="button" id="copy-copytext-btn" class="btn-ghost" style="min-height: 48px; border-radius: 14px; font-size: 14px;">
              도발 문구 복사
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 2-Step Reset Confirmation Modal -->
    <div id="modal-reset" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="reset-modal-title">
      <div class="modal-sheet">
        <div class="modal-head">
          <h3 id="reset-modal-title" class="modal-title">전체 기록 초기화</h3>
          <button type="button" class="modal-close" data-close-modal aria-label="닫기">×</button>
        </div>
        <p id="reset-warning-text" class="reset-warning-text"></p>
        <div class="hero-actions">
          <button type="button" class="btn-ghost" style="flex: 1; min-height: 48px;" data-close-modal>
            취소
          </button>
          <button type="button" id="confirm-reset-btn" class="btn-danger">
            1단계 확인
          </button>
        </div>
      </div>
    </div>

    <!-- Floating Feedback Toast -->
    <div id="toast" class="toast" role="status" aria-live="polite">
      <span id="toast-message"></span>
      <button type="button" id="toast-undo-btn" class="toast-undo" hidden>취소</button>
    </div>
  `}function w(o=!0){const e=Y(),t=document.getElementById("hero-grade-chip");t&&(t.textContent=`Lv.${e.grade.level} ${e.grade.title}`,t.style.color=e.grade.badgeColor,t.style.backgroundColor=e.grade.badgeBg);const n=document.getElementById("hero-streak-chip");n&&(n.innerHTML=`<span class="streak-dot" aria-hidden="true"></span>D+${e.streakDays}`);const a=document.getElementById("today-total-amount"),s=document.getElementById("month-total-amount");o?(ut(a,i.displayedTodayTotal,e.todayTotal),ut(s,i.displayedMonthTotal,e.monthTotal),a&&i.displayedTodayTotal!==e.todayTotal&&(a.classList.add("pop"),window.setTimeout(()=>a.classList.remove("pop"),180))):(a&&(a.textContent=f(e.todayTotal)),s&&(s.textContent=f(e.monthTotal))),i.displayedTodayTotal=e.todayTotal,i.displayedMonthTotal=e.monthTotal;const l=document.getElementById("hero-undo-bar"),c=document.getElementById("hero-undo-label"),d=i.lastAddedId?i.records.find(u=>u.id===i.lastAddedId):void 0;l&&c&&(d?(l.hidden=!1,c.textContent=`방금 '${d.label}' +${f(d.amount)}`):l.hidden=!0);const prb=document.getElementById("sj-post-record-banner");prb&&(prb.hidden=i.records.length===0);const p=document.getElementById("grade-title"),b=document.getElementById("grade-next-hint"),r=document.getElementById("grade-percent"),m=document.getElementById("grade-progress-fill"),T=document.getElementById("grade-progress-bar");p&&(p.textContent=`Lv.${e.grade.level} ${e.grade.title}`),b&&(b.textContent=e.grade.nextTitle?`다음 등급 '${e.grade.nextTitle}'까지 ${f(e.grade.remainingAmount)}`:"최고 방어 등급을 달성했어요!"),r&&(r.textContent=`${e.grade.progressPercent}%`),m&&(m.style.width=`${e.grade.progressPercent}%`),T&&T.setAttribute("aria-valuenow",String(e.grade.progressPercent));const E=document.getElementById("conversion-annual"),G=document.getElementById("conv-chicken"),A=document.getElementById("conv-tokyo"),S=document.getElementById("conv-phone");E&&(E.textContent=`연 ${f(e.conversion.annualizedAmount)} 페이스`),G&&(G.textContent=`${Q(e.conversion.chickenCount)}마리`),A&&(A.textContent=`${Q(e.conversion.tokyoFlights)}장`),S&&(S.textContent=`${e.conversion.smartphonePercent}%`);const F=document.getElementById("calendar-streak-text");F&&(F.textContent=`연속 방어 D+${e.streakDays}`);const L=document.getElementById("stamp-grid");L&&(L.innerHTML=e.stamps.map(u=>`
          <div class="stamp-cell ${u.isToday?"is-today":""}" data-defended="${u.defended}">
            <span class="stamp-day-label">${u.isToday?"오늘":u.dayLabel}</span>
            <span class="stamp-circle ${u.defended?"defended":""}" aria-label="${u.dateKey} ${u.defended?"방어 성공":"기록 없음"}">
              ${u.defended?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>':u.dayNum}
            </span>
          </div>
        `).join(""));const D=document.getElementById("today-count-text");D&&(D.textContent=`${e.todayRecords.length}건`);const x=document.getElementById("record-list");x&&(e.todayRecords.length===0?x.innerHTML=`
        <div class="record-empty">
          아직 오늘 방어 기록이 없어요.<br />
          위 버튼을 한 번 눌러 첫 소비 참기를 기록해 보세요!
        </div>
      `:x.innerHTML=e.todayRecords.map(u=>`
          <div class="record-row" data-record-id="${u.id}">
            <div class="record-info">
              <div class="record-name">${q(u.label)}</div>
              <div class="record-time">${Ft(u.timestamp)}</div>
            </div>
            <div class="record-right">
              <span class="record-amount">+${f(u.amount)}</span>
              <button type="button" class="record-delete-btn" data-delete-id="${u.id}">삭제</button>
            </div>
          </div>
        `).join("")),i.activeModal==="receipt"&&yt()}function yt(){const o=document.getElementById("receipt-canvas");if(!o)return;const e=Y();Kt(o,{todayRecords:e.todayRecords,todayTotal:e.todayTotal,monthTotal:e.monthTotal,allTimeTotal:e.allTimeTotal,streakDays:e.streakDays,now:e.now})}function K(o){i.activeModal=o;const e=document.getElementById("modal-custom"),t=document.getElementById("modal-receipt"),n=document.getElementById("modal-reset");if(e&&(e.hidden=o!=="custom"),t&&(t.hidden=o!=="receipt"),n&&(n.hidden=o!=="reset"),o==="receipt"&&yt(),o==="custom"){const a=document.getElementById("custom-label-input"),s=document.getElementById("custom-form-error");s&&(s.hidden=!0),window.setTimeout(()=>a?.focus(),60)}o==="reset"&&(i.resetStep=1,Tt())}function M(){K("none")}function Tt(){const o=document.getElementById("reset-warning-text"),e=document.getElementById("confirm-reset-btn");!o||!e||(i.resetStep===1?(o.textContent="저장된 모든 소비 참기 기록과 연속 방어 스탬프가 삭제돼요. 계속 진행할까요?",e.textContent="1단계: 초기화 진행"):(o.textContent="삭제된 기록은 복구할 수 없어요. 정말 모든 기록을 완전히 초기화할까요?",e.textContent="2단계: 정말 모두 삭제"))}function ft(o){const e=Pt(o);i.records=[e,...i.records],i.lastAddedId=e.id,et(i.records),w(!0),k(`${e.label} +${f(e.amount)} 방어 완료!`,!0)}function gt(){if(!i.lastAddedId)return;const o=i.records.find(e=>e.id===i.lastAddedId);if(!o){i.lastAddedId=null,w(!1);return}i.records=i.records.filter(e=>e.id!==o.id),i.lastAddedId=null,et(i.records),w(!0),k(`'${o.label}' 기록을 취소했어요.`,!1)}function Yt(o){const e=i.records.find(t=>t.id===o);e&&(i.records=i.records.filter(t=>t.id!==o),i.lastAddedId===o&&(i.lastAddedId=null),et(i.records),w(!0),k(`'${e.label}' 기록을 삭제했어요.`,!1))}async function Gt(o){try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(o),!0}catch{}try{const e=document.createElement("textarea");e.value=o,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return document.body.removeChild(e),t}catch{return!1}}function Wt(){const o=document.getElementById("receipt-canvas");if(!o)return;const e=document.createElement("a"),t=C().replaceAll("-","");e.download=`toss-save-jar-${t}.png`,e.href=o.toDataURL("image/png"),e.click(),k("고화질 도발 영수증 PNG를 저장했어요!",!1)}async function kt(){const o=Y(),e=bt({todayRecords:o.todayRecords,todayTotal:o.todayTotal,monthTotal:o.monthTotal,allTimeTotal:o.allTimeTotal}),t=await Gt(e);k(t?"도발 문구를 복사했어요! 단톡방에 붙여넣어 보세요.":"복사에 실패했어요.",!1)}async function Ut(){const o=Y(),e=bt({todayRecords:o.todayRecords,todayTotal:o.todayTotal,monthTotal:o.monthTotal,allTimeTotal:o.allTimeTotal}),t=document.getElementById("receipt-canvas");if(typeof navigator.share=="function")try{if(t){const n=await new Promise(a=>t.toBlob(a,"image/png"));if(n){const a=new File([n],`toss-save-jar-${C().replaceAll("-","")}.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[a]})){await navigator.share({title:"오늘의 텅장 방어 영수증",text:e,files:[a]}),k("도발 영수증 카드를 공유했어요!",!1);return}}}await navigator.share({title:"오늘의 텅장 방어 영수증",text:e}),k("도발 문구를 공유했어요!",!1);return}catch(n){if(n instanceof DOMException&&n.name==="AbortError")return}await kt()}function Vt(){document.getElementById("preset-grid")?.addEventListener("click",o=>{const e=o.target.closest("[data-preset-id]");if(!e)return;const t=pt.find(n=>n.id===e.dataset.presetId);t&&ft({label:t.label,shortLabel:t.shortLabel,amount:t.amount,categoryId:t.id})}),document.getElementById("hero-undo-btn")?.addEventListener("click",gt),document.getElementById("toast-undo-btn")?.addEventListener("click",gt),document.getElementById("open-custom-btn")?.addEventListener("click",()=>K("custom")),document.getElementById("open-receipt-btn")?.addEventListener("click",()=>K("receipt")),document.getElementById("open-reset-btn")?.addEventListener("click",()=>K("reset")),document.querySelectorAll("[data-close-modal]").forEach(o=>{o.addEventListener("click",M)}),document.querySelectorAll(".modal-backdrop").forEach(o=>{o.addEventListener("click",e=>{e.target===o&&M()})}),window.addEventListener("keydown",o=>{o.key==="Escape"&&i.activeModal!=="none"&&M()}),document.querySelectorAll("[data-quick-add]").forEach(o=>{o.addEventListener("click",()=>{const e=document.getElementById("custom-amount-input");if(!e)return;const t=Number(e.value)||0,n=Number(o.dataset.quickAdd)||0;e.value=String(t+n)})}),document.getElementById("custom-entry-form")?.addEventListener("submit",o=>{o.preventDefault();const e=document.getElementById("custom-label-input"),t=document.getElementById("custom-amount-input"),n=document.getElementById("custom-form-error");if(!e||!t||!n)return;const a=e.value.trim(),s=Number(t.value);if(!Number.isFinite(s)||s<100||s>1e8){n.textContent="100원 이상 1억 원 이하의 금액을 입력해 주세요.",n.hidden=!1,t.focus();return}n.hidden=!0,ft({label:a||"직접 입력 절약",shortLabel:a?a.slice(0,6):"직접입력",amount:s,categoryId:"custom"}),e.value="",t.value="",M()}),document.getElementById("download-png-btn")?.addEventListener("click",Wt),document.getElementById("copy-copytext-btn")?.addEventListener("click",()=>{kt()}),document.getElementById("share-native-btn")?.addEventListener("click",()=>{Ut()}),document.getElementById("record-list")?.addEventListener("click",o=>{const e=o.target.closest("[data-delete-id]");!e||!e.dataset.deleteId||Yt(e.dataset.deleteId)}),document.getElementById("confirm-reset-btn")?.addEventListener("click",()=>{if(i.resetStep===1){i.resetStep=2,Tt();return}i.records=[],i.lastAddedId=null,Rt(),M(),w(!0),k("모든 기록을 초기화했어요.",!1)})}function _t(){Ot(),Vt(),w(!1)}_t();
