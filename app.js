"use strict";
/* Mobil tabloda sütun başlıkları */
new MutationObserver(()=>{for(const c of document.querySelectorAll('#aBody .tbl td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table'),hr=t.tHead&&t.tHead.rows[0];let txt="",k=0;if(hr)for(const th of hr.cells){if(k===i){txt=th.textContent;break}k+=th.colSpan}c.dataset.l=txt}}).observe(document.documentElement,{childList:true,subtree:true})
const EK="Demirbaş - ek aidat",N=63, KEY="asiyan-demo-v5", ADMIN={u:"yonetim",p:"yonetim2026"};
const DEMO_USERS={7:["ayse.kaya@gmail.com","asiyan07"],23:["mehmet.demir@gmail.com","asiyan23"],51:["selin.oz@gmail.com","asiyan51"]};
const ESKI="Eski dönem borcu";
const TUR_AD={aidat:"Aidat + ısınma",aidatS:"Sadece aidat",isinma:"Sadece ısınma",ek:EK,eski:ESKI},TUR_OD={aidat:"Aidat + ısınma",aidatS:"Aidat",isinma:"Isınma",ek:EK,eski:ESKI};
const turOpts=sel=>Object.entries(TUR_AD).map(([k,l])=>`<option value="${k}"${k===sel?" selected":""}>${l}</option>`).join("");
const KALEM=["Aidat","Isınma","Sıcak su","Soğuk su","Elektrik (ortak)","Asansör bakım","Temizlik","Demirbaş","Fatura","Gecikme faizi","Ödeme"];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Lucide ikonları (ISC lisansı, lucide.dev) */
const ICO={"Building2": "<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>", "Wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>", "ReceiptText": "<path d=\"M13 16H8\"/><path d=\"M14 8H8\"/><path d=\"M16 12H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>", "Landmark": "<path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>", "FolderOpen": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>", "Flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>", "MessagesSquare": "<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"/><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"/>", "ChartNoAxesCombined": "<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>", "House": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "Menu": "<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>", "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>", "Bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "LogOut": "<path d=\"m16 17 5-5-5-5\"/><path d=\"M21 12H9\"/><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/>", "MapPin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "UserRound": "<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>", "LockKeyhole": "<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>", "Eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "EyeOff": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>", "ArrowRight": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>", "FileText": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>", "Megaphone": "<path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/><path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/><path d=\"M8 6v8\"/>", "CalendarDays": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>", "Wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>", "History": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>", "UserRoundCheck": "<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"m16 19 2 2 4-4\"/>", "MoreHorizontal": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>", "ShieldCheck": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>", "Download": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>", "CircleAlert": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>", "Info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>", "KeyRound": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "Users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>", "Mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/>", "PenLine": "<path d=\"M13 21h8\"/><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/>", "Search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>", "Plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>", "Link2": "<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>", "MessageCircle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\"/>", "FileSpreadsheet": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><path d=\"M8 13h2\"/><path d=\"M14 13h2\"/><path d=\"M8 17h2\"/><path d=\"M14 17h2\"/>", "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>", "Smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>"};
const ic=(n,z)=>`<svg class="i" aria-hidden="true" viewBox="0 0 24 24"${z?` style="width:${z}px;height:${z}px"`:""}>${ICO[n]||""}</svg>`;
const tl=v=>(+v||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})+" ₺";
const dd=s=>s?s.split("-").reverse().join("."):"—";
const pad=n=>String(n).padStart(2,"0");
const today=()=>new Date().toISOString().slice(0,10);
const thisMonth=()=>today().slice(0,7);
function rnd(n=8){const a="abcdefghjkmnpqrstuvwxyz23456789";let s="";const b=new Uint32Array(n);crypto.getRandomValues(b);b.forEach(x=>s+=a[x%a.length]);return s}
function seed(n){let s=n*9301+49297;return()=>((s=(s*9301+49297)%233280)/233280)}
function toast(t){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,2600)}
async function copy(text){try{await navigator.clipboard.writeText(text);toast("Kopyalandı")}catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast("Kopyalandı")}catch(_){toast("Kopyalanamadı, metni elle seçin")}ta.remove()}}

/* ---------- Veri ---------- */
function sampleRows(no){
  const r=seed(no),rows=[],tuk=[];
  [["2026-09","Eylül"],["2026-10","Ekim"],["2026-11","Kasım"],["2026-12","Aralık"]].forEach(([k,ad],i)=>{
    rows.push({d:k+"-01",k:"Aidat",a:ad+" aidatı",t:5000,o:0});
    if(i>0){
      const g0=12000+no*37+i*900,g1=g0+Math.round(250+i*320+r()*200);
      const s0=+(200+no*0.8+i*3.1).toFixed(1),s1=+(s0+2.4+r()*1.6).toFixed(1);
      tuk.push({p:k,tur:"Doğalgaz",b:"kWh",ilk:g0,son:g1,tutar:+((g1-g0)*1.12).toFixed(2)});
      tuk.push({p:k,tur:"Sıcak su",b:"m³",ilk:s0,son:s1,tutar:+((s1-s0)*95).toFixed(2)});
    }
    let isn=0;if(i>0){isn=+(tuk.slice(-2).reduce((a,x)=>a+x.tutar,0)).toFixed(2);rows.push({d:k+"-01",k:"Isınma",a:ad+" ısınma ve sıcak su",t:isn,o:0})}
    if(i<3&&!(no===23&&i>=1))rows.push({id:rnd(6),d:k+"-10",k:"Ödeme",tur:"aidat",a:"Aidat + ısınma ödemesi · "+ad,t:0,o:+(5000+isn).toFixed(2)});
    if(k==="2026-11"){rows.push({d:k+"-01",k:EK,a:"Çatı izolasyonu ek aidatı",t:2000,o:0});
      if(no!==23&&no!==51)rows.push({id:rnd(6),d:k+"-15",k:"Ödeme",tur:"ek",a:"Demirbaş - ek aidat ödemesi",t:0,o:2000});}
  });
  return{rows,tuk};
}
const BIRIM={"Doğalgaz":"kWh","Elektrik (ortak)":"kWh","Su (ortak)":"m³"};
const KALEM_G=["Doğalgaz","Elektrik (ortak)","Su (ortak)","Personel","SGK / vergi","Güvenlik","Asansör bakım","Temizlik","Bahçe bakım","Onarım","Bina malzemesi","Demirbaş","Sigorta","Yönetim giderleri","Nakit harcama","Banka masrafı","Aidat iadesi","Diğer"];
/* Gider grupları: [kimlik, ad, raporlardaki kategori]; ayrıntı "Gider tanımları" bölümünde */
const GRUP0=[["avukat","Avukatlık masrafları"],["bakim","Bakım onarım giderleri","Bakım - Onarım"],["banka","Banka masrafları","Diğer Gider"],["cevre","Çevre-peyzaj giderleri","Bakım - Onarım"],["demirbas","Demirbaş giderleri","Demirbaş Alımı"],["diger","Diğer çeşitli giderler","Diğer Gider"],["fatura","Faturalar (elektrik, su, doğalgaz)","Fatura - Diğer"],["genel","Genel giderler","Diğer Gider"],["gdemirbas","Gider sayılan demirbaşlar","Demirbaş Alımı"],["guvenlik","Güvenlik giderleri","Güvenlik"],["personel","Personel giderleri","Personel / Kapıcı"],["temizlik","Temizlik giderleri","Temizlik"],["yatirim","Yatırım giderleri"]];
function tanimPrep(){if(!Array.isArray(S.gGrup))S.gGrup=GRUP0.map(([id,ad,rk])=>rk?{id,ad,rk}:{id,ad});if(!Array.isArray(S.gTanim))S.gTanim=[]}
const MORE=["hareket","hesap","tanim","gelirgider","borc","belge","toplu","sms","rapor"];
const gTot=g=>(+g.t||0)+(+g.hm||0);
const tlK=v=>Math.abs(v)>=1000?Math.round(+v||0).toLocaleString("tr-TR")+" ₺":tl(v);
const fmtIn=v=>(+v||0).toLocaleString("tr-TR",{maximumFractionDigits:2});
const fileIn=(id,acc)=>`<label class="filepick"><input type="file" id="${id}" accept="${acc}"><b>Dosya seç</b><em>Seçilmedi</em></label>`;
const SAMPLE_FIYAT={"Doğalgaz":{"2026-09":3.05,"2026-10":3.05,"2026-11":3.38},"Elektrik (ortak)":{"2026-09":3.62,"2026-10":3.62,"2026-11":3.95},"Su (ortak)":{"2026-09":71.5,"2026-10":71.5,"2026-11":76.2}};
function sampleMk(g){const f=SAMPLE_FIYAT[g.k]&&SAMPLE_FIYAT[g.k][g.p];if(f&&["İGDAŞ","CK Enerji","İSKİ","Başkent Doğalgaz","Enerjisa Başkent","ASKİ"].includes(g.f)){g.mk=Math.round(g.t/f);g.br=BIRIM[g.k]}return g}
function sampleGider(){
  const g=[];
  [["2026-09",0.92,1],["2026-10",1.05,1.02],["2026-11",1.18,1.31],["2026-12",0,0]].forEach(([m,f,su])=>{
    if(f)g.push(sampleMk({p:m,d:m+"-20",k:"Doğalgaz",f:"Başkent Doğalgaz",a:"Merkezi kazan, ortak sayaç",t:Math.round(118000*f)}));
    if(f)g.push(sampleMk({p:m,d:m+"-18",k:"Elektrik (ortak)",f:"Enerjisa Başkent",a:"Ortak alan, asansör, hidrofor",t:Math.round(21500*f)}));
    if(f)g.push(sampleMk({p:m,d:m+"-15",k:"Su (ortak)",f:"ASKİ",a:"Bahçe ve ortak kullanım",t:Math.round(6400*su)}));
    g.push({p:m,d:m+"-05",k:"Asansör bakım",f:"Yükselen Asansör Ltd.",a:"Aylık bakım (sözleşmeli)",t:3500});
    g.push({p:m,d:m+"-05",k:"Temizlik",f:"Pırıl Temizlik",a:"Aylık temizlik hizmeti",t:9600});
    g.push({p:m,d:m+"-05",k:"Personel",f:"Kapıcı",a:"Maaş ve SGK",t:38500});
  });
  return g;
}
const ADLAR=["Ahmet","Fatma","Mustafa","Zeynep","Hüseyin","Elif","Murat","Emine","Kemal","Hatice","Serkan","Derya","Okan","Gül","Cem","Nur","Tolga","Esra","Burak","Sevgi","Hakan","Merve","Onur","Pınar","Emre","Tuba"];
const SOYADLAR=["Yılmaz","Çelik","Şahin","Aydın","Arslan","Doğan","Kılıç","Aslan","Çetin","Koç","Kurt","Özdemir","Polat","Erdoğan","Güneş","Tekin","Aksoy","Karaca","Uçar","Bulut","Kaplan","Yavuz","Ekinci","Sarı","Turan"];
function sampleContact(n){const fix={7:"Ayşe Kaya",23:"Mehmet Demir",51:"Selin Öz"};const r=seed(n*7+3);
  const ad=fix[n]||ADLAR[Math.floor(r()*ADLAR.length)]+" "+SOYADLAR[Math.floor(r()*SOYADLAR.length)];
  const tel=n=>"0500 "+String(100+n*7%900).padStart(3,"0")+" "+pad(n)+" "+pad(n*13%100);
  const kir=n%6===0||n===38;
  return{ad,tel:n===9?"":tel(n),kiraci:kir?ADLAR[Math.floor(r()*ADLAR.length)]+" "+SOYADLAR[Math.floor(r()*SOYADLAR.length)]:"",ktel:kir?tel(n+100):""};}
function fresh(){
  const s={users:{},rows:{},tuk:{},docs:[
    {id:"d1",d:"2026-11-20",tur:"Sözleşme",b:"Asansör yıllık bakım sözleşmesi",f:"Yükselen Asansör Ltd.",t:42000,file:"asansor-sozlesme.pdf"},
    {id:"d2",d:"2026-11-08",tur:"Fiyat teklifi",b:"Çatı izolasyonu teklifi (3 firma)",f:"Karşılaştırmalı",t:186500,file:"cati-teklifler.pdf"},
    {id:"d3",d:"2026-10-30",tur:"Fatura",b:"Ekim doğalgaz faturası (ortak sayaç)",f:"İGDAŞ",t:61240,file:"ekim-dogalgaz.pdf"},
    {id:"d4",d:"2026-10-15",tur:"Karar defteri",b:"Olağan genel kurul kararları 2026",f:"Yönetim",t:null,file:"genel-kurul-2026.pdf"}],
    resets:{},maps:{},bankMap:{},sms:[],aidat:5000,ek:2000,gider:sampleGider()};
  for(let n=1;n<=N;n++){
    const d=sampleRows(n);s.rows[n]=d.rows;s.tuk[n]=d.tuk;
    const u=DEMO_USERS[n];
    s.users[n]=Object.assign(u?{email:u[0],pass:u[1],status:"aktif",invite:null}:{email:"",pass:"",status:"bekliyor",invite:rnd(10)},sampleContact(n));
  }
  return s;
}
/* Gerçek veri: FIN düz (yalnız gizli Claude linki), ENC şifreli (GitHub; şifreyle açılır) */
const FIN=null;
const ENC=null;
/* Çevrimiçi: Google Apps Script sunucusu (veriler yönetimin Google Drive'ında) */
const API=(document.querySelector('meta[name="asiyan-api"]')||{}).content||null;
/* Portal başka bir sitenin içine gömülemez (tıklama tuzağı koruması) */
if(API&&window.top!==window.self){document.documentElement.innerHTML="";throw new Error("Portal başka bir sayfanın içinde açılamaz.")}
const KEY_R="asiyan-gercek-v1",KEY_RE="asiyan-gercek-enc-v1",SES_KEY="asiyan-oturum";
let MODE="demo",encKey=null,FINX=FIN;
let SES=null,SHOWPW={},POLL=null;const SYNC={v:0,iv:0,ts:0,dirty:false,busy:false,again:false,t:null,err:"",last:"",js:""};
function prep(){
(S.gider||[]).forEach(g=>{if(g.mk===undefined&&!g.br)sampleMk(g);if(!g.id)g.id=rnd(6);if(!g.src)g.src="elle"});S.giderPending=S.giderPending||[];S.giderMap=S.giderMap||{};
S.bildirim=S.bildirim||[];S.bankSeen=S.bankSeen||{};S.bankPending=S.bankPending||[];S.bankBatches=S.bankBatches||[];S.bankMap=S.bankMap||{};S.sms=S.sms||[];
if(!S.duyuru)S.duyuru=[{id:"y1",d:"2026-12-10",b:"Su kesintisi",m:"12 Aralık Cumartesi 10:00-14:00 arası ana hat bakımı nedeniyle sular kesik olacaktır.",o:true},{id:"y2",d:"2026-12-05",b:"Aralık aidatları portala işlendi",m:"Aralık aidat ve ısınma tutarlarınızı ana sayfada görebilirsiniz. Ödemede açıklamaya daire numaranızı yazmayı unutmayın.",o:false},{id:"y3",d:"2026-11-20",b:"Genel kurul kararları",m:"Olağan genel kurul kararları Belgeler bölümüne eklendi.",o:false}];
if(!S.talep)S.talep=[{id:"t1",n:7,d:"2026-12-08",kat:"Arıza",m:"Asansör 3. katta zaman zaman duruyor.",fid:null,status:"yapiliyor",yanit:"Servis çağrıldı, salı günü gelecek."},{id:"t2",n:23,d:"2026-12-10",kat:"Temizlik",m:"Otopark girişinde yaprak birikmiş.",fid:null,status:"yeni",yanit:""}];
tanimPrep();S.haric=S.haric||[];S.eskiUye=Array.isArray(S.eskiUye)?S.eskiUye:[];Object.values(S.users).forEach(u=>{if(u.kadi===undefined)u.kadi=""});}
const realFresh=f=>JSON.parse(JSON.stringify(f));
let S;
if(API){MODE="online";S=emptyState()}
else if(FIN){MODE="real";try{S=JSON.parse(localStorage.getItem(KEY_R)||"null")}catch(e){S=null}if(!S||S.finV!==FIN.finV)S=realFresh(FIN)}
else{try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
const REAL=null;
if(!S||!S.users)S=fresh();
/* (eski gerçek-isim modu kaldırıldı; gerçek veriler artık sunucuda) */}
prep();
let encT=null;
function save(){if(MODE==="online"){if(SES&&SES.rol==="admin")onlineSave();else try{localStorage.setItem("asiyan-kur-gizle",S.hideInstall?"1":"")}catch(e){}return}if(MODE==="real"){if(encKey){clearTimeout(encT);encT=setTimeout(encSave,60)}else try{localStorage.setItem(KEY_R,JSON.stringify(S))}catch(e){}return}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const b64d=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
function b64e(u){u=new Uint8Array(u);let x="";for(let i=0;i<u.length;i+=0x8000)x+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(x)}
async function encSave(){if(!encKey)return;try{const iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},encKey,new TextEncoder().encode(JSON.stringify(S)));localStorage.setItem(KEY_RE,JSON.stringify({v:S.finV,i:b64e(iv),c:b64e(ct)}))}catch(e){}}
async function decJson(key,iv,ct){const p=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64d(iv)},key,b64d(ct));return JSON.parse(new TextDecoder().decode(p))}
async function unlockReal(pw){const km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
  const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b64d(ENC.s),iterations:ENC.it,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  const fin=await decJson(key,ENC.i,ENC.c);let st=null;
  try{const raw=JSON.parse(localStorage.getItem(KEY_RE)||"null");if(raw&&raw.v===fin.finV)st=await decJson(key,raw.i,raw.c)}catch(e){st=null}
  encKey=key;FINX=fin;MODE="real";S=st||realFresh(fin);prep();save();applyMode()}
function resetData(){S=MODE==="real"?realFresh(FINX):fresh();prep();save()}
save();
const baseUrl=()=>location.href.split("#")[0];
const inviteUrl=n=>baseUrl()+"#davet-"+pad(n)+"-"+S.users[n].invite;
function rowTur(x){return x.k===EK||x.tur==="ek"?"ek":x.k===ESKI||x.tur==="eski"?"eski":"aidat"}
/* Hesap sahibi ("hedef"): sayı ise dairenin bugünkü hesabı, "e:<kimlik>" ise daireden ayrılmış malik/kiracının kapanmış hesabı (S.eskiUye).
   Eski üyelerin kayıtları sakinlere hiç gönderilmez; kasa, banka ve rapor toplamlarına girer. */
function eskiBulId(h){return typeof h==="string"&&h.startsWith("e:")?(S.eskiUye||[]).find(e=>e.id===h.slice(2))||null:null}
function hedefRows(h){if(typeof h==="string"&&h.startsWith("e:")){const e=eskiBulId(h);return e?e.rows:[]}return S.rows[h]||[]}
function hedefVal(v){return /^e:/.test(String(v))?String(v):+v}
function daireNo(h){const e=eskiBulId(h);return e?e.n:+h||0}
function eskiler(n){return(S.eskiUye||[]).filter(e=>!n||e.n===n)}
function hepRows(n){return eskiler(n).reduce((a,e)=>a.concat(e.rows),S.rows[n]||[])}
function hepBild(){return eskiler().reduce((a,e)=>a.concat(e.bildirim||[]),S.bildirim)}
function hedefler(){const L=[];for(let n=1;n<=N;n++){L.push(n);eskiler(n).forEach(e=>{if(e.rows.length)L.push("e:"+e.id)})}return L}
function uyeDurum(e){return e.donem?"Malik (önceki dönem)":e.rol==="malik"?"Eski malik":"Eski kiracı"}
function hedefNo(h){const e=eskiBulId(h);return e?e.n+" (E)":h}
function hedefKisi(h){const e=eskiBulId(h);return e?{ad:(e.ad||"—")+" ("+uyeDurum(e).toLocaleLowerCase("tr-TR")+")",tel:e.tel||"",kiraci:""}:S.users[h]||{}}
function hedefAd(h){const e=eskiBulId(h);return e?"Daire "+e.n+" · "+hedefKisi(h).ad:"Daire "+h}
function balanceBy(n,tur){tur=tur==="ek"||tur==="eski"?tur:"aidat";const v=hedefRows(n).filter(x=>rowTur(x)===tur).reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0);return Math.round(v*100)/100+0}
function balance(n){const r=hedefRows(n);const v=r.reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0);return Math.round(v*100)/100+0}
const givenName=ad=>{const t=String(ad||"").trim().split(/\s+/).filter(Boolean);return t.length>1?t.slice(0,-1).join(" "):t[0]||""};
const sakinOf=u=>u.kiraci?{ad:u.kiraci,tel:u.ktel}:{ad:u.ad,tel:u.tel};
const kadiOf=n=>(S.users[n]&&S.users[n].kadi)||"daire"+pad(n);
function hitapOf(n){const u=S.users[n]||{},h=String(u.hitap||"").trim(),ad=String(u.kiraci||u.ad||"").trim();
  if(/^(bey|hanım|hanim)$/i.test(h)&&ad)return givenName(ad)+" "+(/^bey$/i.test(h)?"Bey":"Hanım");
  if(h)return h;return ad?"Sayın "+ad:"Daire "+n+" sakini"}

/* ---------- Görünümler ---------- */
let who=null;
function view(id){["vLogin","vInvite","vBadLink","vForgot","vOwner","vAdmin"].forEach(v=>$(v).hidden=v!==id);$("logout").hidden=!who;$("fab").hidden=id!=="vAdmin";document.body.classList.toggle("inapp",id==="vOwner"||id==="vAdmin");document.body.classList.toggle("auth",!(id==="vOwner"||id==="vAdmin"));document.body.dataset.v=id;menuClose();topUI()}
function route(){
  if(MODE==="online"&&onlineRoute())return;
  const h=decodeURIComponent(location.hash.slice(1));
  let m=h.match(/^davet-(\d{2})-([a-z0-9]+)$/);
  if(m){const n=+m[1],u=S.users[n];
    if(u&&u.invite&&u.invite===m[2]&&u.status!=="kilitli"){inv={n,kind:"davet"};$("invTitle").textContent="Daire "+n+" · Hesabınızı oluşturun";$("ie").value=u.email||"";$("ie").disabled=false;view("vInvite");return}
    $("badText").textContent="Bu davet linki daha önce kullanılmış ya da yenilenmiş. Yeni link için yönetime başvurun.";view("vBadLink");return}
  m=h.match(/^sifirla-([a-z0-9]+)$/);
  if(m){const r=S.resets[m[1]];
    if(r&&Date.now()<r.exp){inv={n:r.n,kind:"sifirla",tok:m[1]};$("invTitle").textContent="Daire "+r.n+" · Yeni şifre belirleyin";$("ie").value=S.users[r.n].email;$("ie").disabled=true;view("vInvite");return}
    $("badText").textContent="Bu sıfırlama linki kullanılmış ya da süresi (1 saat) dolmuş. Yeniden sıfırlama isteyebilirsiniz.";view("vBadLink");return}
  if(who==="admin")return showAdmin();
  if(who)return showOwner();
  view("vLogin");
}
let inv=null;
window.addEventListener("hashchange",route);
$("badBack").onclick=()=>{location.hash="";view("vLogin")};

/* Giriş */
function renderAccs(){if(MODE==="online"){$("accs").innerHTML="";return}$("accs").innerHTML=Object.entries(MODE==="real"?{}:DEMO_USERS).map(([n,u])=>`<button type="button" class="acc" data-u="daire${pad(n)}" data-p="${u[1]}"><b>daire${pad(n)}</b><br>Şifre: <b>${u[1]}</b></button>`).join("")+
  `<button type="button" class="acc" data-u="${ADMIN.u}" data-p="${ADMIN.p}"><b>Yönetim</b><br>${ADMIN.u} / <b>${ADMIN.p}</b></button>`;
  if($("accHint"))$("accHint").textContent=MODE==="real"?"Yönetim girişi (dokununca doldurulur):":"Deneme hesapları (dokununca doldurulur):";}
renderAccs();
function applyMode(){if(MODE==="online")return onlineMode();const ds=$("demoStrip");if(ds)ds.innerHTML=MODE==="real"?`Gerçek veriler · ${dd(String(S.finV||"").slice(0,10))} itibarıyla<span class="dl1"> · değişiklikler yalnızca bu tarayıcıda kalır, Excel dosyaları değişmez</span>`:'Deneme sürümü<span class="dl1">: veriler örnektir, yalnızca bu tarayıcıda saklanır.</span><span class="dm1"> · veriler örnektir</span>';
  document.body.classList.toggle("realmode",MODE==="real");if($("unlockBox"))$("unlockBox").hidden=!(ENC&&MODE!=="real");renderAccs()}
applyMode();
if($("fUnlock"))$("fUnlock").addEventListener("submit",async e=>{e.preventDefault();const er=$("uErr"),btn=$("uBtn");er.hidden=true;btn.disabled=true;btn.textContent="Açılıyor…";
  try{await unlockReal($("upw").value);$("upw").value="";$("lErr").hidden=true;who="admin";showAdmin();toast("Gerçek veriler açıldı")}catch(err){er.textContent="Şifre hatalı, tekrar deneyin.";er.hidden=false}finally{btn.disabled=false;btn.textContent="Verileri aç"}});
$("accs").addEventListener("click",e=>{const b=e.target.closest(".acc");if(!b)return;$("lu").value=b.dataset.u;$("lp").value=b.dataset.p});
function parseNo(v){v=String(v??"").trim();const m=v.match(/(\d+)(?!.*\d)/);if(!m)return null;const n=parseInt(m[1],10);return n>=1&&n<=N?n:null}
$("fLogin").addEventListener("submit",e=>{e.preventDefault();if(MODE==="online")return onlineLogin();
  const u=$("lu").value.trim().toLowerCase(),p=$("lp").value;const err=t=>{$("lErr").textContent=t;$("lErr").hidden=false};
  if(u===ADMIN.u){if(p===ADMIN.p){who="admin";$("lErr").hidden=true;$("lp").value="";return showAdmin()}return err("Yönetim şifresi hatalı.")}
  let n=null;for(let i=1;i<=N;i++)if(S.users[i].kadi&&trLow(S.users[i].kadi)===trLow(u)){n=i;break}
  if(!n)n=parseNo(u);if(!n)return err("Kullanıcı adı ya da daire no bulunamadı (ör. daire07 ya da 7).");
  const us=S.users[n];
  if(us.status==="bekliyor")return err("Daire "+n+" henüz hesabını oluşturmadı. Yönetimin gönderdiği davet linkini kullanın.");
  if(us.status==="kilitli")return err("Bu hesap yönetim tarafından kilitlendi. Yönetime başvurun.");
  if(us.pass!==p)return err("Daire no veya şifre hatalı. Unuttuysanız \"Şifremi unuttum\" ile Gmail'inize link isteyin.");
  $("lErr").hidden=true;$("lp").value="";who=n;oTab="ozet";showOwner()});
$("logout").onclick=()=>{if(MODE==="online")return cikisSor();who=null;location.hash="";if(encKey){clearTimeout(encT);encSave().then(()=>location.reload());return}view("vLogin")};
/* ---------- Fi-Up tasarımı: üst çubuk, yan menü (mobilde çekmece), alt menü ---------- */
const ATITLE={daire:"Daireler",hareket:"Daire hesap hareketleri",masraf:"Aidat ve ödeme",gider:"Harcamalar",banka:"Banka hareketleri",hesap:"Kasa ve hesaplar",tanim:"Gider tanımları",gelirgider:"Gelir-gider",borc:"Site borçları",belge:"Belgeler",toplu:"Toplu fatura / ısınma",sms:"Mesaj ve talepler",rapor:"Raporlar"};
const bas=s=>String(s||"").trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toLocaleUpperCase("tr-TR");
const DUY_KEY="asiyan-duyuru-gor";
function duyYeni(){const L=S.duyuru||[];if(!L.length)return false;let g="";try{g=localStorage.getItem(DUY_KEY)||""}catch(e){}const son=L.reduce((m,x)=>x.d>m?x.d:m,"");return g?son>g:L.some(x=>isNew(x.d))}
function topUI(){const v=document.body.dataset.v,adm=v==="vAdmin";if(v!=="vAdmin"&&v!=="vOwner")return;
  $("crumb1").textContent=adm?"Yönetim":"Sakin portalı";$("crumb2").textContent=adm?ATITLE[aTab]||"":OTITLE[oTab]||"";
  if(adm){$("uAv").textContent="AE";$("uName").textContent="Site yönetimi";$("uRole").textContent=MODE==="online"?"Yönetici":"Yönetici · deneme"}
  else{const n=curOwner,u=S.users[n]||{},ad=String(u.kiraci||u.ad||"").trim();$("uAv").textContent=bas(ad)||pad(n);$("uName").textContent=ad||"Daire "+pad(n);$("uRole").textContent="Daire "+pad(n)+" · "+(u.kiraci?"Kiracı":"Ev sahibi")}
  const dot=adm?((S.talep||[]).some(x=>x.status==="yeni"&&!isOnayT(x))||(S.bildirim||[]).some(x=>x.status==="bekliyor")):duyYeni();
  $("bellBtn").classList.toggle("dot",!!dot);$("bellBtn").setAttribute("aria-label",dot?"Bildirimler (yeni var)":"Bildirimler")}
function menuOpen(){document.body.classList.add("menuopen");$("burger").setAttribute("aria-expanded","true");const c=document.querySelector(".app:not([hidden]) .side .closeMenu");if(c)c.focus()}
function menuClose(){if(!document.body.classList.contains("menuopen"))return;document.body.classList.remove("menuopen");$("burger").setAttribute("aria-expanded","false")}
$("burger").onclick=menuOpen;$("menuShade").onclick=menuClose;
document.addEventListener("keydown",e=>{if(e.key==="Escape")menuClose()});
document.addEventListener("click",e=>{if(e.target.closest("[data-close]"))return menuClose();if(e.target.closest("[data-cikis]")){menuClose();return $("logout").click()}if(e.target.closest(".side .tab"))menuClose()});
$("aMnav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.menu)return menuOpen();goAdmin(b.dataset.t)});
$("oMnav").addEventListener("click",e=>{const b=e.target.closest("button");if(b)goOwner(b.dataset.t)});
$("bellBtn").onclick=()=>{if(document.body.dataset.v==="vAdmin")return goAdmin("sms");
  const L=[...(S.duyuru||[])].sort((a,b)=>a.d<b.d?1:-1),pz=MODE==="online"&&SES&&SES.rol!=="admin";
  modal("Bildirimler",`${pz?`<div class="item" style="padding-top:0"><span class="boxicon">${ic("Bell")}</span><div class="grow"><b>Telefon bildirimleri</b><small>${PUSH.state==="acik"?"Bu cihazda açık":"Bu cihazda kapalı"}</small></div><button class="ghost sm" id="bnIz">${izBtnText()}</button></div>`:""}
    <h3 style="margin:${pz?"16px":"0"} 0 4px">Duyurular</h3><div class="list">${L.length?duyuruList(L):'<p class="hint">Henüz duyuru yok.</p>'}</div>`);
  if(pz)$("bnIz").onclick=()=>{closeModal();izinPenceresi(true)};
  try{if(L.length)localStorage.setItem(DUY_KEY,L[0].d)}catch(e){}topUI()};
$("userBtn").onclick=()=>{const own=document.body.dataset.v==="vOwner"&&MODE==="online"&&SES&&SES.rol!=="admin";
  modal("Hesabım",`<div class="item" style="padding-top:0"><span class="avatar">${esc($("uAv").textContent)}</span><div class="grow"><b>${esc($("uName").textContent)}</b><small>${esc($("uRole").textContent)}</small></div></div>
    <div class="form hesap" style="margin-top:14px">${own?`<button class="ghost" id="hbIz">${ic("Bell")}${esc(izBtnText())}</button><button class="ghost" id="hbPw">${ic("KeyRound")}Şifremi değiştir</button>`:""}<button class="ghost" data-yasal="1">${ic("ShieldCheck")}Yasal metinler ve KVKK</button>${GUV&&SES?`${SES.rol==="admin"?`<button class="ghost" id="hbPwA">${ic("KeyRound")}Yönetim şifresini değiştir</button><button class="ghost" id="hbLog">${ic("ShieldCheck")}Güvenlik kayıtları</button>`:""}<button class="ghost" id="hbDig">${ic("LogOut")}Diğer cihazlardan çıkış yap</button>`:""}<button class="ghost" id="hbOut">${ic("LogOut")}Çıkış yap</button></div>`);
  if(own){$("hbIz").onclick=()=>{closeModal();izinPenceresi(true)};$("hbPw").onclick=()=>{closeModal();pwChangeModal()}}
  if($("hbPwA"))$("hbPwA").onclick=()=>{closeModal();pwChangeModal()};if($("hbLog"))$("hbLog").onclick=guvKayitlar;if($("hbDig"))$("hbDig").onclick=digerCikis;
  $("hbOut").onclick=()=>{closeModal();$("logout").click()}};
function digerCikis(){modal("Diğer cihazlardan çıkış yap",`<p style="margin:0 0 14px">Bu cihaz dışında bu hesapla açık olan bütün oturumlar kapanır. O cihazlarda yeniden girmek için kullanıcı adı ve şifre gerekir.</p><div class="row"><button class="primary" id="dcOk">Diğerlerini kapat</button><button class="ghost" id="dcNo">Vazgeç</button></div>`);
  $("dcNo").onclick=closeModal;$("dcOk").onclick=async()=>{$("dcOk").disabled=true;let ep="";try{const g=pushOK()&&await navigator.serviceWorker.getRegistration(),sb=g&&await g.pushManager.getSubscription();ep=sb?sb.endpoint:""}catch(e){}
    try{const j=await api("digerCikis",{endpoint:ep});if(!j.ok)throw new Error(j.hata||"Yapılamadı");closeModal();toast(j.kapanan?j.kapanan+" cihazda oturum kapatıldı":"Başka açık oturum yok")}catch(e){toast(e.message);if($("dcOk"))$("dcOk").disabled=false}}}
async function guvKayitlar(){modal("Güvenlik kayıtları",'<p class="hint">Yükleniyor…</p>');
  try{const j=await api("guvKayit");if(!j.ok)throw new Error(j.hata||"Alınamadı");
    $("mBody").innerHTML=`<p class="hint" style="margin:0 0 10px">Girişler, hatalı denemeler ve şifre işlemleri, en yenisi üstte.</p><div class="list">${(j.kayit||[]).map(x=>`<div class="li"><div><div class="t">${esc(x.o)}${+x.k>1?" · "+(+x.k)+" kez":""}</div><div class="hint">${esc(x.h)}${x.c?" · "+esc(x.c):""} · ${esc(new Date(+x.t).toLocaleString("tr-TR"))}</div></div></div>`).join("")||'<p class="hint">Henüz kayıt yok.</p>'}</div>`}
  catch(e){$("mBody").innerHTML=`<div class="msg err">${esc(e.message)}</div>`}}
$("lpEye").onclick=()=>{const p=$("lp"),g=p.type==="password";p.type=g?"text":"password";$("lpEye").innerHTML=ic(g?"EyeOff":"Eye");$("lpEye").setAttribute("aria-label",g?"Şifreyi gizle":"Şifreyi göster");$("lpEye").setAttribute("aria-pressed",String(g))};
$("fLogin").addEventListener("submit",()=>{if($("lp").type!=="password")$("lpEye").click()},true);
function mnavBadges(){const m=$("aMnav");if(!m)return;const cnt=t=>{const x=$("aTabs").querySelector(`[data-t="${t}"] .badge`);return x?+x.textContent||0:0},inBar=[...m.querySelectorAll("[data-t]")].map(b=>b.dataset.t);
  const put=(b,c)=>{let x=b.querySelector(".badge");if(!c){if(x)x.remove();return}if(!x){x=document.createElement("span");x.className="badge";b.appendChild(x)}x.textContent=c};
  m.querySelectorAll("[data-t]").forEach(b=>put(b,cnt(b.dataset.t)));const mm=m.querySelector("[data-menu]");if(mm)put(mm,Object.keys(ATITLE).filter(t=>!inBar.includes(t)).reduce((a,t)=>a+cnt(t),0))}

/* Davet / sıfırlama formu */
$("fInvite").addEventListener("submit",e=>{e.preventDefault();
  const em=$("ie").value.trim().toLowerCase(),p1=$("ip1").value,p2=$("ip2").value;const err=t=>{$("iErr").textContent=t;$("iErr").hidden=false};
  if(inv&&inv.kind==="furkan"){if(p1.length<10)return err("Şifre en az 10 karakter olmalı.");if(p1!==p2)return err("Şifreler aynı değil.");return onlineInvite("",p1)}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return err("Geçerli bir e-posta adresi yazın.");
  if(p1.length<8)return err("Şifre en az 8 karakter olmalı.");
  if(p1!==p2)return err("Şifreler aynı değil.");
  if(MODE==="online")return onlineInvite(em,p1);
  const u=S.users[inv.n];u.email=em;u.pass=p1;u.status="aktif";u.invite=null;
  if(inv.kind==="sifirla")delete S.resets[inv.tok];
  save();$("iErr").hidden=true;$("ip1").value=$("ip2").value="";
  who=inv.n;inv=null;oTab="ozet";history.replaceState(null,"",baseUrl());toast("Şifreniz kaydedildi");showOwner()});

/* Şifremi unuttum */
$("toForgot").onclick=()=>{$("fErr").hidden=$("fOk").hidden=true;$("fu").value=$("lu").value;view("vForgot")};
$("fBack").onclick=()=>view("vLogin");
$("fForgot").addEventListener("submit",e=>{e.preventDefault();if(MODE==="online")return onlineForgot();
  const n=parseNo($("fu").value),em=$("fe").value.trim().toLowerCase();$("fErr").hidden=$("fOk").hidden=true;
  if(!n){$("fErr").textContent="Daire no 1 ile 63 arasında olmalı.";$("fErr").hidden=false;return}
  const u=S.users[n];
  // Gerçek sürümde e-posta eşleşmese de aynı mesaj gösterilir; deneme için açık uyarı veriyoruz.
  if(u.status!=="aktif"||u.email!==em){$("fErr").textContent="Bu daire için kayıtlı Gmail adresi bununla eşleşmiyor. (Deneme notu: gerçek portalda güvenlik için bu ayrım gösterilmez.)";$("fErr").hidden=false;return}
  const tok=rnd(12);S.resets[tok]={n,exp:Date.now()+3600e3};save();
  const link=baseUrl()+"#sifirla-"+tok;
  $("fOk").innerHTML=`${esc(em)} adresine 1 saat geçerli sıfırlama linki gönderildi.<br><span class="hint">Deneme: e-posta yerine link burada:</span><br><a class="mono" href="#sifirla-${tok}">${esc(link)}</a>`;$("fOk").hidden=false});

/* ---------- Daire sahibi ---------- */
let oTab="ozet",curOwner=null;
const OTITLE={talep:"Taleplerim",ozet:"Ana sayfa",aidat:"Aidat dökümü",tuk:"Tüketim",gider:"Harcamalar",belge:"Belgeler"};
function syncTabs(nav,t){$(nav).querySelectorAll(".tab").forEach(x=>x.setAttribute("aria-selected",x.dataset.more?MORE.includes(t):x.dataset.t===t));
  const m=$(nav==="aTabs"?"aMnav":"oMnav");if(m){let hit=false;m.querySelectorAll("[data-t]").forEach(x=>{const on=x.dataset.t===t;hit=hit||on;x.classList.toggle("on",on);if(on)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current")});const mm=m.querySelector("[data-menu]");if(mm)mm.classList.toggle("on",!hit)}topUI()}
function showOwner(n=who){curOwner=n;syncTabs("oTabs",oTab);renderOwner();view("vOwner")}
function tukMik(x){const u=x.kul!=null&&x.kul!==""?+x.kul:(x.ilk!==""&&x.ilk!=null&&x.son!==""&&x.son!=null?+((x.son-x.ilk).toFixed(1)):null);return u!=null&&!isNaN(u)?u.toLocaleString("tr-TR")+(x.b?" "+x.b:""):""}
const pAd=p=>/^\d{4}-\d{2}$/.test(String(p||""))?ayAd(p):String(p||"");
function ownerHome(n){
  const rows=S.rows[n]||[],bal=balance(n),ba=balanceBy(n,"aidat"),be=balanceBy(n,"ek"),bo=balanceBy(n,"eski");
  const month=rows.filter(x=>x.d.startsWith(thisMonth())&&x.k!==ESKI).reduce((s,x)=>s+(+x.t||0),0);
  const lp=rows.filter(x=>+x.o).sort((a,b)=>a.d<b.d?-1:1).pop();
  const recent=[...rows].sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0).slice(0,5);
  const docs=[...S.docs].sort((a,b)=>a.d<b.d?1:-1).slice(0,3);
  const duy=[...(S.duyuru||[])].sort((a,b)=>a.d<b.d?1:-1);
  const tAll=[...(S.tuk[n]||[])].sort((a,b)=>String(a.p)<String(b.p)?-1:String(a.p)>String(b.p)?1:0),tIs=tAll.filter(x=>/ısınma|isinma|doğalgaz|dogalgaz/i.test(x.tur||"")),tk=tIs.length?tIs:tAll,t1=tk[tk.length-1],t0=tk[tk.length-2];
  const tal=S.talep.filter(x=>x.n===n&&!isOnayT(x)).sort((a,b)=>a.d<b.d?1:-1)[0];
  const deco=`<svg class="deco" viewBox="0 0 190 230" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true"><path d="M5 244V62L104 20L162 55V238M104 20V242M32 50V244M74 32V244M122 31V233M146 45V239"/><path d="${Array.from({length:12},(_,i)=>`M5 ${73+i*15}L104 ${34+i*16}L162 ${68+i*14}`).join("")}"/></svg>`;
  const rd=(i,l,v,c)=>`<div class="rowData"><span class="lab">${ic(i)}${l}</span><b class="${c||""}">${v}</b></div>`;
  const head=(t,x)=>`<div class="ptitle"><h3>${t}</h3>${x||""}</div>`,more=(l,go)=>`<button class="linkbtn" data-go="${go}">${l}${ic("ChevronRight")}</button>`;
  const left=`<section class="card balance">${deco}
      <p>${ic("Wallet")}Güncel borcunuz</p><div class="amount">${tl(Math.max(bal,0))}</div><p>Daire ${pad(n)} · ${ayAd(thisMonth())}</p>
      <div class="due"><div><small>Son ödemeniz</small><b>${lp?dd(lp.d)+" · "+tl(lp.o):"—"}</b></div><button class="wbtn" data-go="aidat">${ic("FileText")}Aidat dökümü</button></div></section>
    <div class="card">${head("Borç dağılımı",`<span class="pill ${bal>0.5?"warn":"ok"}">${bal>0.5?"Ödeme bekliyor":"Ödendi"}</span>`)}
      ${rd("Wallet","Aidat + ısınma",tl(ba))}${rd("Wrench",esc(EK),tl(be))}${Math.abs(bo)>0.004?rd("History",esc(ESKI),tl(bo)):""}${rd("CalendarDays","Bu ay tahakkuk",tl(month))}
      <div class="rowData"><b>Kalan borç</b><b class="${bal>0.5?"owe":"paid"}">${tl(bal)}</b></div></div>
    ${payCard(n)}
    <div class="card">${head("Son hareketler",more("Tümü","aidat"))}<div>${recent.map(x=>`<div class="item"><span class="boxicon ${+x.o?"green":""}">${ic(+x.o?"CircleCheck":"FileText")}</span><div class="grow"><b>${esc(x.k==="Ödeme"?(TUR_OD[x.tur]||"Aidat")+" ödemesi":x.k)}</b><small>${dd(x.d)} · ${esc(x.a)}</small></div><span class="amt ${+x.o?"plus":""}">${+x.o?"+"+tl(x.o):tl(x.t)}</span></div>`).join("")||'<p class="hint">Henüz hareket yok.</p>'}</div></div>`;
  const mk=t1?tukMik(t1):"",mk0=t0?tukMik(t0):"",pct=t1&&t0?Math.round(100*(+t1.tutar||0)/Math.max(+t1.tutar||0,+t0.tutar||0,1)):0;
  const right=`    <div class="card">${head("Duyurular",duy.length>3?`<button class="linkbtn" data-duyall="1">Tümü${ic("ChevronRight")}</button>`:"")}<div>${duy.slice(0,3).map(x=>`<div class="item"><span class="boxicon ${x.o?"red":"orange"}">${ic("Megaphone")}</span><div class="grow"><b>${x.o?'<span class="pill bad" style="margin-right:6px">Önemli</span>':""}${esc(x.b)}${isNew(x.d)?' <span class="pill tag">Yeni</span>':""}</b><small style="color:var(--fg);font-size:13.5px">${esc(x.m)}</small><small>${dd(x.d)}</small></div></div>`).join("")||'<p class="hint">Henüz duyuru yok.</p>'}</div></div>
    ${t1?`<div class="card">${head(tIs.length?"Isınma tüketimi":"Tüketim",more("Detaylar","tuk"))}<div class="tukbig"><span class="boxicon orange">${ic("Flame")}</span><div class="grow"><h4>${esc(mk||t1.tur||"Isınma")}</h4><small>${esc(t1.tur||"")} · ${esc(pAd(t1.p))}</small></div><h4>${tl(t1.tutar)}</h4></div>${t0?`<div class="pbar"><span style="width:${pct}%"></span></div><small class="hint" style="display:block;margin-top:8px">Önceki dönem (${esc(pAd(t0.p))}): ${mk0?esc(mk0)+" · ":""}${tl(t0.tutar)}</small>`:""}</div>`:""}
    <div class="card">${head("Son talep",more(tal?"Tümü":"Talep oluştur","talep"))}${tal?`<div class="item"><span class="boxicon">${ic("MessagesSquare")}</span><div class="grow"><b>${esc(tal.kat||"Talep")}</b><small>${esc(tal.m||"")}</small><small>${dd(tal.d)}</small></div>${TST[tal.status]||""}</div>`:'<p class="hint" style="margin:6px 0 0">Arıza ya da isteğinizi yönetime buradan iletebilirsiniz.</p>'}</div>
    <div class="card">${head("Son belgeler",more("Tümü","belge"))}<div>${docs.map(x=>`<div class="item"><span class="boxicon">${ic("FileText")}</span><div class="grow"><b>${esc(x.b)}</b><small>${esc(x.tur)} · ${dd(x.d)}${x.f?" · "+esc(x.f):""} · <button class="linkbtn" style="font-size:13px" data-doc="view" data-id="${x.id}">Görüntüle</button></small></div><span class="amt">${x.t!=null&&x.t!==""?tl(x.t):""}</span></div>`).join("")||'<p class="hint">Henüz belge yok.</p>'}</div></div>`;
  return `${installCard()}<div class="hsplit"><div class="stack">${left}</div><div class="stack">${right}</div></div>${MODE==="online"&&SES&&SES.rol!=="admin"?`<div class="homeacts"><button class="${PUSH.state==="acik"?"ghost":"primary"} sm" data-izin="1" id="izBtn">${izBtnText()}</button><button class="ghost sm" data-pwchg="1">Şifremi değiştir</button><button class="ghost sm" data-yasal="1">Yasal metinler</button></div>`:""}`;
}
function docsTable(){S.docs.forEach(x=>{if(!x.id)x.id=rnd(8)});return '<table><thead><tr><th>Tarih</th><th>Belge</th><th class="n">Tutar</th><th></th></tr></thead><tbody>'+
  [...S.docs].sort((a,b)=>a.d<b.d?1:-1).map(x=>`<tr><td>${dd(x.d)}</td><td><span class="pill tag">${esc(x.tur)}</span><br>${esc(x.b)}<br><span class="hint">${esc(x.f||"")}${x.file?" · "+esc(x.file):""}</span></td><td class="n">${x.t!=null&&x.t!==""?tl(x.t):"—"}</td><td><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><button class="ghost sm" data-doc="view" data-id="${x.id}">Görüntüle</button><button class="ghost sm dl" data-doc="dl" data-id="${x.id}">İndir</button></div></td></tr>`).join("")+'</tbody></table>'}
const qty=v=>(+v||0).toLocaleString("tr-TR",{maximumFractionDigits:2});
const bFiyat=g=>g.mk>0?g.t/g.mk:null;
function tukLine(g){if(!(g.mk>0))return"";return`${qty(g.mk)} ${esc(g.br||"")} = ${tl(g.t)} <span class="hint" style="font-weight:400">· ${(g.t/g.mk).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2})} ₺/${esc(g.br||"birim")}</span>`}
const AYLAR=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const ayAd=m=>{const[y,a]=String(m).split("-");return (AYLAR[+a-1]||a)+" "+y};
const GLAB={"Aidat + Isınma":"Aidat + ısınma tahsilatı","Demirbaş Ek Aidat":"Demirbaş ek aidat tahsilatı","Diğer Gelir":"Eski dönem borç tahsilatı"};
function giderView(){const E=kasaEntries(),ms=[...new Set(E.map(e=>e.d.slice(0,7)))].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort();
  if(!ms.length)return '<p class="hint">Henüz kayıt yok.</p>';
  let kasa=r2(+S.kasa0||0);const out=[];
  ms.forEach(m=>{const inM=E.filter(e=>e.d.startsWith(m)),dev=kasa,G={},K={};let gel=0,gid=0;
    inM.forEach(e=>{if(e.tur==="Gelir"){G[e.cat]=(G[e.cat]||0)+e.g;gel+=e.g}else{const k=e.k||"Diğer";K[k]=(K[k]||0)+e.c;if(e.hm)K["Banka masrafı"]=(K["Banka masrafı"]||0)+e.hm;gid+=e.c+e.hm}});
    kasa=r2(dev+gel-gid);
    out.unshift(`<h3 style="margin:20px 0 4px">${ayAd(m)}</h3><div class="hint" style="margin-bottom:6px">Devreden: <b>${tl(dev)}</b></div>
    <div class="sum3"><div><small>Gelir</small><b>${tlK(gel)}</b></div><div><small>Gider</small><b>${tlK(gid)}</b></div><div><small>Kalan (kasa)</small><b style="color:var(${kasa>=0?"--ok":"--bad"})">${kasa<0?"−":""}${tlK(Math.abs(kasa))}</b></div></div>
    <div class="list">${Object.entries(G).map(([c,t])=>`<div class="li"><div><div class="t">${esc(GLAB[c]||c)}</div></div><div class="amt plus">+${tl(t)}</div></div>`).join("")||'<p class="hint">Bu ay tahsilat yok.</p>'}</div>
    <details style="margin-top:6px"><summary>Giderler · ${Object.keys(K).length} kalem · ${tl(gid)}</summary>${who==="admin"&&Object.keys(K).length?grupHtml(K,m):`<div class="list">${Object.entries(K).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="li"><div class="t">${esc(k)}</div><div class="amt">${tl(v)}</div></div>`).join("")||'<p class="hint">Bu ay gider girilmedi.</p>'}</div>`}
      ${S.gider.some(g=>g.p===m)?`<button class="linkbtn" data-hmonth="${m}" style="margin-top:6px">${ayAd(m)} harcama detayları</button>`:""}</details>
    <p class="hint" style="margin:6px 0 0">Kalan = devreden + gelir − gider: ${tl(dev)} + ${tl(gel)} − ${tl(gid)} = <b>${tl(kasa)}</b></p>`)});
  return `<p class="hint" style="margin:0 0 4px">Her ay hesaba giren tahsilatlar, yapılan giderler (banka masrafları dahil) ve ay sonunda kasada kalan tutar.</p>`+out.join("")}
/* Sade hesap dökümü: istenen ay | ait olduğu ay | tutar | ödenen | ödeme tarihi | durum */
function hesapSatirlar(n){
  const R=[...(S.rows[n]||[])].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),out=[];
  const isPay=x=>x.k==="Ödeme"&&+x.o>0,ay1=d=>{const [y,m]=String(d).slice(0,7).split("-").map(Number);return m===12?(y+1)+"-01":y+"-"+String(m+1).padStart(2,"0")};
  const ayK=p=>AYLAR[+String(p).split("-")[1]-1]||p,dt=L=>[...new Set(L)].map(dd).join(", ");
  const fifo=(G,P)=>{P.forEach(p=>{let r=+p.o;for(const g of G){const k=r2(g.t-g.o);if(k<=0.004)continue;const a=Math.min(k,r);g.o=r2(g.o+a);g.ds.push(p.d);r=r2(r-a);if(r<=0.004)break}
    if(r>0.004){const g=G[G.length-1]||null;if(g){g.o=r2(g.o+r);g.ds.push(p.d)}else G.fazla=r2((G.fazla||0)+r)}})};
  // Eski dönem
  const E=R.filter(x=>x.k==="Eski dönem borcu"),EP=R.filter(x=>isPay(x)&&x.tur==="eski"),dk=(R.find(x=>Array.isArray(x.dokum))||{}).dokum;
  const eRem=r2(E.reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0)-EP.reduce((s,x)=>s+(+x.o),0));
  if(dk){const D=dk.map(a=>({ay:a[0],ait:a[1],t:+a[2],o:+a[3],tar:a[4]||"",st:a[5]||"",eski:1}));
    let fark=r2(D.filter(x=>!x.st).reduce((s,x)=>s+x.t-x.o,0)-eRem);
    if(fark>0.5){const son=EP.length?dd(EP[EP.length-1].d):"";for(const x of D){if(x.st)continue;const k=r2(x.t-x.o);if(k<=0)continue;const a=Math.min(k,fark);x.o=r2(x.o+a);if(son&&!x.tar.includes(son))x.tar=(x.tar?x.tar+", ":"")+son;fark=r2(fark-a);if(fark<=0.004)break}}
    D.forEach(x=>out.push(x));
    if(fark<-0.5)out.push({ay:"Diğer eski dönem borcu",ait:"–",t:-fark,o:0,tar:"",eski:1});
  }else if(E.length){const G=E.map(x=>({ay:"Eski dönem borcu",ait:String(x.a||"").replace(/^Eski yönetim dönemi aidat \+ yakıt \(?|\)$/g,"")||"–",t:+x.t||0,o:+x.o||0,ds:[],eski:1}));fifo(G,EP);G.forEach(g=>{g.tar=dt(g.ds);out.push(g)})}
  // Yeni dönem aidat + ısınma (ay ay)
  const AG={};R.filter(x=>(x.k==="Aidat"||x.k==="Isınma")&&+x.t).forEach(x=>{const p=String(x.d).slice(0,7);(AG[p]=AG[p]||{ay:ayK(ay1(x.d))+" (yeni yönetim)",ait:ayK(p),t:0,o:0,ds:[]}).t=r2(AG[p].t+(+x.t))});
  const AL=Object.keys(AG).sort().map(k=>AG[k]);fifo(AL,R.filter(x=>isPay(x)&&!["ek","eski"].includes(x.tur)));
  AL.forEach(g=>{g.tar=dt(g.ds);out.push(g)});
  // Demirbaş
  const DM=R.filter(x=>x.k==="Demirbaş - ek aidat"&&+x.t);if(DM.length){const G=[{ay:"Ek 5.000 (demirbaş)",ait:"–",t:r2(DM.reduce((s,x)=>s+(+x.t),0)),o:0,ds:[]}];fifo(G,R.filter(x=>isPay(x)&&x.tur==="ek"));G[0].tar=dt(G[0].ds);out.push(G[0])}
  // Diğer (gecikme bedeli, bakiye düzeltme vb.)
  R.filter(x=>!["Ödeme","Aidat","Isınma","Demirbaş - ek aidat","Eski dönem borcu"].includes(x.k)&&(+x.t||+x.o)).forEach(x=>{const v=r2((+x.t||0)-(+x.o||0));
    out.push({ay:x.k,ait:"–",t:v,o:0,tar:dd(x.d),not:x.a||"",diger:1})});
  // Ödeme satırında tutar dışı kalan (ör. ödeme > borç) ile toplamı denkleştir
  const bal=r2(R.reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0)),sum=r2(out.filter(x=>!x.st).reduce((s,x)=>s+x.t-x.o,0));
  if(Math.abs(bal-sum)>0.5)out.push({ay:bal<sum?"Fazla / dağıtılmamış ödeme":"Diğer",ait:"–",t:r2(bal-sum),o:0,tar:"",diger:1});
  return{out,bal}}
function hesapDurum(x){const k=r2(x.t-x.o);
  if(x.st)return`<span class="pill src">${esc(x.st)}</span>`;
  if(x.diger)return x.t<0?'<span class="pill ok">Alacak</span>':'<span class="pill warn">Ek tutar</span>';
  if(k<-0.5)return'<span class="pill ok">Fazla ödendi</span>';
  if(k<=0.5)return'<span class="pill ok">Ödendi</span>';
  if(x.o>0)return`<span class="pill warn">${tl(k)} eksik</span>`;
  return'<span class="pill bad">Ödenmedi</span>'}
function hesapDokum(n,adm){const {out,bal}=hesapSatirlar(n);if(!out.length)return"";
  const eski=out.filter(x=>x.eski),yeni=out.filter(x=>!x.eski);
  const tr=x=>`<tr${x.st?' style="color:var(--muted)"':""}><td><b>${esc(x.ay)}</b></td><td>${esc(x.ait)}</td><td class="n">${x.t?tl(x.t):"—"}</td><td class="n">${x.diger?"":x.o?tl(x.o):"—"}</td><td>${esc(x.tar||"—")}${x.not?`<br><span class="hint">${esc(x.not)}</span>`:""}</td><td>${hesapDurum(x)}</td></tr>`;
  const ara=t=>`<tr><td colspan="6" style="background:#f5f8fd;font-weight:700;color:var(--navy,#0c2244)">${t}</td></tr>`;
  const mob=x=>`<div class="li"><div><div class="t">${esc(x.ay)}${x.ait&&x.ait!=="–"?` <span class="hint">(${esc(x.ait)} tüketimi)</span>`:""}</div><div class="hint">Tutar ${x.t?tl(x.t):"—"}${x.diger?"":` · Ödenen ${x.o?tl(x.o):"—"}`}${x.tar?" · "+esc(x.tar):""}</div>${x.not?`<div class="hint">${esc(x.not)}</div>`:""}</div><div>${hesapDurum(x)}</div></div>`;
  const mobAra=t=>`<div class="hint" style="font-weight:700;padding:10px 0 2px">${t}</div>`;
  const toplam=`<div class="row" style="justify-content:space-between;align-items:baseline;margin-top:12px;padding-top:10px;border-top:2px solid #e3e9f3"><b>${bal>0.5?"Toplam borç":bal<-0.5?(adm?"Alacaklı":"Alacağınız"):adm?"Borcu yok":"Borcunuz yok"}</b><h3 style="margin:0;color:${bal>0.5?"#b94b08":"var(--ok)"}">${tl(Math.abs(bal))}</h3></div>`;
  return`<div ${adm?'style="margin-top:14px"':'class="card" style="margin-bottom:12px"'}>${adm?"":'<h4 style="margin:0 0 4px">Hesap özeti</h4>'}
  <p class="hint" style="margin:0 0 8px">"İstenen ay" tutarın istendiği aydır, "ait olduğu ay" o ayın ısınma tüketimidir. Eski yönetim dönemi borçları banka kayıtlarından tek tek çıkarılmıştır.</p>
  <div class="tbl only-d" style="margin-top:0"><table><thead><tr><th>İstenen ay</th><th>Ait olduğu ay</th><th class="n">Tutar</th><th class="n">Ödenen</th><th>Ödeme tarihi</th><th>Durum</th></tr></thead><tbody>
  ${eski.length?ara("Eski yönetim dönemi")+eski.map(tr).join(""):""}${yeni.length?ara("Yeni yönetim dönemi")+yeni.map(tr).join(""):""}</tbody></table></div>
  <div class="list only-m" style="flex-direction:column">${eski.length?mobAra("Eski yönetim dönemi")+eski.map(mob).join(""):""}${yeni.length?mobAra("Yeni yönetim dönemi")+yeni.map(mob).join(""):""}</div>
  ${toplam}</div>${adm?"":'<h4 style="margin:6px 0 8px">Tüm hareketler</h4>'}`}
function renderOwner(){
  const n=curOwner;let h="";$("oTitle").textContent=oTab==="ozet"?"Hoş geldiniz, "+hitapOf(n):OTITLE[oTab];$("oSub").textContent=oTab==="ozet"?"Aşiyan Evleri paneli · Daire "+pad(n):"Daire "+pad(n)+" · Aşiyan Evleri";
  if(oTab==="ozet"){$("oBody").innerHTML=ownerHome(n);return}
  if(oTab==="talep"){$("oBody").innerHTML=talepOwner(n);bindTalepOwner(n);return}
  if(oTab==="aidat"){let run=0;const rows=[...(S.rows[n]||[])].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
    h='<table><thead><tr><th>Tarih</th><th>Kalem</th><th class="n">Tahakkuk</th><th class="n">Ödeme</th><th class="n">Bakiye</th></tr></thead><tbody>'+
    rows.map(x=>{run+=(+x.t||0)-(+x.o||0);x._b=run;return`<tr><td>${dd(x.d)}</td><td>${esc(x.k)}<br><span class="hint">${esc(x.a)}</span></td><td class="n">${+x.t?tl(x.t):""}</td><td class="n">${+x.o?tl(x.o)+`<br><button class="linkbtn" style="font-size:12px" data-mk="${mkId(x)}">Makbuz</button>`:""}</td><td class="n">${tl(run)}</td></tr>`}).join("")+'</tbody></table>';
    h='<div class="only-d">'+h+'</div><div class="list only-m">'+[...rows].reverse().map(x=>`<div class="li"><div><div class="t">${esc(x.k)}</div><div class="hint">${dd(x.d)} · ${esc(x.a)}</div><div class="hint">Bakiye: ${tl(x._b)}${+x.o?` · <button class="linkbtn" style="font-size:12px" data-mk="${mkId(x)}">Makbuz</button>`:""}</div></div><div class="amt ${+x.o?"plus":""}">${+x.o?"+"+tl(x.o):tl(x.t)}</div></div>`).join("")+'</div>'}
  if(oTab==="tuk"){const t=S.tuk[n]||[];
    h=t.length?'<table><thead><tr><th>Dönem</th><th>Tür</th><th class="n">İlk</th><th class="n">Son</th><th class="n">Kullanım</th><th class="n">Tutar</th></tr></thead><tbody>'+
    t.map(x=>{const u=x.kul!=null&&x.kul!==""?+x.kul:(x.ilk!==""&&x.ilk!=null?+((x.son-x.ilk).toFixed(1)):null);return`<tr><td>${esc(x.p)}</td><td>${esc(x.tur)}</td><td class="n">${x.ilk!=null&&x.ilk!==""?(+x.ilk).toLocaleString("tr-TR"):"—"}</td><td class="n">${x.son!=null&&x.son!==""?(+x.son).toLocaleString("tr-TR"):"—"}</td><td class="n">${u!=null?u.toLocaleString("tr-TR")+" "+esc(x.b||""):"—"}</td><td class="n">${tl(x.tutar)}</td></tr>`}).join("")+'</tbody></table>':'<p class="hint">Henüz tüketim kaydı yok.</p>';
    if(t.length)h='<div class="only-d">'+h+'</div><div class="list only-m">'+[...t].reverse().map(x=>{const u=x.kul!=null&&x.kul!==""?+x.kul:(x.ilk!==""&&x.ilk!=null?+((x.son-x.ilk).toFixed(1)):null);
      return`<div class="li"><div><div class="t">${esc(x.tur)} · ${/^\d{4}-\d{2}$/.test(x.p)?ayAd(x.p):esc(x.p)}</div><div class="hint">${x.ilk!=null&&x.ilk!==""?(+x.ilk).toLocaleString("tr-TR")+" → "+(+x.son).toLocaleString("tr-TR")+" · ":""}${u!=null?"<b>"+u.toLocaleString("tr-TR")+" "+esc(x.b||"")+"</b>":""}</div></div><div class="amt">${tl(x.tutar)}</div></div>`}).join("")+'</div>'}
  if(oTab==="gider"){$("oBody").innerHTML='<div class="card">'+harcamaOwner()+'</div>';bindHarcama($("oBody"),renderOwner);return}
  if(oTab==="belge")h=docsTable();
  let top=oTab==="aidat"?hesapDokum(n):"";if(oTab==="tuk"){const g={};(S.tuk[n]||[]).forEach(x=>{if(!x.donem)return;const k=x.p+"|"+x.donem;g[k]=(g[k]||0)+(+x.tutar||0)});
    top=Object.keys(g).sort().reverse().map(k=>{const [p,dn]=k.split("|");return`<div class="card" style="margin-bottom:12px"><div class="hint">${esc(dn)} dönemi (${esc(/^\d{4}-\d{2}$/.test(p)?ayAd(p):p)})</div><div class="row" style="justify-content:space-between;align-items:baseline"><b>Isınma ve sıcak su toplamı</b><h4 style="margin:0">${tl(+g[k].toFixed(2))}</h4></div><div class="hint">Sayaç firmasının gider paylaşım bildirgesinden. 5.000 TL aidat bu tutara dahil değildir.</div></div>`}).join("")}
  $("oBody").innerHTML=top+'<div class="card"><div class="tbl" style="margin-top:0">'+h+'</div></div>';
}
function goOwner(t){oTab=t;syncTabs("oTabs",t);renderOwner();window.scrollTo(0,0)}
$("oTabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(b)goOwner(b.dataset.t)});
$("oBody").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)return goOwner(b.dataset.go);
  const hs=e.target.closest("[data-hseg]");if(hs){hSeg=hs.dataset.hseg;return renderOwner()}
  const hmo=e.target.closest("[data-hmonth]");if(hmo){hf={m:hmo.dataset.hmonth,k:"",q:""};hSeg="liste";renderOwner();return window.scrollTo(0,0)}
  const m=e.target.closest("[data-mk]");if(m)return showReceipt(curOwner,m.dataset.mk);
  const cp=e.target.closest("[data-cp]");if(cp)return copy(cp.dataset.cp);
  if(e.target.closest("[data-payform]"))return payForm(curOwner);
  if(e.target.closest("[data-pwchg]"))return pwChangeModal();
  if(e.target.closest("[data-izin]"))return izinPenceresi(true);
  if(e.target.closest("[data-duyall]"))return modal("Duyurular",'<div class="list">'+duyuruList([...S.duyuru].sort((a,b)=>a.d<b.d?1:-1))+'</div>');
  const tf=e.target.closest("[data-tfoto]");if(tf)return viewFile(tf.dataset.tfoto,"Talep fotoğrafı");
  if(e.target.closest("[data-inst]")&&installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;renderOwner()});return}
  if(e.target.closest("[data-insthide]")){S.hideInstall=true;save();return renderOwner()}
  const d=e.target.closest("[data-doc]");if(d)docAction(d.dataset.doc,d.dataset.id)});

/* ---------- Yönetim ---------- */
let aTab="daire",openEdit=null,bulk=null;
function showAdmin(){
  const vals=Object.values(S.users);
  $("aStats").textContent=`${vals.filter(u=>u.status==="aktif").length} aktif · ${vals.filter(u=>u.status==="bekliyor").length} davet bekliyor · ${vals.filter(u=>u.status==="kilitli").length} kilitli`;
  if(typeof gecikmeOto==="function"&&gecikmeOto())save();
  renderAdmin();view("vAdmin");updBadges();
}
function statusPill(s){return s==="aktif"?'<span class="pill ok">Aktif</span>':s==="kilitli"?'<span class="pill bad">Kilitli</span>':'<span class="pill warn">Davet bekliyor</span>'}
function adminHead(){const t=$("aTitle");if(t)t.textContent=ATITLE[aTab]||"";if(aTab!=="daire"&&$("aTop"))$("aTop").innerHTML="";topUI()}
function renderAdmin(){
  const b=$("aBody");adminHead();
  if(aTab==="daire")return renderDaire();
  if(aTab==="banka")return renderBank();
  if(aTab==="sms")return renderSms();
  if(aTab==="rapor")return renderRapor();
  if(aTab==="gider")return renderGider();
  if(aTab==="masraf"){
    const m=thisMonth();
    b.innerHTML=`<div class="form">
      <h3>Aylık tahakkuk</h3>
      <div class="grid2"><div><label for="atur">Tür</label><select id="atur"><option value="aidat">Aidat</option><option value="ek">${EK}</option></select></div>
        <div><label for="aa">Tutar (her daire)</label><input type="text" id="aa" inputmode="decimal" value="${S.aidat.toLocaleString("tr-TR")}"></div>
        <div><label for="am">Dönem</label><input type="text" id="am" value="${m}"></div>
        <div><label for="aac">Açıklama (isteğe bağlı)</label><input type="text" id="aac" placeholder="ör. Çatı izolasyonu"></div></div>
      <div class="row"><button class="primary sm" type="button" id="aYaz"></button><span class="hint" id="aDurum"></span></div>
      <h3 style="margin-top:8px">Ödeme kaydet</h3>
      <div class="grid2"><div><label for="pn">Daire no</label><input type="number" id="pn" min="1" max="63" placeholder="ör. 23"></div>
        <div><label for="ptur">Ödeme türü</label><select id="ptur">${turOpts("aidat")}</select></div>
        <div><label for="pt">Tutar</label><input type="text" id="pt" inputmode="decimal" value="${S.aidat.toLocaleString("tr-TR")}"></div>
        <div><label for="pd">Tarih</label><input type="text" id="pd" value="${today()}"></div></div>
      <div class="row"><button class="ghost sm" type="button" id="pKaydet">Ödemeyi kaydet</button><span class="hint" id="pMsg"></span></div>
    </div>
    <p class="hint" style="margin:18px 0 0;padding-top:14px;border-top:1px solid var(--line)">Site giderleri (fatura, maaş, onarım) ve banka masrafları <button class="linkbtn" data-gotab="gider">Harcamalar</button> sekmesinde.</p>`;
    const kName=t=>t==="ek"?EK:"Aidat";
    const existing=(tur,p)=>hepRows(1).find(x=>x.k===kName(tur)&&x.d.startsWith(p));
    const refresh=()=>{const tur=$("atur").value,p=$("am").value.trim(),ex=/^\d{4}-\d{2}$/.test(p)&&existing(tur,p),nm=tur==="ek"?EK.toLocaleLowerCase("tr-TR"):"aidat";
      $("aYaz").textContent=ex?`${ayAd(p)} ${nm} tutarını güncelle`:`${/^\d{4}-\d{2}$/.test(p)?ayAd(p):"Bu dönem"} ${nm} tahakkukunu 63 daireye yaz`;
      $("aDurum").textContent=ex?`Şu an ${tl(ex.t)} olarak yazılı. Güncellerseniz 63 dairede bu dönemin tutarı değişir.`:"";};
    $("atur").onchange=()=>{const ek=$("atur").value==="ek";$("aa").value=(ek?S.ek:S.aidat).toLocaleString("tr-TR");refresh()};
    $("am").oninput=refresh;refresh();
    $("ptur").onchange=()=>{$("pt").value=($("ptur").value==="ek"?S.ek:S.aidat).toLocaleString("tr-TR")};
    $("aYaz").onclick=()=>{const tur=$("atur").value,t=parseMoney($("aa").value),p=$("am").value.trim(),ac=$("aac").value.trim(),k=kName(tur);
      if(!(t>0)||!/^\d{4}-\d{2}$/.test(p)){$("aDurum").textContent="Tutar ve dönemi (YYYY-AA) kontrol edin.";return}
      if(tur==="ek")S.ek=t;else if(p>=thisMonth())S.aidat=t;
      if(existing(tur,p)){for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.k===k&&x.d.startsWith(p)){x.t=t;if(ac)x.a=ac;if(soOku())x.so=soOku()}});save();renderAdmin();toast(`${ayAd(p)} ${k.toLocaleLowerCase("tr-TR")} tutarı ${tl(t)} olarak güncellendi`);return}
      for(let n=1;n<=N;n++)S.rows[n].push({d:p+"-01",k,a:ac||(ayAd(p)+(tur==="ek"?" ek aidatı":" aidatı")),t,o:0,...(soOku()?{so:soOku()}:{})});save();renderAdmin();toast(`${ayAd(p)} ${k.toLocaleLowerCase("tr-TR")} 63 daireye yazıldı`)};
    $("pKaydet").onclick=()=>{const n=parseNo($("pn").value),t=parseMoney($("pt").value),tur=$("ptur").value;
      if(!n||!(t>0)){$("pMsg").textContent="Daire no ve tutarı kontrol edin.";return}
      S.rows[n].push({d:$("pd").value.trim()||today(),k:"Ödeme",tur,a:(TUR_OD[tur]||"Aidat")+" ödemesi",t:0,o:t,...(hSec("ph")!=="banka"?{h:hSec("ph")}:{})});save();$("pMsg").textContent=`Daire ${n}: ${tl(t)} ${tur==="ek"?EK.toLocaleLowerCase("tr-TR"):"aidat"} ödemesi kaydedildi. Kalan ${tur==="ek"?EK.toLocaleLowerCase("tr-TR"):"aidat"} borcu ${tl(balanceBy(n,tur))}.`};


  }
  if(aTab==="belge"){
    b.innerHTML=`<form id="fB"><div class="grid2">
      <div><label for="bt">Tür</label><select id="bt"><option>Sözleşme</option><option>Fiyat teklifi</option><option>Fatura</option><option>Karar defteri</option><option>Makbuz</option><option>Duyuru</option><option>Diğer</option></select></div>
      <div><label for="bd">Tarih</label><input type="text" id="bd" value="${today()}"></div>
      <div><label for="bb">Başlık</label><input type="text" id="bb" placeholder="ör. Bahçe bakım sözleşmesi"></div>
      <div><label for="bf">Firma / taraf</label><input type="text" id="bf"></div>
      <div><label for="bu">Tutar (TL, isteğe bağlı)</label><input type="text" id="bu" inputmode="decimal"></div>
      <div><label for="bx">Dosya (PDF, görsel)</label>${fileIn("bx",".pdf,image/*")}</div></div>
      <p class="hint" style="margin:0">Ortak belgeler tüm daire sahiplerine görünür. Gerçek portalda dosya yönetimin Drive klasörüne kaydedilir.</p>
      <div class="msg" id="bMsg" hidden></div><div><button class="primary" type="submit">Belgeyi yayınla</button></div></form>
      <h3 style="margin-top:18px">Yayındaki belgeler</h3><div class="tbl">${docsTable()}</div>`;
    $("fB").onsubmit=async e=>{e.preventDefault();const t=$("bb").value.trim(),msg=$("bMsg");
      if(!t){msg.className="msg err";msg.textContent="Başlık yazın.";msg.hidden=false;return}
      const f=$("bx").files[0],fid=await storeFile(f,"belge");if(f&&!fid)return;S.docs.push({id:rnd(8),fid,d:$("bd").value.trim()||today(),tur:$("bt").value,b:t,f:$("bf").value.trim(),t:$("bu").value.trim()?parseMoney($("bu").value):null,file:f?f.name:""});save();
      renderAdmin();toast("Belge yayınlandı")};
  }
  if(aTab==="toplu")renderBulk();
}
function showAdminStats(){const vals=Object.values(S.users);$("aStats").textContent=`${vals.filter(u=>u.status==="aktif").length} aktif · ${vals.filter(u=>u.status==="bekliyor").length} davet bekliyor · ${vals.filter(u=>u.status==="kilitli").length} kilitli`}
$("aTabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;if(b.dataset.more)return toggleMore();goAdmin(b.dataset.t)});
function goAdmin(t){aTab=t;syncTabs("aTabs",aTab);closeMore();renderAdmin();window.scrollTo(0,0)}
function toggleMore(){const sh=$("moreSheet");if(!sh.hidden)return closeMore();
  sh.innerHTML=MORE.map(t=>{const tab=$("aTabs").querySelector(`[data-t="${t}"]`),bd=tab.querySelector(".badge");return`<button type="button" data-mt="${t}" aria-selected="${aTab===t}">${tab.querySelector("svg").outerHTML}<span>${esc(tab.querySelector(".l").textContent)}</span>${bd?`<span class="badge">${esc(bd.textContent)}</span>`:""}</button>`}).join("");
  sh.hidden=false;$("aTabs").querySelector(".morebtn").setAttribute("aria-expanded","true")}
function closeMore(){const sh=$("moreSheet");if(sh&&!sh.hidden){sh.hidden=true;$("aTabs").querySelector(".morebtn").setAttribute("aria-expanded","false")}}
$("moreSheet").addEventListener("click",e=>{const b=e.target.closest("[data-mt]");if(b)goAdmin(b.dataset.mt)});
document.addEventListener("click",e=>{if(!e.target.closest("#moreSheet")&&!e.target.closest(".morebtn"))closeMore()});
document.addEventListener("change",e=>{const i=e.target;if(i.type==="file"&&i.closest(".filepick"))i.closest(".filepick").querySelector("em").textContent=i.files[0]?i.files[0].name:"Seçilmedi"},true);
$("aBody").addEventListener("click",e=>{const gt=e.target.closest("[data-gotab]");if(gt)return goAdmin(gt.dataset.gotab);const d=e.target.closest("[data-doc]");if(d)return docAction(d.dataset.doc,d.dataset.id);const b=e.target.closest("button[data-act]");if(!b)return;
  if(adminAct(b))return;const n=+b.dataset.n,act=b.dataset.act,u=S.users[n];
  if(act==="copy")copy(inviteUrl(n));
  if(act==="delgider"){if(b.dataset.sure){copAt("gider",S.gider[+b.dataset.i]);S.gider.splice(+b.dataset.i,1);save();renderAdmin();toast("Gider silindi")}else{b.dataset.sure="1";b.textContent="Emin misiniz?"}return}
  if(act==="copyall"){const l=[];for(let i=1;i<=N;i++)if(S.users[i].invite)l.push(`Daire ${pad(i)}: ${inviteUrl(i)}`);copy(l.join("\n"));}
  if(act==="reset"){if(b.dataset.sure){resetData();openEdit=null;showAdmin();toast(MODE==="real"?"Veriler dosyadaki haline döndü":"Deneme verileri sıfırlandı")}else{b.dataset.sure="1";b.textContent="Emin misiniz? Tekrar dokunun"}return}
  if(act==="edit"){openEdit=openEdit===n?null:n;renderAdmin()}
  if(act==="hit"){$("ehit").value=(givenName($("esad").value.trim()||$("ehad").value.trim())||"")+" "+b.dataset.hit;$("ehit").focus();return}
  if(act==="saveedit"){let k=trLow($("ekadi").value.trim()).replace(/\s+/g,"");if(!k)k="daire"+pad(n);
    if(!/^[a-z0-9._\-çğıöşü]{3,30}$/.test(k))return toast("Kullanıcı adı 3-30 karakter olmalı; harf, rakam, nokta, tire kullanın");
    for(let i=1;i<=N;i++)if(i!==n&&(trLow(kadiOf(i))===k||(/^daire0*\d+$/.test(k)&&parseNo(k)===i)))return toast("Bu kullanıcı adı daire "+i+" tarafından kullanılıyor");
    if(k===ADMIN.u||k===trLow(S.adminU||""))return toast("Bu kullanıcı adı kullanılamaz");
    const pw=$("epw").value.trim();if(pw&&pw.length<8)return toast("Şifre en az 8 karakter olmalı");
    const sa=$("esad").value.trim(),st=$("estel").value.trim(),ha=$("ehad").value.trim(),ht=$("ehtel").value.trim();
    return uyeKaydet(n,{ad:ha,tel:ht,gir:$("egir").value,kiraci:sa,ktel:st,kgir:$("ekgir").value,kadi:k==="daire"+pad(n)?"":k,email:$("ee").value.trim().toLowerCase(),hitap:$("ehit").value.trim(),pw})}
  if(act==="pwchg")return pwChangeModal();
  if(act==="newinvite"){u.pass="";u.hp=false;delete SHOWPW[n];u.status="bekliyor";u.invite=rnd(10);save();showAdminStats();renderAdmin();toast("Yeni davet linki üretildi, eski şifre geçersiz")}
  if(act==="lock"){u.status=u.status==="kilitli"?(hasPw(n)?"aktif":"bekliyor"):"kilitli";save();showAdminStats();renderAdmin()}
  if(act==="asowner"){oTab="ozet";showOwner(n);toast("Sakin görünümü. Yönetime dönmek için çıkış yapıp yeniden girin.")}
});

/* ---------- Toplu yükleme ---------- */
const FIELDS=[["daire","Daire",1,/daire|^d$|bağımsız|bagimsiz|^no$|kapı|kapi|abone.*daire/],["tutar","Tutar",1,/tutar|toplam|bedel|ücret|ucret|fiyat|\btl\b|borç|borc/],
  ["kalem","Kalem / hizmet",0,/kalem|hizmet|^tür|^tur\b|cins|kategori|gider/],["donem","Dönem / tarih",0,/dönem|donem|^ay$|tarih|period/],
  ["aciklama","Açıklama",0,/açıklama|aciklama|not|detay/],["kullanim","Kullanım miktarı",0,/kullanım|kullanim|tüketim|tuketim|miktar|sarfiyat/],["birim","Birim",0,/birim|unit/]];
const SAMPLE=`Abone No;Bağımsız Bölüm;Fatura Dönemi;Hizmet;Tüketim;Birim;Fatura Tutarı
100231;A Blok Daire 1;2026-11;Doğalgaz;812;kWh;"909,44"
100232;D-02;2026-11;Doğalgaz;640;kWh;"716,80"
100233;3;2026-11;Doğalgaz;1.025;kWh;"1.148,00"
100237;Daire 7;2026-11;Doğalgaz;930;kWh;"1.041,60"
100253;Daire 23;2026-11;Doğalgaz;702;kWh;"786,24"
100281;Daire 51;2026-11;Doğalgaz;688;kWh;"770,56"
100237;Daire 7;2026-11;Sıcak su;3,4;m³;"323,00"
100253;Daire 23;2026-11;Sıcak su;2,9;m³;"275,50"
100299;Dükkan;2026-11;Doğalgaz;1.500;kWh;"1.680,00"
100300;Daire 70;2026-11;Doğalgaz;500;kWh;"560,00"`;
function parseMoney(v){if(typeof v==="number")return v;let s=String(v??"").replace(/[^\d,.\-]/g,"");if(!s)return NaN;
  if(s.includes(",")&&s.includes("."))s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"");
  else if(s.includes(","))s=s.replace(",",".");else if((s.match(/\./g)||[]).length>1||/\.\d{3}$/.test(s))s=s.replace(/\./g,"");return parseFloat(s)}
function norm(h){return String(h??"").toLocaleLowerCase("tr-TR").trim()}
function loadTable(aoa,name){
  aoa=aoa.filter(r=>r&&r.some(c=>String(c??"").trim()!==""));
  if(aoa.length<2){bulk={err:"Dosyada başlık ve en az bir satır bulunamadı."};return renderBulk()}
  let hi=aoa.findIndex(r=>r.filter(c=>String(c??"").trim()).length>=2);const head=aoa[hi].map((c,i)=>String(c??"").trim()||"Sütun "+(i+1));
  const sig=head.map(norm).join("|"),saved=S.maps[sig],map={};
  FIELDS.forEach(([k,,,re])=>{if(saved&&saved[k]!=null)map[k]=saved[k];else{const used=Object.values(map);const i=head.findIndex((h,i)=>!used.includes(i)&&re.test(norm(h)));map[k]=i>=0?i:-1}});
  bulk={name,head,rows:aoa.slice(hi+1),map,sig,remembered:!!saved,defKalem:"Fatura",defDonem:thisMonth()};renderBulk();
}
function bulkParsed(){const{rows,map}=bulk;return rows.map(r=>{
  const g=k=>map[k]>=0?r[map[k]]:"";const n=parseNo(g("daire")),t=parseMoney(g("tutar"));
  let don=g("donem");if(don instanceof Date)don=don.toISOString().slice(0,7);don=String(don||"").trim()||bulk.defDonem;
  const dm=don.match(/(\d{4})[-./](\d{1,2})/)||don.match(/(\d{1,2})[-./](\d{4})/);let ym=bulk.defDonem;if(dm)ym=dm[1].length===4?dm[1]+"-"+pad(dm[2]):dm[2]+"-"+pad(dm[1]);
  const kul=map.kullanim>=0?parseMoney(g("kullanim")):null;
  const err=!n?"Daire bulunamadı":!(t>0)?"Tutar okunamadı":"";
  return{raw:g("daire"),n,t,kalem:String(g("kalem")||"").trim()||bulk.defKalem,ym,acik:String(g("aciklama")||"").trim(),kul:isNaN(kul)?null:kul,birim:String(g("birim")||"").trim(),err}})}
function renderBulk(){
  const b=$("aBody");
  let h=`<div class="form"><p class="hint" style="margin:0">Excel (.xlsx, .xls) ya da CSV yükleyin. Sütunları otomatik tahmin ederim, gerekirse aşağıdan düzeltin. "A Blok Daire 7", "D-07", "7" gibi yazımlar Daire 7 olarak okunur.</p>
    <div class="row">${fileIn("bf",".xlsx,.xls,.csv,.txt")}<button class="ghost sm" id="bSample" type="button">Örnek doğalgaz faturası</button><button class="ghost sm" id="bSample2" type="button">Örnek ısınma listesi (aidat dahil)</button></div></div>`;
  if(bulk&&bulk.err)h+=`<div class="msg err" style="margin-top:12px">${esc(bulk.err)}</div>`;
  if(bulk&&bulk.head){
    const P=bulkParsed(),ok=P.filter(p=>!p.err),bad=P.filter(p=>p.err),sum=ok.reduce((s,p)=>s+p.t,0);
    h+=`<div class="form" style="margin-top:14px"><h3>${esc(bulk.name)} · sütun eşleştirme ${bulk.remembered?'<span class="pill tag">Önceki eşleştirme hatırlandı</span>':""}</h3><div class="mapgrid">`+
      FIELDS.map(([k,l,req])=>`<div><label for="map-${k}">${l}${req?" *":""}</label><select id="map-${k}" data-k="${k}"><option value="-1">${req?"Seçin":"Yok"}</option>${bulk.head.map((x,i)=>`<option value="${i}"${bulk.map[k]===i?" selected":""}>${esc(x)}</option>`).join("")}</select></div>`).join("")+
      `<div><label for="defk">Kalem sütunu yoksa</label><select id="defk">${KALEM.map(k=>`<option${k===bulk.defKalem?" selected":""}>${k}</option>`).join("")}</select></div>
      <div><label for="defd">Dönem sütunu yoksa</label><input type="text" id="defd" value="${esc(bulk.defDonem)}"></div></div>
      <div class="msg ${bad.length?"err":"ok"}">${ok.length} satır ${new Set(ok.map(p=>p.n)).size} dairenin hesabına yansıyacak, toplam ${tl(sum)}.${bad.length?` ${bad.length} satır eşleşmedi ve atlanacak (kırmızı).`:""}</div>
      <div class="tbl"><table><thead><tr><th>Dosyadaki daire</th><th>Daire</th><th>Kalem</th><th>Dönem</th><th class="n">Kullanım</th><th class="n">Tutar</th><th>Durum</th></tr></thead><tbody>`+
      P.map(p=>`<tr class="${p.err?"bad":""}"><td>${esc(p.raw)}</td><td>${p.n?pad(p.n):"—"}</td><td>${esc(p.kalem)}</td><td>${esc(p.ym)}</td><td class="n">${p.kul!=null?p.kul.toLocaleString("tr-TR")+" "+esc(p.birim):""}</td><td class="n">${isNaN(p.t)?"—":tl(p.t)}</td><td>${p.err?esc(p.err):"Hazır"}</td></tr>`).join("")+
      `</tbody></table></div><label class="row" style="color:var(--fg);font-weight:400"><input type="checkbox" id="bCharge"${bulk.charge?" checked":""}> Tutarları daire borcuna Isınma olarak ekle</label>
      <label class="row" style="color:var(--fg);font-weight:400"><input type="checkbox" id="bIncl"${bulk.incl?" checked":""}> Dosyadaki tutar aidat dahil: her satırdan aylık aidatı (${tl(S.aidat)}) düş, kalanı Isınma yaz</label>
      <div class="row"><button class="primary" id="bApply" type="button" ${ok.length?"":"disabled"}>${ok.length} satırı dairelere yansıt</button><button class="ghost" id="bCancel" type="button">Vazgeç</button></div></div>`;
  }
  b.innerHTML=h;
  $("bf").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{
      if(typeof XLSX==="undefined")throw new Error("Excel okuyucu yüklenemedi. CSV dosyası deneyin.");
      const buf=await f.arrayBuffer();const wb=/\.(csv|txt)$/i.test(f.name)?XLSX.read(new TextDecoder("utf-8").decode(buf),{type:"string",raw:true,FS:undefined}):XLSX.read(buf,{type:"array",cellDates:true});
      loadTable(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:true,defval:""}),f.name)}catch(err){bulk={err:"Dosya okunamadı: "+err.message};renderBulk()}};
  $("bSample").onclick=()=>loadTable(SAMPLE.split("\n").map(l=>{const out=[];let cur="",q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===";"&&!q){out.push(cur);cur=""}else cur+=ch}out.push(cur);return out}),"ornek-dogalgaz-kasim.csv");
  $("bSample2").onclick=()=>{const aoa=[["Daire","Ad Soyad","Dönem","Okuma","Tutar"]];for(let n=1;n<=N;n++)aoa.push(["Daire "+n,S.users[n].ad,"2026-12",36,+(S.aidat+600+((n*137)%900)+0.36).toFixed(2)]);loadTable(aoa,"isinma-genel-liste-aralik.xlsx");bulk.incl=true;bulk.charge=true;bulk.defKalem="Isınma";renderBulk()};
  if(bulk&&bulk.head){
    $("aBody").querySelectorAll("select[data-k]").forEach(s=>s.onchange=()=>{bulk.map[s.dataset.k]=+s.value;bulk.remembered=false;renderBulk()});
    $("defk").onchange=e=>{bulk.defKalem=e.target.value;renderBulk()};$("defd").onchange=e=>{bulk.defDonem=e.target.value.trim()||thisMonth();renderBulk()};
    $("bCancel").onclick=()=>{bulk=null;renderBulk()};$("bCharge").onchange=e=>bulk.charge=e.target.checked;$("bIncl").onchange=e=>{bulk.incl=e.target.checked;if(bulk.incl){bulk.charge=true;$("bCharge").checked=true}};
    $("bApply").onclick=()=>{const ch=bulk.charge,inc=bulk.incl,P=bulkParsed().filter(p=>!p.err);
      if(inc){const low=P.filter(p=>p.t<S.aidat);if(low.length&&!$("bApply").dataset.sure){$("bApply").dataset.sure="1";$("bApply").textContent=`${low.length} satır aidattan küçük, yine de uygula`;return}}
      P.forEach(p=>{const t=+(inc?Math.max(p.t-S.aidat,0):p.t).toFixed(2);const k=inc?"Isınma":/doğal|dogal|gaz|ısınma|isinma/i.test(p.kalem)?"Isınma":/sıcak|sicak/i.test(p.kalem)?"Sıcak su":p.kalem;
        if(ch)S.rows[p.n].push({d:p.ym+"-01",k,a:(inc?ayAd(p.ym)+" ısınma (aidat düşüldü)":(p.acik||p.kalem))+" · "+bulk.name,t,o:0});
        S.tuk[p.n].push({p:p.ym,tur:inc?"Isınma":p.kalem,b:p.birim,ilk:"",son:"",kul:p.kul,tutar:t})});
      S.maps[bulk.sig]=bulk.map;save();const c=new Set(P.map(p=>p.n)).size;bulk=null;renderBulk();showAdminStats();
      $("aBody").insertAdjacentHTML("afterbegin",`<div class="msg ok" style="margin-bottom:12px">${P.length} satır ${c} dairenin Doğalgaz / Sıcak su sekmesine${ch?" ve borcuna":""} yansıtıldı${inc?" (her satırdan aidat düşüldü)":""}. Sütun eşleştirmesi bir sonraki aynı formatlı dosya için hatırlanacak.</div>`)};
  }
}

/* ---------- Dosya saklama (deneme: tarayıcıda IndexedDB; gerçek portalda Drive) ---------- */
const IDB={p:null,open(){return this.p||(this.p=new Promise((res,rej)=>{const r=indexedDB.open("asiyan-demo-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("f");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
  async put(id,v){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction("f","readwrite");t.objectStore("f").put(v,id);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})},
  async get(id){const db=await this.open();return new Promise((res,rej)=>{const q=db.transaction("f").objectStore("f").get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}};
async function storeFile(f,tur){if(!f)return null;if(MODE==="online"){try{return await onlineUpload(f,tur||"belge")}catch(e){toast(e.message||"Dosya yüklenemedi");return null}}const id=rnd(12);try{await IDB.put(id,{name:f.name,type:f.type,blob:f});return id}catch(e){toast("Dosya bu tarayıcıda saklanamadı");return null}}

/* ---------- İndirme ---------- */
let DL=null;
(async()=>{try{if(window.claude&&typeof window.claude.use==="function"){DL=await window.claude.use("downloads")}
  else DL={save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));const a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return{status:"saved"}}};
  document.body.classList.toggle("candl",!!DL)}catch(e){}})();
async function saveFile(filename,data){if(!DL){toast("İndirme bu görünümde kullanılamıyor");return}
  try{await DL.save({filename,data});toast("İndirildi")}catch(e){if(e&&e.code==="declined")return;toast("İndirilemedi"+(e&&e.message?": "+e.message:""))}}
function xlsxSave(name,aoa,sheet){if(typeof XLSX==="undefined")return toast("Excel kütüphanesi yüklenemedi");
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!cols"]=aoa[0].map((_,i)=>({wch:Math.min(40,Math.max(8,...aoa.map(r=>String(r[i]??"").length+2)))}));
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,(sheet||"Liste").replace(/[:\\\/?*\[\]]/g,"-").slice(0,31));saveFile(name,new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})]))}
const copyAoa=aoa=>copy(aoa.map(r=>r.map(c=>typeof c==="number"?String(c).replace(".",","):String(c??"")).join("\t")).join("\n"));

/* ---------- Pencere ---------- */
function modal(title,html){$("mTitle").textContent=title;$("mBody").innerHTML=html;$("modal").hidden=false;$("mClose").focus()}
function closeModal(){$("modal").hidden=true;$("mBody").innerHTML="";if(modal.url){URL.revokeObjectURL(modal.url);modal.url=null}}
$("mClose").onclick=closeModal;$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("modal").hidden)closeModal()});

/* ---------- Belgeler: görüntüle / indir ---------- */
async function docAction(act,id){const d=S.docs.find(x=>x.id===id);if(!d)return;
  const rec=await getFile(d.fid);
  if(act==="dl"){if(!rec)return toast(MODE==="online"?"Bu belgenin dosyası yok.":"Bu örnek belgenin dosyası yok. Belge ekleyip deneyin.");return saveFile(rec.name,rec.blob)}
  let body=`<p class="hint" style="margin-top:0">${esc(d.tur)} · ${dd(d.d)}${d.f?" · "+esc(d.f):""}${d.t!=null&&d.t!==""?" · "+tl(d.t):""}</p>`;
  if(!rec)body+=MODE==="online"?`<div class="msg info">Bu belgenin dosyası yüklenmemiş.</div>`:`<div class="msg info">Bu deneme kaydının dosyası yok. Yönetim panelinde "Belgeler" bölümünden PDF ya da fotoğraf yükleyip görüntülemeyi deneyebilirsiniz.</div>`;
  else{modal.url=URL.createObjectURL(rec.blob);const t=rec.type||"";
    body+=/^image\//.test(t)?`<img src="${modal.url}" alt="${esc(d.b)}" style="max-width:100%;border:1px solid var(--line);border-radius:8px">`:
      t==="application/pdf"?`<iframe src="${modal.url}" title="${esc(d.b)}" style="width:100%;height:70vh;border:1px solid var(--line);border-radius:8px"></iframe><p class="hint">PDF açılmazsa İndir'e basın.</p>`:
      `<div class="msg info">${esc(rec.name)} için önizleme yok. İndirip açabilirsiniz.</div>`;
    body+=`<div class="row" style="margin-top:12px"><button class="primary dl" id="mDl">İndir</button></div>`}
  modal(d.b,body);const b=$("mDl");if(b)b.onclick=()=>saveFile(rec.name,rec.blob)}

/* ---------- Ödeme makbuzu ---------- */
function mkId(x){if(!x.id){x.id=rnd(6);save()}return x.id}
function receiptHtml(n,x){const u=S.users[n];return `<div style="border:2px solid #0A2A66;border-radius:10px;padding:18px;font-family:Inter,Arial,sans-serif;color:#0B1B33">
  <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><b style="font-size:18px">Aşiyan Evleri Site Yönetimi</b><br><span style="color:#566275;font-size:13px">Tahsilat makbuzu</span></div>
  <div style="text-align:right;font-size:13px">Makbuz no: <b>${esc(x.id.toUpperCase())}</b><br>Tarih: <b>${dd(x.d)}</b></div></div>
  <table style="width:100%;margin-top:14px;border-collapse:collapse;font-size:14px">
  <tr><td style="padding:6px 0;color:#566275">Daire</td><td style="text-align:right"><b>${n}</b></td></tr>
  <tr><td style="padding:6px 0;color:#566275">Ödeyen</td><td style="text-align:right">${esc(u.ad||"—")}</td></tr>
  <tr><td style="padding:6px 0;color:#566275">Açıklama</td><td style="text-align:right">${esc(x.a||"")}</td></tr>
  <tr><td style="padding:6px 0;color:#566275">Tür</td><td style="text-align:right">${TUR_AD[x.tur]||"Aidat + ısınma"}</td></tr>
  <tr><td style="padding:10px 0;border-top:2px solid #0A2A66"><b>Tutar</b></td><td style="text-align:right;border-top:2px solid #0A2A66;font-size:20px"><b>${tl(x.o)}</b></td></tr></table>
  <p style="font-size:12px;color:#566275;margin:10px 0 0">Ödeme sonrası kalan bakiye portaldaki aidat dökümünde görünür.</p></div>`}
function showReceipt(n,id){const x=(S.rows[n]||[]).find(r=>r.id===id);if(!x)return;
  modal("Makbuz · Daire "+n,receiptHtml(n,x)+`<div class="row" style="margin-top:12px"><button class="primary dl" id="mDl">Makbuzu indir</button></div>`);
  const b=$("mDl");if(b)b.onclick=()=>saveFile(`makbuz-daire${pad(n)}-${x.d}.html`,`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Makbuz</title></head><body style="max-width:640px;margin:24px auto">${receiptHtml(n,x)}</body></html>`)}

/* ---------- Dosya okuma yardımcıları ---------- */
function parseCsvText(t){return t.split(/\r?\n/).map(l=>{const sep=l.includes(";")?";":l.includes("\t")?"\t":",";const out=[];let cur="",q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===sep&&!q){out.push(cur);cur=""}else cur+=ch}out.push(cur);return out})}
async function readAoa(f){const buf=await f.arrayBuffer();
  if(/\.(csv|txt)$/i.test(f.name)){let t=new TextDecoder("utf-8").decode(buf);if(t.includes("\uFFFD"))try{t=new TextDecoder("windows-1254").decode(buf)}catch(e){}return parseCsvText(t.replace(/^\uFEFF/,""))}
  if(typeof XLSX==="undefined")throw new Error("Excel okuyucu yüklenemedi. CSV dosyası deneyin.");
  const wb=XLSX.read(buf,{type:"array",cellDates:true});return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:true,defval:""})}
function headerIdx(aoa,need){aoa=aoa.filter(r=>r&&r.some(c=>String(c??"").trim()!==""));let hi=-1;
  if(need)hi=aoa.findIndex(r=>need.every(re=>r.some(c=>re.test(norm(c)))));
  if(hi<0)hi=aoa.findIndex(r=>r.filter(c=>String(c??"").trim()).length>=3);if(hi<0)hi=aoa.findIndex(r=>r.filter(c=>String(c??"").trim()).length>=2);return{aoa,hi}}
function findCol(head,re){return head.findIndex(h=>re.test(norm(h)))}
const trLow=s=>String(s??"").toLocaleLowerCase("tr-TR");
const toks=s=>trLow(s).replace(/[^a-zçğıöşü\s]/g," ").split(/\s+/).filter(w=>w.length>1);
function anyDate(v){if(v instanceof Date)return v.getFullYear()+"-"+pad(v.getMonth()+1)+"-"+pad(v.getDate());const s=String(v??"").trim();
  let m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+"-"+pad(m[2])+"-"+pad(m[3]);m=s.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{4})/);if(m)return m[3]+"-"+pad(m[2])+"-"+pad(m[1]);m=s.match(/(\d{4})-(\d{2})-(\d{2})/);return m?m[0]:today()}

/* ---------- Daireler, iletişim, toplu liste ---------- */
let dq="",listUp=null;
const MQ=matchMedia("(max-width:860px)");MQ.addEventListener("change",()=>{if(who==="admin"&&aTab==="daire"&&openEdit)renderDaire()});
function waBtn(tel,ad,txt){if(!String(tel||"").replace(/\D/g,"").length)return"";return `<a class="wa" target="_blank" rel="noopener" title="WhatsApp" href="https://wa.me/${waNum(tel)}?text=${encodeURIComponent(txt||("Merhaba "+(ad||"")+", Aşiyan Evleri yönetiminden yazıyorum. "))}"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2s.2-1.1.1-1.2-.2-.2-.4-.3Z"/></svg>WhatsApp</a>`}
function girisMsg(n){const u=S.users[n],sk=sakinOf(u);return u.invite?`Merhaba ${sk.ad||""}, Aşiyan Evleri sakin portalı için daire ${n} hesabınızı bu linkten oluşturabilirsiniz (tek kullanımlık): ${inviteUrl(n)}`:`Merhaba ${sk.ad||""}, Aşiyan Evleri sakin portalı giriş bilgileriniz: Kullanıcı adı: ${kadiOf(n)} · Şifre: ${pwOf(n)} · Adres: ${baseUrl()}`}
function editHtml(n,u,bal){const sk=sakinOf(u),sh=u.kiraci?{ad:u.ad,tel:u.tel}:{ad:"",tel:""};return `<div class="edit">
      <h3>Giriş bilgileri</h3>
      <div class="grid2"><div><label for="ekadi">Kullanıcı adı</label><input type="text" id="ekadi" autocomplete="off" autocapitalize="none" value="${esc(kadiOf(n))}"><div class="hint">Sakin bu adla ya da daire numarasıyla girer.</div></div>
        <div><label for="epw">Yeni şifre</label><input type="text" id="epw" autocomplete="off" placeholder="Boş bırakılırsa değişmez"><div class="hint">${u.status==="aktif"?(pwOf(n)?(MODE==="online"?"Yeni şifre: <b>":"Şu anki şifre: <b>")+esc(pwOf(n))+"</b>":MODE==="online"&&u.hp?"Şifre belirlenmiş (güvenlik için gösterilmez)":"Hesap aktif"):"Hesap henüz açılmadı (davet bekliyor)"} · en az 8 karakter</div></div>
        <div><label for="ee">E-posta (şifre sıfırlama için)</label><input type="email" id="ee" value="${esc(u.email)}"></div>
        <div><label for="ehit">Hitap (girişte görünür)</label><input type="text" id="ehit" value="${esc(u.hitap||"")}" placeholder="ör. ${esc(givenName(sk.ad)||"Ahmet")} Bey">
          <div class="row" style="gap:6px;margin-top:6px"><button class="ghost sm" data-act="hit" data-hit="Bey" data-n="${n}">… Bey</button><button class="ghost sm" data-act="hit" data-hit="Hanım" data-n="${n}">… Hanım</button><span class="hint">Şu an: ${esc(hitapOf(n))}</span></div></div></div>
      <h3>Daire sahibi</h3>
      <div class="grid2 tg"><div><label for="ehad">Ad soyad</label><input type="text" id="ehad" value="${esc(u.ad||"")}"></div><div><label for="ehtel">Telefon</label><div class="telrow"><input type="text" id="ehtel" inputmode="tel" value="${esc(u.tel||"")}">${waBtn(u.tel,u.ad)}</div></div><div><label for="egir">Giriş tarihi (isteğe bağlı)</label><input type="date" id="egir" value="${esc(u.gir||"")}"></div></div>
      <h3>Kiracı <span class="hint" style="font-weight:400">· daireyi kiracı kullanıyorsa doldurun; sahibi oturuyorsa boş bırakın</span></h3>
      <div class="grid2 tg"><div><label for="esad">Ad soyad</label><input type="text" id="esad" value="${esc(u.kiraci||"")}"></div><div><label for="estel">Telefon</label><div class="telrow"><input type="text" id="estel" inputmode="tel" value="${esc(u.ktel||"")}">${waBtn(u.ktel,u.kiraci)}</div></div><div><label for="ekgir">Giriş tarihi (isteğe bağlı)</label><input type="date" id="ekgir" value="${esc(u.kgir||"")}"></div></div>
      <div class="row"><button class="primary sm" data-act="saveedit" data-n="${n}">Bilgileri kaydet</button>${sk.tel&&(u.invite||pwOf(n))?waBtn(sk.tel,sk.ad,girisMsg(n)).replace(">WhatsApp</a>",">"+(u.invite?"Davet linkini":"Giriş bilgilerini")+" WhatsApp ile gönder</a>"):""}</div>
      ${uyeKutu(n)}
      ${isSuper()?`<h3 style="margin-top:6px">🔒 Özel not · yalnız furkan</h3><input type="text" id="edozel" data-n="${n}" value="${esc(ozelDaire(n))}" placeholder="Yönetim bu notu görmez">`:""}<h3 style="margin-top:6px">Bakiye güncelle</h3>
      <div class="grid2"><div><label for="bdt">İşlem</label><select id="bdt"><option value="borc">Borç ekle (tahakkuk)</option><option value="alacak">Alacak / ödeme düş</option><option value="devir">Devir bakiyesini bu tutara ayarla</option></select></div>
        <div><label for="bdtt">Tutar</label><input type="text" id="bdtt" inputmode="decimal" placeholder="ör. 1.250,00"></div><div><label for="bdta">Açıklama</label><input type="text" id="bdta" placeholder="ör. Geçmiş dönem farkı"></div></div>
      <div class="row"><button class="ghost sm" data-act="baldo" data-n="${n}">Bakiyeyi güncelle</button><span class="hint">Şu anki bakiye: ${tl(bal)}</span></div>
      ${u.invite?`<div><span class="lbl">Davet linki</span><a class="mono" href="#davet-${pad(n)}-${u.invite}">${esc(inviteUrl(n))}</a></div>`:""}
      <div class="row"><button class="ghost sm" data-act="newinvite" data-n="${n}">Şifreyi sıfırla, yeni davet linki üret</button>
      <button class="ghost sm" data-act="lock" data-n="${n}">${u.status==="kilitli"?"Kilidi aç":"Hesabı kilitle"}</button>
      <button class="ghost sm" data-act="asowner" data-n="${n}">Sakinin gördüğü gibi aç</button></div></div>`}
function renderDaire(){
  const b=$("aBody");const q=trLow(dq.trim());pushNLoad();
  const match=n=>{if(!q)return true;const u=S.users[n];return String(n)===q||pad(n)===q||[u.ad,u.tel,u.email,u.kiraci,u.ktel,u.kadi].some(v=>trLow(v).includes(q))};
  const vals=Object.values(S.users),akt=vals.filter(u=>u.status==="aktif").length;let top=0,topE=0;hedefler().forEach(n=>{const v=balance(n);if(v>0.5){top+=v;if(typeof n==="string")topE+=v}});
  if($("aTop"))$("aTop").innerHTML=`<div class="metrics"><div class="metric"><span class="boxicon">${ic("Building2")}</span><div><small>Daire sayısı</small><strong>${N}</strong></div></div><div class="metric"><span class="boxicon green">${ic("UserRoundCheck")}</span><div><small>Aktif hesap</small><strong>${akt}<small>/ ${N}</small></strong></div></div><div class="metric"><span class="boxicon orange">${ic("Wallet")}</span><div><small>Toplam borç</small><strong>${tl(top)}</strong>${topE>0.5?`<small>${tl(topE)} eski üyelerden</small>`:""}</div></div></div>`;
  const balC=v=>v>0.5?`<b class="owe">${tl(v)}</b>`:v<-0.5?`<b class="paid">${tl(v)}</b>`:'<b class="paid">Borç yok</b>';
  const cp=n=>`<button class="iconbtn" data-act="copy" data-n="${n}" title="Davet linkini kopyala" aria-label="Daire ${n} davet linkini kopyala">${ic("Link2")}</button>`;
  const ed=n=>`<button class="ghost sm" data-act="edit" data-n="${n}">${ic("PenLine")}Düzenle</button>`;
  let h=`<div class="dtool"><label class="search" for="dq">${ic("Search")}<input type="text" id="dq" placeholder="Daire, ad veya telefon ara" value="${esc(dq)}"></label>
    <div class="row"><button class="ghost sm" data-act="listup">${ic("FileSpreadsheet")}Excel ile toplu güncelle</button><button class="primary sm" data-act="copyall">${ic("Link2")}Davet linkleri</button>${MODE==="online"?`<button class="ghost sm" data-act="pushgo">${ic("Bell")}Bildirim gönder</button>`:""}${MODE==="online"?"":`<button class="ghost sm" data-act="reset">${MODE==="real"?"Dosyadaki verilere dön":"Demoyu sıfırla"}</button>`}</div></div>${dFiltHtml()}`;
  if(listUp)h+=listUpHtml();
  h+=`<div class="tbl only-d"><table><thead><tr><th>Daire</th><th>Sakin</th><th>Telefon</th><th>Portal durumu</th><th class="n">Bakiye</th><th class="n">İşlemler</th></tr></thead><tbody>`;
  for(let n=1;n<=N;n++){if(!match(n)||!dFiltOk(n))continue;const u=S.users[n],bal=balance(n);
    const sk=sakinOf(u);h+=`<tr><td><span class="flat">${pad(n)}</span></td><td><div class="dname">${adBtn(n,sk.ad)}<small>${u.kiraci?"Kiracı · Sahip: "+esc(u.ad||"—"):"Ev sahibi"}</small>${eskiNot(n)}</div></td>
      <td><div class="telrow">${esc(sk.tel)||'<span class="hint">—</span>'}${waBtn(sk.tel,sk.ad)}</div>${u.kiraci?`<div class="telrow hint">Sahip: ${esc(u.tel)||"—"}${waBtn(u.tel,u.ad)}</div>`:""}</td><td>${statusPill(u.status)}${pushPill(n)}<span class="hint mono" style="display:block;margin-top:3px">${esc(kadiOf(n))}</span></td>
      <td class="n">${balC(bal)}</td>
      <td><div class="acts">${u.invite?cp(n):""}${pushBtn(n)}${ed(n)}</div></td></tr>`;
    if(openEdit===n&&!MQ.matches)h+=`<tr><td colspan="6">${editHtml(n,u,bal)}</td></tr>`;
  }
  h+="</tbody></table></div>";
  h+='<div class="dlist only-m">';for(let n=1;n<=N;n++){if(!match(n)||!dFiltOk(n))continue;const u=S.users[n],bal=balance(n);
    const sk=sakinOf(u);h+=`<div class="drow" style="flex-wrap:wrap"><div class="dtop"><span class="flat">${pad(n)}</span><div class="dname" style="flex:1;min-width:0">${adBtn(n,sk.ad)}<small>${esc(sk.tel||"Telefon yok")}${u.kiraci?" · Sahip: "+esc(u.ad||"—"):""}</small>${eskiNot(n)}</div>${statusPill(u.status)}${pushPill(n)}</div>
      <div class="dbot">${balC(bal)}<div class="acts">${waBtn(sk.tel,sk.ad)}${u.kiraci&&u.tel?'<span class="hint" style="margin-left:4px">Sahip</span>'+waBtn(u.tel,u.ad):""}${u.invite?cp(n):""}${pushBtn(n)}${ed(n)}</div></div>
      ${openEdit===n&&MQ.matches?`<div style="flex-basis:100%;margin-top:10px">${editHtml(n,u,bal)}</div>`:""}</div>`}
  h+='</div>';
  b.innerHTML=h;
  const inp=$("dq");inp.oninput=()=>{dq=inp.value;const pos=inp.selectionStart;renderDaire();const i2=$("dq");i2.focus();i2.setSelectionRange(pos,pos)};
  if(listUp){$("luf").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{luLoad(await readAoa(f),f.name)}catch(err){listUp={err:err.message};renderDaire()}};
    $("luTpl").onclick=()=>xlsxSave("asiyan-daire-listesi.xlsx",luAoa(),"Daireler");
    $("luCopy").onclick=()=>copyAoa(luAoa());
    $("luSample").onclick=()=>{const a=luAoa().slice(0,6);a[1][1]=a[1][1]+" (güncel)";a[2][2]="0500 999 00 02";a[3][4]="Yeni Kiracı";a[3][5]="0500 999 00 03";a[4][6]=1500;a[1][7]="Bey";luLoad(a,"ornek-liste.xlsx")};
    if($("luApply"))$("luApply").onclick=()=>{const ch=luChanges();ch.forEach(c=>{const u=S.users[c.n];Object.assign(u,c.set);if(c.devir!=null)setDevir(c.n,c.devir,"Devir bakiyesi (toplu liste)")});save();listUp=null;renderDaire();toast(ch.length+" daire güncellendi")};
    $("luClose").onclick=()=>{listUp=null;renderDaire()}}
}
const LU_HEAD=["Daire","Ad Soyad","Telefon","E-posta","Kiracı","Kiracı Telefon","Devir Bakiye","Hitap"];
function luAoa(){const a=[LU_HEAD];for(let n=1;n<=N;n++){const u=S.users[n];a.push([n,u.ad||"",u.tel||"",u.email||"",u.kiraci||"",u.ktel||"","",u.hitap||""])}return a}
function luLoad(raw,name){const{aoa,hi}=headerIdx(raw,[/daire|bağımsız|bagimsiz/]);if(hi<0){listUp={err:"Başlık satırı bulunamadı."};return renderDaire()}
  const head=aoa[hi].map(String),c={n:findCol(head,/daire|^no$|bağımsız/),ad:findCol(head,/^ad|sahip|isim|malik/),tel:findCol(head,/^tel|telefon|gsm|cep/),em:findCol(head,/posta|mail/),
    kir:findCol(head,/^kirac[ıi]$|kiracı ad|kiraci ad/),ktel:findCol(head,/kirac[ıi].*tel/),dev:findCol(head,/devir|açılış|acilis/),hit:findCol(head,/hitap|unvan|ünvan/)};
  if(c.n<0){listUp={err:"Daire sütunu bulunamadı. Başlıkta 'Daire' yazmalı."};return renderDaire()}
  listUp={name,c,rows:aoa.slice(hi+1)};renderDaire()}
function luChanges(){const{c,rows}=listUp,out=[];rows.forEach(r=>{const n=parseNo(r[c.n]);if(!n)return;const u=S.users[n],set={};
  const g=(k,f)=>{if(c[k]<0)return;const v=String(r[c[k]]??"").trim();if(v!==String(u[f]??""))set[f]=v};g("ad","ad");g("tel","tel");g("em","email");g("kir","kiraci");g("ktel","ktel");g("hit","hitap");
  let devir=null;if(c.dev>=0&&String(r[c.dev]??"").trim()!==""){const t=parseMoney(r[c.dev]);if(!isNaN(t))devir=t}
  if(Object.keys(set).length||devir!=null)out.push({n,set,devir})});return out}
function listUpHtml(){let h=`<div class="edit" style="margin-top:12px"><div class="row" style="justify-content:space-between"><h3>Toplu liste güncelleme</h3><button class="ghost sm" id="luClose">Kapat</button></div>
  <p class="hint" style="margin:0">Mevcut listeyi Excel olarak indirin, değiştirip geri yükleyin. Sütunlar: ${LU_HEAD.join(", ")}. Boş bırakılan Devir Bakiye değişmez. Hitap sütununa "Bey" ya da "Hanım" yazmanız yeterli; adın önüne kendisi ekler (ör. Ahmet Bey).</p>
  <div class="row"><button class="ghost sm dl" id="luTpl">Mevcut listeyi Excel indir</button><button class="ghost sm" id="luCopy">Listeyi kopyala</button>${fileIn("luf",".xlsx,.xls,.csv,.txt")}<button class="ghost sm" id="luSample">Örnek değişikliklerle dene</button></div>`;
  if(listUp.err)h+=`<div class="msg err">${esc(listUp.err)}</div>`;
  if(listUp.rows){const ch=luChanges();h+=`<div class="msg ${ch.length?"ok":"info"}">${esc(listUp.name)}: ${ch.length} dairede değişiklik var.</div>`;
    const dg=ch.filter(x=>["ad","kiraci"].some(f=>f in x.set&&S.users[x.n][f]&&!kisiAyni(S.users[x.n][f],x.set[f]))).map(x=>x.n);
    if(dg.length)h+=`<div class="msg info">Daire ${dg.join(", ")}: malik ya da kiracı başka birine değişiyor. Buradan güncellerseniz eski kişinin borcu ayrılmaz, daireyle birlikte yeni kişiye geçer. Ayırmak için dairenin "Düzenle" ekranındaki düğmeleri kullanın.</div>`;
    if(ch.length)h+=`<div class="tbl" style="margin-top:0"><table><thead><tr><th>Daire</th><th>Değişen</th></tr></thead><tbody>${ch.map(x=>`<tr><td>${pad(x.n)}</td><td>${Object.entries(x.set).map(([k,v])=>`${{ad:"Ad",tel:"Telefon",email:"E-posta",kiraci:"Kiracı",ktel:"Kiracı tel",hitap:"Hitap"}[k]}: <s class="hint">${esc(S.users[x.n][k]||"—")}</s> → <b>${esc(v||"—")}</b>`).join("<br>")}${x.devir!=null?`${Object.keys(x.set).length?"<br>":""}Devir bakiye: <b>${tl(x.devir)}</b>`:""}</td></tr>`).join("")}</tbody></table></div>
      <div class="row"><button class="primary sm" id="luApply">${ch.length} daireyi güncelle</button></div>`}
  return h+`</div>`}
function setDevir(n,target,a){const diff=+(target-balance(n)).toFixed(2);if(Math.abs(diff)<0.005)return;S.rows[n].push({id:rnd(6),d:today(),k:"Bakiye düzeltme",tur:"aidat",a,t:diff>0?diff:0,o:diff<0?-diff:0})}

/* ---------- Ek yönetim işlemleri ---------- */
function adminAct(b){const act=b.dataset.act,n=+b.dataset.n;
  if(act==="listup"){listUp=listUp?null:{};renderDaire();return true}
  if(act==="baldo"){const t=parseMoney($("bdtt").value),k=$("bdt").value,a=$("bdta").value.trim();
    if(isNaN(t)||(k!=="devir"&&!(t>0)))return toast("Tutarı kontrol edin"),true;
    if(k==="devir")setDevir(n,t,a||"Devir bakiyesi ayarlandı");
    else S.rows[n].push({id:rnd(6),d:today(),k:k==="borc"?"Bakiye düzeltme":"Ödeme",tur:"aidat",a:a||(k==="borc"?"Borç eklendi":"Alacak düşüldü"),t:k==="borc"?t:0,o:k==="borc"?0:t});
    save();renderAdmin();toast("Daire "+n+" bakiyesi: "+tl(balance(n)));return true}
  if(act==="smsgo"){smsSt.f="borclu";smsSt.min=+b.dataset.min||0;smsSt.sel=new Set(rapData().rows.map(r=>r[0]).filter(x=>typeof x==="number"));aTab="sms";syncTabs("aTabs","sms");renderAdmin();window.scrollTo(0,0);return true}
  return false}

/* ---------- Banka hareketleri: otomatik düşme, eşleşmeyenler kutusu, tekrar yüklemeye karşı koruma ---------- */
const BANK_SAMPLE=(part)=>{const u=S.users,ad=n=>u[n].ad.toLocaleUpperCase("tr-TR");
  const a=[["02.12.2026","FAST DAIRE 7 KASIM AIDAT ISINMA",ad(7),"5.912,40","120.400,00"],["02.12.2026","EFT AİDAT",ad(23),"5.700,00","126.100,00"],
    ["03.12.2026","D-51 aidat",ad(51),"6.010,00","132.110,00"],["03.12.2026","HAVALE",ad(12),"5.845,10","137.955,10"],
    ["04.12.2026","Demirbaş ek aidat daire 15",ad(15),"2.000,00","139.955,10"],["04.12.2026","aidat",ad(30).split(" ")[0]+" "+ad(30).split(" ").slice(-1)[0],"5.000,00","144.955,10"],
    ["05.12.2026","KIRA DUKKAN","ABC TİC. LTD.","8.000,00","152.955,10"],["05.12.2026","ELEKTRIK FATURASI","ENERJİSA BAŞKENT","-21.500,00","131.455,10"],
    ["05.12.2026","Yıldız Tesisat - Ziraat Bankası- Vergi (BSMV)","","-0,80","131.454,30"],["05.12.2026","Yıldız Tesisat - Ziraat Bankası- Komisyon","","-15,96","131.438,34"],["05.12.2026","Yıldız Tesisat - Ziraat Bankası","","-10.300,00","121.138,34"],
    ["06.12.2026","HAVALE","MEHMET ALİ "+ad(44).split(" ").slice(-1)[0],"6.100,00","127.238,34"],["06.12.2026","Başkent Doğalgaz","","-98.640,00","28.598,34"],
    ["06.12.2026","139/MBL-SGK MOSİP-BORCA KARŞILIK TAHSİLAT","","-13.850,00","14.748,34"],["06.12.2026","Hesap İşletim Ücreti","","-45,00","14.703,34"]];
  const b=[["08.12.2026","FAST DAIRE 19 ARALIK",ad(19),"6.112,42","20.815,76"],["09.12.2026","aidat odemesi","ZEHRA YILDIZ","5.000,00","25.815,76"],["09.12.2026","Para Çekme / ATM","","-5.000,00","20.815,76"],
    ["10.12.2026","Ankara Su (aski)","","-6.950,00","13.865,76"],["10.12.2026","FAST D.40",ad(40),"6.020,00","19.885,76"]];
  return[["Tarih","Açıklama","Gönderen","Tutar","Bakiye"],...(part===2?a.slice(4).concat(b):a)]};
const fpOf=(x,k)=>[x.d,x.t.toFixed(2),toks(x.gon).join(" "),toks(x.acik).join(" "),x.bak||""].join("|")+"#"+k;
/* Gönderen, daireden ayrılmış bir malik/kiracı ise ödeme yeni oturana kendiliğinden düşmez; eski üye önerilir, yönetim onaylar */
function eskiGonderen(gon,acik,n){const key=toks(gon).join(" ");if(!key)return null;const T=new Set(toks(gon+" "+acik)),uy=ad=>{const t=toks(ad);return t.length>1&&t.every(w=>T.has(w))};
  const C=eskiler(n).filter(e=>{const u=S.users[e.n]||{};return((e.gon||[]).includes(key)||uy(e.ad))&&!uy(u.ad)&&!uy(u.kiraci)}).sort((a,b)=>a.cik<b.cik?1:-1);
  return n?C[0]||null:C.length===1?C[0]:null}
function bankMatch(gon,acik){let r=bankMatch0(gon,acik);if(typeof r.n==="string"){if(eskiBulId(r.n))return r;delete S.bankMap[toks(gon).join(" ")];r=bankMatch0(gon,acik)}
  if(r.how==="daha önce bu gönderen")return r;
  const e=eskiGonderen(gon,acik,r.n);return e?{n:"e:"+e.id,how:uyeDurum(e).toLocaleLowerCase("tr-TR")+" "+e.ad,sure:false}:r}
function bankMatch0(gon,acik){
  const m=trLow(acik).match(/(?:daire|d\.?|no|kapı|kapi)\s*[:\-.]?\s*(\d{1,2})\b/);if(m&&+m[1]>=1&&+m[1]<=N)return{n:+m[1],how:"açıklamada daire no",sure:true};
  const key=toks(gon).join(" ");if(key&&S.bankMap[key])return{n:S.bankMap[key],how:"daha önce bu gönderen",sure:true};
  const T=new Set(toks(gon+" "+acik));let full=[],sur=[];
  for(let n=1;n<=N;n++){const u=S.users[n];[u.ad,u.kiraci].filter(Boolean).forEach((p,i)=>{const t=toks(p);if(!t.length)return;
    if(t.every(w=>T.has(w)))full.push({n,how:(i?"kiracı":"sahip")+" adı",sure:true});else if(T.has(t[t.length-1]))sur.push({n,how:"sadece soyadı uyuyor ("+(i?"kiracı":"sahip")+")",sure:false})})}
  const uniq=a=>[...new Map(a.map(x=>[x.n,x])).values()];full=uniq(full);sur=uniq(sur);
  if(full.length===1)return full[0];if(!full.length&&sur.length===1)return sur[0];return{n:0,how:full.length+sur.length>1?"birden çok olası daire":"eşleşme bulunamadı",sure:false}}
function payRow(n,x,batch,how){hedefRows(n).push({id:rnd(6),d:x.d,k:"Ödeme",tur:x.tur,a:(TUR_OD[x.tur]||"Aidat + ısınma")+" ödemesi · banka ("+x.gon+")",t:0,o:x.t,bk:batch});}
function bildirimDup(n,x){const b=S.bildirim.find(y=>y.status==="onay"&&!y.bankFp&&y.n===n&&Math.abs(y.t-x.t)<0.01&&Math.abs(new Date(y.d)-new Date(x.d))<=6*864e5);return b||null}
const FEE_RE=/(komisyon|bsmv|masraf|ücret|ucret|işlem bedeli|islem bedeli)/i;
const feeBase=a=>String(a||"").replace(/\s*-?\s*(vergi\s*\(bsmv\)|bsmv|komisyon|masraf[ıi]?|havale ücreti|eft ücreti|ücret[ıi]?|işlem bedeli)\s*$/i,"").trim();
const GRULES=[[/doğalgaz|dogalgaz|başkentgaz|igdaş|igdas|aksa ?gaz|gaz dağıtım/i,"Doğalgaz"],[/enerjisa|ck enerji|elektrik|bedaş|ayedaş|edaş\b/i,"Elektrik (ortak)"],[/\baski\b|\biski\b|ankara su|su ve kanalizasyon|su idaresi/i,"Su (ortak)"],
  [/\bsgk\b|sosyal güvenlik|vergi dairesi|muhtasar/i,"SGK / vergi","SGK"],[/asansör|asansor/i,"Asansör bakım"],[/sigorta/i,"Sigorta"]];
function gClassify(x){const key=toks(x.gon).join(" ");if(key&&S.giderMap[key])return{...S.giderMap[key],sure:true,how:"daha önce bu alıcı"};
  const t=x.gon+" "+x.acik;for(const[re,k,f]of GRULES)if(re.test(t))return{k,f:f||x.gon.slice(0,40),a:k==="SGK / vergi"?"SGK / vergi ödemesi":"Fatura ödemesi",sure:true,how:"fatura kurumu"};
  if(/para çekme|\batm\b|nakit çekim/i.test(t))return{k:"Nakit harcama",f:"Nakit",a:"",sure:false,how:"nakit çekim, ne için harcandığını yazın"};
  const m=bankMatch(x.gon,"");if(m.n&&m.sure)return{k:"iade",n:m.n,f:"",a:"",sure:false,how:"alıcı "+hedefAd(m.n).toLocaleLowerCase("tr-TR")+(typeof m.n==="string"?"":" sakini")};
  return null}
function giderDup(x){return S.gider.find(g=>!g.fp&&g.src!=="banka"&&Math.abs((+g.t||0)-x.t)<0.01&&Math.abs(new Date(gDate(g))-new Date(x.d))<=7*864e5)||null}
/* Adı gider kaydında görünmesin istenen alıcılar (S.gizliAlici: ad anahtarları). Tutar, tarih ve açıklama kalır, alıcı adı yazılmaz. */
const gizliAlici=gon=>{const k=toks(gon).join(" ");return!!k&&(S.gizliAlici||[]).includes(k)};
const gizliAciklama=a=>/bsmv|vergi/i.test(a)?"Havale BSMV (vergi)":/komisyon/i.test(a)?"Havale komisyonu":"";
function addBankGider(x,c,batch,per){const g={id:rnd(6),p:per||x.d.slice(0,7),d:x.d,k:c.k,f:c.f||x.gon,a:c.a||"",t:x.t,hm:r2(x.hm||0),bk:batch,fp:x.fp,kim:x.gon,ka:x.acik,src:"banka"};
  if(gizliAlici(x.gon)){if(toks(g.f).join(" ")===toks(x.gon).join(" "))g.f="";g.kim="";g.ka="";if(toks(g.a).join(" ").includes(toks(x.gon).join(" ")))g.a=gizliAciklama(g.a);g.gizli=1}S.gider.push(g);return g}
function daireOpt(sel){return`<option value="0">Daire seçin</option>${Array.from({length:N},(_,k)=>k+1).map(k=>`<option value="${k}"${sel===k?" selected":""}>Daire ${k} · ${esc((S.users[k].ad||"").split(" ").slice(-1)[0])}</option>`).join("")}${eskiler().length?`<optgroup label="Eski üyeler">${eskiler().sort((a,b)=>a.n-b.n).map(e=>`<option value="e:${e.id}"${sel==="e:"+e.id?" selected":""}>${esc(hedefAd("e:"+e.id))}</option>`).join("")}</optgroup>`:""}`}
/* Aynı gün, aynı tutar ve aynı gönderenle bankadan zaten düşülmüş ya da bekleyen havale var mı */
function bankVar(x,batch){const g=toks(x.gon).join(" ");if(!g)return false;const ayni=y=>y.d===x.d&&Math.abs((+y.t||+y.o||0)-x.t)<0.01;
  if(S.bankPending.some(y=>y.batch!==batch&&ayni(y)&&toks(y.gon).join(" ")===g))return true;
  for(let n=1;n<=N;n++)if(hepRows(n).some(y=>y.k==="Ödeme"&&y.bk&&y.bk!==batch&&y.d===x.d&&Math.abs((+y.o||0)-x.t)<0.01&&toks(String(y.a||"").replace(/^.*banka \(|\)$/g,"")).join(" ")===g))return true;return false}
/* Elle (ya da bildirimle) girilmiş, bankaya bağlanmamış aynı tutarlı ödemeler: önce bu daire, sonra tüm daireler */
/* Sakinin yazdığı tutar bankaya gelenden kuruş/lira farklı olabilir: 2 TL'ye kadar fark aynı ödeme sayılır, kayıt banka tutarına eşitlenir */
const TUT_TOL=2;
function esitle(y,x){if(y&&Math.abs((+y.o||0)-x.t)>0.004){y.oIlk=+y.o;y.o=x.t;y.a=(y.a||"")+" (bankaya gelen "+tl(x.t)+")"}}
function elleOdeme(x,n,batch,gun){n=daireNo(n);const ms=(gun||3)*864e5,out=[];for(let i=1;i<=N;i++){if(n&&i!==n)continue;hepRows(i).forEach(y=>{if(y.k==="Ödeme"&&!y.bankFp&&y.bk!==batch&&(!y.bk||y.bk==="elle")&&Math.abs((+y.o||0)-x.t)<=TUT_TOL&&Math.abs(new Date(y.d)-new Date(x.d))<=ms)out.push({n:i,y})})}return out}
/* Banka havalesine uyan sakin ödeme bildirimi (onaylı ya da bekleyen): aynı tutar, en çok 6 gün fark */
function bildirimAday(x,m){const C=hepBild().filter(y=>(y.status==="onay"||y.status==="bekliyor")&&!y.bankFp&&Math.abs((+y.t||0)-x.t)<=TUT_TOL&&Math.abs(new Date(y.d)-new Date(x.d))<=6*864e5);
  if(typeof m.n==="string")return C.find(y=>y.n===daireNo(m.n)&&y.status==="onay"&&!S.bildirim.includes(y))||null;
  if(m.n){const c=C.filter(y=>y.n===m.n);if(c.length)return c.find(y=>y.status==="onay")||c[0];if(m.sure)return null}
  return C.length===1?C[0]:null}
/* Bildirim onaylanırken: bu daireye bankadan aynı tutarda düşülmüş ve bir bildirime bağlanmamış ödeme var mı */
function bankOdemeVar(r){return hepRows(r.n).find(y=>y.k==="Ödeme"&&y.bk&&!y.bildId&&Math.abs((+y.o||0)-r.t)<=TUT_TOL&&Math.abs(new Date(y.d)-new Date(r.d))<=6*864e5)||null}
let bankRes=null;
function bankImport(raw,name){const{aoa,hi}=headerIdx(raw,[/tarih/,/tutar|alacak|borç|borc|miktar/]);if(hi<0){bankRes={err:"Başlık satırı bulunamadı."};return renderBank()}
  const head=aoa[hi].map(String),c={d:findCol(head,/tarih/),a:findCol(head,/açıklama|aciklama|detay|işlem|islem/),g:findCol(head,/gönderen|gonderen|karşı|karsi|ad soyad|unvan/),t:findCol(head,/tutar|gelen|miktar/),al:findCol(head,/alacak/),bo:findCol(head,/^borç|^borc/),b:findCol(head,/bakiye/)};
  if(c.t>=0&&c.t===c.b)c.t=-1;
  if(c.t<0&&c.al<0){bankRes={err:"Dosyada Tarih ve Tutar (ya da Alacak) sütunlu tablo bulunamadı. Bankanın 'Hesap hareketleri' Excel ya da CSV dosyasını yükleyin. Bulunan başlıklar: "+head.filter(Boolean).join(", ")};return renderBank()}
  const batch=rnd(8),seenK={},R={name,batch,old:0,auto:[],pend:0,dup:0,out:0,bild:0,gAuto:[],gPend:0,gLink:0,fee:0,feeT:0,bad:0},outs=[];
  /* Aynı hareket farklı biçimli dökümde (tarih/açıklama yazımı farklı) tekrar gelirse: tarih + tutar + hareket sonrası bakiye ile yakala */
  const bNum=v=>{const b=parseMoney(v);return isNaN(b)?"":b.toFixed(2)},seenIx={};Object.keys(S.bankSeen).forEach(k=>{const o=k.startsWith("o:"),p=(o?k.slice(2):k).replace(/#\d+$/,"").split("|");if(p.length<5||!p[4])return;const b=bNum(p[4]);if(b)seenIx[(o?"o:":"")+p[0]+"|"+p[1]+"|"+b]=1});
  aoa.slice(hi+1).forEach(r=>{let t;if(c.t>=0)t=parseMoney(r[c.t]);else{const al=parseMoney(r[c.al]),bo=c.bo>=0?parseMoney(r[c.bo]):NaN;t=al>0?al:bo>0?-bo:NaN}
    if(isNaN(t)||!t||(c.d>=0&&!/\d/.test(String(r[c.d]??""))))return;
    const acik=c.a>=0?String(r[c.a]??"").trim():"";let gon=c.g>=0?String(r[c.g]??"").trim():"";
    if(!gon&&acik)gon=acik.split(/\s+-\s+/)[0].replace(/^(fast|eft|havale|virman)\s*[:\-]?\s*/i,"").trim();
    const rawD=c.d>=0&&!(r[c.d] instanceof Date)?String(r[c.d]??"").trim():"",ref=/\d{1,2}[.:]\d{2}[.:]\d{2}/.test(rawD.slice(10))?"ref:"+(t<0?"o|":"i|")+rawD+"|"+Math.abs(t).toFixed(2):"";
    const x={d:anyDate(c.d>=0?r[c.d]:""),gon,acik,t:Math.abs(t),bak:c.b>=0?String(r[c.b]??"").trim():""};if(S.bankUntil&&x.d&&x.d<=S.bankUntil){R.old++;return}
    {const y=+x.d.slice(0,4);if(!(y>=2020&&y<=2100)){R.bad++;return}if(ref&&S.bankSeen[ref]){R.dup++;return}const b=x.bak&&bNum(x.bak);if(b&&seenIx[(t<0?"o:":"")+x.d+"|"+x.t.toFixed(2)+"|"+b]){R.dup++;return}
      if(t>0&&bankVar(x,batch)){R.dup++;return}}
    const base=(t<0?"o:":"")+fpOf(x,0).slice(0,-2);const k=seenK[base]=(seenK[base]||0)+1;const fp=(t<0?"o:":"")+fpOf(x,k);
    if(S.bankSeen[fp]){R.dup++;return}
    S.bankSeen[fp]=batch;if(ref)S.bankSeen[ref]=batch;if(t<0){x.fp=fp;x.hm=0;outs.push(x);return}
    x.tur=/demirba|ek aidat/i.test(x.acik)?"ek":/ısınma|isinma|doğalgaz|dogalgaz/i.test(x.acik)&&!/aidat/i.test(x.acik)?"isinma":"aidat";const m=bankMatch(x.gon,x.acik);
    {const bc=bildirimAday(x,m);if(bc){if(bc.status==="onay"){bc.bankFp=fp;const rr=hepRows(bc.n).find(y=>y.bildId===bc.id&&!y.bankFp)||(elleOdeme(x,bc.n,batch,7)[0]||{}).y;if(rr){rr.bankFp=fp;esitle(rr,x)}R.bild++;return}
      {const el=elleOdeme(x,bc.n,batch,7);if(el.length){const y=el[0].y;y.bankFp=fp;esitle(y,x);y.bildId=bc.id;bc.status="onay";bc.bankFp=fp;bc.oto=batch;R.elle=(R.elle||0)+1;return}}
      payRow(bc.n,x,batch);const pr=S.rows[bc.n][S.rows[bc.n].length-1];pr.bildId=bc.id;bc.status="onay";bc.bankFp=fp;bc.oto=batch;R.bildOto=(R.bildOto||0)+1;R.auto.push({...x,n:bc.n,how:"sakin ödeme bildirimiyle eşleşti"});
      pushSessiz("Ödemeniz onaylandı",tl(x.t)+" tutarındaki ödemeniz hesabınıza işlendi. Güncel borcunuz: {borc}",bc.n,"odeme");return}}
    {const el=m.n?elleOdeme(x,m.n,batch,7):[];if(el.length){const y=el[0].y;y.bankFp=fp;esitle(y,x);if(y.bildId){const b=hepBild().find(z=>z.id===y.bildId);if(b&&!b.bankFp)b.bankFp=fp}R.elle=(R.elle||0)+1;return}}
    if(m.n&&m.sure){payRow(m.n,x,batch);R.auto.push({...x,n:m.n,how:m.how});return}
    {const el=elleOdeme(x,0,batch,0.5);if(el.length&&el.length<=2)x.uyari="Dikkat: "+el.map(e=>"Daire "+e.n+" ("+dd(e.y.d)+")").join(", ")+" için bu tutarda elle girilmiş ödeme var. Aynı havaleyse Düş yerine Daire değil deyin."}
    {const sk=toks(x.gon).join(" "),sn=!m.n&&sk&&S.bankSecim&&S.bankSecim[sk];S.bankPending.push({id:rnd(8),fp,batch,...x,sug:m.n||sn||0,how:sn?"bu gönderen için daha önce seçtiğiniz daire":m.how,status:"bekliyor"})}R.pend++});
  /* Giden ödemeler: komisyon ve BSMV satırları ilgili havaleye eklenir, kalanlar gidere dönüşür */
  R.out=outs.length;const isFee=x=>FEE_RE.test(x.acik)&&x.t<=500&&!GRULES.some(([re])=>re.test(x.acik)),fees=outs.filter(isFee),mains=outs.filter(x=>!isFee(x)),tk=a=>toks(a).join(" ");
  fees.forEach(f=>{const base=tk(feeBase(f.acik));R.fee++;R.feeT+=f.t;const m=base&&mains.find(y=>y.d===f.d&&tk(y.acik)===base);if(m){m.hm+=f.t;return}
    const g=base&&S.gider.find(y=>y.d===f.d&&y.ka&&tk(y.ka)===base);if(g){g.hm=r2((+g.hm||0)+f.t);(g.hmLog=g.hmLog||[]).push({bk:batch,v:f.t});return}
    const pp=base&&S.giderPending.find(y=>y.d===f.d&&tk(y.acik)===base);if(pp){pp.hm=r2((+pp.hm||0)+f.t);return}
    addBankGider(f,{k:"Banka masrafı",f:"Banka",a:f.acik},batch)});
  mains.forEach(m=>{const dup=giderDup(m);if(dup){Object.assign(dup,{fp:m.fp,linkBk:batch,hmLink:r2(m.hm),kim:m.gon,ka:m.acik});dup.hm=r2((+dup.hm||0)+m.hm);R.gLink++;return}
    const c=gClassify(m);if(c&&c.sure){R.gAuto.push(addBankGider(m,c,batch));return}
    S.giderPending.push({id:rnd(8),fp:m.fp,batch,d:m.d,gon:m.gon,acik:m.acik,t:m.t,hm:r2(m.hm),sug:c,status:"bekliyor"});R.gPend++});
  R.feeT=r2(R.feeT);
  if(R.auto.length+R.pend+R.bild+R.out)S.bankBatches.push({id:batch,name,at:new Date().toLocaleString("tr-TR"),auto:R.auto.length,pend:R.pend,gAuto:R.gAuto.length,gPend:R.gPend});else R.batch=null;
  save();bankRes=R;updBadges();renderBank()}
function undoBatch(id){for(let n=1;n<=N;n++)S.rows[n]=S.rows[n].filter(x=>x.bk!==id);eskiler().forEach(e=>e.rows=e.rows.filter(x=>x.bk!==id));
  S.gider=S.gider.filter(g=>g.bk!==id);S.gider.forEach(g=>{if(g.hmLog){g.hmLog.filter(h=>h.bk===id).forEach(h=>g.hm=r2((+g.hm||0)-h.v));g.hmLog=g.hmLog.filter(h=>h.bk!==id)}
    if(g.linkBk===id){g.hm=r2((+g.hm||0)-(+g.hmLink||0));delete g.fp;delete g.linkBk;delete g.hmLink;delete g.kim;delete g.ka}});
  S.giderPending=S.giderPending.filter(x=>x.batch!==id);
  S.bildirim.forEach(b=>{if(b.oto===id){b.status="bekliyor";delete b.oto;delete b.bankFp}});
  Object.keys(S.bankSeen).forEach(k=>{if(S.bankSeen[k]===id){delete S.bankSeen[k];hepBild().forEach(b=>{if(b.bankFp===k)delete b.bankFp});for(let n=1;n<=N;n++)hepRows(n).forEach(y=>{if(y.bankFp===k){delete y.bankFp;if(y.oIlk!=null){y.o=y.oIlk;delete y.oIlk;y.a=String(y.a||"").replace(/ \(bankaya gelen [^)]*\)$/,"")}}})}});
  S.bankPending=S.bankPending.filter(x=>x.batch!==id);S.bankBatches=S.bankBatches.filter(x=>x.id!==id);save();bankRes=null;updBadges();renderBank();toast("Yükleme geri alındı")}
let pendShow="bekliyor";
function renderBank(){const b=$("aBody"),P=S.bankPending.filter(x=>x.status===pendShow),cnt=s=>S.bankPending.filter(x=>x.status===s).length;
  let h=bildirimHtml()+`<div class="form"><h3>Banka dökümü yükle</h3><p class="hint" style="margin:0">Bankadan indirdiğiniz hesap hareketleri Excel'ini yükleyin. Açıklamada daire no, gönderenin tam adı ya da daha önce eşlediğiniz gönderen varsa ödeme <b>otomatik</b> o dairenin borcundan düşer. Giden ödemeler gidere dönüşür; havale komisyonu ve BSMV satırları ilgili ödemenin masrafı olarak kendiliğinden düşülür. Emin olunamayanlar aşağıdaki kutulara gelir. Ay içinde aynı dökümü ya da üst üste binen dökümleri tekrar yükleyebilirsiniz: daha önce işlenen havaleler tanınır ve ikinci kez sayılmaz.</p>
    <div class="row">${fileIn("bkf",".xlsx,.xls,.csv,.txt")}<button class="ghost sm" id="bkS">Örnek döküm 1</button><button class="ghost sm" id="bkS2">Örnek döküm 2 (üst üste binen)</button></div></div>`;
  if(bankRes&&bankRes.err)h+=`<div class="msg err" style="margin-top:12px">${esc(bankRes.err)}</div>`;
  if(bankRes&&!bankRes.err){const R=bankRes;h+=`<div class="msg ok" style="margin-top:12px"><b>${esc(R.name)}</b>: ${R.auto.length} ödeme otomatik düşüldü${R.pend?`, ${R.pend} havale eşleşmedi (aşağıda)`:""}${R.dup?`, ${R.dup} hareket daha önce yüklenmişti ve atlandı`:""}${R.bad?`, ${R.bad} satırın tarihi okunamadı ve atlandı`:""}${R.old?`, ${R.old} hareket ${dd(S.bankUntil)} ve öncesine ait (listelere zaten işlendi) ve atlandı`:""}${R.bild?`, ${R.bild} havale sakin bildirimiyle zaten işlenmişti`:""}${R.bildOto?`, ${R.bildOto} bekleyen sakin bildirimi banka hareketiyle eşleşip onaylandı`:""}${R.elle?`, ${R.elle} havale daha önce elle girilen ödemeyle eşleşti ve tekrar düşülmedi`:""}${R.gAuto.length?`, ${R.gAuto.length} giden ödeme gidere eklendi`:""}${R.gLink?`, ${R.gLink} giden ödeme elle girilmiş giderle eşleşti`:""}${R.fee?`, ${R.fee} banka masrafı satırı (${tl(R.feeT)}) otomatik düşüldü`:""}${R.gPend?`, ${R.gPend} giden ödeme sınıflandırma bekliyor (aşağıda)`:""}.</div>
    ${R.gAuto.length?`<details style="margin-top:8px"><summary>Gidere eklenenler (${R.gAuto.length})</summary><div class="list">${R.gAuto.map(g=>`<div class="li"><div><div class="t">${esc(g.k)} · ${esc(g.f)}</div><div class="hint">${dd(g.d)} · ${esc(g.ka)}${+g.hm?" · masraf "+tl(g.hm):""}</div></div><div class="amt" style="color:var(--bad)">−${tl(gTot(g))}</div></div>`).join("")}</div></details>`:""}
    ${R.auto.length?`<details style="margin-top:8px"><summary>Otomatik düşülenler (${R.auto.length})</summary><div class="list">${R.auto.map(x=>`<div class="li"><div><div class="t">${esc(hedefAd(x.n))} · ${esc(x.gon)}</div><div class="hint">${dd(x.d)} · ${esc(x.acik)} · ${esc(x.how)}</div></div><div class="amt plus">+${tl(x.t)}</div></div>`).join("")}</div></details>`:""}
    ${R.batch?`<div class="row" style="margin-top:8px"><button class="ghost sm" data-undo="${R.batch}">Bu yüklemeyi geri al</button></div>`:`<p class="hint" style="margin:6px 0 0">Bu dosyada yeni hareket yoktu, hiçbir bakiye değişmedi.</p>`}`}
  h+=`<div class="edit" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3>Eşleşmeyen havaleler</h3>
    <div class="row" style="gap:6px">${[["bekliyor","Bekleyen"],["sonra","Daha sonra"],["yoksay","Daire değil"]].map(([k,l])=>`<button class="sm ${pendShow===k?"primary":"ghost"}" data-ps="${k}">${l} (${cnt(k)})</button>`).join("")}</div></div>
    ${P.length?`<div class="list">${P.map(x=>`<div class="li pend" style="flex-wrap:wrap;align-items:flex-start"><div style="flex:1;min-width:190px"><div class="t">${esc(x.gon||"—")} · <span class="plus" style="color:var(--ok)">${tl(x.t)}</span></div><div class="hint">${dd(x.d)} · ${esc(x.acik)}${x.selAuto&&x.sel?` · Aynı gönderen için seçtiğiniz ${esc(hedefAd(x.sel))} getirildi, değiştirebilirsiniz`:x.sug?` · Öneri: ${esc(hedefAd(x.sug))} (${esc(x.how)})`:` · ${esc(x.how)}`}</div>${x.uyari?`<div class="hint" style="color:#b94b08;font-weight:600">${esc(x.uyari)}</div>`:""}</div>
      <div class="talrow"><select data-pd="${x.id}">${daireOpt(x.sel||x.sug||0)}</select><select data-pt="${x.id}">${turOpts(x.tur)}</select>
      <button class="primary sm" data-pok="${x.id}">Düş</button>${x.status!=="sonra"?`<button class="ghost sm" data-plater="${x.id}">Daha sonra</button>`:""}${x.status!=="yoksay"?`<button class="ghost sm" data-pign="${x.id}">Daire değil</button>`:`<button class="ghost sm" data-pback="${x.id}">Geri al</button>`}</div></div>`).join("")}</div>
      ${pendShow!=="yoksay"?`<div class="row" style="margin-top:10px"><button class="primary sm" id="pAll">Daire seçilenlerin hepsini düş</button><span class="hint">Seçtiğiniz gönderen bir sonraki dökümde otomatik tanınır.</span></div>`:""}`:`<p class="hint" style="margin:6px 0 0">${pendShow==="bekliyor"?"Bekleyen havale yok.":"Liste boş."}</p>`}</div>`;
  const GP=S.giderPending.filter(x=>x.status===gpShow),gc=st=>S.giderPending.filter(x=>x.status===st).length;
  h+=`<div class="edit" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h3>Sınıflandırılmayan giden ödemeler</h3>
    <div class="row" style="gap:6px">${[["bekliyor","Bekleyen"],["sonra","Daha sonra"],["yoksay","Gider değil"]].map(([k,l])=>`<button class="sm ${gpShow===k?"primary":"ghost"}" data-gps="${k}">${l} (${gc(k)})</button>`).join("")}</div></div>
    <p class="hint" style="margin:0">Fatura kurumlarına (doğalgaz, elektrik, su, SGK) giden ödemeler ve daha önce sınıflandırdığınız alıcılar otomatik gidere eklenir. Kalanlar için kalemi ve açıklamayı seçin; alıcı adını sakinler görmez, açıklamayı görür.</p>
    ${GP.length?GP.map(gpRow).join(""):`<p class="hint" style="margin:6px 0 0">${gpShow==="bekliyor"?"Sınıflandırma bekleyen giden ödeme yok.":"Liste boş."}</p>`}</div>`;
  if(S.bankBatches.length)h+=`<details style="margin-top:14px"><summary>Yükleme geçmişi (${S.bankBatches.length})</summary><div class="list">${[...S.bankBatches].reverse().map(x=>`<div class="li"><div><div class="t">${esc(x.name)}</div><div class="hint">${esc(x.at)} · ${x.auto} otomatik, ${x.pend} eşleşmeyen${x.gAuto!=null?` · ${x.gAuto} gider, ${x.gPend} bekleyen gider`:""}</div></div><button class="ghost sm" data-undo="${x.id}">Geri al</button></div>`).join("")}</div></details>`;
  b.innerHTML=h;bindBildirim(b);
  $("bkf").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{bankImport(await readAoa(f),f.name)}catch(err){bankRes={err:"Dosya okunamadı: "+err.message};renderBank()}};
  $("bkS").onclick=()=>bankImport(BANK_SAMPLE(1),"ornek-akbank-1-6-aralik.xlsx");$("bkS2").onclick=()=>bankImport(BANK_SAMPLE(2),"ornek-akbank-4-10-aralik.xlsx");
  b.querySelectorAll("[data-undo]").forEach(x=>x.onclick=()=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz? Ödemeler silinir";return}undoBatch(x.dataset.undo)});
  b.querySelectorAll("[data-ps]").forEach(x=>x.onclick=()=>{pendShow=x.dataset.ps;renderBank()});
  const get=id=>S.bankPending.find(y=>y.id===id);
  b.querySelectorAll("[data-pd]").forEach(x=>x.onchange=()=>{const p=get(x.dataset.pd),n=hedefVal(x.value),wasA=p.selAuto;p.sel=n;p.selAuto=false;const key=toks(p.gon).join(" ");let c=0;if(key){S.bankSecim=S.bankSecim||{};if(n)S.bankSecim[key]=n;else delete S.bankSecim[key];S.bankPending.forEach(y=>{if(y!==p&&y.status!=="yoksay"&&(y.sel===undefined||y.selAuto)&&toks(y.gon).join(" ")===key){y.sel=n;y.selAuto=true;c++}})}save();if(c||wasA){const y=window.scrollY;renderBank();window.scrollTo(0,y)}if(c){toast(`Aynı gönderenin ${c} havalesi de ${n?hedefAd(n):"boş"} olarak seçildi`)}});
  b.querySelectorAll("[data-pt]").forEach(x=>x.onchange=()=>{get(x.dataset.pt).tur=x.value;save()});
  const apply=x=>{const n=x.sel||(x.sel===undefined?x.sug:0);if(!n)return false;payRow(n,x,x.batch);{const bl=x.bildId&&S.bildirim.find(y=>y.id===x.bildId);if(bl&&bl.n===n&&bl.status==="bekliyor"){const R=hedefRows(n);R[R.length-1].bildId=bl.id;bl.status="onay";bl.bankFp=x.fp}}const key=toks(x.gon).join(" ");if(key)S.bankMap[key]=n;S.bankPending=S.bankPending.filter(y=>y.id!==x.id);return n};
  b.querySelectorAll("[data-pok]").forEach(x=>x.onclick=()=>{const p=get(x.dataset.pok),n=apply(p);if(!n)return toast("Önce daire seçin");save();updBadges();renderBank();toast(`${hedefAd(n)} bakiyesinden ${tl(p.t)} düşüldü`)});
  b.querySelectorAll("[data-plater]").forEach(x=>x.onclick=()=>{get(x.dataset.plater).status="sonra";save();updBadges();renderBank()});
  b.querySelectorAll("[data-pign]").forEach(x=>x.onclick=()=>{get(x.dataset.pign).status="yoksay";save();updBadges();renderBank()});
  b.querySelectorAll("[data-pback]").forEach(x=>x.onclick=()=>{get(x.dataset.pback).status="bekliyor";save();updBadges();renderBank()});
  if($("pAll"))$("pAll").onclick=()=>{let c=0;[...P].forEach(p=>{if(apply(p))c++});save();updBadges();renderBank();toast(c?c+" havale dairelere düşüldü":"Daire seçili havale yok")};
  const gget=id=>S.giderPending.find(y=>y.id===id);
  b.querySelectorAll("[data-gps]").forEach(x=>x.onclick=()=>{gpShow=x.dataset.gps;renderBank()});
  b.querySelectorAll("[data-gk]").forEach(x=>x.onchange=()=>{gget(x.dataset.gk).selK=x.value;save();renderBank()});
  b.querySelectorAll("[data-gn]").forEach(x=>x.onchange=()=>{gget(x.dataset.gn).selN=hedefVal(x.value);save()});
  [["gf","selF"],["ga","selA"],["gp","selP"]].forEach(([a,f])=>b.querySelectorAll(`[data-${a}]`).forEach(x=>x.oninput=()=>{gget(x.dataset[a]).sel=1;gget(x.dataset[a])[f]=x.value;save()}));
  b.querySelectorAll("[data-grem]").forEach(x=>x.onchange=()=>{gget(x.dataset.grem).remember=x.checked;save()});
  b.querySelectorAll("[data-gok]").forEach(x=>x.onclick=()=>{const p=gget(x.dataset.gok);if(!gApply(p))return;save();updBadges();renderBank();toast(p.selK==="iade"||(!p.selK&&p.sug&&p.sug.k==="iade")?"İade daire bakiyesine eklendi":"Gider eklendi, sakinler Harcamalar'da görür")});
  [["glater","sonra"],["gign","yoksay"],["gback","bekliyor"]].forEach(([a,st])=>b.querySelectorAll(`[data-${a}]`).forEach(x=>x.onclick=()=>{gget(x.dataset[a]).status=st;save();updBadges();renderBank()}));
}
let gpShow="bekliyor";
function gpRow(x){const sg=x.sug||{},k=x.selK??sg.k??"",isI=k==="iade";
  return`<div class="li pend" style="flex-direction:column;align-items:stretch"><div><div class="t">${esc(x.gon||"—")} · <span style="color:var(--bad)">−${tl(x.t)}</span>${+x.hm?` <span class="hint">+ ${tl(x.hm)} masraf</span>`:""}</div><div class="hint">${dd(x.d)} · ${esc(x.acik)}${sg.how?` · Öneri: ${esc(sg.k==="iade"?"aidat iadesi":sg.k)} (${esc(sg.how)})`:""}</div></div>
    <div class="gpform"><select data-gk="${x.id}" aria-label="Kalem"><option value="">Kalem seçin</option>${kalemOpts(k)}<option value="iade"${isI?" selected":""}>↩ Daireye aidat iadesi</option></select>
    ${isI?`<select data-gn="${x.id}" aria-label="Daire">${daireOpt(x.selN||sg.n||0)}</select>`:`<input type="text" data-gf="${x.id}" value="${esc(x.selF??(sg.f||x.gon))}" placeholder="Alıcı adı (yalnız yönetim görür)" aria-label="Alıcı adı (yalnız yönetim görür)">
    <input type="text" data-ga="${x.id}" value="${esc(x.selA??(sg.a||""))}" placeholder="Ne için" aria-label="Açıklama"><input type="text" data-gp="${x.id}" value="${esc(x.selP||x.d.slice(0,7))}" placeholder="Dönem YYYY-AA" aria-label="Dönem">`}
    <div class="acts"><button class="primary sm" data-gok="${x.id}">${isI?"İadeyi işle":"Gider ekle"}</button>${x.status!=="sonra"?`<button class="ghost sm" data-glater="${x.id}">Daha sonra</button>`:""}${x.status!=="yoksay"?`<button class="ghost sm" data-gign="${x.id}">Gider değil</button>`:`<button class="ghost sm" data-gback="${x.id}">Geri al</button>`}
    ${isI?"":`<label class="row" style="font-weight:400;margin:0;gap:6px;font-size:13px"><input type="checkbox" data-grem="${x.id}"${x.remember!==false?" checked":""} style="width:auto"> Bu alıcıyı hatırla</label>`}</div></div></div>`}
function gApply(p){const sg=p.sug||{},k=p.selK??sg.k??"";if(!k)return toast("Önce kalem seçin"),false;
  if(k==="iade"){const n=p.selN||sg.n||0;if(!n)return toast("İade edilen daireyi seçin"),false;
    hedefRows(n).push({id:rnd(6),d:p.d,k:"Bakiye düzeltme",iade:true,tur:"aidat",a:"Aidat iadesi · banka ("+p.gon+")",t:p.t,o:0,bk:p.batch});
    if(+p.hm)S.gider.push({id:rnd(6),p:p.d.slice(0,7),d:p.d,k:"Banka masrafı",f:"Banka",a:"İade havalesi masrafı",t:r2(p.hm),hm:0,bk:p.batch,src:"banka"})}
  else{const f=(p.selF??(sg.f||p.gon)).trim()||p.gon,a=(p.selA??(sg.a||"")).trim(),per=/^\d{4}-\d{2}$/.test(p.selP||"")?p.selP:p.d.slice(0,7);
    addBankGider(p,{k,f,a},p.batch,per);const key=toks(p.gon).join(" ");if(p.remember!==false&&key&&k!=="Nakit harcama")S.giderMap[key]={k,f,a}}
  S.giderPending=S.giderPending.filter(y=>y.id!==p.id);return true}

/* ---------- Aidat hesaplama ve hatırlatma ---------- */
const TPL={uzun:"Hayırlı akşamlar, rahatsız ediyorum. Aşiyan Evleri yönetimi olarak mevcut ödemelerimiz hakkında bilgi vermek için yazıyorum. {daire} nolu dairenizin {ay} aidat + ısınma tutarı {buay}. Önceki aylardan kalan ve ek aidatla birlikte toplam borcunuz {borc}. Ödeme için ne zaman müsait olursunuz? Tekrardan hayırlı akşamlar. Aşiyan Evleri Yönetimi",
  kisa:"Sayın {ad}, Aşiyan Evleri daire {daire} {ay} aidat+ısınma {buay}, toplam borcunuz {borc}. Ödemede açıklamaya daire no yazınız. Site Yönetimi"};
let smsSt={m:null,f:"borclu",min:1,to:"oncelik",sel:new Set(),tpl:"uzun",text:TPL.uzun,q:""};
const GSM=/^[@£$¥èéùìòÇ\n\r ØøÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!"#¤%&'()*+,\-./0-9:;<=>?¡A-ZÄÖÑÜ§¿a-zäöñüà^{}\\\[~\]|€ğĞıİşŞç]*$/;
function smsParts(t){const tr=/[ğĞıİşŞç]/.test(t),gsm=GSM.test(t),one=gsm?(tr?155:160):70,multi=gsm?(tr?149:153):67;return{len:t.length,parts:t.length<=one?1:Math.ceil(t.length/multi)}}
const tlS=v=>tl(v).replace(" ₺"," TL");
function months(){const s=new Set();for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(+x.t)s.add(x.d.slice(0,7))});return[...s].sort().reverse()}
function dueFor(n,m){const R=S.rows[n]||[];let aidat=0,isn=0,ek=0;R.forEach(x=>{if(!x.d.startsWith(m))return;if(x.k==="Aidat")aidat+=+x.t||0;else if(x.k===EK)ek+=+x.t||0;else if(+x.t&&x.k!=="Bakiye düzeltme"&&x.k!==ESKI)isn+=+x.t||0});
  const borc=balance(n),buay=aidat+isn;return{aidat,isn,ek,buay,borc,once:+(borc-buay-ek).toFixed(2)}}
function person(n){const u=S.users[n];if(smsSt.to==="sahip"||!u.kiraci)return{ad:u.ad,tel:u.tel,rol:"Sahip"};return{ad:u.kiraci,tel:u.ktel,rol:"Kiracı"}}
function msgFor(n){const d=dueFor(n,smsSt.m),p=person(n);return smsSt.text.replace(/\{ad\}/g,p.ad||"Daire sakini").replace(/\{daire\}/g,n).replace(/\{ay\}/g,ayAd(smsSt.m)).replace(/\{aidat\}/g,tlS(d.aidat)).replace(/\{isinma\}/g,tlS(d.isn)).replace(/\{ek\}/g,tlS(d.ek)).replace(/\{buay\}/g,tlS(d.buay)).replace(/\{onceki\}/g,tlS(Math.max(d.once,0))).replace(/\{borc\}/g,tlS(d.borc))}
const waNum=t=>{let d=String(t||"").replace(/\D/g,"");if(d.startsWith("0"))d="9"+d;else if(d.length===10)d="90"+d;return d};
function logSms(list,kanal){const now=new Date();S.sms.push({d:now.toLocaleDateString("tr-TR")+" "+now.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}),who:list.length===1?"Daire "+list[0]:list.length+" daire",k:list.length,p:list.reduce((s,n)=>s+smsParts(msgFor(n)).parts,0),text:kanal+" · "+ayAd(smsSt.m)});save()}
function visibleDaires(){const q=trLow(smsSt.q.trim()),out=[];for(let n=1;n<=N;n++){const d=dueFor(n,smsSt.m);if(smsSt.f==="borclu"&&!(d.borc>=Math.max(smsSt.min,0.01)))continue;
  if(q){const u=S.users[n];if(!(String(n)===q||[u.ad,u.kiraci].some(v=>trLow(v).includes(q))))continue}out.push(n)}return out}
function renderHat(){const b=$("aBody"),M=months();if(!smsSt.m||!M.includes(smsSt.m))smsSt.m=M.includes(thisMonth())?thisMonth():M[0]||thisMonth();
  const V=visibleDaires(),sel=[...smsSt.sel].filter(n=>S.users[n]),selTel=sel.filter(n=>person(n).tel);
  let tA=0,tI=0,tE=0,tB=0;V.forEach(n=>{const d=dueFor(n,smsSt.m);tA+=d.aidat;tI+=d.isn;tE+=d.ek;tB+=Math.max(d.borc,0)});
  const ex=V[0]?msgFor(V[0]):"",pp=smsParts(ex);
  b.innerHTML=`<div class="form">
    <div class="grid2"><div><label for="sm">Ay</label><select id="sm">${M.map(m=>`<option value="${m}"${m===smsSt.m?" selected":""}>${ayAd(m)}</option>`).join("")}</select></div>
      <div><label for="sf">Göster</label><select id="sf"><option value="borclu">Borcu olanlar</option><option value="tum">Tüm daireler</option></select></div>
      <div><label for="sto">Mesaj kime</label><select id="sto"><option value="oncelik">Kiracı varsa kiracı</option><option value="sahip">Daire sahibi</option></select></div>
      <div><label for="sq">Ara</label><input type="text" id="sq" placeholder="Daire no ya da ad" value="${esc(smsSt.q)}"></div></div>
    <div class="sumrow"><div><small>Aidat</small><b>${tl(tA)}</b></div><div><small>Isınma</small><b>${tl(tI)}</b></div><div><small>Ek aidat</small><b>${tl(tE)}</b></div><div><small>Toplam borç</small><b>${tl(tB)}</b></div></div>
    <details class="tplbox"><summary>Mesaj metni <span class="hint">(${pp.len} karakter, SMS'te ${pp.parts} mesaj)</span></summary>
      <div class="row" style="margin:8px 0"><button class="sm ${smsSt.tpl==="uzun"?"primary":"ghost"}" data-tpl="uzun">Nazik hatırlatma</button><button class="sm ${smsSt.tpl==="kisa"?"primary":"ghost"}" data-tpl="kisa">Kısa SMS</button></div>
      <textarea id="stx" rows="5" style="width:100%;font:inherit;padding:10px 12px;border:1px solid #B9C3D0;border-radius:8px">${esc(smsSt.text)}</textarea>
      <span class="hint">Alanlar: {ad} {daire} {ay} {aidat} {isinma} {ek} {buay} {onceki} {borc}</span>
      ${ex?`<div class="msg info" style="margin-top:8px"><b>Örnek (Daire ${V[0]}):</b> ${esc(ex)}</div>`:""}</details>
    </div>
    <div class="row selbar"><label class="row" style="font-weight:600;margin:0"><input type="checkbox" id="sall"${V.length&&V.every(n=>smsSt.sel.has(n))?" checked":""}> Tümünü seç (${V.length})</label><span class="hint">${sel.length} seçili</span></div>
    <div class="dlist">${V.map(n=>{const d=dueFor(n,smsSt.m),p=person(n),msg=msgFor(n);return`<div class="drow${smsSt.sel.has(n)?" on":""}">
      <label class="dchk"><input type="checkbox" data-sel="${n}"${smsSt.sel.has(n)?" checked":""} aria-label="Daire ${n} seç"></label>
      <div class="dinfo"><b>Daire ${n}</b> <span class="hint">${esc(p.ad||"—")}${p.rol==="Kiracı"?" (kiracı)":""}</span>
        <div class="hint">Aidat ${tl(d.aidat)} · Isınma ${tl(d.isn)}${d.ek?" · Ek "+tl(d.ek):""}${d.once>0.5?" · Önceki "+tl(d.once):""}</div></div>
      <div class="damt"><b style="color:${d.borc>0.5?"var(--bad)":"var(--ok)"}">${tl(d.borc)}</b>
        <div class="row" style="gap:6px;justify-content:flex-end;flex-wrap:nowrap">${p.tel?`<a class="ghost sm btnlink" href="https://wa.me/${waNum(p.tel)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" data-wa="${n}">WhatsApp</a><button class="ghost sm" data-one="${n}">SMS</button>`:'<span class="hint">Telefon yok</span>'}</div></div></div>`}).join("")||'<p class="hint">Bu seçime uyan daire yok.</p>'}</div>
    <div class="sendbar"><span><b>${selTel.length}</b> kişi seçili${sel.length>selTel.length?` · ${sel.length-selTel.length} kişinin telefonu yok`:""}</span>
      <div class="row" style="gap:6px"><button class="ghost sm" id="scp" ${selTel.length?"":"disabled"}>Numaraları kopyala</button><button class="primary sm" id="sgo" ${selTel.length?"":"disabled"}>Seçilenlere SMS gönder</button></div></div>
    <p class="hint">WhatsApp düğmesi mesajı hazır yazılmış olarak WhatsApp'ta açar, tek tek gönderilir. SMS bu denemede gerçekten gitmez, kayda geçer; gerçek gönderim için bir SMS firması (ör. Netgsm) bağlanır.</p>
    ${S.sms.length?`<details><summary><b>Gönderim geçmişi</b> (${S.sms.length})</summary><div class="list">${[...S.sms].reverse().map(x=>`<div class="li"><div><div class="t">${esc(x.who)}</div><div class="hint">${esc(x.d)} · ${esc(x.text)}</div></div><div class="amt">${x.k} kişi</div></div>`).join("")}</div></details>`:""}`;
  $("sf").value=smsSt.f;$("sto").value=smsSt.to;
  $("sm").onchange=e=>{smsSt.m=e.target.value;renderSms()};$("sf").onchange=e=>{smsSt.f=e.target.value;renderSms()};$("sto").onchange=e=>{smsSt.to=e.target.value;renderSms()};
  $("sq").oninput=e=>{smsSt.q=e.target.value;const pos=e.target.selectionStart;renderSms();const i=$("sq");i.focus();i.setSelectionRange(pos,pos)};
  $("stx").onchange=e=>{smsSt.text=e.target.value;renderSms()};
  b.querySelectorAll("[data-tpl]").forEach(x=>x.onclick=()=>{smsSt.tpl=x.dataset.tpl;smsSt.text=TPL[smsSt.tpl];renderSms();b.querySelector(".tplbox").open=true});
  $("sall").onchange=e=>{V.forEach(n=>e.target.checked?smsSt.sel.add(n):smsSt.sel.delete(n));renderSms()};
  b.querySelectorAll("[data-sel]").forEach(x=>x.onchange=()=>{const n=+x.dataset.sel;x.checked?smsSt.sel.add(n):smsSt.sel.delete(n);renderSms()});
  b.querySelectorAll("[data-one]").forEach(x=>x.onclick=()=>{const n=+x.dataset.one;logSms([n],"SMS");toast("Deneme: Daire "+n+" için SMS kayda geçti");renderSms()});
  b.querySelectorAll("[data-wa]").forEach(x=>x.addEventListener("click",()=>{logSms([+x.dataset.wa],"WhatsApp")}));
  $("scp").onclick=()=>copy(selTel.map(n=>person(n).tel).join("\n"));
  $("sgo").onclick=e=>{const btn=e.currentTarget;if(!btn.dataset.sure){btn.dataset.sure="1";btn.textContent=selTel.length+" kişiye gönder?";return}
    logSms(selTel,"SMS");smsSt.sel.clear();renderSms();toast("Deneme: "+selTel.length+" SMS kayda geçti")};
}

/* ---------- Ödeme bilgileri (yalnızca giriş yapan daireye) ---------- */
const SITE_ALICI="Aşiyan Evleri Apartman Yönetimi",SITE_IBAN="TR81 0004 6001 3988 8000 3904 99";
const plainTL=v=>(+v||0).toLocaleString("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2});
const ST_PILL={bekliyor:'<span class="pill warn">Onay bekliyor</span>',onay:'<span class="pill ok">Onaylandı</span>',red:'<span class="pill bad">Reddedildi</span>'};
function payCard(n){const ba=balanceBy(n,"aidat"),be=balanceBy(n,"ek"),bal=balance(n),ay=ayAd(thisMonth());
  const ack=`Daire ${n} ${ay} ${be>0.5&&ba>0.5?"aidat + ek aidat":be>0.5?"ek aidat":"aidat"}`;
  const mine=S.bildirim.filter(x=>x.n===n).slice(-3).reverse();
  const line=(l,v,c)=>`<div class="payline"><div><small>${l}</small><b class="${c||""}">${esc(v)}</b></div><button class="ghost sm" data-cp="${esc(v)}">Kopyala</button></div>`;
  return `<div class="card pay"><div class="cardhead"><h3>Ödeme bilgileri</h3><span class="hint">Daire ${n} için</span></div>
    ${line("Alıcı",SITE_ALICI)}${line("IBAN",SITE_IBAN,"mono2")}${line("Açıklama (mutlaka yazın)",ack)}${bal>0.5?line("Ödenecek tutar",plainTL(bal)):""}
    <div class="msg info" style="margin-top:10px">Açıklamaya yukarıdaki metni yazın. Ödemeniz daire numaranızdan otomatik eşleşir, başka dairenin hesabına geçmez.</div>
    <button class="primary wide" style="margin-top:12px" data-payform="1">Ödeme yaptım, dekont gönder</button>
    ${mine.length?`<div class="list" style="margin-top:8px">${mine.map(x=>`<div class="li"><div><div class="t">${tl(x.t)} · ${TUR_AD[x.tur]||"Aidat + ısınma"}</div><div class="hint">${dd(x.d)} tarihli bildirim${x.cevap?" · "+esc(x.cevap):""}</div></div>${ST_PILL[x.status]}</div>`).join("")}</div>`:""}</div>`}
function payForm(n){const bal=Math.max(balance(n),0);
  modal("Ödeme bildirimi · Daire "+n,`<form id="fPay" class="form"><div class="grid2"><div><label for="pyt">Tutar</label><input type="text" id="pyt" inputmode="decimal" value="${bal?plainTL(bal):""}"></div>
    <div><label for="pyd">Ödeme tarihi</label><input type="date" id="pyd" value="${today()}" style="width:100%;font:inherit;padding:9px 12px;border:1px solid #B9C3D0;border-radius:8px"></div>
    <div><label for="pyr">Tür</label><select id="pyr">${turOpts("aidat")}</select></div>
    <div><label for="pyf">Dekont (fotoğraf ya da PDF)</label>${fileIn("pyf","image/*,.pdf")}</div></div>
    <div><label for="pyn">Not (isteğe bağlı)</label><input type="text" id="pyn" placeholder="ör. Eşimin hesabından gönderildi"></div>
    <div class="msg err" id="pyE" hidden></div><button class="primary" type="submit">Yönetime gönder</button>
    <p class="hint" style="margin:0">Yönetim dekontu kontrol edip onayladığında bakiyeniz güncellenir.</p></form>`);
  $("fPay").onsubmit=async e=>{e.preventDefault();const t=parseMoney($("pyt").value),f=$("pyf").files[0];
    if(!(t>0)){$("pyE").textContent="Tutarı yazın.";$("pyE").hidden=false;return}
    if(!f){$("pyE").textContent="Dekontu ekleyin.";$("pyE").hidden=false;return}
    const sb=$("fPay").querySelector("[type=submit]");sb.disabled=true;sb.textContent="Gönderiliyor…";
    const fid=await storeFile(f,"dekont");
    if(MODE==="online"){const fail=t=>{$("pyE").textContent=t;$("pyE").hidden=false;sb.disabled=false;sb.textContent="Yönetime gönder"};if(!fid)return fail("Dekont yüklenemedi, tekrar deneyin.");
      const j=await api("bildirim",{x:{t,d:$("pyd").value||today(),tur:$("pyr").value,fid,fname:f.name,not:$("pyn").value.trim()}}).catch(er=>({ok:false,hata:er.message}));
      if(!j.ok)return fail(j.hata||"Gönderilemedi");applyData(j);closeModal();renderOwner();toast("Bildiriminiz yönetime iletildi");return}
    S.bildirim.push({id:rnd(8),n,t,d:$("pyd").value||today(),tur:$("pyr").value,fid,fname:f.name,not:$("pyn").value.trim(),status:"bekliyor",at:today()});save();closeModal();renderOwner();toast("Bildiriminiz yönetime iletildi")}}
async function getFile(fid){if(!fid)return null;if(MODE==="online")return onlineFile(fid);return IDB.get(fid).catch(()=>null)}
async function viewFile(fid,title){const rec=await getFile(fid);
  if(!rec)return modal(title,`<div class="msg info">${MODE==="online"?"Dosya açılamadı.":"Dosya bu tarayıcıda bulunamadı."}</div>`);
  modal.url=URL.createObjectURL(rec.blob);const t=rec.type||"";
  modal(title,(/^image\//.test(t)?`<img src="${modal.url}" alt="" style="max-width:100%;border:1px solid var(--line);border-radius:8px">`:t==="application/pdf"?`<iframe src="${modal.url}" title="Dekont" style="width:100%;height:70vh;border:1px solid var(--line);border-radius:8px"></iframe>`:`<div class="msg info">${esc(rec.name)}</div>`)+`<div class="row" style="margin-top:12px"><button class="primary dl" id="mDl">İndir</button></div>`);
  const b=$("mDl");if(b)b.onclick=()=>saveFile(rec.name,rec.blob)}

/* ---------- Duyurular ---------- */
const isNew=d=>(Date.now()-new Date(d+"T12:00:00"))<7*864e5;
function duyuruList(L){return L.map(x=>`<div class="li duy${x.o?" imp":""}"><div><div class="t">${x.o?'<span class="pill bad" style="margin-right:6px">Önemli</span>':""}${esc(x.b)}${isNew(x.d)?' <span class="pill tag">Yeni</span>':""}</div><div style="font-size:14px;margin-top:2px">${esc(x.m)}</div><div class="hint">${dd(x.d)}</div></div></div>`).join("")}
function duyuruCard(){const L=[...S.duyuru].sort((a,b)=>a.d<b.d?1:-1);if(!L.length)return"";
  return `<div class="card"><div class="cardhead"><h3>Duyurular</h3>${L.length>2?'<button class="linkbtn" data-duyall="1">Tümü</button>':""}</div><div class="list">${duyuruList(L.slice(0,2))}</div></div>`}
function renderDuy(b){b.innerHTML=`<form id="fDuy" class="form"><h3>Duyuru yayınla</h3>
    <div><label for="dyb">Başlık</label><input type="text" id="dyb" placeholder="ör. Su kesintisi"></div>
    <div><label for="dym">Metin</label><textarea id="dym" rows="3" style="width:100%;font:inherit;padding:10px 12px;border:1px solid #B9C3D0;border-radius:8px"></textarea></div>
    <label class="row" style="font-weight:400"><input type="checkbox" id="dyo"> Önemli olarak işaretle</label>${MODE==="online"?'<label class="row" style="font-weight:400"><input type="checkbox" id="dyp" checked> Telefon bildirimi olarak da gönder</label>':""}
    <div class="row"><button class="primary" type="submit">Yayınla</button><span class="hint">Tüm daireler giriş yapınca ana sayfada görür.</span></div></form>
    <h3 style="margin-top:18px">Yayındaki duyurular</h3><div class="list">${[...S.duyuru].sort((a,b)=>a.d<b.d?1:-1).map(x=>`<div class="li"><div><div class="t">${x.o?'<span class="pill bad">Önemli</span> ':""}${esc(x.b)}</div><div class="hint">${dd(x.d)} · ${esc(x.m)}</div></div>
      <div class="row" style="gap:6px;flex-wrap:nowrap"><a class="ghost sm btnlink" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("📢 "+x.b+"\n"+x.m+"\n— Aşiyan Evleri Yönetimi")}">WhatsApp'ta paylaş</a><button class="ghost sm" data-delduy="${x.id}">Sil</button></div></div>`).join("")||'<p class="hint">Duyuru yok.</p>'}</div>`;
  $("fDuy").onsubmit=e=>{e.preventDefault();const t=$("dyb").value.trim(),m=$("dym").value.trim();if(!t||!m)return toast("Başlık ve metin yazın");
    const imp=$("dyo").checked,ps=MODE==="online"&&$("dyp")&&$("dyp").checked;S.duyuru.push({id:rnd(8),d:today(),b:t,m,o:imp});save();renderSms();toast("Duyuru yayınlandı");
    if(ps)pushSend("tum",(imp?"📢 ":"")+t,m,0,"duyuru").then(r=>toast("Duyuru bildirimi: "+r.msg)).catch(x=>toast("Bildirim gönderilemedi: "+x.message))};
  b.querySelectorAll("[data-delduy]").forEach(x=>x.onclick=()=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}S.duyuru=S.duyuru.filter(d=>d.id!==x.dataset.delduy);save();renderSms()})}

/* ---------- Arıza ve talepler ---------- */
const TALEP_KAT=["Arıza","Temizlik","Güvenlik","Otopark","Öneri","Diğer"],TST={yeni:'<span class="pill warn">Alındı</span>',yapiliyor:'<span class="pill tag">Yapılıyor</span>',bitti:'<span class="pill ok">Tamamlandı</span>'};
function talepOwner(n){const L=S.talep.filter(x=>x.n===n&&!isOnayT(x)).sort((a,b)=>a.d<b.d?1:-1);
  return `<div class="stack"><div class="card"><form id="fTal" class="form"><h3>Yeni talep ya da arıza bildirimi</h3>
    <div class="grid2"><div><label for="tk">Konu</label><select id="tk">${TALEP_KAT.map(k=>`<option>${k}</option>`).join("")}</select></div><div><label for="tf">Fotoğraf (isteğe bağlı)</label>${fileIn("tf","image/*")}</div></div>
    <div><label for="tm">Açıklama</label><textarea id="tm" rows="3" placeholder="ör. B girişindeki lamba yanmıyor" style="width:100%;font:inherit;padding:10px 12px;border:1px solid #B9C3D0;border-radius:8px"></textarea></div>
    <button class="primary" type="submit">Gönder</button></form></div>
    <div class="card"><h3>Taleplerim</h3><div class="list">${L.map(x=>`<div class="li"><div><div class="t">${esc(x.kat)} · ${dd(x.d)}</div><div style="font-size:14px">${esc(x.m)}</div>${x.yanit?`<div class="hint">Yönetim: ${esc(x.yanit)}</div>`:""}${x.fid?`<button class="linkbtn" style="font-size:13px" data-tfoto="${x.fid}">Fotoğraf</button>`:""}</div>${TST[x.status]}</div>`).join("")||'<p class="hint">Henüz talebiniz yok.</p>'}</div></div></div>`}
function bindTalepOwner(n){$("fTal").onsubmit=async e=>{e.preventDefault();const m=$("tm").value.trim();if(!m)return toast("Açıklama yazın");
  const f=$("tf").files[0],sb=$("fTal").querySelector("[type=submit]");sb.disabled=true;const fid=await storeFile(f,"talep");
  if(MODE==="online"){if(f&&!fid){sb.disabled=false;return}const j=await api("talep",{x:{kat:$("tk").value,m,fid}}).catch(er=>({ok:false,hata:er.message}));sb.disabled=false;
    if(!j.ok)return toast(j.hata||"Gönderilemedi");applyData(j);renderOwner();toast("Talebiniz yönetime iletildi");return}
  S.talep.push({id:rnd(8),n,d:today(),kat:$("tk").value,m,fid,status:"yeni",yanit:""});save();renderOwner();toast("Talebiniz yönetime iletildi")}}
let talF="acik";
function renderTalepAdmin(b){const L=S.talep.filter(x=>(talF==="tum"||x.status!=="bitti")&&!isOnayT(x)).sort((a,b)=>a.d<b.d?1:-1);
  b.innerHTML=`<div class="row" style="justify-content:space-between"><h3>Talepler ve arızalar</h3><select id="tlf" style="width:auto"><option value="acik">Açık olanlar</option><option value="tum">Tümü</option></select></div>
    <div class="list">${L.map(x=>`<div class="li" style="flex-wrap:wrap;align-items:flex-start"><div style="flex:1;min-width:200px"><div class="t">Daire ${x.n} · ${esc(x.kat)} ${TST[x.status]}</div><div style="font-size:14px">${esc(x.m)}</div><div class="hint">${dd(x.d)} · ${esc(S.users[x.n].ad||"")}${x.fid?` · <button class="linkbtn" style="font-size:13px" data-tfoto="${x.fid}">Fotoğraf</button>`:""}</div></div>
      <div class="talrow"><select data-tst="${x.id}"><option value="yeni"${x.status==="yeni"?" selected":""}>Alındı</option><option value="yapiliyor"${x.status==="yapiliyor"?" selected":""}>Yapılıyor</option><option value="bitti"${x.status==="bitti"?" selected":""}>Tamamlandı</option></select>
      <input type="text" data-tyn="${x.id}" placeholder="Sakine not" value="${esc(x.yanit)}"><button class="primary sm" data-tsv="${x.id}">Kaydet</button></div></div>`).join("")||'<p class="hint">Açık talep yok.</p>'}</div>`;
  $("tlf").value=talF;$("tlf").onchange=e=>{talF=e.target.value;renderSms()};
  b.querySelectorAll("[data-tfoto]").forEach(x=>x.onclick=()=>viewFile(x.dataset.tfoto,"Talep fotoğrafı"));
  b.querySelectorAll("[data-tsv]").forEach(x=>x.onclick=()=>{const t=S.talep.find(y=>y.id===x.dataset.tsv),eski=t.status+"|"+t.yanit;t.status=b.querySelector(`[data-tst="${t.id}"]`).value;t.yanit=b.querySelector(`[data-tyn="${t.id}"]`).value.trim();save();updBadges();renderSms();toast("Talep güncellendi");
    if(eski!==t.status+"|"+t.yanit)pushSessiz("Talebiniz güncellendi",t.kat+": "+({yeni:"Alındı",yapiliyor:"Yapılıyor",bitti:"Tamamlandı"}[t.status]||"")+(t.yanit?" · "+t.yanit:""),t.n,"talep")})}

/* ---------- Mesaj sekmesi: hatırlatma / duyuru / talep ---------- */
let msgTab="hat";
function renderSms(){const b=$("aBody");const open=S.talep.filter(x=>x.status==="yeni"&&!isOnayT(x)).length;
  const seg=`<div class="seg">${[["hat","Aidat hatırlatma"],["duy","Duyurular"],...(MODE==="online"?[["bil","Telefon bildirimi"]]:[]),["tal","Talepler"+(open?` (${open})`:"")]].map(([k,l])=>`<button class="sm ${msgTab===k?"primary":"ghost"}" data-mt="${k}">${l}</button>`).join("")}</div>`;
  if(msgTab==="hat")renderHat();else if(msgTab==="duy")renderDuy(b);else if(msgTab==="bil"&&MODE==="online")renderPush(b);else renderTalepAdmin(b);
  b.insertAdjacentHTML("afterbegin",seg);b.querySelectorAll("[data-mt]").forEach(x=>x.onclick=()=>{msgTab=x.dataset.mt;renderSms()})}

/* ---------- Sakin ödeme bildirimleri (yönetim) ---------- */
function bildirimHtml(){const P=S.bildirim.filter(x=>x.status==="bekliyor");if(!P.length)return"";
  return `<div class="edit" style="margin-bottom:16px"><h3>Sakin ödeme bildirimleri (${P.length} bekliyor)</h3><div class="list">${P.map(x=>`<div class="li" style="flex-wrap:wrap"><div style="flex:1;min-width:200px"><div class="t">Daire ${x.n} · ${tl(x.t)} · ${TUR_AD[x.tur]||"Aidat + ısınma"}</div><div class="hint">${esc(S.users[x.n].ad||"")} · ödeme ${dd(x.d)}${x.not?" · "+esc(x.not):""}</div>${bankOdemeVar(x)?`<div class="hint" style="color:#b94b08;font-weight:600">Bu tutar banka dökümünden zaten düşülmüş. Onaylarsanız tekrar düşülmez.</div>`:""}</div>
    <div class="row" style="gap:6px;flex-wrap:nowrap"><button class="ghost sm" data-bv="${x.id}">Dekont</button><button class="primary sm" data-bok="${x.id}">Onayla</button><button class="ghost sm" data-bno="${x.id}">Reddet</button></div></div>`).join("")}</div>
    <p class="hint" style="margin:6px 0 0">Onaylanan bildirim bakiyeden düşülür. Aynı havale sonra banka dökümünde gelirse otomatik olarak "zaten işlendi" diye atlanır.</p></div>`}
function bindBildirim(b){b.querySelectorAll("[data-bv]").forEach(x=>x.onclick=()=>{const r=S.bildirim.find(y=>y.id===x.dataset.bv);viewFile(r.fid,"Dekont · Daire "+r.n)});
  b.querySelectorAll("[data-bok]").forEach(x=>x.onclick=()=>{const r=S.bildirim.find(y=>y.id===x.dataset.bok);const bp=S.bankPending.find(y=>y.bildId===r.id&&y.status!=="yoksay");if(bp){payRow(r.n,bp,bp.batch);S.rows[r.n][S.rows[r.n].length-1].bildId=r.id;r.status="onay";r.bankFp=bp.fp;S.bankPending=S.bankPending.filter(y=>y!==bp);save();updBadges();renderBank();toast("Daire "+r.n+" ödemesi onaylandı");return}
    const br=bankOdemeVar(r);r.status="onay";
    if(br){br.bildId=r.id;r.bankFp="satir:"+(br.id||"");save();updBadges();renderBank();toast("Bu ödeme banka dökümünden zaten düşülmüştü, ikinci kez düşülmedi");return}
    S.rows[r.n].push({id:rnd(6),d:r.d,k:"Ödeme",tur:r.tur,a:(TUR_OD[r.tur]||"Aidat + ısınma")+" ödemesi · sakin bildirimi",t:0,o:r.t,bildId:r.id});save();updBadges();renderBank();toast("Daire "+r.n+" ödemesi onaylandı");
    pushSessiz("Ödemeniz onaylandı",tl(r.t)+" tutarındaki ödemeniz hesabınıza işlendi. Güncel borcunuz: {borc}",r.n,"odeme")});
  b.querySelectorAll("[data-bno]").forEach(x=>x.onclick=()=>{const r=S.bildirim.find(y=>y.id===x.dataset.bno);if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}r.status="red";r.cevap="Hesaba ulaşmadı, yönetimle görüşün";save();updBadges();renderBank()})}

/* ---------- Hızlı ödeme (yönetim, telefon) ---------- */
function quickPay(){modal("Hızlı ödeme kaydı",`<form id="fQp" class="form"><div class="grid2"><div><label for="qn">Daire no</label><input type="number" id="qn" min="1" max="63" inputmode="numeric" placeholder="ör. 23"></div>
  <div><label for="qt">Tutar</label><input type="text" id="qt" inputmode="decimal"></div><div><label for="qr">Tür</label><select id="qr">${turOpts("aidat")}</select></div>
  <div><label for="qd">Tarih</label><input type="date" id="qd" value="${today()}" style="width:100%;font:inherit;padding:9px 12px;border:1px solid #B9C3D0;border-radius:8px"></div></div>
  <div class="hint" id="qi">Daire numarasını yazın.</div><button class="primary" type="submit">Kaydet</button></form>`);
  const upd=()=>{const n=parseNo($("qn").value);if(!n){$("qi").textContent="Daire numarasını yazın.";return}const u=S.users[n],v=$("qr").value,bb=balanceBy(n,v),d=dueFor(n,thisMonth()),cap=x=>Math.max(0,Math.min(x,bb));
    const def=v==="aidatS"?cap(d.aidat||S.aidat):v==="isinma"?cap(d.isn):bb;
    $("qi").innerHTML=`<b>Daire ${n}</b> · ${esc(u.ad||"")} · ${v==="ek"?"ek aidat":"aidat + ısınma"} borcu <b>${tl(bb)}</b>${v==="aidatS"?` · bu ayın aidatı ${tl(d.aidat)}`:v==="isinma"?` · bu ayın ısınması ${tl(d.isn)}`:""}`;if(!$("qt").dataset.touched)$("qt").value=def>0?plainTL(def):""};
  $("qn").oninput=upd;$("qr").onchange=upd;$("qt").oninput=()=>$("qt").dataset.touched="1";$("qn").focus();
  $("fQp").onsubmit=e=>{e.preventDefault();const n=parseNo($("qn").value),t=parseMoney($("qt").value),tur=$("qr").value;if(!n||!(t>0))return toast("Daire ve tutarı kontrol edin");
    S.rows[n].push({id:rnd(6),d:$("qd").value||today(),k:"Ödeme",tur,a:(TUR_OD[tur]||"Aidat + ısınma")+" ödemesi",t:0,o:t});save();closeModal();renderAdmin();toast(`Daire ${n}: ${tl(t)} kaydedildi, kalan ${tl(balance(n))}`)}}
$("fab").onclick=quickPay;

/* ---------- Rozetler ---------- */
function updBadges(){const set=(t,c)=>{const tab=$("aTabs").querySelector(`[data-t="${t}"]`);let s=tab.querySelector(".badge");if(!c){if(s)s.remove();return}if(!s){s=document.createElement("span");s.className="badge";tab.appendChild(s)}s.textContent=c};
  set("banka",S.bildirim.filter(x=>x.status==="bekliyor").length+S.bankPending.filter(x=>x.status==="bekliyor").length+S.giderPending.filter(x=>x.status==="bekliyor").length);set("sms",S.talep.filter(x=>x.status==="yeni"&&!isOnayT(x)).length);
  const mb=$("aTabs").querySelector(".morebtn");if(mb){const c=MORE.reduce((a,t)=>{const x=$("aTabs").querySelector(`[data-t="${t}"] .badge`);return a+(x?+x.textContent||0:0)},0);let bd=mb.querySelector(".badge");if(!c){if(bd)bd.remove()}else{if(!bd){bd=document.createElement("span");bd.className="badge";mb.appendChild(bd)}bd.textContent=c}}mnavBadges();topUI()}

/* ---------- Telefona kurulum (PWA) ---------- */
let installEvt=null;const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const inClaude=!!(window.claude&&typeof window.claude.use==="function");
if(!inClaude){[["manifest","manifest.webmanifest"],["apple-touch-icon","icon-180.png"],["icon","icon-192.png"]].forEach(([r,h])=>{if(document.querySelector(`link[rel="${r}"]`))return;const l=document.createElement("link");l.rel=r;l.href=h;document.head.appendChild(l)});
  if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{})}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;if(who&&who!=="admin"&&oTab==="ozet")renderOwner()});
function installCard(){if(inClaude||standalone()||S.hideInstall)return"";const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<div class="card inst"><div><b>Telefona uygulama olarak ekleyin</b><div class="hint">${installEvt?"Tek dokunuşla ana ekranınıza ikon eklenir, uygulama gibi açılır.":ios?"Safari'de alttaki Paylaş düğmesine, sonra \"Ana Ekrana Ekle\"ye dokunun.":"Tarayıcı menüsünden (⋮) \"Ana ekrana ekle\" ya da \"Uygulamayı yükle\"yi seçin."}</div></div>
    <div class="row" style="gap:6px;flex-wrap:nowrap">${installEvt?'<button class="primary sm" data-inst="1">Yükle</button>':""}<button class="ghost sm" data-insthide="1">Kapat</button></div></div>`}

/* ---------- Raporlar ---------- */
let rp={t:"borc",min:0,sort:"tutar",only:true,n:1};
function avOzet(){let al=0,ve=0,nA=0,nV=0,eA=0;hedefler().forEach(n=>{const b=balance(n);if(typeof n==="string")eA+=Math.max(b,0);if(b>0.005){al+=b;nA++}else if(b<-0.005){ve-=b;nV++}});
  return `<div class="sum3" style="flex-basis:100%;margin-top:6px"><div><small>Alacak (${nA} ${eskiler().length?"hesap":"daire"})</small><b>${tl(al)}</b></div><div><small>Verecek · fazla ödeme (${nV})</small><b>${tl(ve)}</b></div><div><small>Net alacak</small><b>${tl(al-ve)}</b></div></div>${eA>0.005?`<p class="hint" style="flex-basis:100%;margin:0">Alacağın ${tl(eA)} kadarı daireden ayrılmış üyelere ait; listede (E) ile gösterilir.</p>`:""}`}
function haricHtml(){if(!S.haric.length)return"";return `<h3 style="margin-top:18px">Toplama dahil olmayanlar</h3><div class="list">${S.haric.map(h=>`<div class="li"><div><div class="t">${esc(h.ad)} · ${esc(h.a)}</div><div class="hint">${esc(h.not||"")}</div></div><div class="amt">${h.t==null?"—":tl(h.t)}</div></div>`).join("")}</div>`}
function rapData(){const t=rp.t;
  if(t==="borc"){let L=[];for(const n of hedefler()){const u=hedefKisi(n),a=balanceBy(n,"aidat"),e=balanceBy(n,"ek"),o=balanceBy(n,"eski"),tot=a+e+o;if(rp.only&&!(tot>=Math.max(rp.min,0.01)))continue;if(!rp.only&&tot<rp.min)continue;L.push({n,u,a,e,o,tot})}
    L.sort(rp.sort==="tutar"?(x,y)=>y.tot-x.tot:rp.sort==="artan"?(x,y)=>x.tot-y.tot:(x,y)=>daireNo(x.n)-daireNo(y.n));
    const head=["Daire","Sahip","Telefon","Kiracı","Aidat + ısınma","Demirbaş - ek aidat","Eski dönem","Toplam"];
    return{title:"Alacak / verecek listesi",head,num:[4,5,6,7],rows:L.map(x=>[hedefNo(x.n),x.u.ad,x.u.tel,x.u.kiraci,+x.a.toFixed(2),+x.e.toFixed(2),+x.o.toFixed(2),+x.tot.toFixed(2)]),
      foot:["Toplam",L.length+(L.some(x=>typeof x.n==="string")?" hesap":" daire"),"","",+L.reduce((s,x)=>s+x.a,0).toFixed(2),+L.reduce((s,x)=>s+x.e,0).toFixed(2),+L.reduce((s,x)=>s+x.o,0).toFixed(2),+L.reduce((s,x)=>s+x.tot,0).toFixed(2)]}}
  if(t==="uye"){const head=["Daire","Sahip","Telefon","E-posta","Kiracı","Kiracı telefon","Portal","Kullanıcı adı","Bakiye"];
    return{title:"Üye listesi",head,num:[8],rows:Array.from({length:N},(_,i)=>{const n=i+1,u=S.users[n];return[n,u.ad,u.tel,u.email,u.kiraci,u.ktel,{aktif:"Aktif",bekliyor:"Davet bekliyor",kilitli:"Kilitli"}[u.status],kadiOf(n),+balance(n).toFixed(2)]})}}
  if(t==="tahsilat"){const M={};for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.dv)return;const m=x.d.slice(0,7);const o=M[m]||(M[m]={a:0,i:0,e:0,d:0,p:0});
      if(x.k==="Aidat")o.a+=+x.t||0;else if(x.k==="Isınma"||x.k==="Sıcak su")o.i+=+x.t||0;else if(x.k===EK)o.e+=+x.t||0;else o.d+=+x.t||0;o.p+=+x.o||0});
    const head=["Ay","Aidat","Isınma","Demirbaş - ek aidat","Diğer","Toplam tahakkuk","Tahsilat","Tahsilat oranı %"];
    return{title:"Aylık tahakkuk ve tahsilat",head,num:[1,2,3,4,5,6,7],rows:Object.keys(M).sort().map(m=>{const o=M[m],tt=o.a+o.i+o.e+o.d;return[ayAd(m),+o.a.toFixed(2),+o.i.toFixed(2),+o.e.toFixed(2),+o.d.toFixed(2),+tt.toFixed(2),+o.p.toFixed(2),tt?Math.round(o.p/tt*100):0]}),bar:7}}
  if(t==="masraf"){const M=[...new Set(S.gider.map(g=>g.p))].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort();if(!rp.m||!M.includes(rp.m))rp.m=M[M.length-1]||thisMonth();
    const m=rp.m,cur=giderAy(m),prv=giderAy(prevM(m));
    const rows=Object.values(cur).sort((a,b)=>b.t-a.t).map(o=>{const q=prv[o.k],ch=q&&q.t?Math.round((o.t-q.t)/q.t*100):"";
      return[o.k,o.f.join(", "),o.mk>0?+o.mk.toFixed(2):"",o.mk>0?o.br:"",o.mk>0?+(o.t/o.mk).toFixed(2):"",q?+q.t.toFixed(2):"",ch,+o.t.toFixed(2)]});
    const tot=Object.values(cur).reduce((s,o)=>s+o.t,0),ptot=Object.values(prv).reduce((s,o)=>s+o.t,0);
    return{title:"Aylık masraf · "+ayAd(m),head:["Kalem","Firma","Tüketim","Birim","Birim fiyat","Önceki ay","Değişim %","Tutar"],num:[4,5,7],qty:[2],pct:6,rows,months:M,
      foot:["Toplam","","","","",+ptot.toFixed(2),ptot?Math.round((tot-ptot)/ptot*100):"",+tot.toFixed(2)],
      mob:r=>(r[2]!==""?`<b class="tukl">${qty(r[2])} ${esc(r[3])} = ${tl(r[7])}</b> · ${tl(r[4])}/${esc(r[3])}`:"")+(r[5]!==""?`${r[2]!==""?"<br>":""}Önceki ay: ${tl(r[5])}${r[6]!==""?" ("+pctHtml(r[6])+")":""}`:"")}}
  if(t==="grup")return rapGrup();
  if(t==="gider"){const K={};S.gider.forEach(g=>{K[g.k]=(K[g.k]||0)+(+g.t||0)});const tot=Object.values(K).reduce((a,b)=>a+b,0);
    return{title:"Gider dağılımı (kategori)",head:["Kategori","Toplam","Pay %"],num:[1,2],rows:Object.entries(K).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,+v.toFixed(2),tot?Math.round(v/tot*100):0]),foot:["Toplam",+tot.toFixed(2),100],bar:2}}
  if(t==="ekstre"){if(typeof rp.n==="string"&&!eskiBulId(rp.n))rp.n=1;const n=rp.n,u=S.users[n]||{};let run=0;const rows=[...hedefRows(n)].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0).map(x=>{run+=(+x.t||0)-(+x.o||0);return[dd(x.d),x.k,x.a,+(+x.t||0).toFixed(2),+(+x.o||0).toFixed(2),+run.toFixed(2)]});
    return{title:"Hesap ekstresi · "+hedefAd(n)+(typeof n==="string"?"":" · "+(u.ad||"")),head:["Tarih","Kalem","Açıklama","Borç","Ödeme","Bakiye"],num:[3,4,5],rows}}
}
const pctHtml=v=>v===""||v==null?"":`<span style="color:var(${v>15?"--bad":v<-5?"--ok":"--muted"});font-weight:600">${v>0?"+":""}${v}%</span>`;
const isR=(d,i)=>d.num.includes(i)||(d.qty||[]).includes(i)||d.pct===i;
const fmtCell=(v,isNum,col,d)=>v===""||v==null?"":d.pct===col?pctHtml(v):(d.qty||[]).includes(col)?qty(v):isNum?(d.bar===col?`<span class="bar"><i style="width:${Math.min(100,v)}%"></i></span> ${v}%`:tl(v)):esc(v);
const prevM=m=>{let[y,a]=String(m).split("-").map(Number);a--;if(!a){a=12;y--}return y+"-"+pad(a)};
function giderAy(m){const G={},bk=k=>G[k]||(G[k]={k,f:[],t:0,mk:0,br:""});S.gider.filter(g=>g.p===m).forEach(g=>{const o=bk(g.k);o.t+=+g.t||0;if(g.f&&!o.f.includes(g.f))o.f.push(g.f);if(g.mk>0){o.mk+=+g.mk;o.br=g.br||o.br}if(+g.hm){const b=bk("Banka masrafı");b.t+=+g.hm;if(!b.f.includes("Havale masrafı"))b.f.push("Havale masrafı")}});return G}
function masrafTrend(m){const M=[],first=S.gider.map(g=>g.p).sort()[0]||m;let x=m;for(let i=0;i<6&&x>=first;i++){M.unshift(x);x=prevM(x)}const K=[...new Set(S.gider.filter(g=>g.mk>0).map(g=>g.k))];
  if(!K.length)return"";const G=M.map(giderAy);
  return`<h3 style="margin-top:22px">Tüketim kalemleri · son 6 ay</h3><p class="hint" style="margin:2px 0 0">Her ayın tüketimi ve tutarı. Birim fiyat artışı ile tüketim artışını buradan ayırt edebilirsiniz.</p>
  <div class="tbl"><table><thead><tr><th>Ay</th>${K.map(k=>`<th class="n">${esc(k)}</th>`).join("")}<th class="n">Toplam gider</th></tr></thead><tbody>${M.map((mm,i)=>{const g=G[i],tot=Object.values(g).reduce((s,o)=>s+o.t,0);
    return`<tr${mm===m?' class="on"':""}><td>${ayAd(mm)}</td>${K.map(k=>{const o=g[k];return`<td class="n">${o&&o.mk>0?`${qty(o.mk)} ${esc(o.br)}<br><b>${tl(o.t)}</b><br><span class="hint">${tl(o.t/o.mk)}/${esc(o.br)}</span>`:o?tl(o.t):'<span class="hint">—</span>'}</td>`}).join("")}<td class="n"><b>${tot?tl(tot):"—"}</b></td></tr>`}).join("")}</tbody></table></div>`}
function renderRapor(){const b=$("aBody"),d=rapData();
  b.innerHTML=`${bulkDlHtml()}<div class="row" style="gap:6px">${[["borc","Alacak / verecek"],["uye","Üye listesi"],["tahsilat","Aylık tahsilat"],["masraf","Aylık masraf"],["grup","Gider grupları (aylık)"],["gider","Gider dağılımı"],["ekstre","Daire ekstresi"]].map(([k,l])=>`<button class="sm ${rp.t===k?"primary":"ghost"}" data-rp="${k}">${l}</button>`).join("")}</div>
    <div class="row" style="margin-top:12px;align-items:flex-end">
    ${rp.t==="borc"?`<div><label for="rmin">En az tutar (TL)</label><input type="text" id="rmin" inputmode="decimal" value="${rp.min.toLocaleString("tr-TR")}" style="width:140px"></div>
      <div><label for="rsort">Sıralama</label><select id="rsort"><option value="tutar">Tutara göre (çoktan aza)</option><option value="artan">Tutara göre (azdan çoğa)</option><option value="daire">Daire no</option></select></div>
      <label class="row" style="font-weight:400;margin:0 0 10px"><input type="checkbox" id="ronly"${rp.only?" checked":""}> Sadece borçlular</label>`:""}${rp.t==="borc"?avOzet():""}
    ${rp.t==="masraf"?`<div><label for="rm">Ay</label><select id="rm">${[...d.months].reverse().map(m=>`<option value="${m}"${m===rp.m?" selected":""}>${ayAd(m)}</option>`).join("")}</select></div>`:""}
    ${rp.t==="ekstre"?`<div><label for="rn">Daire</label><select id="rn">${Array.from({length:N},(_,i)=>`<option value="${i+1}"${rp.n===i+1?" selected":""}>Daire ${i+1} · ${esc(S.users[i+1].ad)}</option>`).join("")}${eskiler().length?`<optgroup label="Eski üyeler">${eskiler().sort((a,b)=>a.n-b.n).map(e=>`<option value="e:${e.id}"${rp.n==="e:"+e.id?" selected":""}>${esc(hedefAd("e:"+e.id))}</option>`).join("")}</optgroup>`:""}</select></div>`:""}
    </div>
    <div class="row" style="justify-content:space-between;margin-top:14px"><h3>${esc(d.title)} <span class="hint">· ${d.rows.length} satır</span></h3>
      <div class="row"><button class="ghost sm dl" id="rx">Excel indir</button><button class="ghost sm" id="rc">Kopyala (Excel'e yapıştır)</button>${rp.t==="borc"&&d.rows.length?`<button class="ghost sm" data-act="smsgo" data-who="borclu" data-min="${rp.min}">Bu listeye SMS</button>`:""}</div></div>
    <div class="tbl only-d"><table><thead><tr>${d.head.map((h,i)=>`<th class="${isR(d,i)?"n":""}">${esc(h)}</th>`).join("")}</tr></thead><tbody>
    ${d.rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${isR(d,i)?"n":""}">${i===0&&typeof v==="number"?`<b>${pad(v)}</b>`:fmtCell(v,d.num.includes(i),i,d)}</td>`).join("")}</tr>`).join("")||`<tr><td colspan="${d.head.length}" class="hint">Kayıt yok.</td></tr>`}
    ${d.foot?`<tr>${d.foot.map((v,i)=>`<td class="${isR(d,i)?"n":""}"><b>${fmtCell(v,d.num.includes(i)&&typeof v==="number",i,d)}</b></td>`).join("")}</tr>`:""}</tbody></table></div>
    <div class="dlist only-m">${[...d.rows,...(d.foot?[d.foot]:[])].map((r,ri)=>{const L=r.length-1,isF=d.foot&&ri===d.rows.length;const mid=d.mob&&!isF?d.mob(r):r.slice(2,L).map((v,i)=>v===""||v==null?"":esc(d.head[i+2])+": "+fmtCell(v,d.num.includes(i+2),i+2,d)).filter(Boolean).join(" · ");
      return`<div class="drow"><div class="dinfo"><b>${typeof r[0]==="number"?pad(r[0]):esc(r[0])}</b> ${esc(r[1]!=null&&!d.num.includes(1)?r[1]:"")}<div class="hint">${d.num.includes(1)?esc(d.head[1])+": "+tl(r[1])+(mid?" · ":""):""}${mid}</div></div><div class="damt"><b>${fmtCell(r[L],d.num.includes(L),L,d)}</b></div></div>`}).join("")}</div>${rp.t==="masraf"?masrafTrend(rp.m):""}${rp.t==="borc"?haricHtml():""}`;
  bindBulkDl();
  b.querySelectorAll("[data-rp]").forEach(x=>x.onclick=()=>{rp.t=x.dataset.rp;renderRapor()});
  if($("rmin"))$("rmin").onchange=e=>{const v=parseMoney(e.target.value);rp.min=isNaN(v)?0:v;renderRapor()};
  if($("rsort")){$("rsort").value=rp.sort;$("rsort").onchange=e=>{rp.sort=e.target.value;renderRapor()}}
  if($("ronly"))$("ronly").onchange=e=>{rp.only=e.target.checked;renderRapor()};
  if($("rn"))$("rn").onchange=e=>{rp.n=hedefVal(e.target.value);renderRapor()};
  if($("rm"))$("rm").onchange=e=>{rp.m=e.target.value;renderRapor()};
  const aoa=[d.head,...d.rows,...(d.foot?[d.foot]:[])];if(rp.t==="borc"&&S.haric.length)aoa.push([],["Toplama dahil olmayanlar"],...S.haric.map(h=>[h.ad,h.a,"","","","","",h.t==null?"":h.t,h.not||""]));
  $("rx").onclick=()=>xlsxSave(`asiyan-${rp.t}-${today()}.xlsx`,aoa,d.title);$("rc").onclick=()=>copyAoa(aoa)}

/* ---------- Harcamalar: sakin ve yönetim listesi, elle gider, düzenleme ---------- */
let hf={m:"",g:"",k:"",q:""},hSeg="liste",gEdit=null,gForm=false;
function gMonths(){return[...new Set(S.gider.map(g=>g.p))].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse()}
const gDate=g=>g.d||g.p+"-01";
function gFiltered(admin){const q=trLow(hf.q.trim());if(admin&&hf.g&&!grupBul(hf.g))hf.g="";return S.gider.filter(g=>(!hf.m||g.p===hf.m)&&(!admin||!hf.g||(kalemGrup(g.k)||{}).id===hf.g)&&(!hf.k||g.k===hf.k)&&(!q||(admin?[g.k,g.f,g.a]:[g.k,g.a]).some(v=>trLow(v).includes(q)))).sort((a,b)=>gDate(a)<gDate(b)?1:gDate(a)>gDate(b)?-1:0)}
function harcamaFilters(admin){const M=gMonths();if(hf.m&&!M.includes(hf.m))hf.m="";const K=[...new Set(S.gider.map(g=>g.k))].filter(k=>!admin||!hf.g||(kalemGrup(k)||{}).id===hf.g).sort((a,b)=>a.localeCompare(b,"tr"));
  return`<div class="filters"><div><label for="hfm">Ay</label><select id="hfm"><option value="">Tüm aylar</option>${M.map(m=>`<option value="${m}"${m===hf.m?" selected":""}>${ayAd(m)}</option>`).join("")}</select></div>
    ${admin?`<div><label for="hfg">Gider grubu</label><select id="hfg"><option value="">Tüm gruplar</option>${grupSirali().map(g=>`<option value="${esc(g.id)}"${g.id===hf.g?" selected":""}>${esc(g.ad)}</option>`).join("")}</select></div>`:""}
    <div><label for="hfk">Kalem</label><select id="hfk"><option value="">Tüm kalemler</option>${K.map(k=>`<option${k===hf.k?" selected":""}>${esc(k)}</option>`).join("")}</select></div>
    <div><label for="hfq">Ara</label><input type="search" id="hfq" value="${esc(hf.q)}" placeholder="${admin?"Alıcı, açıklama":"Açıklama, kalem"}"></div></div>`}
function harcamaSummary(L,admin){const tot=L.reduce((a,g)=>a+gTot(g),0),bm=L.reduce((a,g)=>a+(+g.hm||0)+(g.k==="Banka masrafı"?+g.t||0:0),0);
  const K={};L.forEach(g=>K[g.k]=(K[g.k]||0)+gTot(g));const top=Object.entries(K).sort((a,b)=>b[1]-a[1]),mx=top.length?top[0][1]:1;
  return`<div class="sum3" style="margin-top:12px"><div><small>Toplam harcama</small><b>${tlK(tot)}</b></div><div><small>Banka masrafı</small><b>${tlK(bm)}</b></div><div><small>Kayıt</small><b>${L.length}</b></div></div>
  ${admin?L.length?grupOzet(L):"":top.length>1?`<details${MQ.matches?"":" open"} style="margin:6px 0 4px"><summary>Kalemlere göre dağılım</summary><div style="margin-top:6px">${top.map(([k,v])=>`<div class="kbar"><div>${esc(k)}</div><div><i style="width:${Math.max(2,v/mx*100)}%"></i></div><span>${tl(v)} · %${tot?Math.round(v/tot*100):0}</span></div>`).join("")}</div></details>`:""}`}
function hxItem(g,admin){const d=gDate(g),[,mo,day]=d.split("-");
  return`<div class="hx"><div class="hd"><b>${day}</b>${(AYLAR[+mo-1]||"").slice(0,3)}</div><div class="hm"><div class="tags"><span class="pill tag">${esc(g.k)}</span>${admin?`<span class="pill src">${g.src==="banka"?"Banka":"Elle"}</span>`:""}${admin&&g.h&&g.h!=="banka"?`<span class="pill blue">${esc(hAd(g.h))}</span>`:""}${g.p!==d.slice(0,7)?`<span class="pill src">Dönem: ${esc(ayAd(g.p))}</span>`:""}</div>
    ${admin?`<div class="t">${esc(g.f||g.k)}</div>${g.a?`<div class="hint">${esc(g.a)}</div>`:""}${g.not?`<div class="hint">Yönetim notu: ${esc(g.not)}</div>`:""}${isSuper()&&ozelGider(g.id)?`<div class="hint" style="color:#7a3df0">🔒 ${esc(ozelGider(g.id))}</div>`:""}`:`<div class="t">${esc(g.a||g.k)}</div>`}${+g.hm?`<div class="hint">${tl(g.t)} + ${tl(g.hm)} havale masrafı</div>`:""}${tukLine(g)?`<div class="tukl">${tukLine(g)}</div>`:""}${admin&&g.kim?`<div class="hint">Banka: ${esc(g.ka||g.kim)}</div>`:""}
    ${admin&&g.fid?`<button class="linkbtn" style="font-size:13px" data-gfile="${g.id}">Faturayı gör</button>`:""}
    ${admin?`<div class="row" style="gap:6px;margin-top:6px"><button class="ghost sm" data-gedit="${g.id}">${gEdit===g.id?"Kapat":"Düzenle"}</button><button class="ghost sm" data-gdel="${g.id}">Gideri sil</button></div>`:""}</div>
    <div class="ha">${tl(gTot(g))}</div></div>
    ${admin&&gEdit===g.id?`<form class="edit" data-gsave="${g.id}" style="margin:8px 0 12px">${gFields("ge_",g)}<div class="row"><button class="primary sm" type="submit">Kaydet</button><button class="ghost sm" type="button" data-gedit="${g.id}">Vazgeç</button></div></form>`:""}`}
function gFields(px,g={}){const k=g.k||"Doğalgaz";return`<div class="grid2">
  <div><label for="${px}k">Kalem</label><select id="${px}k">${kalemOpts(k)}</select></div>
  <div><label for="${px}f">Alıcı / firma (yalnız yönetim görür)</label><input type="text" id="${px}f" value="${esc(g.f||"")}" placeholder="ör. Başkent Doğalgaz"></div>
  <div><label for="${px}t">Tutar (TL)</label><input type="text" id="${px}t" inputmode="decimal" value="${g.t!=null?fmtIn(g.t):""}" placeholder="ör. 118.000,00"></div>
  <div><label for="${px}h">Ödeme yeri</label><select id="${px}h">${hesapOpts(g.h||"banka")}</select></div>
  <div><label for="${px}hm">Havale masrafı (TL)</label><input type="text" id="${px}hm" inputmode="decimal" value="${+g.hm?fmtIn(g.hm):""}" placeholder="komisyon + BSMV"></div>
  <div><label for="${px}p">Dönem (YYYY-AA)</label><input type="text" id="${px}p" value="${esc(g.p||thisMonth())}"></div>
  <div><label for="${px}d">Ödeme tarihi</label><input type="text" id="${px}d" value="${esc(dd(g.d||today()))}"></div>
  <div><label for="${px}mk">Tüketim (isteğe bağlı)</label><div class="row" style="gap:6px;flex-wrap:nowrap"><input type="text" id="${px}mk" inputmode="decimal" value="${g.mk>0?fmtIn(g.mk):""}" placeholder="ör. 34.910"><select id="${px}br" style="width:86px;flex:none">${["kWh","m³","sm³","adet","saat","—"].map(x=>`<option${x===(g.br||BIRIM[k]||"kWh")?" selected":""}>${x}</option>`).join("")}</select></div></div>
  <div><label for="${px}a">Açıklama (sakinler görür)</label><input type="text" id="${px}a" value="${esc(g.a||"")}" placeholder="ör. Kasım faturası, ortak sayaç"></div>
  <div><label for="${px}not">Yönetim notu (sakinler görmez)</label><input type="text" id="${px}not" value="${esc(g.not||"")}" placeholder="ör. kime, neden ödendi"></div>
  <div class="full"><label>Fatura / dekont (isteğe bağlı)</label>${fileIn(px+"x",".pdf,image/*")}${g.fid?`<label style="display:flex;gap:6px;align-items:center;font-weight:500;margin-top:6px"><input type="checkbox" id="${px}xdel"> Yüklü belgeyi kaldır (${esc(g.file||"belge")}) · gider kaydı silinmez</label>`:""}</div>${isSuper()&&g.id?`<div class="full"><label for="${px}ozel">🔒 Özel not (yalnız furkan görür)</label><input type="text" id="${px}ozel" value="${esc(ozelGider(g.id))}" placeholder="Yönetim bu notu görmez"></div>`:""}</div>`}
function gRead(px){const v=id=>$(px+id).value.trim(),t=parseMoney(v("t")),hm=v("hm")?parseMoney(v("hm")):0,mk=v("mk")?parseMoney(v("mk")):0,p=v("p");
  if(!(t>0))return toast("Tutarı kontrol edin"),null;if(!/^\d{4}-\d{2}$/.test(p))return toast("Dönemi YYYY-AA biçiminde yazın"),null;if(isNaN(hm)||hm<0)return toast("Havale masrafını kontrol edin"),null;
  const br=$(px+"br").value;return{k:$(px+"k").value,f:v("f"),t:r2(t),hm:r2(hm),p,d:anyDate(v("d")),mk:mk>0?mk:null,br:mk>0&&br!=="—"?br:"",a:v("a"),not:v("not"),h:hSec(px+"h"),...($(px+"xdel")&&$(px+"xdel").checked?{fid:null,file:""}:{})}}
function bindGKalem(px){const k=$(px+"k");if(k)k.onchange=()=>{const b=BIRIM[k.value];if(b)$(px+"br").value=b}}
function bindHarcama(root,rerender){
  const m=$("hfm"),k=$("hfk"),q=$("hfq");if(m)m.onchange=()=>{hf.m=m.value;rerender()};if($("hfg"))$("hfg").onchange=e=>{hf.g=e.target.value;hf.k="";rerender()};if(k)k.onchange=()=>{hf.k=k.value;rerender()};
  if(q)q.oninput=()=>{hf.q=q.value;const pos=q.selectionStart;rerender();const q2=$("hfq");if(q2){q2.focus();q2.setSelectionRange(pos,pos)}};
  root.querySelectorAll("[data-gfile]").forEach(b=>b.onclick=()=>{const g=S.gider.find(x=>x.id===b.dataset.gfile);if(g)viewFile(g.fid,(g.f||g.k)+" · fatura")})}
function renderGider(){const b=$("aBody"),L=gFiltered(true),pend=S.giderPending.filter(x=>x.status==="bekliyor").length;
  b.innerHTML=`<div class="row" style="justify-content:space-between"><h3>Harcamalar</h3><div class="row" style="gap:6px"><button class="ghost sm" type="button" data-gotab="tanim">Gider tanımları</button><button class="primary sm" id="gNew">${gForm?"Formu kapat":"+ Gider ekle"}</button></div></div>
    ${pend?`<div class="msg info" style="margin-top:10px">Banka dökümünden gelen <b>${pend}</b> giden ödeme sınıflandırma bekliyor. <button class="linkbtn" data-gotab="banka">Banka hareketlerine git</button></div>`:""}
    ${gForm?`<form id="fG" class="edit" style="margin-top:12px"><h3>Elle gider ekle</h3><p class="hint" style="margin:0">Nakit ödemeler ya da bankada görünmeyen giderler için. Bankadan ödenen bir gideri burada girdiyseniz, döküm yüklenince aynı tutarlı ödeme bununla eşleşir ve ikinci kez sayılmaz.</p>${gFields("gn_")}<div class="row"><button class="primary" type="submit">Gideri ekle</button></div></form>`:""}
    <div style="margin-top:14px">${harcamaFilters(true)}</div>${harcamaSummary(L,true)}
    <div>${L.map(g=>hxItem(g,true)).join("")||'<p class="hint">Bu filtreye uyan gider yok.</p>'}</div>`;
  bindHarcama(b,renderGider);bindGKalem("gn_");bindGKalem("ge_");
  $("gNew").onclick=()=>{gForm=!gForm;renderGider();if(gForm)$("gn_t").focus()};
  if($("fG"))$("fG").onsubmit=async e=>{e.preventDefault();const g=gRead("gn_");if(!g)return;const f=$("gn_x").files[0],fid=await storeFile(f,"fatura");
    Object.assign(g,{id:rnd(6),src:"elle",fid:fid||null,file:f?f.name:""});S.gider.push(g);
    save();gForm=false;renderGider();toast("Gider eklendi")};
  b.querySelectorAll("[data-gedit]").forEach(x=>x.onclick=()=>{gEdit=gEdit===x.dataset.gedit?null:x.dataset.gedit;renderGider()});
  b.querySelectorAll("[data-gdel]").forEach(x=>x.onclick=()=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}const g=S.gider.find(y=>y.id===x.dataset.gdel);
    if(g&&g.fp)S.bankSeen[g.fp]=S.bankSeen[g.fp]||"silindi";copAt("gider",g);S.gider=S.gider.filter(y=>y.id!==x.dataset.gdel);save();renderGider();toast("Gider silindi · Silinenler'den geri alınabilir")});
  b.querySelectorAll("[data-gsave]").forEach(fm=>fm.onsubmit=async e=>{e.preventDefault();const g=S.gider.find(y=>y.id===fm.dataset.gsave),v=gRead("ge_");if(!g||!v)return;
    const f=$("ge_x").files[0];if(f){const fid=await storeFile(f,"fatura");if(fid){v.fid=fid;v.file=f.name}}Object.assign(g,v);save();gEdit=null;renderGider();toast("Gider güncellendi")})}
function harcamaOwner(){const L=gFiltered(false);return`<div class="seg">${[["liste","Harcamalar"],["ozet","Aylık gelir-gider"],["borc","Site borçları"]].map(([k,l])=>`<button class="sm ${hSeg===k?"primary":"ghost"}" data-hseg="${k}">${l}</button>`).join("")}</div>`+
  (hSeg==="borc"?borcOzet()+borcTablo(false)+sabitHtml(false):hSeg==="liste"?`<p class="hint" style="margin:0 0 10px">Sitenin tüm harcamaları kalem ve açıklamasıyla: faturalar, maaşlar, onarımlar ve banka masrafları. Kayıtları yönetim girer.</p>${harcamaFilters(false)}${harcamaSummary(L)}<div>${L.map(g=>hxItem(g,false)).join("")||'<p class="hint">Bu filtreye uyan harcama yok.</p>'}</div>`:giderView())}

/* ---------- Toplu Excel raporları (aylık / yıllık, bizim liste düzeni) ---------- */
let EJP=null;
function loadEJ(){if(window.ExcelJS)return Promise.resolve(window.ExcelJS);if(EJP)return EJP;
  EJP=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="lib/exceljs-4.4.0.min.js";
    sc.onload=()=>window.ExcelJS?res(window.ExcelJS):rej(new Error("Excel kütüphanesi yüklenemedi"));sc.onerror=()=>{EJP=null;sc.remove();rej(new Error("Excel kütüphanesi yüklenemedi, internet bağlantısını kontrol edin"))};document.head.appendChild(sc)});return EJP}
const XC={hd:"FF1F4E78",zb:"FFF2F2F2",inp:"FFFFF2CC",sm:"FFDDEBF7",ok:"FFC6EFCE",part:"FFFCE4D6",bad:"FF9C0006",ln:"FF999999",grey:"FF555555"};
const xFill=a=>({type:"pattern",pattern:"solid",fgColor:{argb:a}});
const xLine=(st="thin")=>({style:st,color:{argb:st==="medium"?XC.hd:XC.ln}});
const xB={top:xLine(),left:xLine(),bottom:xLine(),right:xLine()};
const xDate=s=>{const m=String(s||"").match(/^(\d{4})-(\d{2})-(\d{2})/);return m?new Date(Date.UTC(+m[1],+m[2]-1,+m[3])):null};
const r2=v=>Math.round((+v||0)*100)/100+0;
const GKAT={"SGK / vergi":"SGK","Güvenlik":"Güvenlik","Yönetim giderleri":"Diğer Gider","Nakit harcama":"Diğer Gider","Banka masrafı":"Diğer Gider","Doğalgaz":"Fatura - Doğalgaz","Elektrik (ortak)":"Fatura - Elektrik","Su (ortak)":"Fatura - Su","Personel":"Personel / Kapıcı","Asansör bakım":"Bakım - Onarım","Bahçe bakım":"Bakım - Onarım","Onarım":"Bakım - Onarım","Temizlik":"Temizlik","Demirbaş":"Demirbaş Alımı","Bina malzemesi":"Masraf Bina","Aidat iadesi":"Aidat + Isınma","Sigorta":"Diğer Gider","Diğer":"Diğer Gider"};
const KAT_SIRA=["Aidat + Isınma","Demirbaş Ek Aidat","Diğer Gelir","Fatura - Su","Fatura - Elektrik","Fatura - Doğalgaz","Personel / Kapıcı","SGK","Güvenlik","Bakım - Onarım","Masraf Bina","Temizlik","Demirbaş Alımı","Diğer Gider"];
function xHead(c){c.fill=xFill(XC.hd);c.font={bold:true,color:{argb:"FFFFFFFF"}};c.alignment={horizontal:"center",vertical:"middle",wrapText:true};c.border=xB}
function xVal(c,v,t){if(v===""||v==null){c.value=null;return}
  if(t==="date"){const d=xDate(v);c.value=d||v;if(d)c.numFmt="dd.mm.yyyy";c.alignment={horizontal:"center"};return}
  if(typeof v==="number"){if(t==="pct"){c.value=v/100;c.numFmt="+0%;-0%;0%";return}
    if(t==="qty"){c.value=v;c.numFmt=Number.isInteger(v)?"#,##0":"#,##0.00";return}
    if(t==="tl"){c.value=r2(v);c.numFmt="#,##0.00";return}}
  c.value=v}
function xTitle(ws,title,sub){const a=ws.getCell(1,1);a.value=title;a.font={bold:true,size:14};if(sub){const b=ws.getCell(2,1);b.value=sub;b.font={color:{argb:XC.grey}}}}
/* Tek tablo: başlık satırı, zebra satırlar, toplam satırı. style(ri,ci,cell,row) ile hücre bazlı renk */
function xBlock(ws,r0,cols,rows,o={}){let ln=1;cols.forEach((c,i)=>{const cell=ws.getCell(r0,i+1);cell.value=c.h;xHead(cell);const w=ws.getColumn(i+1).width||c.w||12;ln=Math.max(ln,Math.ceil(String(c.h).length/Math.max(4,w-1.5)))});ws.getRow(r0).height=Math.max(30,ln*15+4);
  rows.forEach((r,ri)=>{r.forEach((v,ci)=>{const c=ws.getCell(r0+1+ri,ci+1);xVal(c,v,cols[ci].t);c.border=xB;if(ri%2)c.fill=xFill(XC.zb);if(o.style)o.style(ri,ci,c,r)})});
  let end=r0+rows.length;if(o.foot){end++;o.foot.forEach((v,ci)=>{const c=ws.getCell(end,ci+1);xVal(c,v,cols[ci].t);c.font={bold:true};c.fill=xFill(XC.sm);c.border=xB})}
  return end}
function xSheet(wb,name,title,sub,cols,rows,o={}){const ws=wb.addWorksheet(name.slice(0,31),{views:[{state:"frozen",ySplit:4,xSplit:o.xSplit||0}]});
  xTitle(ws,title,sub);cols.forEach((c,i)=>ws.getColumn(i+1).width=c.w||12);const end=xBlock(ws,4,cols,rows,o);
  if(o.notes)o.notes.forEach((t,i)=>{const c=ws.getCell(end+2+i,1);c.value=t;c.font={color:{argb:XC.grey},italic:true}});return ws}
/* Ödemeleri en eski borçtan başlayarak düşer: her ayın ödenen, kalan ve son ödeme tarihi */
function ledgerOf(n,stream){const R=hedefRows(n).filter(x=>rowTur(x)===stream),B={},pays=[];
  const bk=k=>B[k]||(B[k]={aidat:0,isn:0,t:0,paid:0,lastD:""});
  R.forEach(x=>{const t=+x.t||0,o=+x.o||0;if(t>0){const key=x.k==="Bakiye düzeltme"?"0000-00":x.d.slice(0,7),b=bk(key);if(x.k==="Aidat"||x.k===EK)b.aidat+=t;else b.isn+=t;b.t+=t}
    if(o>0)pays.push({d:x.d,o})});
  pays.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);const keys=Object.keys(B).sort();let ki=0,credit=0;
  for(const p of pays){let left=p.o;while(left>0.004&&ki<keys.length){const b=B[keys[ki]],need=b.t-b.paid;if(need<=0.004){ki++;continue}const use=Math.min(need,left);b.paid+=use;left-=use;b.lastD=p.d;if(b.t-b.paid<=0.004)ki++}if(left>0.004)credit+=left}
  keys.forEach(k=>{const b=B[k];b.t=r2(b.t);b.paid=r2(b.paid);b.kalan=r2(b.t-b.paid)});
  const before=m=>r2(keys.filter(k=>k<m).reduce((s,k)=>s+B[k].kalan,0));
  return{B,credit:r2(credit),before,get:m=>B[m]||{aidat:0,isn:0,t:0,paid:0,lastD:"",kalan:0}}}
function payStyle(totCol,paidCol,kalCols){return(ri,ci,c,r)=>{if(ci===paidCol&&r[paidCol]!==""&&r[paidCol]!=null){c.fill=xFill(r[paidCol]>=r[totCol]-0.004?XC.ok:XC.part)}
  if(kalCols.includes(ci)&&typeof r[ci]==="number"&&r[ci]>0.5)c.font={color:{argb:XC.bad},bold:true}}}
function kasaEntries(){if(MODE==="online"&&SES&&SES.rol!=="admin")return (S.kasaE||[]).map(e=>Object.assign({},e));const E=[],pay={};
  for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.iade&&+x.t>0)E.push({d:x.d,tur:"Gider",cat:"Aidat + Isınma",k:"Aidat iadesi",kim:"Daire "+n,ne:"Aidat iadesi",sek:"Havale/EFT",g:0,c:+x.t,hm:0});if(x.k!=="Ödeme"||!(+x.o>0)||x.nk)return;const rt=rowTur(x),cat=rt==="ek"?"Demirbaş Ek Aidat":rt==="eski"?"Diğer Gelir":"Aidat + Isınma",key=x.d+"|"+cat,o=pay[key]||(pay[key]={d:x.d,cat,t:0,n:new Set()});o.t+=+x.o;o.n.add(n)});
  Object.values(pay).forEach(o=>E.push({d:o.d,tur:"Gelir",cat:o.cat,kim:"Akbank",ne:(o.cat==="Aidat + Isınma"?"Aidat + ısınma tahsilatı":o.cat==="Diğer Gelir"?"Eski dönem aidat borcu tahsilatı":"Demirbaş ek aidat tahsilatı")+" ("+o.n.size+" daire)",sek:"Havale/EFT",g:r2(o.t),c:0,hm:0}));
  S.gider.forEach(g=>E.push({d:g.d||g.p+"-01",tur:"Gider",cat:katOf(g.k),k:g.k,kim:g.f||"",ne:g.k+(g.a?" · "+g.a:"")+(g.not?" · Yönetim notu: "+g.not:"")+(g.mk>0?` (${qty(g.mk)} ${g.br||""})`:""),sek:g.sek||"Havale/EFT",g:0,c:+g.t||0,hm:+g.hm||0}));
  if(Array.isArray(S.hesap))S.hesap.forEach(h=>{if(h.id!=="banka"&&+h.ac)E.push({d:h.acT||today(),tur:+h.ac>0?"Gelir":"Gider",cat:"Kasa devri",k:"Kasa devri",kim:h.ad,ne:h.ad+" açılış bakiyesi",sek:"Nakit",g:Math.max(+h.ac,0),c:Math.max(-h.ac,0),hm:0})});
  return E.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.tur===b.tur?0:a.tur==="Gelir"?-1:1)}
function sheetAlacak(wb,rd){const rows=[];for(const n of hedefler()){const u=hedefKisi(n),a=balanceBy(n,"aidat"),e=balanceBy(n,"ek"),o=balanceBy(n,"eski");rows.push([hedefNo(n),u.ad||"",u.kiraci||"",u.tel||"",a,e,o,r2(a+e+o)])}
  const sum=i=>r2(rows.reduce((s,r)=>s+r[i],0)),al=r2(rows.reduce((s,r)=>s+Math.max(r[7],0),0)),ve=r2(rows.reduce((s,r)=>s+Math.max(-r[7],0),0));
  xSheet(wb,"Alacak Verecek","AŞİYAN EVLERİ – ALACAK / VERECEK LİSTESİ",rd+" · Artı tutar daireden alacak, eksi tutar daireye verecek (fazla ödeme)",
    [{h:"Daire No",w:7},{h:"Sahip",w:26},{h:"Kiracı",w:20},{h:"Telefon",w:15},{h:"Aidat + Isınma",w:14,t:"tl"},{h:EK,w:14,t:"tl"},{h:"Eski Dönem",w:13,t:"tl"},{h:"Toplam",w:14,t:"tl"}],rows,
    {xSplit:2,foot:["","TOPLAM","","",sum(4),sum(5),sum(6),sum(7)],style:(ri,ci,c,r)=>{if(ci===7&&typeof r[7]==="number"){if(r[7]>0.5)c.font={color:{argb:XC.bad},bold:true};else if(r[7]<-0.005)c.font={color:{argb:"FF0A8F3C"},bold:true}}},
     notes:["Toplam alacak: "+tl(al).replace(" ₺"," TL")+" · Toplam verecek (fazla ödeme): "+tl(ve).replace(" ₺"," TL"),...(S.haric||[]).map(h=>"Toplama dahil değil: "+h.ad+" · "+h.a+(h.t!=null?" · "+tl(h.t).replace(" ₺"," TL"):"")+(h.not?" ("+h.not+")":""))]})}
function sheetGelirGider(wb,from,to,label){const ws=wb.addWorksheet("Gelir Gider",{views:[{state:"frozen",ySplit:4}]});const E=kasaEntries();
  const dev=r2((+S.kasa0||0)+E.filter(e=>e.d<from).reduce((s,e)=>s+e.g-e.c-e.hm,0)),L=E.filter(e=>e.d>=from&&e.d<=to);
  xTitle(ws,"AŞİYAN EVLERİ – YÖNETİM GELİR GİDER DEFTERİ · "+label);
  const a2=ws.getCell("A2");a2.value=`Devreden bakiye (${dd(from)}):`;a2.font={bold:true};ws.mergeCells("A2:C2");
  const d2=ws.getCell("D2");d2.value=dev;d2.numFmt='#,##0.00" TL"';d2.fill=xFill(XC.inp);d2.font={bold:true,color:{argb:"FF0000FF"}};
  const e2=ws.getCell("E2");e2.value="Portaldaki ödeme ve gider kayıtlarından üretildi · "+new Date().toLocaleDateString("tr-TR");e2.font={color:{argb:XC.grey}};
  const cols=[{h:"Tarih",w:12,t:"date"},{h:"Tür",w:9},{h:"Kategori",w:20},{h:"Gönderen / Alıcı (kişi veya kurum)",w:30},{h:"Ne için",w:52},{h:"Ödeme Şekli",w:14},{h:"Gelir (TL)",w:13,t:"tl"},{h:"Gider (TL)",w:13,t:"tl"},{h:"Havale Masrafı (TL)",w:12,t:"tl"},{h:"Bakiye (TL)",w:16,t:"tl"}];
  cols.forEach((c,i)=>ws.getColumn(i+1).width=c.w);let run=dev;
  const rows=L.map(e=>{run+=e.g-e.c-e.hm;return[e.d,e.tur,e.cat,e.kim,e.ne,e.sek,e.g||"",e.c||"",e.hm||"",r2(run)]});
  let end=xBlock(ws,4,cols,rows.length?rows:[["","","","","Bu dönemde kayıt yok","","","","",dev]],{style:(ri,ci,c)=>{if(ci===9)c.font={bold:true}}});
  const tg=r2(L.reduce((s,e)=>s+e.g,0)),tc=r2(L.reduce((s,e)=>s+e.c,0)),th=r2(L.reduce((s,e)=>s+e.hm,0));
  end+=2;[["Devreden bakiye",dev],["Toplam gelir",tg],["Toplam gider",tc],["Toplam havale masrafı",th],["KALAN BAKİYE",r2(dev+tg-tc-th)]].forEach(([l,v],i)=>{const r=end+i;ws.mergeCells(r,6,r,9);
    const c=ws.getCell(r,6);c.value=l;c.font={bold:true};const fill=xFill(i===4?XC.ok:XC.sm);c.fill=fill;c.border=xB;const vc=ws.getCell(r,10);vc.value=v;vc.numFmt="#,##0.00";vc.font={bold:true};vc.fill=fill;vc.border=xB});
  end+=7;ws.getCell(end,1).value="Kategoriye göre özet";ws.getCell(end,1).font={bold:true};
  const cats=[...new Set([...KAT_SIRA,...L.map(e=>e.cat)])].filter(k=>L.some(e=>e.cat===k)||KAT_SIRA.includes(k));
  const kr=cats.map(k=>[k,r2(L.filter(e=>e.cat===k).reduce((s,e)=>s+e.g,0))||"",r2(L.filter(e=>e.cat===k).reduce((s,e)=>s+e.c,0))||""]);
  if(th)kr.push(["Havale masrafları","",th]);
  xBlock(ws,end+1,[{h:"Kategori"},{h:"Gelir",t:"tl"},{h:"Gider",t:"tl"}],kr,{foot:["Toplam",tg,r2(tc+th)]});
  return{dev,tg,tc,th}}
function payRows(from,to){const L=[];for(const n of hedefler())hedefRows(n).forEach(x=>{if(+x.o>0&&!x.dv&&x.d>=from&&x.d<=to)L.push([x.d,hedefNo(n),hedefKisi(n).ad||"",x.k==="Ödeme"?(TUR_OD[x.tur]||(rowTur(x)==="ek"?EK:"Aidat + ısınma")):x.k,x.a||"",r2(x.o),x.bk?"Banka dökümü":"Elle / dekont"])});
  return L.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:parseInt(a[1])-parseInt(b[1]))}
const PAY_COLS=[{h:"Tarih",w:12,t:"date"},{h:"Daire No",w:8},{h:"Ad Soyad",w:26},{h:"Ödeme Türü",w:18},{h:"Açıklama",w:44},{h:"Tutar (TL)",w:13,t:"tl"},{h:"Kaynak",w:14}];
function tukRows(test){const L=[];for(let n=1;n<=N;n++)(S.tuk[n]||[]).forEach(x=>{if(!test(String(x.p||"")))return;const ilk=x.ilk!==""&&x.ilk!=null?+x.ilk:"",son=x.son!==""&&x.son!=null?+x.son:"";
  const k=x.kul!=null&&x.kul!==""?+x.kul:(ilk!==""&&son!==""?+(son-ilk).toFixed(2):"");L.push([x.p,n,S.users[n].ad||"",x.tur||"",ilk,son,k,x.b||"",r2(x.tutar)])});return L.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1])}
const TUK_COLS=[{h:"Dönem",w:10},{h:"Daire No",w:8},{h:"Ad Soyad",w:26},{h:"Tür",w:12},{h:"İlk Endeks",w:12,t:"qty"},{h:"Son Endeks",w:12,t:"qty"},{h:"Kullanım",w:11,t:"qty"},{h:"Birim",w:8},{h:"Tutar (TL)",w:13,t:"tl"}];
function aidatRate(m){for(let n=1;n<=N;n++){const x=hepRows(n).find(r=>r.k==="Aidat"&&r.d.startsWith(m));if(x)return +x.t}return +S.aidat||0}
function monthTotals(m){let aidat=0,isn=0,ek=0,ta=0,te=0;for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(!x.d.startsWith(m))return;const t=+x.t||0;
  if(t>0&&x.k!=="Bakiye düzeltme"&&x.k!==ESKI){if(x.k==="Aidat")aidat+=t;else if(x.k===EK)ek+=t;else isn+=t}if(x.k==="Ödeme"&&+x.o>0){const rt=rowTur(x);if(rt==="ek")te+=+x.o;else if(rt==="aidat")ta+=+x.o}});
  const gider=S.gider.filter(g=>g.p===m).reduce((s,g)=>s+gTot(g),0);return{aidat:r2(aidat),isn:r2(isn),ek:r2(ek),tah:r2(aidat+isn+ek),ta:r2(ta),te:r2(te),gider:r2(gider)}}
async function buildMonthly(m){const EJ=await loadEJ(),wb=new EJ.Workbook();wb.creator="Aşiyan Evleri Yönetim";wb.created=new Date();
  const [y,a]=m.split("-").map(Number),from=m+"-01",to=m+"-"+pad(new Date(y,a,0).getDate()),label=ayAd(m),rd="Rapor tarihi: "+new Date().toLocaleDateString("tr-TR");
  const LA={},LE={},HD=hedefler();for(const n of HD){LA[n]=ledgerOf(n,"aidat");LE[n]=ledgerOf(n,"ek")}
  /* Özet */
  const T=monthTotals(m);let borclu=0,topKalan=0,topKalanE=0;for(const n of HD){const k=LA[n].before(m)+LA[n].get(m).kalan;if(k>0.5&&typeof n==="number")borclu++;topKalan+=k;topKalanE+=LE[n].before(m)+LE[n].get(m).kalan}
  const ozWs=wb.addWorksheet("Özet");xTitle(ozWs,"AŞİYAN EVLERİ – AYLIK RAPOR · "+label,rd);ozWs.getColumn(1).width=42;ozWs.getColumn(2).width=18;
  const oz=[["Aylık aidat (daire başı)",aidatRate(m)],["Aidat tahakkuku ("+N+" daire)",T.aidat],["Isınma tahakkuku",T.isn],[EK+" tahakkuku",T.ek],["Toplam tahakkuk",T.tah],
    ["Bu ay gelen aidat + ısınma ödemesi",T.ta],["Bu ay gelen ek aidat ödemesi",T.te],["Bu ayın site giderleri (fatura, maaş vb.)",T.gider],
    ["Aidat + ısınma kalan borç (bu ay dahil)",r2(topKalan)],[EK+" kalan borç",r2(topKalanE)],["Borçlu daire sayısı",borclu]];
  xBlock(ozWs,4,[{h:"Kalem"},{h:"Tutar",t:"tl"}],oz.map(r=>r[0]==="Borçlu daire sayısı"?[r[0],r[1]]:r),{style:(ri,ci,c,r)=>{if(r[0]==="Borçlu daire sayısı"&&ci===1)c.numFmt="0"}});
  const sheetsNote=["Sayfalar: Aidat Takibi, "+EK+", Alacak Verecek, Gelir Gider, Masraflar, Tüketim, Ödemeler.","Ödemeler en eski borçtan başlayarak düşülür; bir ayın aidatı sonraki ay ödendiyse o ayın satırında ödenmiş görünür."];
  sheetsNote.forEach((t,i)=>{const c=ozWs.getCell(17+i,1);c.value=t;c.font={italic:true,color:{argb:XC.grey}}});
  /* Aidat Takibi */
  const aCols=[{h:"Daire No",w:7},{h:"Ad Soyad",w:27},{h:"Telefon",w:15},{h:"Önceki Aylardan Kalan",w:13,t:"tl"},{h:"Aidat",w:10,t:"tl"},{h:"Isınma",w:10,t:"tl"},{h:"Toplam",w:11,t:"tl"},{h:"Ödenen",w:11,t:"tl"},{h:"Ödeme Tarihi",w:12,t:"date"},{h:"Kalan Bakiye",w:11,t:"tl"},{h:"Toplam Kalan Borç",w:13,t:"tl"}];
  const aRows=[];const sum=new Array(11).fill(0);
  for(const n of HD){const L=LA[n],b=L.get(m),once=L.before(m),u=hedefKisi(n);const row=[hedefNo(n),u.ad||"",u.tel||"",once,b.aidat,b.isn,b.t,b.paid||"",b.paid?b.lastD:"",b.kalan,r2(once+b.kalan)];
    [3,4,5,6,7,9,10].forEach(i=>sum[i]+=+row[i]||0);aRows.push(row)}
  xSheet(wb,"Aidat Takibi","AŞİYAN EVLERİ – AİDAT VE ISINMA ÖDEME LİSTESİ · "+label,"Aylık aidat: "+tl(aidatRate(m)).replace(" ₺"," TL")+" · "+rd,aCols,aRows,
    {xSplit:3,foot:["","TOPLAM","",...[3,4,5,6,7].map(i=>r2(sum[i])),"",r2(sum[9]),r2(sum[10])],style:payStyle(6,7,[9,10]),
     notes:["Ödenen hücresi: tam ödeme yeşil, eksik ödeme turuncu. Kalan Bakiye = o ayın Toplamı − Ödenen.","Ödemeler en eski borçtan başlayarak düşülür. Toplam Kalan Borç = Önceki Aylardan Kalan + Kalan Bakiye."]});
  /* Demirbaş ek aidat */
  const eCols=[{h:"Daire No",w:7},{h:"Ad Soyad",w:27},{h:"Önceki Aylardan Kalan",w:13,t:"tl"},{h:"Tutar",w:11,t:"tl"},{h:"Ödenen",w:11,t:"tl"},{h:"Ödeme Tarihi",w:12,t:"date"},{h:"Kalan",w:11,t:"tl"},{h:"Toplam Kalan",w:13,t:"tl"}];
  const eRows=[],es=new Array(8).fill(0);for(const n of HD){const L=LE[n],b=L.get(m),once=L.before(m);const row=[hedefNo(n),hedefKisi(n).ad||"",once,b.t||"",b.paid||"",b.paid?b.lastD:"",b.t?b.kalan:"",r2(once+b.kalan)];[2,3,4,6,7].forEach(i=>es[i]+=+row[i]||0);eRows.push(row)}
  xSheet(wb,"Demirbaş Ek Aidat",EK.toLocaleUpperCase("tr-TR")+" · "+label,rd,eCols,eRows,{xSplit:2,foot:["","TOPLAM",...[2,3,4].map(i=>r2(es[i])),"",r2(es[6]),r2(es[7])],style:payStyle(3,4,[6,7])});
  /* Gelir gider */
  sheetAlacak(wb,rd);sheetGelirGider(wb,from,to,label);
  /* Masraflar */
  const prv=giderAy(prevM(m)),G=S.gider.filter(g=>g.p===m);
  const mCols=[{h:"Kalem",w:18},{h:"Kategori",w:18},{h:"Firma",w:22},{h:"Açıklama",w:32},{h:"Tüketim",w:11,t:"qty"},{h:"Birim",w:7},{h:"Birim Fiyat (TL)",w:12,t:"tl"},{h:"Tutar (TL)",w:13,t:"tl"},{h:"Havale Masrafı (TL)",w:12,t:"tl"},{h:"Önceki Ay Tüketim",w:12,t:"qty"},{h:"Önceki Ay Tutar (TL)",w:13,t:"tl"},{h:"Değişim %",w:10,t:"pct"},{h:"Ödeme Tarihi",w:12,t:"date"}];
  const mRows=G.map(g=>{const q=prv[g.k];return[g.k,katOf(g.k),g.f||"",(g.a||"")+(g.not?" · Yönetim notu: "+g.not:""),g.mk>0?+g.mk:"",g.mk>0?g.br||"":"",g.mk>0?r2(g.t/g.mk):"",+g.t||0,+g.hm||"",q&&q.mk>0?q.mk:"",q?q.t:"",q&&q.t?Math.round(((+g.t||0)-q.t)/q.t*100):"",g.d||""]});
  const mt=r2(G.reduce((s,g)=>s+(+g.t||0),0)),mh=r2(G.reduce((s,g)=>s+(+g.hm||0),0)),pt=r2(S.gider.filter(g=>g.p===prevM(m)).reduce((s,g)=>s+(+g.t||0),0));
  xSheet(wb,"Masraflar","AYLIK MASRAF KONTROLÜ · "+label,"Tüketim = tutar karşılaştırması; değişim önceki ayın aynı kalemine göre.",mCols,mRows.length?mRows:[["Bu ay gider girilmedi"]],
    {foot:["TOPLAM","","","","","","",mt,mh||"","",pt,pt?Math.round((mt-pt)/pt*100):"",""],style:(ri,ci,c,r)=>{if(ci===11&&typeof r[11]==="number"&&r[11]>15)c.font={color:{argb:XC.bad},bold:true}}});
  /* Tüketim, ödemeler */
  const tr=tukRows(p=>p===m);xSheet(wb,"Tüketim","DAİRE TÜKETİMLERİ (DOĞALGAZ / SICAK SU) · "+label,rd,TUK_COLS,tr.length?tr:[["Bu ay için tüketim kaydı yok"]],{foot:tr.length?["TOPLAM","","","","","","","",r2(tr.reduce((s,r)=>s+r[8],0))]:null});
  const pr=payRows(from,to);xSheet(wb,"Ödemeler","GELEN ÖDEMELER · "+label,rd,PAY_COLS,pr.length?pr:[["","","","","Bu ay ödeme kaydı yok"]],{foot:pr.length?["TOPLAM",pr.length+" ödeme","","","",r2(pr.reduce((s,r)=>s+r[5],0)),""]:null});
  return wb}
async function buildYearly(y){const EJ=await loadEJ(),wb=new EJ.Workbook();wb.creator="Aşiyan Evleri Yönetim";wb.created=new Date();
  const from=y+"-01-01",to=y+"-12-31",rd="Rapor tarihi: "+new Date().toLocaleDateString("tr-TR");
  const all=new Set();for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.d.startsWith(y+"-")&&x.k!=="Bakiye düzeltme")all.add(x.d.slice(0,7))});S.gider.forEach(g=>{if(String(g.p).startsWith(y+"-"))all.add(g.p)});
  const M=[...all].sort();const LA={},LE={},HD=hedefler();for(const n of HD){LA[n]=ledgerOf(n,"aidat");LE[n]=ledgerOf(n,"ek")}
  /* Özet: aylar */
  const E=kasaEntries();let kasa=r2((+S.kasa0||0)+E.filter(e=>e.d<from).reduce((s,e)=>s+e.g-e.c-e.hm,0));const kasa0=kasa;
  const oRows=M.map(m=>{const T=monthTotals(m),inM=E.filter(e=>e.d.startsWith(m)),g=inM.reduce((s,e)=>s+e.g,0),c=inM.reduce((s,e)=>s+e.c+e.hm,0);kasa=r2(kasa+g-c);
    return[ayAd(m),T.aidat,T.isn,T.ek,T.tah,r2(T.ta+T.te),T.tah?Math.round((T.ta+T.te)/T.tah*100):"",T.gider,r2(g-c),kasa]});
  const ss=i=>r2(oRows.reduce((s,r)=>s+(+r[i]||0),0));
  xSheet(wb,"Özet","AŞİYAN EVLERİ – YILLIK RAPOR · "+y,rd+" · Yıl başı kasa devri: "+tl(kasa0).replace(" ₺"," TL"),
    [{h:"Ay",w:14},{h:"Aidat",w:13,t:"tl"},{h:"Isınma",w:13,t:"tl"},{h:EK,w:14,t:"tl"},{h:"Toplam Tahakkuk",w:14,t:"tl"},{h:"Tahsilat",w:14,t:"tl"},{h:"Tahsilat %",w:10,t:"qty"},{h:"Site Giderleri",w:14,t:"tl"},{h:"Kasa Gelir − Gider",w:14,t:"tl"},{h:"Kasa Bakiye",w:14,t:"tl"}],
    oRows.length?oRows:[["Bu yıl kayıt yok"]],{foot:oRows.length?["TOPLAM",ss(1),ss(2),ss(3),ss(4),ss(5),ss(4)?Math.round(ss(5)/ss(4)*100):"",ss(7),ss(8),kasa]:null,
     notes:["Tahakkuk: dairelere yazılan aidat, ısınma ve ek aidat. Tahsilat: o ay gelen ödemeler. Kasa: banka giriş-çıkışı (tarihe göre)."]});
  /* Aidat Takibi ızgarası (komşu listesi düzeni) */
  const am=M.filter(m=>HD.some(n=>LA[n].B[m]));
  const ws=wb.addWorksheet("Aidat Takibi",{views:[{state:"frozen",xSplit:3,ySplit:4}]});xTitle(ws,`AŞİYAN EVLERİ – AİDAT VE ISINMA ÖDEME LİSTESİ (${y})`);
  const G=6,c0=5;[["Daire No",7],["Ad Soyad",27],["Telefon",15],["Önceki Yıllardan Kalan",14]].forEach(([h,w],i)=>{ws.getColumn(i+1).width=w;ws.mergeCells(2,i+1,4,i+1);const c=ws.getCell(2,i+1);c.value=h;xHead(c)});
  am.forEach((m,j)=>{const c=c0+j*G;ws.mergeCells(2,c,2,c+G-1);const h=ws.getCell(2,c);h.value=ayAd(m);xHead(h);
    for(let k=c;k<c+G;k++)ws.getCell(2,k).border={...xB,left:k===c?xLine("medium"):xB.left};
    const rate=aidatRate(m);
    const r3=ws.getCell(3,c);r3.value=rate;r3.numFmt="#,##0";r3.fill=xFill(XC.inp);r3.font={bold:true,color:{argb:"FF0000FF"}};r3.border={...xB,left:xLine("medium")};
    ws.mergeCells(3,c+1,3,c+G-1);const r3b=ws.getCell(3,c+1);r3b.value="← aylık aidat";r3b.fill=xFill(XC.sm);r3b.font={color:{argb:XC.grey}};
    ["Aidat","Isınma","Toplam","Ödenen","Ödeme Tarihi","Kalan Bakiye"].forEach((h,i)=>{const cc=ws.getCell(4,c+i);cc.value=h;xHead(cc);if(!i)cc.border={...xB,left:xLine("medium")};ws.getColumn(c+i).width=[11,11,12,12,11.5,12][i]})});
  const ce=c0+am.length*G;[["Yıl Toplam Tahakkuk",14],["Yıl Toplam Ödenen",14],["Kalan Borç",14]].forEach(([h,w],i)=>{ws.getColumn(ce+i).width=w;ws.mergeCells(2,ce+i,4,ce+i);const c=ws.getCell(2,ce+i);c.value=h;xHead(c);c.border={...xB,left:i?xB.left:xLine("medium")}});
  ws.getRow(4).height=30;const tot=new Array(ce+3).fill(0);
  HD.forEach((n,hi)=>{const r=5+hi,L=LA[n],u=hedefKisi(n),once=L.before(y+"-01");let yt=0,yp=0,yk=0;const put=(ci,v,t)=>{const c=ws.getCell(r,ci);xVal(c,v,t);c.border=xB;if(hi%2)c.fill=xFill(XC.zb);return c};
    put(1,hedefNo(n));put(2,u.ad||"");put(3,u.tel||"");put(4,once||"","tl");tot[4]+=once;
    am.forEach((m,j)=>{const c=c0+j*G,b=L.get(m);yt+=b.t;yp+=b.paid;yk+=b.kalan;
      put(c,b.aidat||"","tl").border={...xB,left:xLine("medium")};put(c+1,b.isn||"","tl");put(c+2,b.t||"","tl").font={bold:true};
      const pc=put(c+3,b.paid||"","tl");if(b.paid)pc.fill=xFill(b.kalan<=0.004?XC.ok:XC.part);put(c+4,b.paid?b.lastD:"","date");
      const kc=put(c+5,b.t?b.kalan:"","tl");if(b.kalan>0.5)kc.font={color:{argb:XC.bad},bold:true};
      [0,1,2,3,5].forEach(i=>tot[c+i]+=[b.aidat,b.isn,b.t,b.paid,0,b.kalan][i])});
    const kal=r2(once+yk-L.credit);put(ce,r2(yt),"tl").border={...xB,left:xLine("medium")};put(ce+1,r2(yp),"tl");const kc=put(ce+2,kal,"tl");kc.font=kal>0.5?{bold:true,color:{argb:XC.bad}}:{bold:true};
    tot[ce]+=yt;tot[ce+1]+=yp;tot[ce+2]+=kal});
  const fr=5+HD.length;for(let ci=1;ci<ce+3;ci++){const c=ws.getCell(fr,ci);c.fill=xFill(XC.sm);c.font={bold:true};c.border=xB;if(ci===2)c.value="TOPLAM";else if(ci>=4&&tot[ci]&&!((ci-c0)%G===4&&ci<ce)){c.value=r2(tot[ci]);c.numFmt="#,##0.00"}}
  ["Ödenen hücresi: tam ödeme yeşil, eksik ödeme turuncu. Kalan Bakiye = o ayın Toplamı − Ödenen.","Ödemeler en eski borçtan başlayarak düşülür (bir ayın aidatı sonraki ay ödendiyse o ayın altında görünür).","Kalan Borç = Önceki Yıllardan Kalan + yılın kalanları − fazla ödeme (eksi ise fazla ödeme)."].forEach((t,i)=>{const c=ws.getCell(fr+2+i,2);c.value=t;c.font={italic:true,color:{argb:XC.grey}}});
  /* Demirbaş ek aidat ızgarası */
  const em=M.filter(m=>HD.some(n=>LE[n].B[m]));
  if(em.length){const w2=wb.addWorksheet("Demirbaş Ek Aidat",{views:[{state:"frozen",xSplit:2,ySplit:4}]});xTitle(w2,EK.toLocaleUpperCase("tr-TR")+" ("+y+")");
    [["Daire No",7],["Ad Soyad",27],["Önceki Kalan",12]].forEach(([h,w],i)=>{w2.getColumn(i+1).width=w;w2.mergeCells(2,i+1,4,i+1);const c=w2.getCell(2,i+1);c.value=h;xHead(c)});
    const g2=4,d0=4;em.forEach((m,j)=>{const c=d0+j*g2;w2.mergeCells(2,c,3,c+g2-1);const h=w2.getCell(2,c);h.value=ayAd(m);xHead(h);h.border={...xB,left:xLine("medium")};
      ["Tutar","Ödenen","Ödeme Tarihi","Kalan"].forEach((t,i)=>{const cc=w2.getCell(4,c+i);cc.value=t;xHead(cc);if(!i)cc.border={...xB,left:xLine("medium")};w2.getColumn(c+i).width=[11,11,11.5,11][i]})});
    const e2=d0+em.length*g2;w2.getColumn(e2).width=13;w2.mergeCells(2,e2,4,e2);const kh=w2.getCell(2,e2);kh.value="Kalan Borç";xHead(kh);w2.getRow(4).height=30;const t2=new Array(e2+1).fill(0);
    HD.forEach((n,hi)=>{const r=5+hi,L=LE[n],once=L.before(y+"-01");let yk=0;const put=(ci,v,t)=>{const c=w2.getCell(r,ci);xVal(c,v,t);c.border=xB;if(hi%2)c.fill=xFill(XC.zb);return c};
      put(1,hedefNo(n));put(2,hedefKisi(n).ad||"");put(3,once||"","tl");t2[3]+=once;
      em.forEach((m,j)=>{const c=d0+j*g2,b=L.get(m);yk+=b.kalan;put(c,b.t||"","tl").border={...xB,left:xLine("medium")};const pc=put(c+1,b.paid||"","tl");if(b.paid)pc.fill=xFill(b.kalan<=0.004?XC.ok:XC.part);
        put(c+2,b.paid?b.lastD:"","date");const kc=put(c+3,b.t?b.kalan:"","tl");if(b.kalan>0.5)kc.font={color:{argb:XC.bad},bold:true};t2[c]+=b.t;t2[c+1]+=b.paid;t2[c+3]+=b.kalan});
      const kal=r2(once+yk-L.credit);const kc=put(e2,kal,"tl");kc.font=kal>0.5?{bold:true,color:{argb:XC.bad}}:{bold:true};kc.border={...xB,left:xLine("medium")};t2[e2]+=kal});
    const f2=5+HD.length;for(let ci=1;ci<=e2;ci++){const c=w2.getCell(f2,ci);c.fill=xFill(XC.sm);c.font={bold:true};c.border=xB;if(ci===2)c.value="TOPLAM";else if(ci>=3&&t2[ci]){c.value=r2(t2[ci]);c.numFmt="#,##0.00"}}}
  /* Gelir gider */
  sheetAlacak(wb,rd);sheetGelirGider(wb,from,to,String(y));
  /* Masraf özeti */
  const mw=wb.addWorksheet("Masraf Özeti",{views:[{state:"frozen",xSplit:1,ySplit:4}]});xTitle(mw,"AYLIK MASRAF KONTROLÜ · "+y,"Tutar, tüketim ve birim fiyat aylara göre. Tüketim = tutar karşılaştırması için.");
  const gm=M.filter(m=>S.gider.some(g=>g.p===m)),GA=gm.map(giderAy),K=[...new Set(S.gider.filter(g=>String(g.p).startsWith(y+"-")).map(g=>g.k))];
  mw.getColumn(1).width=24;gm.forEach((_,i)=>mw.getColumn(i+2).width=13);mw.getColumn(gm.length+2).width=14;
  const mc=[{h:"Kalem"},...gm.map(m=>({h:ayAd(m),t:"tl"})),{h:"Yıl Toplam",t:"tl"}];
  let end=xBlock(mw,4,mc,K.map(k=>[k,...GA.map(g=>g[k]?g[k].t:""),r2(GA.reduce((s,g)=>s+(g[k]?g[k].t:0),0))]),{foot:["TOPLAM",...GA.map(g=>r2(Object.values(g).reduce((s,o)=>s+o.t,0))),r2(GA.reduce((s,g)=>s+Object.values(g).reduce((a,o)=>a+o.t,0),0))]});
  const KT=K.filter(k=>GA.some(g=>g[k]&&g[k].mk>0));
  if(KT.length){end+=2;mw.getCell(end,1).value="Tüketim miktarı";mw.getCell(end,1).font={bold:true};
    end=xBlock(mw,end+1,[{h:"Kalem (birim)"},...gm.map(m=>({h:ayAd(m),t:"qty"})),{h:"Yıl Toplam",t:"qty"}],KT.map(k=>{const br=(GA.find(g=>g[k]&&g[k].br)||{})[k];return[k+" ("+(br?br.br:"")+")",...GA.map(g=>g[k]&&g[k].mk>0?r2(g[k].mk):""),r2(GA.reduce((s,g)=>s+(g[k]&&g[k].mk>0?g[k].mk:0),0))]}));
    end+=2;mw.getCell(end,1).value="Birim fiyat (TL)";mw.getCell(end,1).font={bold:true};
    xBlock(mw,end+1,[{h:"Kalem"},...gm.map(m=>({h:ayAd(m),t:"tl"})),{h:"Yıl Ortalama",t:"tl"}],KT.map(k=>{const tm=GA.reduce((s,g)=>s+(g[k]&&g[k].mk>0?g[k].mk:0),0),tt=GA.reduce((s,g)=>s+(g[k]&&g[k].mk>0?g[k].t:0),0);return[k,...GA.map(g=>g[k]&&g[k].mk>0?r2(g[k].t/g[k].mk):""),tm?r2(tt/tm):""]}))}
  /* Gider detayı, tüketim, ödemeler */
  const GD=S.gider.filter(g=>String(g.p).startsWith(y+"-")).sort((a,b)=>a.p<b.p?-1:a.p>b.p?1:0);
  xSheet(wb,"Giderler","SİTE GİDERLERİ · "+y,rd,[{h:"Dönem",w:10},{h:"Ödeme Tarihi",w:12,t:"date"},{h:"Kalem",w:18},{h:"Kategori",w:18},{h:"Firma",w:22},{h:"Açıklama",w:32},{h:"Tüketim",w:11,t:"qty"},{h:"Birim",w:7},{h:"Birim Fiyat (TL)",w:12,t:"tl"},{h:"Tutar (TL)",w:13,t:"tl"},{h:"Havale Masrafı (TL)",w:12,t:"tl"},{h:"Kaynak",w:9}],
    GD.length?GD.map(g=>[g.p,g.d||"",g.k,katOf(g.k),g.f||"",(g.a||"")+(g.not?" · Yönetim notu: "+g.not:""),g.mk>0?+g.mk:"",g.mk>0?g.br||"":"",g.mk>0?r2(g.t/g.mk):"",+g.t||0,+g.hm||"",g.src==="banka"?"Banka":"Elle"]):[["Kayıt yok"]],{foot:GD.length?["TOPLAM","","","","","","","","",r2(GD.reduce((s,g)=>s+(+g.t||0),0)),r2(GD.reduce((s,g)=>s+(+g.hm||0),0))||"",""]:null});
  const tr=tukRows(p=>p.startsWith(y+"-"));xSheet(wb,"Tüketim","DAİRE TÜKETİMLERİ · "+y,rd,TUK_COLS,tr.length?tr:[["Kayıt yok"]],{foot:tr.length?["TOPLAM","","","","","","","",r2(tr.reduce((s,r)=>s+r[8],0))]:null});
  const pr=payRows(from,to);xSheet(wb,"Ödemeler","GELEN ÖDEMELER · "+y,rd,PAY_COLS,pr.length?pr:[["","","","","Kayıt yok"]],{foot:pr.length?["TOPLAM",pr.length+" ödeme","","","",r2(pr.reduce((s,r)=>s+r[5],0)),""]:null});
  return wb}
async function dlWorkbook(build,arg,name,btn){const old=btn.textContent;btn.disabled=true;btn.textContent="Hazırlanıyor…";
  try{const wb=await build(arg);wb.worksheets.forEach(ws=>{ws.pageSetup={paperSize:9,orientation:"landscape",fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.3,footer:0.3},printTitlesRow:ws.getCell(2,1).value==="Daire No"?"2:4":"4:4"}});const buf=await wb.xlsx.writeBuffer();await saveFile(name,new Blob([buf],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}))}
  catch(e){toast(e&&e.message?e.message:"Rapor hazırlanamadı")}finally{btn.disabled=false;btn.textContent=old}}
function repMonths(){const s=new Set();for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.k!=="Bakiye düzeltme"&&/^\d{4}-\d{2}/.test(x.d))s.add(x.d.slice(0,7))});S.gider.forEach(g=>{if(/^\d{4}-\d{2}$/.test(g.p))s.add(g.p)});return[...s].sort().reverse()}
let bdl={m:null,y:null,restore:null};
function bulkDlHtml(){const M=repMonths(),Y=[...new Set(M.map(m=>m.slice(0,4)))];if(!bdl.m||!M.includes(bdl.m))bdl.m=M.includes(thisMonth())?thisMonth():M[0]||thisMonth();if(!bdl.y||!Y.includes(bdl.y))bdl.y=Y[0]||today().slice(0,4);
  return`<div class="bulkdl"><div class="cardhead" style="margin:0"><h3>Toplu rapor indirme</h3><span class="hint">Excel · bizim liste düzeni</span></div>
  <p class="hint" style="margin:4px 0 10px">Tek dosyada: Özet, Aidat Takibi (aidat, ısınma, ödenen, ödeme tarihi, kalan), Demirbaş ek aidat, Alacak verecek, Gelir Gider defteri, Masraflar (tüketim = tutar), Tüketim ve Ödemeler. Her ay sonunda indirip saklayın.</p>
  <div class="bdgrid"><div class="bdbox"><label for="bdm">Aylık rapor</label><div class="row" style="flex-wrap:nowrap;gap:6px"><select id="bdm">${M.map(m=>`<option value="${m}"${m===bdl.m?" selected":""}>${ayAd(m)}</option>`).join("")}</select><button class="primary sm dl" id="bdM">İndir</button></div></div>
    <div class="bdbox"><label for="bdy">Yıllık rapor</label><div class="row" style="flex-wrap:nowrap;gap:6px"><select id="bdy">${Y.map(y=>`<option${y===bdl.y?" selected":""}>${y}</option>`).join("")}</select><button class="primary sm dl" id="bdY">İndir</button></div></div>
    <div class="bdbox"><label>Tam yedek</label><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="ghost sm dl" id="bdJ">Yedek al</button><label class="ghost sm filebtn" for="bdR">Geri yükle</label><input type="file" id="bdR" accept=".json,application/json" hidden></div></div>${MODE==="online"?`<div class="bdbox"><label>Yönetim hesabı</label><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="ghost sm" data-act="pwchg">Şifreyi değiştir</button></div></div>`:""}</div>
  ${bdl.restore?`<div class="msg ${bdl.restore.err?"err":"info"}" style="margin-top:10px">${bdl.restore.err?esc(bdl.restore.err):`${esc(bdl.restore.name)}: ${bdl.restore.tarih?dd(bdl.restore.tarih)+" tarihli yedek, ":""}${bdl.restore.ok} daire. Yüklerseniz bu tarayıcıdaki mevcut veriler yedekteki hâliyle değişir. <div class="row" style="margin-top:8px"><button class="primary sm" id="bdRok">Yedeği yükle</button><button class="ghost sm" id="bdRno">Vazgeç</button></div>`}</div>`:""}</div>`}
function bindBulkDl(){if(!$("bdM"))return;$("bdm").onchange=e=>bdl.m=e.target.value;$("bdy").onchange=e=>bdl.y=e.target.value;
  $("bdM").onclick=e=>dlWorkbook(buildMonthly,bdl.m,`asiyan-aylik-rapor-${bdl.m}.xlsx`,e.currentTarget);
  $("bdY").onclick=e=>dlWorkbook(buildYearly,bdl.y,`asiyan-yillik-rapor-${bdl.y}.xlsx`,e.currentTarget);
  $("bdJ").onclick=()=>saveFile(`asiyan-yedek-${today()}.json`,new Blob([JSON.stringify({tur:"asiyan-portal-yedek",surum:1,tarih:today(),veri:S})],{type:"application/json"}));
  $("bdR").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text()),v=o&&o.veri;if(!v||!v.users||!v.rows)throw new Error("Bu dosya portal yedeği değil.");
    bdl.restore={name:f.name,tarih:o.tarih,ok:Object.keys(v.users).length,data:v}}catch(err){bdl.restore={err:err.message||"Dosya okunamadı"}}renderRapor()};
  if($("bdRok"))$("bdRok").onclick=()=>{S=bdl.restore.data;prep();save();bdl.restore=null;showAdmin();toast("Yedek yüklendi")};
  if($("bdRno"))$("bdRno").onclick=()=>{bdl.restore=null;renderRapor()}}

/* ---------- Çevrimiçi mod: Google Drive sunucusu ---------- */
function emptyState(){const s={users:{},rows:{},tuk:{},docs:[],gider:[],duyuru:[],talep:[],bildirim:[],resets:{},maps:{},bankMap:{},sms:[],aidat:5000,ek:5000,haric:[],kasaE:[]};
  for(let n=1;n<=N;n++){s.users[n]={};s.rows[n]=[];s.tuk[n]=[]}return s}
const pwOf=n=>MODE==="online"?(SHOWPW[n]||""):((S.users[n]||{}).pass||"");
const hasPw=n=>MODE==="online"?!!((S.users[n]||{}).hp||SHOWPW[n]):!!(S.users[n]||{}).pass;
async function api(op,p){let r,j;
  try{r=await fetch(API,{method:"POST",body:JSON.stringify(Object.assign({op,tok:SES?SES.tok:undefined},p||{}))})}catch(e){throw new Error("Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.")}
  try{j=await r.json()}catch(e){throw new Error("Sunucudan beklenmeyen yanıt geldi ("+r.status+").")}
  if(!j.ok&&j.kod==="oturum"&&SES){sesEnd(j.hata);throw new Error(j.hata)}
  return j}
function sesSet(j){SES={tok:j.tok,rol:j.rol,n:j.n||0};try{localStorage.setItem(SES_KEY,JSON.stringify(SES))}catch(e){}}
const SON_KEY="asiyan-son-veri",CID_KEY="asiyan-cihaz";
/* Daha önce başarıyla giriş yapılmış cihazın anahtarı: başkasının hatalı denemeleri bu cihazı kilitlemez */
const cidOku=()=>{try{return localStorage.getItem(CID_KEY)||""}catch(e){return""}};
let GUV=false;
function sesClear(){SES=null;try{localStorage.removeItem(SES_KEY);localStorage.removeItem(SON_KEY)}catch(e){}}
function sesEnd(msg){clearInterval(POLL);sesClear();GUV=false;Object.keys(FCACHE).forEach(k=>delete FCACHE[k]);who=null;curOwner=null;S=emptyState();prep();SHOWPW={};Object.assign(SYNC,{dirty:false,busy:false,err:"",js:""});clearTimeout(SYNC.t);
  closeModal();if(location.hash)history.replaceState(null,"",baseUrl());view("vLogin");syncUI();loginMsg(msg||"",msg?"err":"")}
function loginMsg(t,cls){const e=$("lErr");e.textContent=t;e.className="msg "+(cls||"err");e.hidden=!t}
function applyData(j){if(j.guv)GUV=true;S=j.veri||emptyState();prep();SYNC.v=j.v||0;SYNC.iv=j.iv||0;SYNC.ts=j.ts||0;SYNC.dirty=false;
  if(j.rol!=="admin"&&j.veri&&!j.onbellek)try{localStorage.setItem(SON_KEY,JSON.stringify({rol:"daire",n:j.n,veri:j.veri,v:j.v,iv:j.iv,ts:j.ts}))}catch(e){}
  if(j.rol==="admin")SYNC.js=JSON.stringify(S);else try{S.hideInstall=localStorage.getItem("asiyan-kur-gizle")==="1"}catch(e){}}
function enterApp(j){sesSet(j);applyData(j);loginMsg("");
  if(j.rol==="admin"){who="admin";showAdmin();if(JSON.stringify(kasaPublic())!==JSON.stringify(S.kasaE||[]))onlineSave()}else{who=j.n;oTab="ozet";showOwner(j.n)}
  syncUI();clearInterval(POLL);POLL=setInterval(poll,60000);pushInit().then(izinSorBelki)}
function onlineMode(){document.body.classList.add("realmode");if($("unlockBox"))$("unlockBox").hidden=true;
  const af=document.querySelector("#vLogin .after");if(af)af.hidden=true;$("lu").placeholder="Kullanıcı adı ya da daire no";
  const lb=document.querySelector('label[for="lu"]');if(lb)lb.textContent="Kullanıcı adı";syncUI()}
function syncUI(){const ds=$("demoStrip");if(!ds||MODE!=="online")return;if(!SES||SES.rol!=="admin"){ds.hidden=true;return}ds.hidden=false;
  const st=SYNC.busy?"Kaydediliyor…":SYNC.err?"Kaydedilemedi, tekrar denenecek":SYNC.dirty?"Kaydedilecek…":"Tüm değişiklikler kaydedildi";
  ds.classList.toggle("syncerr",!!SYNC.err);ds.innerHTML=`Yönetim · veriler Google Drive'da<span class="dl1"> · ${esc(st)}${SYNC.err?" ("+esc(SYNC.err)+")":""}</span><span class="dm1"> · ${esc(st)}</span>`}
function onlineSave(){SYNC.dirty=true;syncUI();clearTimeout(SYNC.t);SYNC.t=setTimeout(onlinePush,900)}
const kasaPublic=()=>kasaEntries().map(e=>({d:e.d,tur:e.tur,cat:e.cat,k:e.k||"",g:e.g,c:e.c,hm:e.hm}));
async function onlinePush(){clearTimeout(SYNC.t);if(!SES||SES.rol!=="admin"||!SYNC.dirty)return;if(SYNC.busy){SYNC.again=true;return}
  S.kasaE=kasaPublic();const js=JSON.stringify(S);if(js===SYNC.js){SYNC.dirty=false;SYNC.err="";syncUI();return}
  SYNC.busy=true;SYNC.dirty=false;syncUI();
  try{const veri=JSON.parse(js);veri._ayna=aynaTables();
    const j=await api("kaydet",{veri,base:SYNC.v,ts:SYNC.ts,ayna:true});
    if(!j.ok){if(j.kod==="cakisma"){SYNC.err="";SYNC.busy=false;await onlineReload();toast("Başka bir yönetici bu arada kaydetti. En güncel veriler yüklendi, son değişikliğinizi kontrol edin.");return}throw new Error(j.hata||"Kaydedilemedi")}
    SYNC.v=j.v;SYNC.ts=j.ts;SYNC.js=js;SYNC.err="";
    if(j.veri&&mergeInbox(j.veri))onlineSave();
  }catch(e){if(SES){SYNC.dirty=true;SYNC.err=e.message||"Bağlantı hatası";clearTimeout(SYNC.t);SYNC.t=setTimeout(onlinePush,15000)}}
  finally{SYNC.busy=false;syncUI();if(SYNC.again){SYNC.again=false;if(SYNC.dirty)onlinePush()}}}
/* Yönetim kaydederken sakinlerden gelen yeni bildirim/talep ve hesap açılışları */
function mergeInbox(v){let ch=false;
  ["bildirim","talep"].forEach(k=>{const ids=new Set((S[k]||[]).map(x=>x.id));(v[k]||[]).forEach(x=>{if(!ids.has(x.id)){(S[k]=S[k]||[]).push(x);ch=true}})});
  Object.keys(v.users||{}).forEach(n=>{const a=v.users[n],u=S.users[n];if(a&&u&&(a.uts||0)>(u.uts||0)){["email","status","invite","uts","hp"].forEach(f=>u[f]=a[f]);ch=true}});
  if(ch&&who==="admin"){updBadges();showAdminStats();if(canRefresh())renderAdmin();toast("Sakinlerden yeni kayıt geldi")}return ch}
function canRefresh(){const a=document.activeElement;return $("modal").hidden&&!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.closest("#aBody,#oBody"))}
async function onlineReload(){const j=await api("veri");if(!j.ok)throw new Error(j.hata||"Veriler alınamadı");applyData(j);
  if(who==="admin"){if(gecikmeOto())save();showAdminStats();updBadges();renderAdmin()}else if(who){renderOwner();izinSorBelki()}syncUI()}
async function poll(){if(!SES||document.hidden||SYNC.busy||SYNC.dirty)return;
  try{const j=await api("yokla");if(!j.ok||!canRefresh())return;
    if(j.v!==SYNC.v||(SES.rol==="admin"&&j.iv!==SYNC.iv)){await onlineReload();if(SES.rol==="admin")toast("Veriler güncellendi")}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&MODE==="online")poll()});
window.addEventListener("beforeunload",e=>{if(MODE==="online"&&(SYNC.dirty||SYNC.busy)){e.preventDefault();e.returnValue=""}});
async function onlineLogin(){const u=$("lu").value.trim(),p=$("lp").value;if(!u||!p)return loginMsg("Kullanıcı adını ve şifreyi yazın.");
  const btn=$("fLogin").querySelector("[type=submit]"),old=btn.innerHTML;btn.disabled=true;btn.textContent="Giriş yapılıyor…";loginMsg("");
  try{const j=await api("giris",{u,p,url:baseUrl(),cid:cidOku(),cihaz:cihazAd()});if(!j.ok)return loginMsg((j.hata||"Giriş yapılamadı.")+(/hatalı/.test(j.hata||"")?" Bir dairenin tek kullanıcı adı ve şifresi vardır: evdeki herkes, hesabı açan kişinin belirlediği şifreyle her cihazdan girebilir. Kullanıcı adı daire numarasıdır (ör. 62).":""));$("lp").value="";if(j.cid)try{localStorage.setItem(CID_KEY,j.cid)}catch(e){}enterApp(j);if(j.zayif)setTimeout(()=>modal("Şifrenizi değiştirin",`<p style="margin:0 0 14px">Şifreniz kolay tahmin edilebilir. Hesabınızın güvenliği için daha güçlü bir şifre belirleyin.</p><button class="primary" id="zyOk">Şifremi değiştir</button>`)||($("zyOk")&&($("zyOk").onclick=()=>{closeModal();pwChangeModal()})),400)}
  catch(e){loginMsg(e.message)}finally{btn.disabled=false;btn.innerHTML=old}}
function cikisSor(){modal("Çıkış yap",`<p style="margin:0 0 14px">${SES&&SES.rol==="admin"?"Bu cihazda yönetim oturumu kapanacak.":"Bu telefonda hesabınız kapanacak ve bildirimler gelmeyecek."} Tekrar girmek için kullanıcı adı ve şifreniz gerekir.</p><div class="row"><button class="primary" id="cxOk">Çıkış yap</button><button class="ghost" id="cxNo">Vazgeç</button></div>`);
  $("cxNo").onclick=closeModal;$("cxOk").onclick=()=>{closeModal();onlineLogout()}}
async function onlineLogout(){if(SYNC.dirty||SYNC.busy){toast("Son değişiklikler kaydediliyor…");if(!SYNC.busy)await onlinePush();for(let k=0;SYNC.busy&&k<60;k++)await new Promise(r=>setTimeout(r,250))}
  /* Bu telefondaki bildirim aboneliğini de kaldır: çıkış yapılan cihaza o dairenin bildirimi gitmesin */
  try{if(SES&&pushOK()){const g=await navigator.serviceWorker.getRegistration(),sb=g&&await g.pushManager.getSubscription();if(sb){await api("pushSil",{endpoint:sb.endpoint}).catch(()=>{});await sb.unsubscribe().catch(()=>{})}}}catch(e){}
  PUSH.state="";PUSH.sub=null;
  if(SES)api("cikis").catch(()=>{});sesEnd()}
async function onlineBoot(){onlineMode();try{[KEY_R,KEY_RE].forEach(k=>localStorage.removeItem(k))}catch(e){}
  if(onlineRoute())return;
  let s=null;try{s=JSON.parse(localStorage.getItem(SES_KEY)||"null")}catch(e){}
  view("vLogin");if(!s||!s.tok)return;
  SES=s;
  /* Daire: son görülen bilgilerle hemen aç, arkadan güncelle (bağlantı yoksa da açık kalır) */
  let c=null;try{c=s.rol==="daire"?JSON.parse(localStorage.getItem(SON_KEY)||"null"):null}catch(e){}
  if(c&&c.n===s.n&&c.veri){enterApp(Object.assign(c,{tok:s.tok,onbellek:true}));
    try{await onlineReload()}catch(e){if(SES)toast("İnternet yok: son kaydedilen bilgiler gösteriliyor")}return}
  loginMsg("Veriler yükleniyor…","info");$("fLogin").querySelector("[type=submit]").disabled=true;
  try{const j=await api("veri");if(j.ok)return enterApp(Object.assign(j,{tok:s.tok}));loginMsg(j.hata||"")}
  catch(e){if(SES){loginMsg(e.message+" Bağlantı gelince kendiliğinden tekrar denenecek.");bootRetry()}}
  finally{$("fLogin").querySelector("[type=submit]").disabled=false}}
let bootT=null;
function bootRetry(){clearTimeout(bootT);const go=()=>{window.removeEventListener("online",go);clearTimeout(bootT);if(SES&&!who)onlineBoot()};
  window.addEventListener("online",go);bootT=setTimeout(go,15000)}
function onlineRoute(){const h=decodeURIComponent(location.hash.slice(1));let m=h.match(/^davet-(\d{2})-([a-z0-9]+)$/);
  if(m){const n=+m[1],tok=m[2];linkCheck("davetBilgi",{n,davet:tok},j=>{inv={n,kind:"davet",tok};$("invTitle").textContent="Daire "+n+" · Hesabınızı oluşturun";$("ie").value=j.email||"";$("ie").disabled=false;if($("emailRow"))$("emailRow").hidden=false;if($("invHint"))$("invHint").textContent="Bu link tek kullanımlıktır. Gmail adresiniz şifrenizi unutursanız sıfırlama linki göndermek için kullanılır.";view("vInvite")},
    "Bu davet linki daha önce kullanılmış ya da yenilenmiş. Yeni link için yönetime başvurun.");return true}
  m=h.match(/^sifirla-([a-z0-9]+)$/);
  if(m){const kod=m[1];linkCheck("sifirlaBilgi",{kod},j=>{inv={n:j.n,kind:"sifirla",tok:kod};$("invTitle").textContent="Daire "+j.n+" · Yeni şifre belirleyin";$("ie").value=j.email||"";$("ie").disabled=true;if($("emailRow"))$("emailRow").hidden=false;if($("invHint"))$("invHint").textContent="Bu link tek kullanımlıktır. Gmail adresiniz şifrenizi unutursanız sıfırlama linki göndermek için kullanılır.";view("vInvite")},
    "Bu sıfırlama linki kullanılmış ya da süresi (1 saat) dolmuş. Yeniden sıfırlama isteyebilirsiniz.");return true}
  m=h.match(/^furkankur-([a-z0-9]+)$/);
  if(m){const kod=m[1];linkCheck("superBilgi",{davet:kod},()=>{inv={kind:"furkan",tok:kod};$("invTitle").textContent="furkan hesabını kurun";if($("emailRow"))$("emailRow").hidden=true;if($("invHint"))$("invHint").textContent="Bu link tek kullanımlıktır ve yalnızca bir kez şifre belirlemenizi sağlar.";$("ip1").value=$("ip2").value="";view("vInvite")},"Bu kurulum linki geçersiz ya da kullanılmış.");return true}
  if(/^kurulum(-[A-Za-z0-9_-]+)?$/.test(h)){view("vLogin");setupForm(h.slice(8));return true}
  return false}
async function linkCheck(op,p,ok,bad){view("vLogin");loginMsg("Link kontrol ediliyor…","info");
  try{const j=await api(op,p);loginMsg("");if(j.ok)return ok(j);$("badText").textContent=bad}catch(e){loginMsg("");$("badText").textContent=e.message}view("vBadLink")}
async function onlineInvite(em,p){const btn=$("fInvite").querySelector("[type=submit]");btn.disabled=true;$("iErr").hidden=true;
  try{const j=inv.kind==="davet"?await api("davet",{n:inv.n,davet:inv.tok,email:em,p}):inv.kind==="furkan"?await api("superKur",{davet:inv.tok,p,url:baseUrl()}):await api("sifirla",{kod:inv.tok,p});
    if(!j.ok){$("iErr").textContent=j.hata||"Kaydedilemedi";$("iErr").hidden=false;return}
    $("ip1").value=$("ip2").value="";inv=null;history.replaceState(null,"",baseUrl());enterApp(j);toast("Şifreniz kaydedildi")}
  catch(e){$("iErr").textContent=e.message;$("iErr").hidden=false}finally{btn.disabled=false}}
async function onlineForgot(){const u=$("fu").value.trim(),em=$("fe").value.trim().toLowerCase();$("fErr").hidden=$("fOk").hidden=true;
  if(!u||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){$("fErr").textContent="Kullanıcı adınızı (ya da daire numaranızı) ve kayıtlı e-posta adresinizi yazın.";$("fErr").hidden=false;return}
  try{const j=await api("unuttum",{u,email:em});if(!j.ok){$("fErr").textContent=j.hata||"Sıfırlama linki gönderilemedi.";$("fErr").hidden=false;return}$("fOk").textContent=j.msg||("Bilgiler kayıtlarımızla eşleşiyorsa "+em+" adresine 1 saat geçerli bir şifre sıfırlama linki gönderdik. Gelen kutunuza ve spam klasörüne bakın.");$("fOk").hidden=false}
  catch(e){$("fErr").textContent=e.message;$("fErr").hidden=false}}
function pwChangeModal(){modal("Şifre değiştir",`<form id="fPw" class="form"><div><label for="pwo">Mevcut şifre</label><input type="password" id="pwo" autocomplete="current-password"></div>
  <div><label for="pwn">Yeni şifre (en az 8 karakter)</label><input type="password" id="pwn" autocomplete="new-password"></div><div><label for="pwn2">Yeni şifre tekrar</label><input type="password" id="pwn2" autocomplete="new-password"></div>
  <div class="msg err" id="pwE" hidden></div><button class="primary" type="submit">Şifreyi değiştir</button></form>`);
  $("fPw").onsubmit=async e=>{e.preventDefault();const er=t=>{$("pwE").textContent=t;$("pwE").hidden=false},b=$("pwn").value;
    if(b.length<8)return er("Yeni şifre en az 8 karakter olmalı.");if(b!==$("pwn2").value)return er("Yeni şifreler aynı değil.");
    try{const j=await api("sifreDegistir",{eski:$("pwo").value,yeni:b});if(!j.ok)return er(j.hata||"Değiştirilemedi");closeModal();toast(j.kapanan?"Şifreniz değiştirildi, diğer cihazlardaki oturumlar kapatıldı":"Şifreniz değiştirildi")}catch(x){er(x.message)}}}
/* Dosyalar Drive'a yüklenir; büyük fotoğraflar yüklemeden önce küçültülür */
const FCACHE={};
/* Dosya türü uzantıya ya da gönderenin beyanına göre değil, içeriğine göre belirlenir; HTML/SVG gibi kod çalıştırabilen türler hiç açılmaz */
function guvenliTur(u,t){const h=[...u.slice(0,12)].map(x=>String.fromCharCode(x)).join("");
  if(h.startsWith("\xFF\xD8\xFF"))return"image/jpeg";if(h.startsWith("\x89PNG"))return"image/png";if(h.startsWith("GIF8"))return"image/gif";if(h.startsWith("RIFF")&&h.slice(8)==="WEBP")return"image/webp";
  if(h.startsWith("%PDF-"))return"application/pdf";if(h.slice(4,8)==="ftyp"&&/^(heic|heix|mif1|msf1|heim|heis|hevc)$/.test(h.slice(8)))return"image/heic";
  return/^(application\/(vnd\.[\w.+-]+|msword|zip|json)|text\/(plain|csv))$/i.test(t||"")?t:"application/octet-stream"}
async function shrinkImage(f){if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size<1.5e6||typeof createImageBitmap!=="function")return f;
  try{const bm=await createImageBitmap(f),sc=Math.min(1,2200/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);
    c.getContext("2d").drawImage(bm,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,"image/jpeg",0.85));if(b&&b.size<f.size)return new File([b],f.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"})}catch(e){}return f}
async function onlineUpload(f,tur){f=await shrinkImage(f);if(f.size>14e6)throw new Error("Dosya 14 MB'tan büyük olamaz.");
  toast("Dosya yükleniyor…");const j=await api("yukle",{tur,ad:f.name,mime:f.type||"application/octet-stream",b64:b64e(await f.arrayBuffer())});
  if(!j.ok)throw new Error(j.hata||"Dosya yüklenemedi");FCACHE[j.fid]={name:f.name,type:f.type,blob:f};return j.fid}
async function onlineFile(fid){if(FCACHE[fid])return FCACHE[fid];toast("Dosya açılıyor…");
  try{const j=await api("dosya",{fid});if(!j.ok){toast(j.hata||"Dosya açılamadı");return null}const u=b64d(j.b64),tp=guvenliTur(u,j.mime);return FCACHE[fid]={name:j.ad,type:tp,blob:new Blob([u],{type:tp})}}catch(e){toast(e.message);return null}}
/* E-tablodaki okunabilir kopya (yalnız yönetim görür) */
function aynaTables(){const D=[["Daire No","Daire sahibi","Sahip telefonu","Sakin (kiracı)","Sakin telefonu","Kullanıcı adı","E-posta","Hesap durumu","Aidat + ısınma borcu",EK+" borcu","Eski dönem borcu","Toplam"]];
  for(let n=1;n<=N;n++){const u=S.users[n]||{},a=balanceBy(n,"aidat"),e=balanceBy(n,"ek"),o=balanceBy(n,"eski");D.push([n,u.ad||"",u.tel||"",u.kiraci||"",u.ktel||"",kadiOf(n),u.email||"",u.status==="aktif"?"Aktif":u.status==="kilitli"?"Kilitli":"Davet bekliyor",a,e,o,r2(a+e+o)])}
  const H=[["Daire No","Tarih","Kalem","Ödeme türü","Açıklama","Tahakkuk","Ödeme","Not"]];
  hedefler().forEach(n=>[...hedefRows(n)].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0).forEach(x=>H.push([daireNo(n),x.d||"",x.k||"",x.k==="Ödeme"?(TUR_OD[x.tur]||TUR_OD[rowTur(x)]||""):"",x.a||"",+x.t||0,+x.o||0,[typeof n==="string"?hedefKisi(n).ad:"",x.nk?"Kasaya girmedi":x.bk?"Banka dökümü":""].filter(Boolean).join(" · ")])));
  const G=[["Dönem","Tarih","Kalem","Alıcı / firma","Açıklama (sakinler görür)","Yönetim notu","Tutar","Havale masrafı","Tüketim","Birim","Ödeme şekli"]];
  [...S.gider].sort((a,b)=>(a.d||a.p||"")<(b.d||b.p||"")?-1:1).forEach(g=>G.push([g.p||"",g.d||"",g.k||"",g.f||"",g.a||"",g.not||"",+g.t||0,+g.hm||0,g.mk>0?+g.mk:"",g.mk>0?g.br||"":"",g.sek||""]));
  const K=[["Tarih","Tür","Kategori","Gönderen / alıcı","Ne için","Gelir","Gider","Havale masrafı","Bakiye"]];let run=r2(+S.kasa0||0);K.push(["","Devreden","","","Açılış bakiyesi","","","",run]);
  kasaEntries().forEach(e=>{run=r2(run+e.g-e.c-e.hm);K.push([e.d,e.tur,e.cat,e.kim||"",e.ne||"",e.g||"",e.c||"",e.hm||"",run])});
  const EU=[["Daire No","Durumu","Ad soyad","Telefon","E-posta","Giriş tarihi","Çıkış tarihi","Aidat + ısınma borcu",EK+" borcu","Eski dönem borcu","Toplam","Not"]];
  [...eskiler()].sort((a,b)=>a.n-b.n||(a.cik<b.cik?-1:1)).forEach(e=>{const h="e:"+e.id;EU.push([e.n,uyeDurum(e),e.ad||"",e.tel||"",e.email||"",e.gir||"",e.cik||"",balanceBy(h,"aidat"),balanceBy(h,"ek"),balanceBy(h,"eski"),balance(h),e.not||""])});
  return Object.assign({"Daireler":D,"Hareketler":H,"Giderler":G,"Gelir Gider":K},EU.length>1||S.eskiVar?{"Eski Üyeler":EU}:{})}
/* İlk kurulum (yalnızca #kurulum adresiyle açılır, sunucu bir kez kabul eder) */
async function setupData(k){const o=await (await fetch("kurulum-verisi.json",{cache:"no-store"})).json(),raw=b64d(k.replace(/-/g,"+").replace(/_/g,"/"));
  const key=await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);return decJson(key,o.i,o.c)}
async function setupForm(k){let kurulu=false,pre=null;loginMsg("Kurulum hazırlanıyor…","info");try{kurulu=(await api("durum")).kurulu}catch(e){return loginMsg(e.message)}
  if(kurulu)return loginMsg("Kurulum daha önce yapılmış. Yönetim hesabıyla giriş yapın.","info");
  if(k)try{pre=await setupData(k);if(!pre.users||!pre.rows)pre=null}catch(e){pre=null}loginMsg("");
  modal("Portal kurulumu",`<form id="fSetup" class="form"><p class="hint" style="margin:0">Yönetim hesabını oluşturun ve başlangıç verisini (.json yedek dosyası) seçin. Bu işlem bir kez yapılır.</p>
    <div><label for="su">Yönetim kullanıcı adı</label><input type="text" id="su" value="yonetim" autocapitalize="none"></div>
    <div><label for="sp1">Şifre (en az 8 karakter)</label><input type="password" id="sp1" autocomplete="new-password"></div><div><label for="sp2">Şifre tekrar</label><input type="password" id="sp2" autocomplete="new-password"></div>
    ${pre?`<div class="msg ok">Başlangıç verisi hazır: ${Object.keys(pre.users).length} daire, ${pre.gider.length} gider, ${dd(String(pre.finV||"").slice(0,10))} itibarıyla.</div>`:`<div><label for="sf">Başlangıç verisi</label>${fileIn("sf",".json,application/json")}</div>`}<div class="msg err" id="sE" hidden></div><button class="primary" type="submit">Kurulumu tamamla</button></form>`);
  $("fSetup").onsubmit=async e=>{e.preventDefault();const er=t=>{$("sE").textContent=t;$("sE").hidden=false},u=$("su").value.trim(),p=$("sp1").value,f=pre?null:$("sf").files[0];
    if(p.length<8)return er("Şifre en az 8 karakter olmalı.");if(p!==$("sp2").value)return er("Şifreler aynı değil.");if(!pre&&!f)return er("Başlangıç verisi dosyasını seçin.");
    let v=pre;if(!v)try{const o=JSON.parse(await f.text());v=o&&o.veri||o;if(!v.users||!v.rows)throw 0}catch(x){return er("Bu dosya portal verisi değil.")}
    v.adminU=u;const sb=$("fSetup").querySelector("[type=submit]");sb.disabled=true;sb.textContent="Kuruluyor…";
    try{const j=await api("kurulum",{u,p,veri:v,url:baseUrl()});if(!j.ok)return er(j.hata||"Kurulum yapılamadı");closeModal();history.replaceState(null,"",baseUrl());enterApp(j);onlineSave();toast("Kurulum tamamlandı")}
    catch(x){er(x.message)}finally{sb.disabled=false;sb.textContent="Kurulumu tamamla"}}}

/* ---------- Telefon bildirimleri (Web Push: iPhone ana ekran uygulaması, Android, bilgisayar) ---------- */
let PUSH={state:"",pub:"",sub:null},VAPID=null;
const pushOK=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const b64u=u=>b64e(u).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64uD=s=>{s=String(s).replace(/-/g,"+").replace(/_/g,"/");return b64d(s+"===".slice((s.length+3)%4))};
const u8cat=(...a)=>{const o=new Uint8Array(a.reduce((s,x)=>s+x.length,0));let i=0;a.forEach(x=>{o.set(x,i);i+=x.length});return o};
const utf8=s=>new TextEncoder().encode(s);
async function hmac(k,d){const key=await crypto.subtle.importKey("raw",k,{name:"HMAC",hash:"SHA-256"},false,["sign"]);return new Uint8Array(await crypto.subtle.sign("HMAC",key,d))}
/* RFC 8291 (aes128gcm): bildirim içeriği yalnızca alıcı cihazın açabileceği şekilde şifrelenir */
async function wpEncrypt(sub,text){const ua=b64uD(sub.p256dh),auth=b64uD(sub.auth),one=new Uint8Array([1]);
  const kp=await crypto.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},true,["deriveBits"]);
  const as=new Uint8Array(await crypto.subtle.exportKey("raw",kp.publicKey));
  const uk=await crypto.subtle.importKey("raw",ua,{name:"ECDH",namedCurve:"P-256"},false,[]);
  const sh=new Uint8Array(await crypto.subtle.deriveBits({name:"ECDH",public:uk},kp.privateKey,256));
  const ikm=await hmac(await hmac(auth,sh),u8cat(utf8("WebPush: info\0"),ua,as,one));
  const salt=crypto.getRandomValues(new Uint8Array(16)),prk=await hmac(salt,ikm);
  const cek=(await hmac(prk,u8cat(utf8("Content-Encoding: aes128gcm\0"),one))).slice(0,16),nonce=(await hmac(prk,u8cat(utf8("Content-Encoding: nonce\0"),one))).slice(0,12);
  const key=await crypto.subtle.importKey("raw",cek,"AES-GCM",false,["encrypt"]);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:nonce},key,u8cat(utf8(text),new Uint8Array([2]))));
  return u8cat(salt,new Uint8Array([0,0,16,0,65]),as,ct)}
async function vapidJwt(aud){const sub=location.protocol==="https:"?location.origin+location.pathname.replace(/[^/]*$/,""):"https://swindlerwest.github.io/asiyan-portal-demo/";
  const h=b64u(utf8(JSON.stringify({typ:"JWT",alg:"ES256"}))),c=b64u(utf8(JSON.stringify({aud,exp:Math.floor(Date.now()/1000)+12*3600,sub})));
  const sig=new Uint8Array(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},VAPID.key,utf8(h+"."+c)));return `vapid t=${h}.${c}.${b64u(sig)}, k=${VAPID.pub}`}
async function vapidHazirla(){let j=await api("pushListe");if(!j.ok)throw new Error(j.hata||"Bildirim listesi alınamadı");
  if(!j.pub||!j.jwk){const kp=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]);
    const pub=b64u(new Uint8Array(await crypto.subtle.exportKey("raw",kp.publicKey))),jwk=await crypto.subtle.exportKey("jwk",kp.privateKey);
    const r=await api("pushAnahtar",{pub,jwk});if(!r.ok)throw new Error(r.hata);j=await api("pushListe")}
  VAPID={pub:j.pub,key:await crypto.subtle.importKey("jwk",j.jwk,{name:"ECDSA",namedCurve:"P-256"},false,["sign"])};return j}
async function swReg(){let r=await navigator.serviceWorker.getRegistration();if(!r)r=await navigator.serviceWorker.register("sw.js");return r}
const subKey=s=>{try{return b64u(new Uint8Array(s.options.applicationServerKey))}catch(e){return""}};
function cihazAd(){const u=navigator.userAgent;return(/iphone/i.test(u)?"iPhone":/ipad/i.test(u)?"iPad":/android/i.test(u)?"Android":/windows/i.test(u)?"Windows":/mac/i.test(u)?"Mac":"Cihaz")+(standalone()?" · uygulama":" · tarayıcı")}
async function pushInit(){if(MODE!=="online"||!SES)return;
  if(!pushOK()){PUSH.state=isIOS()&&!standalone()?"ios":"yok";return pushRender()}
  if(Notification.permission==="denied"){PUSH.state="engel";return pushRender()}
  try{const p=await api("pushPub");PUSH.pub=p.pub||"";if(!PUSH.pub&&SES.rol==="admin"){await vapidHazirla();PUSH.pub=VAPID.pub}
    const s=await (await swReg()).pushManager.getSubscription();PUSH.sub=s;
    if(s&&Notification.permission==="granted"&&subKey(s)===PUSH.pub){PUSH.state="acik";api("pushAbone",{sub:s.toJSON(),cihaz:cihazAd()}).catch(()=>{})}else PUSH.state="kapali"}
  catch(e){PUSH.state="kapali"}pushRender()}
function pushInner(){const st=PUSH.state;if(!st||st==="yok")return"";
  if(st==="ios")return`<div><b>Telefon bildirimleri</b><div class="hint">iPhone'da bildirim almak için önce uygulamayı ana ekrana ekleyin: Safari'de Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye dokunun. Ana ekrandaki Aşiyan simgesinden açıp giriş yapınca bildirimleri buradan açabilirsiniz (iOS 16.4 ve üstü).</div></div>`;
  if(st==="engel")return`<div><b>Bildirim izni kapalı</b><div class="hint">${isIOS()?"Ayarlar > Bildirimler > Aşiyan bölümünden":"Tarayıcı ayarlarından bu siteye"} bildirim izni verin, sonra sayfayı yenileyin.</div></div>`;
  if(st==="acik")return`<div><b>Bildirimler açık ✓</b><div class="hint">${SES&&SES.rol==="admin"?"Yönetim bildirimleri ve denemeler bu cihaza gelir.":"Duyurular, aidat hatırlatmaları ve ödeme onayları bu cihaza gelir."}</div></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="ghost sm" data-pushoff="1">Kapat</button></div>`;
  return`<div><b>Telefon bildirimleri</b><div class="hint">${SES&&SES.rol==="admin"?"Bu cihazı yönetim cihazı olarak kaydedin; deneme bildirimleri buraya gelir.":"Duyurular, aidat hatırlatmaları ve ödeme onayları telefonunuza bildirim olarak gelsin."}</div></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="primary sm" data-pushon="1">Bildirimleri aç</button></div>`}
function pushRender(){const z=$("izBtn");if(z){z.innerHTML=izBtnText();z.className=(PUSH.state==="acik"?"ghost":"primary")+" sm"}
  const b=$("pushBox");if(!b)return;const h=pushInner();b.innerHTML=h;b.hidden=!h}
const izBtnText=()=>PUSH.state==="acik"?"🔔 Bildirimler açık ✓":"🔔 Bildirimlere izin ver";
/* Sakin: ilk girişte bir kez, sonra yönetim istedikçe bildirim izni penceresi */
const IZIN_KEY="asiyan-bildirim-sor";
function izinSorBelki(){if(MODE!=="online"||!SES||SES.rol==="admin"||!who)return;const st=PUSH.state;if(!st||st==="acik"||st==="yok")return;
  if(!$("modal").hidden)return;const istek=+(S.pushIstek||0);let g=null;try{g=JSON.parse(localStorage.getItem(IZIN_KEY)||"null")}catch(e){}
  if(g&&(+g.i||0)>=istek)return;try{localStorage.setItem(IZIN_KEY,JSON.stringify({i:istek,t:Date.now()}))}catch(e){}izinPenceresi()}
function izinPenceresi(elle){const st=PUSH.state;if(st==="yok"){if(elle)toast("Bu tarayıcı telefon bildirimlerini desteklemiyor");return}
  const yazi='<p style="margin:0 0 12px">Duyurular, aidat hatırlatmaları, ödeme onayları ve talep cevapları telefonunuza bildirim olarak gelsin. Telefon kilitliyken de görünür.</p>';
  if(st==="acik"){modal("Bildirimler",`<p style="margin:0 0 14px">Bildirimler bu telefonda açık ✓</p><div class="row"><button class="primary" id="izTamam">Tamam</button><button class="ghost" id="izKapat">Bildirimleri kapat</button></div>`);
    $("izTamam").onclick=closeModal;$("izKapat").onclick=()=>{closeModal();pushKapat()};return}
  if(st==="ios"){modal("Bildirimlere izin verin",yazi+`<p style="margin:0 0 6px"><b>iPhone'da önce uygulamayı ana ekrana ekleyin:</b></p><ol style="margin:0 0 14px;padding-left:20px;line-height:1.6"><li>Safari'de alttaki <b>Paylaş</b> düğmesine dokunun.</li><li><b>Ana Ekrana Ekle</b>'yi seçin.</li><li>Ana ekrandaki <b>Aşiyan</b> simgesinden açıp giriş yapın, çıkan pencerede <b>Bildirimlere izin ver</b>'e dokunun.</li></ol><div class="row"><button class="primary" id="izTamam">Anladım</button></div>`);
    $("izTamam").onclick=closeModal;return}
  if(st==="engel"){modal("Bildirim izni kapalı",`<p style="margin:0 0 12px">Bu telefonda bildirim izni daha önce kapatılmış.</p><p style="margin:0 0 14px">${isIOS()?"<b>Ayarlar > Bildirimler > Aşiyan</b> bölümünden <b>Bildirimlere İzin Ver</b>'i açın, sonra uygulamayı kapatıp yeniden açın.":"Tarayıcıda adres çubuğunun solundaki simgeye dokunun, <b>Bildirimler</b>'i <b>İzin ver</b> yapın, sonra sayfayı yenileyin."}</p><div class="row"><button class="primary" id="izTamam">Tamam</button></div>`);
    $("izTamam").onclick=closeModal;return}
  modal("Bildirimlere izin verin",yazi+`<div class="row"><button class="primary" id="izVer">🔔 Bildirimlere izin ver</button><button class="ghost" id="izSonra">Daha sonra</button></div><p class="hint" style="margin:12px 0 0">Daha sonra açmak için ana sayfanın en altındaki "Bildirimlere izin ver" düğmesini kullanabilirsiniz.</p>`);
  $("izVer").onclick=()=>{closeModal();pushAc()};$("izSonra").onclick=closeModal}
const pushCard=()=>MODE==="online"?`<div class="card inst" id="pushBox"${pushInner()?"":" hidden"}>${pushInner()}</div>`:"";
async function pushAc(){let perm;try{perm=await Notification.requestPermission()}catch(e){perm=Notification.permission}
  if(perm!=="granted"){PUSH.state=perm==="denied"?"engel":"kapali";pushRender();return toast("Bildirim izni verilmedi")}
  try{if(!PUSH.pub){const p=await api("pushPub");PUSH.pub=p.pub||"";if(!PUSH.pub&&SES.rol==="admin"){await vapidHazirla();PUSH.pub=VAPID.pub}}
    if(!PUSH.pub)throw new Error("Yönetim bildirimleri henüz etkinleştirmedi.");
    const reg=await swReg();let s=await reg.pushManager.getSubscription();if(s&&subKey(s)!==PUSH.pub){await s.unsubscribe();s=null}
    if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uD(PUSH.pub)});
    const j=await api("pushAbone",{sub:s.toJSON(),cihaz:cihazAd()});if(!j.ok)throw new Error(j.hata);
    PUSH.sub=s;PUSH.state="acik";toast("Bildirimler açıldı");if(SES.rol==="admin"&&$("pushAb"))pushListLoad()}catch(e){toast(e.message||"Bildirimler açılamadı")}pushRender()}
async function pushKapat(){try{const s=await (await swReg()).pushManager.getSubscription();if(s){await api("pushSil",{endpoint:s.endpoint}).catch(()=>{});await s.unsubscribe()}}catch(e){}
  PUSH.state="kapali";PUSH.sub=null;pushRender();toast("Bu cihazda bildirimler kapatıldı");if($("pushAb"))pushListLoad()}
document.addEventListener("click",e=>{if(e.target.closest("[data-pushon]"))pushAc();else if(e.target.closest("[data-pushoff]"))pushKapat()});
/* Yönetim: hedefe göre kişiye özel bildirim hazırlayıp gönderir */
const izImza=async(sir,b,s)=>b64u(await hmac(utf8(sir),utf8(b+"."+s))).slice(0,16);
async function pushSend(target,title,body,n,tur){const j=await vapidHazirla();let subs=j.aboneler||[];
  if(target==="yonetim")subs=subs.filter(s=>s.rol==="admin");else{subs=subs.filter(s=>s.rol!=="admin");if(target==="daire")subs=subs.filter(s=>s.n===n);if(target==="borclu")subs=subs.filter(s=>balance(s.n)>0.5)}
  if(!subs.length)return{gonderilen:0,toplam:0,msg:"Bu hedefte bildirimleri açmış cihaz yok."};
  const aud={};for(const s of subs){const o=new URL(s.endpoint).origin;if(!aud[o])aud[o]=await vapidJwt(o)}
  const b=rnd(12),items=[];for(const s of subs){const txt=String(body).replace(/\{no\}/g,s.n||"").replace(/\{borc\}/g,tl(Math.max(balance(s.n),0)));
    const iz=j.sir?{b,s:s.id,r:await izImza(j.sir,b,s.id)}:null;
    items.push({id:s.id,vapid:aud[new URL(s.endpoint).origin],b64:b64e(await wpEncrypt(s,JSON.stringify({title,body:txt,url:"./",tag:"asiyan-"+b,iz})))})}
  const r=await api("pushGonder",{items,kayit:{b,tur:tur||"elle",hedef:target==="daire"?"daire "+n:target,baslik:title,metin:String(body)}});if(!r.ok)throw new Error(r.hata||"Gönderilemedi");
  if($("pushGec"))setTimeout(pushGecLoad,4000);
  const fail=r.sonuc.filter(x=>x.kod>=300&&x.kod!==404&&x.kod!==410);
  return{gonderilen:r.gonderilen,toplam:items.length,fail,msg:`${r.gonderilen} cihaza gönderildi`+(r.silinen?` · ${r.silinen} eski abonelik silindi`:"")+(fail.length?` · ${fail.length} hata (${fail[0].kod})`:"")}}
const pushSessiz=(t,b,n,tur)=>{if(MODE==="online"&&SES&&SES.rol==="admin")pushSend("daire",t,b,n,tur).catch(()=>{})};
async function pushListLoad(){try{const j=await vapidHazirla(),L=j.aboneler||[],d=L.filter(s=>s.rol!=="admin"),y=L.filter(s=>s.rol==="admin");
  if($("pushAb"))$("pushAb").innerHTML=`Bildirim açan: <b>${new Set(d.map(s=>s.n)).size} daire</b> (${d.length} cihaz) · yönetim: <b>${y.length} cihaz</b>`+(d.length?`<br><span class="hint">Daireler: ${[...new Set(d.map(s=>s.n))].sort((a,b)=>a-b).join(", ")}</span>`:"")}
  catch(e){if($("pushAb"))$("pushAb").textContent=e.message}}
const pgHedef=h=>({tum:"Tüm daireler",borclu:"Borçlu daireler",yonetim:"Yönetim cihazları"}[h]||(/^daire \d+$/.test(h)?"Daire "+h.slice(6):h||""));
const pgTur={duyuru:"Duyuru",talep:"Talep cevabı",odeme:"Ödeme onayı"};
const pgSaat=t=>new Date(t).toLocaleString("tr-TR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
async function pushGecLoad(){const el=$("pushGec");if(!el)return;if(!el.innerHTML)el.innerHTML='<div class="hint">Yükleniyor…</div>';
  try{const j=await api("pushGecmis");if(!j.ok)throw new Error(j.hata||"Liste alınamadı");if(!$("pushGec"))return;const G=j.gecmis||[];
    if(!G.length){el.innerHTML='<div class="hint">Henüz bildirim gönderilmedi.</div>';return}
    const acik=new Set([...el.querySelectorAll("details[open]")].map(d=>d.dataset.b));
    el.innerHTML=G.map(g=>{const it=g.items||[],U=g.ulasti||{},A=g.acildi||{},gid=it.filter(x=>x.kod<300).length,u=it.filter(x=>U[x.s]||A[x.s]).length,a=it.filter(x=>A[x.s]).length;
      const rows=it.slice().sort((x,y)=>(x.n||0)-(y.n||0)).map(x=>{const st=x.kod>=300?`<span class="pill bad">Gönderilemedi (${x.kod})</span>`:A[x.s]?`<span class="pill ok">Açıldı ${pgSaat(A[x.s])}</span>`:U[x.s]?`<span class="pill tag">Ulaştı ${pgSaat(U[x.s])}</span>`:`<span class="pill src">Henüz ulaşmadı</span>`;
        return `<tr><td>${x.rol==="admin"?"Yönetim":"Daire "+x.n}</td><td>${esc(x.cihaz||"")}</td><td>${st}</td></tr>`}).join("");
      return `<details data-b="${esc(g.b)}"${acik.has(g.b)?" open":""} style="border:1px solid var(--line);border-radius:10px;padding:10px 12px"><summary style="cursor:pointer;list-style:none"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div style="min-width:0"><b>${esc(g.baslik)}</b> <span class="hint">· ${pgSaat(g.ts)} · ${esc(pgHedef(g.hedef))}${pgTur[g.tur]?" · "+pgTur[g.tur]:""}</span><div class="hint" style="overflow-wrap:anywhere">${esc(g.metin)}</div></div>
        <div class="row" style="gap:6px;flex-wrap:wrap;align-items:flex-start"><span class="pill src">${gid} cihaz</span><span class="pill tag">${u} ulaştı</span><span class="pill ok">${a} açıldı</span></div></div></summary>
        <div class="tbl"><table><thead><tr><th>Kime</th><th>Cihaz</th><th>Durum</th></tr></thead><tbody>${rows}</tbody></table></div></details>`}).join("")}
  catch(e){if($("pushGec"))el.innerHTML=`<div class="hint">${esc(e.message)}</div>`}}
function renderPush(b){const tpl={tum:"",borclu:"Daire {no} için güncel borcunuz {borc}. Ödeme bilgileri uygulamanın ana sayfasında.",daire:"",yonetim:"Deneme bildirimi: Aşiyan Evleri bildirimleri çalışıyor."};
  b.innerHTML=`<div class="card inst" id="pushBox" style="margin-bottom:14px"></div>
  <form id="fPush" class="form"><h3>Telefon bildirimi gönder</h3><div class="hint" id="pushAb">Abone cihazlar yükleniyor…</div>
    <div class="grid2"><div><label for="pht">Kime</label><select id="pht"><option value="tum">Bildirimleri açan tüm daireler</option><option value="borclu">Borcu olan daireler (kişiye özel tutarla)</option><option value="daire">Tek daire</option><option value="yonetim">Yönetim cihazları (deneme)</option></select></div>
      <div id="phnW" hidden><label for="phn">Daire no</label><input type="number" id="phn" min="1" max="63" placeholder="ör. 23"></div></div>
    <div><label for="phb">Başlık</label><input type="text" id="phb" value="Yönetimden"></div>
    <div><label for="phm">Metin</label><textarea id="phm" rows="3" style="width:100%;font:inherit;padding:10px 12px;border:1px solid #B9C3D0;border-radius:8px"></textarea><div class="hint">{no} daire numarasına, {borc} o dairenin güncel borcuna dönüşür.</div></div>
    <div class="msg" id="phR" hidden></div><div class="row"><button class="primary" type="submit">Gönder</button></div>
    <p class="hint" style="margin:0">Bildirim yalnızca uygulamada "Bildirimleri aç" diyen cihazlara gider. iPhone'da uygulamanın ana ekrana eklenmiş olması gerekir.</p></form>
  <div class="form" style="margin-top:22px"><h3 style="margin:0">İzin penceresi</h3>
    <p class="hint" style="margin:0">Her sakin ilk girişte bir kez "Bildirimlere izin ver" penceresi görür. Bildirimleri hâlâ açmamış olanlara pencereyi yeniden göstermek için düğmeye basın: uygulamayı bir sonraki açışlarında (açıksa bir dakika içinde) karşılarına çıkar. Bildirimi açmış olanlar görmez.</p>
    <div class="row" style="align-items:center;gap:10px"><button class="ghost" type="button" id="izIstek">İzin penceresini tekrar göster</button><span class="hint" id="izSon">${S.pushIstek?"Son istek: "+pgSaat(S.pushIstek):""}</span></div></div>
  <div class="form" style="margin-top:22px"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Gönderilen bildirimler</h3><button class="ghost sm" type="button" id="pgY">Yenile</button></div>
    <p class="hint" style="margin:0"><b>Ulaştı</b>: bildirim telefona geldi ve kilit ekranında ya da bildirimlerde göründü. <b>Açıldı</b>: kişi bildirime dokunup uygulamayı açtı. Kilit ekranında okuyup dokunmayanlar "ulaştı" olarak kalır; telefon kapalıysa internete bağlanınca ulaşır (24 saate kadar).</p>
    <div id="pushGec" style="display:flex;flex-direction:column;gap:8px"></div></div>`;
  pushRender();pushListLoad();pushGecLoad();$("pgY").onclick=pushGecLoad;
  $("izIstek").onclick=()=>{S.pushIstek=Date.now();save();$("izSon").textContent="Son istek: "+pgSaat(S.pushIstek);toast("Bildirimi açmamış sakinler izin penceresini yeniden görecek")};
  $("pht").onchange=()=>{const v=$("pht").value;$("phnW").hidden=v!=="daire";const m=$("phm").value.trim();if(!m||Object.values(tpl).includes(m))$("phm").value=tpl[v]||""};
  $("fPush").onsubmit=async e=>{e.preventDefault();const R=$("phR"),show=(t,c)=>{R.className="msg "+c;R.textContent=t;R.hidden=false},tg=$("pht").value,n=parseNo($("phn").value),t=$("phb").value.trim()||"Yönetimden",m=$("phm").value.trim();
    if(!m)return show("Metni yazın.","err");if(tg==="daire"&&!n)return show("Daire numarasını yazın.","err");
    const sb=$("fPush").querySelector("[type=submit]");sb.disabled=true;sb.textContent="Gönderiliyor…";
    try{const r=await pushSend(tg,t,m,n);show(r.msg,r.gonderilen?"ok":"info")}catch(x){show(x.message,"err")}finally{sb.disabled=false;sb.textContent="Gönder"}}}


/* ---------- Hesaplar (banka, kasa, iş avansı), virman, gecikme bedeli, silinenler ---------- */
const HTUR={banka:"Banka",kasa:"Kasa",avans:"İş avansı"};
function hesapPrep(){
  if(!Array.isArray(S.hesap)||!S.hesap.length)S.hesap=[{id:"banka",ad:"Akbank",tur:"banka",ac:0,acT:""},{id:"kasa",ad:"Merkez kasa",tur:"kasa",ac:0,acT:""}];
  if(!Array.isArray(S.virman))S.virman=[];if(!Array.isArray(S.cop))S.cop=[];
  const G=S.gecikme||{};S.gecikme={oran:Math.min(GK_MAX,G.oran!=null?+G.oran:GK_MAX),turler:Object.assign({aidat:true,ek:false,eski:false},G.turler||{},G.oto==null?{ek:false}:{}),bas:G.bas||"2026-12-01",gun:+G.gun||0,oto:G.oto==null?true:!!G.oto,muaf:G.muaf||{},son:G.son||""};
}
const hAd=id=>{hesapPrep();const h=S.hesap.find(x=>x.id===id);return h?h.ad:"Banka"};
const hesapOpts=sel=>{hesapPrep();return S.hesap.map(h=>`<option value="${h.id}"${h.id===sel?" selected":""}>${esc(h.ad)} · ${HTUR[h.tur]||""}</option>`).join("")};
const hSec=id=>($(id)&&$(id).value)||"banka";
function copAt(tur,x,ek){hesapPrep();if(!x)return;S.cop.unshift(Object.assign({id:rnd(8),tur,ts:Date.now(),d:today(),x:JSON.parse(JSON.stringify(x))},ek||{}));S.cop=S.cop.slice(0,300)}

/* Bir hesabın hareketleri (giren / çıkan) ve açılış bakiyesi */
function hesapEntries(id){hesapPrep();const h=S.hesap.find(x=>x.id===id),E=[];if(!h)return{ac:0,E};
  const ana=id==="banka",ac=ana?r2(+S.kasa0||0):0;
  if(!ana&&+h.ac)E.push({d:h.acT||"2000-01-01",tur:"Açılış",a:"Açılış bakiyesi",g:Math.max(+h.ac,0),c:Math.max(-h.ac,0)});
  hedefler().forEach(n=>hedefRows(n).forEach(x=>{if((x.h||"banka")!==id)return;
    if(x.iade&&+x.t>0)E.push({d:x.d,tur:"Ödeme",a:hedefAd(n)+" · "+(x.a||"Aidat iadesi"),g:0,c:+x.t});
    if(x.k==="Ödeme"&&+x.o>0&&!x.nk)E.push({d:x.d,tur:"Üye tahsilat",a:hedefAd(n)+(typeof n==="string"?"":" · "+(S.users[n].ad||""))+(x.a?" · "+x.a:""),g:+x.o,c:0,hd:n,row:x})}));
  S.gider.forEach(g=>{if((g.h||"banka")!==id)return;const d=gDate(g);
    E.push({d,tur:"Ödeme",a:g.k+(g.f&&g.f!==g.k?" · "+g.f:"")+(g.a?" · "+g.a:""),g:0,c:+g.t||0,gid:g.id});
    if(+g.hm)E.push({d,tur:"Ödeme",a:"Havale masrafı · "+(g.f||g.k),g:0,c:+g.hm,gid:g.id,hm:1})});
  S.virman.forEach(v=>{if(v.from===id)E.push({d:v.d,tur:"Virman",a:hAd(v.to)+" hesabına · "+(v.a||""),g:0,c:+v.t,vid:v.id});
    if(v.to===id)E.push({d:v.d,tur:"Virman",a:hAd(v.from)+" hesabından · "+(v.a||""),g:+v.t,c:0,vid:v.id})});
  E.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.tur==="Açılış"?-1:b.tur==="Açılış"?1:(b.g-a.g));
  return{ac,E}}
function hesapBakiye(id,son){const{ac,E}=hesapEntries(id);return r2(E.filter(e=>!son||e.d<=son).reduce((s,e)=>s+e.g-e.c,ac))}

/* Banka dökümündeki "Kullanılabilir bakiye" satırı yakalanır, hesaplar sayfasında karşılaştırılır */
{const bi0=bankImport;bankImport=function(raw,name){try{hesapPrep();let t=NaN,d="";(raw||[]).slice(0,15).forEach(r=>{const a=String((r||[])[0]??"");
    if(/kullan[ıi]labilir bakiye|^bakiye$/i.test(a.trim()))t=parseMoney((r||[])[1]);if(/tarih aral/i.test(a)){const m=String(r[1]||"").match(/(\d{2}\.\d{2}\.\d{4})\s*$/);if(m)d=anyDate(m[1])}});
    if(t>=0&&!isNaN(t))S.bankaGercek={t:r2(t),d:d||today(),kaynak:name}}catch(e){}return bi0(raw,name)}}

let hSel="banka",hF={from:"",to:"",tur:""},hForm="";
function renderHesap(){hesapPrep();const b=$("aBody");if(!S.hesap.some(h=>h.id===hSel))hSel="banka";
  const t0=today(),from=hF.from||t0.slice(0,8)+"01",to=hF.to||t0,H=S.hesap.find(h=>h.id===hSel);
  let h=`<p class="hint" style="margin:0 0 10px">Her para hareketi bir hesaba bağlıdır: üye tahsilatları ve banka dökümünden gelen ödemeler bankaya, nakit işlemler kasaya yazılır. Hesaplar arası para geçişi (bankadan nakit çekme, iş avansı verme, avans iadesi) <b>virman</b> olarak girilir; site gelir-giderini değiştirmez.</p>
    <div class="sum3">${S.hesap.map(x=>{const v=hesapBakiye(x.id);return`<div style="cursor:pointer;${x.id===hSel?"border-color:var(--blue,#1457e8);box-shadow:0 0 0 2px #1457e833":""}" data-hsel="${x.id}"><small>${esc(HTUR[x.tur]||"")}</small><b style="color:var(${v<0?"--bad":"--ok"})">${v<0?"−":""}${tlK(Math.abs(v))}</b><div class="hint" style="margin:2px 0 0">${esc(x.ad)}</div></div>`}).join("")}</div>
    <div class="row" style="gap:6px;margin:6px 0 0"><button class="primary sm" data-hform="virman">${hForm==="virman"?"Formu kapat":"+ Virman"}</button><button class="ghost sm" data-hform="hesap">${hForm==="hesap"?"Formu kapat":"+ Hesap ekle"}</button>${hSel!=="banka"?`<button class="ghost sm" data-hform="duzen">${hForm==="duzen"?"Formu kapat":"Hesabı düzenle"}</button>`:`<button class="ghost sm" data-hform="duzen">${hForm==="duzen"?"Formu kapat":"Açılış bakiyesi"}</button>`}</div>`;
  if(hForm==="virman")h+=`<form id="fV" class="edit" style="margin-top:12px"><h3>Virman (hesaplar arası aktarım)</h3><div class="grid2">
      <div><label for="vf">Nereden</label><select id="vf">${hesapOpts("banka")}</select></div><div><label for="vt">Nereye</label><select id="vt">${hesapOpts(S.hesap.find(x=>x.tur==="kasa")?.id||"kasa")}</select></div>
      <div><label for="vm">Tutar (TL)</label><input type="text" id="vm" inputmode="decimal" placeholder="ör. 10.000,00"></div><div><label for="vd">Tarih</label><input type="text" id="vd" value="${dd(t0)}"></div>
      <div class="full"><label for="va">Açıklama</label><input type="text" id="va" placeholder="ör. Bankadan nakit çekildi, Şakir Alper iş avansı, avans iadesi"></div></div>
      <div class="row"><button class="primary sm" type="submit">Virmanı kaydet</button></div></form>`;
  if(hForm==="hesap")h+=`<form id="fH" class="edit" style="margin-top:12px"><h3>Yeni hesap</h3><div class="grid2">
      <div><label for="ha">Hesap adı</label><input type="text" id="ha" placeholder="ör. Şakir Alper iş avansı"></div><div><label for="ht">Tür</label><select id="ht"><option value="kasa">Kasa</option><option value="avans">İş avansı</option><option value="banka">Banka</option></select></div>
      <div><label for="hac">Açılış bakiyesi (TL)</label><input type="text" id="hac" inputmode="decimal" placeholder="0"></div><div><label for="hat">Açılış tarihi</label><input type="text" id="hat" value="${dd(t0)}"></div></div>
      <p class="hint" style="margin:0">İş avansı hesabı: kişiye verilen avansı virmanla bu hesaba aktarın, kişinin yaptığı harcamaları gider girerken ödeme yeri olarak bu hesabı seçin. Kalan bakiye kişinin elindeki (iade edeceği) paradır.</p>
      <div class="row"><button class="primary sm" type="submit">Hesabı ekle</button></div></form>`;
  if(hForm==="duzen")h+=hSel==="banka"?`<form id="fHd" class="edit" style="margin-top:12px"><h3>${esc(H.ad)} · açılış</h3><div class="grid2">
      <div><label for="hda">Banka adı</label><input type="text" id="hda" value="${esc(H.ad)}"></div><div><label for="hdac">Kayıtların başındaki bakiye (devreden)</label><input type="text" id="hdac" inputmode="decimal" value="${fmtIn(S.kasa0||0)}"></div></div>
      <p class="hint" style="margin:0">Bu tutar sitenin genel kasa devri olarak raporlarda da kullanılır.</p><div class="row"><button class="primary sm" type="submit">Kaydet</button></div></form>`
    :`<form id="fHd" class="edit" style="margin-top:12px"><h3>${esc(H.ad)}</h3><div class="grid2">
      <div><label for="hda">Hesap adı</label><input type="text" id="hda" value="${esc(H.ad)}"></div><div><label for="hdt">Tür</label><select id="hdt">${Object.entries(HTUR).map(([k,l])=>`<option value="${k}"${k===H.tur?" selected":""}>${l}</option>`).join("")}</select></div>
      <div><label for="hdac">Açılış bakiyesi (TL)</label><input type="text" id="hdac" inputmode="decimal" value="${fmtIn(H.ac||0)}"></div><div><label for="hdat">Açılış tarihi</label><input type="text" id="hdat" value="${dd(H.acT||t0)}"></div></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button>${hareketSay(H.id)?`<span class="hint">Hareketi olan hesap silinemez.</span>`:`<button class="ghost sm" type="button" id="hDel">Hesabı sil</button>`}</div></form>`;
  /* Bankayla karşılaştırma */
  if(H.tur==="banka"&&H.id==="banka"){const G=S.bankaGercek||{},pv=G.d?hesapBakiye("banka",G.d):hesapBakiye("banka"),fark=G.t!=null?r2(G.t-pv):null;
    const bg=S.bankPending.filter(x=>x.status!=="yoksay"),gg=S.giderPending.filter(x=>x.status!=="yoksay"),sum=a=>r2(a.reduce((s,x)=>s+(+x.t||0)+(+x.hm||0),0));
    h+=`<div class="edit" style="margin-top:14px"><h3>Bankayla karşılaştırma</h3><div class="grid2"><div><label for="bgt">Bankadaki bakiye (TL)</label><input type="text" id="bgt" inputmode="decimal" value="${G.t!=null?fmtIn(G.t):""}" placeholder="internet bankacılığındaki bakiye"></div><div><label for="bgd">Tarih</label><input type="text" id="bgd" value="${dd(G.d||t0)}"></div></div>
      <div class="row"><button class="ghost sm" id="bgK">Karşılaştır</button>${G.kaynak?`<span class="hint">Son döküm: ${esc(G.kaynak)}</span>`:""}</div>
      ${fark==null?`<p class="hint" style="margin:6px 0 0">Banka dökümü yüklediğinizde bakiye kendiliğinden buraya gelir.</p>`:`<div class="msg ${Math.abs(fark)<0.01?"ok":"info"}" style="margin-top:8px">${dd(G.d)} itibarıyla portal: <b>${tl(pv)}</b> · banka: <b>${tl(G.t)}</b> · fark: <b>${tl(fark)}</b>${Math.abs(fark)<0.01?" · Hesap bankayla tutuyor.":`<br>Fark şunlardan gelebilir: işlenmeyi bekleyen gelen havaleler (${bg.length} adet, ${tl(sum(bg))}), sınıflandırılmayı bekleyen giden ödemeler (${gg.length} adet, ${tl(sum(gg))}), yüklenmemiş bir döküm, ödeme yeri yanlış seçilmiş ya da silinmiş bir kayıt. <button class="linkbtn" data-gotab="banka">Banka hareketlerine git</button> · <button class="linkbtn" data-gotab="gider">Silinen giderler</button>`}</div>`}</div>`}
  /* Ekstre */
  const{ac,E}=hesapEntries(hSel);let run=r2(E.filter(e=>e.d<from).reduce((s,e)=>s+e.g-e.c,ac));const dev=run;
  const L=E.filter(e=>e.d>=from&&e.d<=to).map(e=>(run=r2(run+e.g-e.c),Object.assign({b:run},e))).filter(e=>!hF.tur||e.tur===hF.tur);
  const gS=r2(L.reduce((s,e)=>s+e.g,0)),cS=r2(L.reduce((s,e)=>s+e.c,0));
  h+=`<div class="edit" style="margin-top:14px"><div class="row" style="justify-content:space-between"><h3>${esc(H.ad)} ekstresi</h3><button class="ghost sm" id="hXls">Excel indir</button></div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><select id="hfT" style="width:auto"><option value="">Tüm hareketler</option>${["Üye tahsilat","Ödeme","Virman","Açılış"].map(x=>`<option${hF.tur===x?" selected":""}>${x}</option>`).join("")}</select>
      <input type="text" id="hfF" value="${dd(from)}" style="width:120px" aria-label="Başlangıç tarihi"><input type="text" id="hfTo" value="${dd(to)}" style="width:120px" aria-label="Bitiş tarihi"><button class="ghost sm" id="hfGo">Sorgula</button></div>
    <div class="sum3"><div><small>Devreden</small><b>${tl(dev)}</b></div><div><small>Giren / çıkan</small><b>${tlK(gS)} / ${tlK(cS)}</b></div><div><small>Dönem sonu</small><b>${tl(run)}</b></div></div>
    <div class="tbl"><table><thead><tr><th>Tarih</th><th>Hareket</th><th>Açıklama</th><th class="n">Giren</th><th class="n">Çıkan</th><th class="n">Bakiye</th><th></th></tr></thead><tbody>
    ${[...L].map((e,i)=>Object.assign({i},e)).reverse().map(e=>`<tr${e.c?' style="color:var(--bad)"':""}><td>${dd(e.d)}</td><td>${esc(e.tur)}</td><td>${esc(e.a)}</td><td class="n">${e.g?tl(e.g):""}</td><td class="n">${e.c?tl(e.c):""}</td><td class="n">${tl(e.b)}</td><td>${e.vid?`<button class="linkbtn" data-vdel="${e.vid}">Sil</button>`:ekstreSil(e)?`<button class="linkbtn" data-odel="${e.i}">${ekstreSil(e)}</button>`:""}</td></tr>`).join("")||`<tr><td colspan="7" class="hint">Bu aralıkta hareket yok.</td></tr>`}</tbody></table></div></div>`;
  if(H.tur==="avans"){const v=hesapBakiye(H.id);h+=`<div class="msg info" style="margin-top:10px">${esc(H.ad)}: ${v>0.005?`kişinin elinde <b>${tl(v)}</b> harcanmamış avans var (size borcu). İade ettiğinde ${esc(hAd("banka"))} hesabına virman girin, hesap kapanır.`:v<-0.005?`kişi avanstan <b>${tl(-v)}</b> fazla harcamış (alacağı var).`:"avans hesabı kapalı."}</div>`}
  /* Bankadan çekilen nakitler */
  const NK=S.gider.filter(g=>g.k==="Nakit harcama"&&(g.h||"banka")==="banka"&&g.src==="banka");
  if(NK.length&&S.hesap.some(x=>x.tur==="kasa"))h+=`<details style="margin-top:14px"><summary>Bankadan çekilip gider yazılmış nakitler (${NK.length})</summary><p class="hint">Bu tutarlar şu an gider sayılıyor. Para kasaya girdiyse "Kasaya aktar" deyin: gider kaydı virmana dönüşür, nakitten yapılan harcamaları sonra ödeme yeri <b>kasa</b> seçerek gider girersiniz.</p><div class="list">${NK.map(g=>`<div class="li"><div><div class="t">${dd(gDate(g))} · ${esc(g.ka||g.f||"Nakit")}</div><div class="hint">${esc(g.a||"")}</div></div><div class="row" style="gap:6px"><b>${tl(g.t)}</b><select data-nkh="${g.id}" style="width:auto">${S.hesap.filter(x=>x.tur!=="banka").map(x=>`<option value="${x.id}">${esc(x.ad)}</option>`).join("")}</select><button class="ghost sm" data-nk="${g.id}">Aktar</button></div></div>`).join("")}</div></details>`;
  b.innerHTML=h;
  b.querySelectorAll("[data-hsel]").forEach(x=>x.onclick=()=>{hSel=x.dataset.hsel;hForm=hForm==="duzen"?"":hForm;renderHesap()});
  b.querySelectorAll("[data-hform]").forEach(x=>x.onclick=()=>{hForm=hForm===x.dataset.hform?"":x.dataset.hform;renderHesap()});
  b.querySelectorAll("[data-gotab]").forEach(x=>x.onclick=()=>goAdmin(x.dataset.gotab));
  $("hfGo").onclick=()=>{hF={from:anyDate($("hfF").value)||"",to:anyDate($("hfTo").value)||"",tur:$("hfT").value};renderHesap()};$("hfT").onchange=$("hfGo").onclick;
  $("hXls").onclick=()=>hesapXls(H,dev,L,from,to);
  if($("fV"))$("fV").onsubmit=e=>{e.preventDefault();const f=$("vf").value,t=$("vt").value,m=parseMoney($("vm").value),d=anyDate($("vd").value);
    if(f===t)return toast("Nereden ve nereye aynı olamaz");if(!(m>0))return toast("Tutarı kontrol edin");if(!d)return toast("Tarihi kontrol edin");
    S.virman.push({id:rnd(8),d,from:f,to:t,t:r2(m),a:$("va").value.trim()});save();hForm="";renderHesap();toast(`${hAd(f)} → ${hAd(t)}: ${tl(m)} aktarıldı`)};
  if($("fH"))$("fH").onsubmit=e=>{e.preventDefault();const ad=$("ha").value.trim(),ac=$("hac").value.trim()?parseMoney($("hac").value):0;if(!ad)return toast("Hesap adını yazın");if(isNaN(ac))return toast("Açılış bakiyesini kontrol edin");
    const id=rnd(6);S.hesap.push({id,ad,tur:$("ht").value,ac:r2(ac),acT:anyDate($("hat").value)||t0});hSel=id;hForm="";save();renderHesap();toast(ad+" eklendi")};
  if($("fHd"))$("fHd").onsubmit=e=>{e.preventDefault();const ad=$("hda").value.trim(),ac=parseMoney($("hdac").value||"0");if(!ad||isNaN(ac))return toast("Ad ve tutarı kontrol edin");H.ad=ad;
    if(H.id==="banka")S.kasa0=r2(ac);else{H.ac=r2(ac);H.tur=$("hdt").value;H.acT=anyDate($("hdat").value)||t0}hForm="";save();renderHesap();toast("Hesap güncellendi")};
  if($("hDel"))$("hDel").onclick=()=>{const x=$("hDel");if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}S.hesap=S.hesap.filter(y=>y.id!==H.id);hSel="banka";hForm="";save();renderHesap()};
  if($("bgK"))$("bgK").onclick=()=>{const t=parseMoney($("bgt").value),d=anyDate($("bgd").value);if(isNaN(t)||!d)return toast("Bakiye ve tarihi kontrol edin");S.bankaGercek={t:r2(t),d,kaynak:"elle girildi"};save();renderHesap()};
  b.querySelectorAll("[data-vdel]").forEach(x=>x.onclick=()=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}const v=S.virman.find(y=>y.id===x.dataset.vdel);copAt("virman",v);S.virman=S.virman.filter(y=>y.id!==x.dataset.vdel);save();renderHesap();toast("Virman silindi · sayfanın altındaki Silinenler'den geri alınabilir")});
  ekstreBagla(b,L);
  b.querySelectorAll("[data-nk]").forEach(x=>x.onclick=()=>{const g=S.gider.find(y=>y.id===x.dataset.nk);if(!g)return;const to=b.querySelector(`[data-nkh="${g.id}"]`).value;copAt("gider",g);
    S.virman.push({id:rnd(8),d:gDate(g),from:"banka",to,t:r2(+g.t||0),a:"Bankadan nakit çekim"+(g.ka?" ("+g.ka+")":""),fp:g.fp||null});
    if(+g.hm)S.gider.push({id:rnd(6),p:g.p,d:g.d,k:"Banka masrafı",f:"Banka",a:"Nakit çekim masrafı",t:r2(g.hm),hm:0,src:"banka"});
    S.gider=S.gider.filter(y=>y.id!==g.id);save();renderHesap();toast(tl(g.t)+" "+hAd(to)+" hesabına aktarıldı")})}
const hareketSay=id=>hesapEntries(id).E.filter(e=>e.tur!=="Açılış").length;
async function hesapXls(H,dev,L,from,to){if(typeof ExcelJS==="undefined"&&typeof loadEJ==="function")try{await loadEJ()}catch(e){}
  const aoa=[[`AŞİYAN EVLERİ · ${H.ad} ekstresi · ${dd(from)} - ${dd(to)}`],[],["Tarih","Hareket","Açıklama","Giren","Çıkan","Bakiye"],["","Devreden","","","",dev],...L.map(e=>[dd(e.d),e.tur,e.a,e.g||"",e.c||"",e.b])];
  if(typeof XLSX!=="undefined"){const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!cols"]=[{wch:11},{wch:13},{wch:60},{wch:13},{wch:13},{wch:14}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Ekstre");XLSX.writeFile(wb,`${H.ad.replace(/[^\wçğıöşüÇĞİÖŞÜ]+/g,"-")}-ekstre-${from}-${to}.xlsx`);return}
  const csv=aoa.map(r=>r.map(v=>`"${String(v).replace(/^(?=[=+@\t\r]|-\D)/,"'").replace(/"/g,'""')}"`).join(";")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv"}));a.download=H.ad+"-ekstre.csv";a.click()}

/* ---------- Gecikme bedeli: hesaplanır, yönetim isterse yansıtır ---------- */
const gunFark=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const aySonu=d=>{const[y,m]=String(d).split("-").map(Number);return y+"-"+pad(m)+"-"+pad(new Date(y,m,0).getDate())};
/* Vade: aidat/ısınma satırının tarihi ait olduğu aydır, borç bir sonraki ay istenir; son ödeme günü istendiği ayın son günü (ya da ayarlanan gün). Demirbaş/eski dönem satırı istendiği ayın tarihini taşır. */
const GK_MAX=5; /* KMK md. 20: aylık %5, üstü uygulanamaz */
const ayEkle=(d,k)=>{const[y,m]=String(d).split("-").map(Number),t=new Date(y,m-1+k,1);return t.getFullYear()+"-"+pad(t.getMonth()+1)+"-01"};
function vadeOf(x){if(x.so)return x.so;const g=+S.gecikme.gun||0,ist=rowTur(x)==="aidat"?ayEkle(x.d,1):String(x.d).slice(0,8)+"01";return g>0?ist.slice(0,8)+pad(Math.min(g,28)):aySonu(ist)}
/* Gecikme işleyen borç: tahakkuk satırları. Bakiye düzeltme, gecikme bedeli ve iade satırlarına işlemez. */
const gkBorc=x=>+x.t>0&&!x.gz&&!/düzeltme|gecikme|iade/i.test(x.k||"");
const GTUR={aidat:"Aidat + ısınma",ek:EK,eski:ESKI};
function gecikmeHesap(n,son){hesapPrep();const G=S.gecikme,r=(+G.oran||0)/100/30,bas=G.bas||"2000-01-01",R={};son=son||today();
  ["aidat","ek","eski"].forEach(tur=>{const all=(S.rows[n]||[]).filter(x=>rowTur(x)===tur),rows=all.filter(x=>!x.gz&&x.d<=son);
    const ev=[...rows.filter(gkBorc).map(x=>({d:x.d,borc:+x.t,st:[vadeOf(x),bas].sort()[1]})),...rows.filter(x=>+x.o>0).map(x=>({d:x.d,od:+x.o}))]
      .sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.borc?-1:1));
    const open=[];let faiz=0,kredi=0;
    const acc=to=>open.forEach(o=>{const fr=o.last&&o.last>o.st?o.last:o.st,g=gunFark(fr,to);if(g>0&&o.rem>0.005)faiz+=o.rem*r*g;if(!o.last||to>o.last)o.last=to});
    ev.forEach(e=>{acc(e.d);if(e.borc){let rem=e.borc;const u=Math.min(kredi,rem);kredi-=u;rem-=u;if(rem>0.005)open.push({rem,st:e.st,last:null})}
      else{let a=e.od;for(const o of open){if(a<=0)break;const u=Math.min(a,o.rem);o.rem-=u;a-=u}while(open.length&&open[0].rem<=0.005)open.shift();kredi+=a}});
    acc(son);
    const yans=r2(all.filter(x=>x.gz).reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0)),asil=r2(open.reduce((s,o)=>s+o.rem,0)-kredi);
    R[tur]={asil,faiz:G.turler[tur]?r2(faiz):0,yans,kalan:G.turler[tur]?Math.max(0,r2(faiz-yans)):0}});
  R.top={asil:r2(R.aidat.asil+R.ek.asil+R.eski.asil),yans:r2(R.aidat.yans+R.ek.yans+R.eski.yans),kalan:r2(R.aidat.kalan+R.ek.kalan+R.eski.kalan)};return R}
function gecikmeYansit(n){if(S.gecikme.oto){const b=balance(n);delete S.gecikme.muaf[n];gecikmeOtoDaire(n);return r2(balance(n)-b)}const R=gecikmeHesap(n),o=S.gecikme.oran;let t=0;["aidat","ek","eski"].forEach(tur=>{const k=R[tur].kalan;if(k>=0.01){t+=k;
  S.rows[n].push({id:rnd(6),d:today(),k:"Gecikme bedeli",tur,a:`${GTUR[tur]} gecikme tazminatı (aylık %${String(o).replace(".",",")}) · ${dd(today())} itibarıyla`,t:k,o:0,gz:1})}});return r2(t)}
function gecikmeKaldir(n){const g=(S.rows[n]||[]).filter(x=>x.gz);if(S.gecikme.oto)S.gecikme.muaf[n]=1;if(!g.length)return 0;copAt("gecikme",g,{n});S.rows[n]=S.rows[n].filter(x=>!x.gz);return r2(g.reduce((s,x)=>s+(+x.t||0),0))}
/* Otomatik: her dairede tür başına tek "Gecikme bedeli" satırı, her gün baştan hesaplanan tutara eşitlenir (faize faiz yok, yalnız asıl borç, en çok aylık %5). Yönetimin "Kaldır" dediği daire muaf kalır. */
function gecikmeOtoDaire(n,son){const G=S.gecikme;son=son||today();let ch=false;const elle=(S.rows[n]||[]).filter(x=>x.gz&&!x.gzo);
  if(G.muaf[n]){const o=S.rows[n].filter(x=>x.gzo);if(o.length){S.rows[n]=S.rows[n].filter(x=>!x.gzo);ch=true}return ch}
  const R=gecikmeHesap(n,son);["aidat","ek","eski"].forEach(tur=>{const el=r2(elle.filter(x=>rowTur(x)===tur).reduce((s,x)=>s+(+x.t||0),0)),t=G.turler[tur]?Math.max(0,r2(R[tur].faiz-el)):0,
    i=S.rows[n].findIndex(x=>x.gzo&&rowTur(x)===tur);
    if(t<0.01){if(i>=0){S.rows[n].splice(i,1);ch=true}return}
    const a=`${GTUR[tur]} gecikme tazminatı (KMK md. 20, aylık %${String(G.oran).replace(".",",")}, günlük) · ${dd(son)} itibarıyla`;
    if(i<0){S.rows[n].push({id:rnd(6),d:son,k:"Gecikme bedeli",tur,a,t,o:0,gz:1,gzo:1});ch=true}
    else{const y=S.rows[n][i];if(Math.abs((+y.t||0)-t)>0.004||y.d!==son){y.t=t;y.d=son;y.a=a;ch=true}}});return ch}
function gecikmeOto(zorla){hesapPrep();const G=S.gecikme;if(!G.oto)return false;const d=today();if(!zorla&&G.son===d)return false;let ch=false;
  for(let n=1;n<=N;n++)if(gecikmeOtoDaire(n,d))ch=true;if(S.gecikme.son!==d){S.gecikme.son=d;ch=true}return ch}
let gkAcik=false,gkSec={};
function gecikmeEkle(){const b=$("aBody");if(!b||!$("aac"))return;hesapPrep();const G=S.gecikme;
  /* tahakkuk formuna son ödeme tarihi, ödeme formuna ödeme yeri */
  const p=$("aac").closest("div");if(p&&!$("aso")){const d=document.createElement("div");d.innerHTML=`<label for="aso">Son ödeme tarihi</label><input type="text" id="aso" placeholder="boş: ${G.gun>0?"ayın "+G.gun+"'i":"ay sonu"}">`;p.after(d)}
  const pd=$("pd")&&$("pd").closest("div");if(pd&&!$("ph")){const d=document.createElement("div");d.innerHTML=`<label for="ph">Ödeme yeri</label><select id="ph">${hesapOpts("banka")}</select>`;pd.after(d)}
  const L=[];for(let n=1;n<=N;n++){const R=gecikmeHesap(n);if(R.top.kalan>=0.01||R.top.yans>=0.01||(G.oto&&G.muaf[n]))L.push({n,R})}L.sort((a,b)=>b.R.top.kalan-a.R.top.kalan);
  const topK=r2(L.reduce((s,x)=>s+x.R.top.kalan,0)),topY=r2(L.reduce((s,x)=>s+x.R.top.yans,0));
  const box=document.createElement("div");box.className="edit";box.style.marginTop="18px";
  box.innerHTML=`<div class="row" style="justify-content:space-between"><h3>Gecikme bedeli</h3><button class="ghost sm" id="gkAyar">${gkAcik?"Ayarları kapat":"Ayarlar"}</button></div>
    <p class="hint" style="margin:0">Son ödeme tarihi geçen borca aylık %${String(G.oran).replace(".",",")} (günlük hesap) gecikme tazminatı hesaplanır, yalnız asıl borca işler (faize faiz yok). ${G.oto?`Hesaplanan tutar <b>her gün kendiliğinden borca eklenir</b> ve güncellenir. Bir daireyi muaf tutmak için "Kaldır" deyin, yeniden uygulamak için "Uygula".`:`Hesaplanan tutar <b>kendiliğinden borca eklenmez</b>: daireye yansıtmak istediğinizi seçip "Yansıt" deyin, istediğiniz zaman "Kaldır" ile geri alın.`} Son ödeme: aidat ve ısınma istendiği ayın son günü. Başlangıç: ${dd(G.bas)}.${Object.keys(G.muaf).length?` Muaf: ${Object.keys(G.muaf).map(k=>"Daire "+k).join(", ")}.`:""}</p>
    ${gkAcik?`<div class="grid2" style="margin-top:8px"><div><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="gkOto"${G.oto?" checked":""}> Otomatik uygula</label></div><div></div><div><label for="gkO">Aylık oran (%, en çok 5)</label><input type="text" id="gkO" inputmode="decimal" value="${String(G.oran).replace(".",",")}"></div><div><label for="gkB">Hesaplama başlangıcı</label><input type="text" id="gkB" value="${dd(G.bas)}"></div>
      <div><label for="gkG">Son ödeme günü (tarih girilmemiş tahakkuklar)</label><input type="number" id="gkG" min="0" max="28" value="${G.gun}"><span class="hint">0 = ayın son günü</span></div>
      <div><label>Uygulanan borçlar</label>${Object.entries(GTUR).map(([k,l])=>`<label style="display:flex;gap:6px;align-items:center;font-weight:500"><input type="checkbox" data-gkt="${k}"${G.turler[k]?" checked":""}> ${esc(l)}</label>`).join("")}</div></div>
      <div class="row"><button class="primary sm" id="gkKay">Ayarları kaydet</button><span class="hint">Kat Mülkiyeti Kanunu md. 20: aylık %5, günlük hesap, faize faiz yok. Demirbaş ancak kat malikleri kurulu kararıyla alınıyorsa işaretleyin.</span></div>`:""}
    <div class="sum3"><div><small>Daire</small><b>${L.filter(x=>x.R.top.kalan>=0.01).length}</b></div><div><small>Yansıtılmamış</small><b>${tl(topK)}</b></div><div><small>Yansıtılan</small><b>${tl(topY)}</b></div></div>
    ${L.length?`<div class="row" style="gap:6px;margin:4px 0"><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="gkAll"> Tümünü seç</label><button class="primary sm" id="gkY">Seçilenlere yansıt</button><button class="ghost sm" id="gkK">Seçilenlerden kaldır</button></div>
    <div class="tbl"><table><thead><tr><th></th><th>Daire</th><th class="n">Faizsiz borç</th><th class="n">Yansıtılmamış gecikme</th><th class="n">Yansıtılan</th><th class="n">Faizli toplam</th><th></th></tr></thead><tbody>
    ${L.map(({n,R})=>{const bal=balance(n);return`<tr><td><input type="checkbox" data-gks="${n}"${gkSec[n]?" checked":""} aria-label="Daire ${n} seç"></td><td>Daire ${n} · ${esc((S.users[n].ad||"").split(" ").slice(-1)[0])}</td><td class="n">${tl(r2(bal-R.top.yans))}</td><td class="n">${R.top.kalan>=0.01?tl(R.top.kalan):"—"}</td><td class="n">${R.top.yans>=0.01?tl(R.top.yans):"—"}</td><td class="n"><b>${tl(r2(bal+R.top.kalan))}</b></td>
      <td><div class="row" style="gap:4px;flex-wrap:nowrap">${R.top.kalan>=0.01||(G.oto&&G.muaf[n])?`<button class="ghost sm" data-gky="${n}">${G.oto?"Uygula":"Yansıt"}</button>`:""}${R.top.yans>=0.01?`<button class="ghost sm" data-gkk="${n}">Kaldır</button>`:""}</div></td></tr>`}).join("")}</tbody></table></div>`:`<p class="hint" style="margin:6px 0 0">Son ödeme tarihi geçmiş borç yok.</p>`}`;
  b.appendChild(box);
  $("gkAyar").onclick=()=>{gkAcik=!gkAcik;renderAdmin()};
  if($("gkKay"))$("gkKay").onclick=()=>{const o=parseMoney($("gkO").value),bs=anyDate($("gkB").value),g=Math.max(0,Math.min(28,+$("gkG").value||0));if(isNaN(o)||o<0)return toast("Oranı kontrol edin");if(o>GK_MAX)return toast("Kanuna göre aylık oran en çok %5 olabilir");if(!bs)return toast("Başlangıç tarihini kontrol edin");
    S.gecikme.oran=o;S.gecikme.bas=bs;S.gecikme.gun=g;S.gecikme.oto=$("gkOto").checked;box.querySelectorAll("[data-gkt]").forEach(c=>S.gecikme.turler[c.dataset.gkt]=c.checked);if(S.gecikme.oto)gecikmeOto(true);else for(let n=1;n<=N;n++)S.rows[n]=S.rows[n].filter(x=>!x.gzo);save();gkAcik=false;renderAdmin();toast("Gecikme ayarları kaydedildi")};
  box.querySelectorAll("[data-gks]").forEach(c=>c.onchange=()=>{gkSec[c.dataset.gks]=c.checked});
  if($("gkAll"))$("gkAll").onchange=e=>box.querySelectorAll("[data-gks]").forEach(c=>{c.checked=e.target.checked;gkSec[c.dataset.gks]=c.checked});
  const onay=(x,f)=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}f()};
  box.querySelectorAll("[data-gky]").forEach(x=>x.onclick=()=>onay(x,()=>{const n=+x.dataset.gky,t=gecikmeYansit(n);save();renderAdmin();toast(`Daire ${n}: ${tl(t)} gecikme bedeli borca eklendi`)}));
  box.querySelectorAll("[data-gkk]").forEach(x=>x.onclick=()=>onay(x,()=>{const n=+x.dataset.gkk,t=gecikmeKaldir(n);save();renderAdmin();toast(`Daire ${n}: ${tl(t)} gecikme bedeli kaldırıldı`)}));
  const secili=()=>Object.keys(gkSec).filter(k=>gkSec[k]).map(Number);
  if($("gkY"))$("gkY").onclick=()=>{const s=secili();if(!s.length)return toast("Önce daire seçin");onay($("gkY"),()=>{let t=0;s.forEach(n=>t+=gecikmeYansit(n));gkSec={};save();renderAdmin();toast(`${s.length} daireye toplam ${tl(t)} gecikme bedeli yansıtıldı`)})};
  if($("gkK"))$("gkK").onclick=()=>{const s=secili();if(!s.length)return toast("Önce daire seçin");onay($("gkK"),()=>{let t=0;s.forEach(n=>t+=gecikmeKaldir(n));gkSec={};save();renderAdmin();toast(`${s.length} daireden ${tl(t)} gecikme bedeli kaldırıldı`)})}}
function soOku(){const v=$("aso")&&$("aso").value.trim();return v?anyDate(v)||null:null}

/* ---------- Silinen kayıtlar (geri alınabilir) ---------- */
function silinenler(){hesapPrep();const inG=new Set(S.gider.map(g=>g.fp).filter(Boolean)),inP=new Set(S.giderPending.map(x=>x.fp)),inC=new Set(S.cop.map(c=>c.x&&c.x.fp).filter(Boolean)),inV=new Set(S.virman.map(v=>v.fp).filter(Boolean));
  const iade=new Set();for(let n=1;n<=N;n++)hepRows(n).forEach(x=>{if(x.iade)iade.add(x.d+"|"+(+x.t).toFixed(2))});
  const eski=Object.keys(S.bankSeen).filter(k=>k.startsWith("o:")&&S.bankSeen[k]!=="geri"&&!inG.has(k)&&!inP.has(k)&&!inC.has(k)&&!inV.has(k)).map(fp=>{const p=fp.slice(2).replace(/#\d+$/,"").split("|");return{fp,d:p[0],t:+p[1],gon:p[2]||"",acik:p[3]||""}})
    .filter(x=>!(x.t<=500&&FEE_RE.test(x.acik))&&!iade.has(x.d+"|"+x.t.toFixed(2)));
  return{cop:S.cop,eski}}
function silinenHtml(){const{cop,eski}=silinenler(),n=cop.length+eski.length;if(!n)return"";
  const ad=c=>c.tur==="odeme"?`${esc(hedefAd(geriHedef(c,c.x)))} · ${c.x.k==="Ödeme"?"ödeme":"bakiye düzeltme"} · ${tl(Math.abs((+c.x.o||0)-(+c.x.t||0)))}`:c.tur==="uye"?`Daire ${c.x.n} · ${esc(c.x.ad)} · eski üye kaydı`:c.tur==="gider"?`${esc(c.x.k)} · ${esc(c.x.f||"")} · ${tl(gTot(c.x))}`:c.tur==="virman"?`Virman · ${esc(hAd(c.x.from))} → ${esc(hAd(c.x.to))} · ${tl(c.x.t)}`:`Daire ${c.n} gecikme bedeli · ${tl(c.x.reduce((s,y)=>s+(+y.t||0),0))}`;
  return`<details style="margin-top:18px" id="silDet"${silAcik?" open":""}><summary>Silinenler (${n})</summary><p class="hint">Silinen ödemeler, giderler, virmanlar ve kaldırılan gecikme bedelleri burada durur; "Geri al" ile yerine döner.</p><div class="list">
    ${cop.map(c=>`<div class="li"><div><div class="t">${ad(c)}</div><div class="hint">${c.tur==="gider"?dd(gDate(c.x))+" · ":c.tur==="odeme"?dd(c.x.d)+" · "+esc(c.x.a||"")+" · ":""}${dd(c.d)} tarihinde silindi</div></div><button class="ghost sm" data-copg="${c.id}">Geri al</button></div>`).join("")}
    ${eski.map(x=>`<div class="li"><div><div class="t">Banka dökümünden gelen gider · ${tl(x.t)}</div><div class="hint">${dd(x.d)} · ${esc(x.gon)}${x.acik&&x.acik!==x.gon?" · "+esc(x.acik):""} · bankada var, portalda kaydı yok (silinmiş olabilir)</div></div><button class="ghost sm" data-copb="${esc(x.fp)}">Geri getir</button></div>`).join("")}</div></details>`}
let silAcik=false;
function silinenBagla(root,rer){const d=root.querySelector("#silDet");if(d)d.ontoggle=()=>{silAcik=d.open};
  root.querySelectorAll("[data-copg]").forEach(x=>x.onclick=()=>{const c=S.cop.find(y=>y.id===x.dataset.copg);if(!c)return;
    if(c.tur==="odeme"){if(!odemeGeri(c))return}else if(c.tur==="uye")S.eskiUye.push(c.x);else if(c.tur==="gider")S.gider.push(c.x);else if(c.tur==="virman")S.virman.push(c.x);else if(c.tur==="gecikme")c.x.forEach(y=>hedefRows(geriHedef(c,y)).push(y));
    S.cop=S.cop.filter(y=>y.id!==c.id);save();updBadges();rer();toast("Geri alındı")});
  root.querySelectorAll("[data-copb]").forEach(x=>x.onclick=()=>{const it=silinenler().eski.find(y=>y.fp===x.dataset.copb);if(!it)return;
    S.giderPending.push({id:rnd(8),fp:it.fp,batch:"geri",d:it.d,gon:it.gon,acik:it.acik,t:it.t,hm:0,sug:null,status:"bekliyor"});S.bankSeen[it.fp]="geri";save();updBadges();rer();toast("Banka hareketleri > Sınıflandırılmayan giden ödemeler'e eklendi")})}

/* ---------- Bağlantılar ---------- */
function renderGelirGider(){const b=$("aBody");hesapPrep();
  b.innerHTML=`<p class="hint" style="margin:0 0 10px">Eski yönetimden devralınan bakiyeden (devir) bugüne kadar hesaba giren tahsilatlar ve yapılan tüm giderler ay ay. Sakin isimleri gizli; giderlerde sizin yazdığınız açıklama görünür. Yalnız yönetim görür.</p>
  <div class="sum3"><div><small>Devir bakiyesi</small><b>${tl(r2(+S.kasa0||0))}</b></div><div><small>Bugünkü kasa</small><b>${tl(hesapBakiye("banka"))}</b></div><div><small>Daire</small><b>${N}</b></div></div>`+giderView();
  b.querySelectorAll("[data-hmonth]").forEach(x=>x.onclick=()=>{hf.m=x.dataset.hmonth;hf.g="";hf.k="";hf.q="";aTab="gider";syncTabs("aTabs","gider");renderAdmin();window.scrollTo(0,0)})}
{const ra0=renderAdmin;renderAdmin=function(){hesapPrep();if(aTab==="hesap"){adminHead();return renderHesap()}if(aTab==="gelirgider"){adminHead();return renderGelirGider()}const r=ra0.apply(this,arguments);if(aTab==="masraf")gecikmeEkle();return r}}
{const rg0=renderGider;renderGider=function(){hesapPrep();const r=rg0.apply(this,arguments);const b=$("aBody");if(b){b.insertAdjacentHTML("beforeend",silinenHtml());silinenBagla(b,renderGider)}return r}}

/* ===== Site borçları: yönetim elle girer, sakinler Harcamalar > Site borçları'nda görür ===== */
let bForm=null;
function borcPrep(){if(!Array.isArray(S.borclar))S.borclar=[]}
const isSabit=x=>x.tip==="sabit",borcList=()=>(borcPrep(),S.borclar.filter(x=>!isSabit(x))),sabitList=()=>(borcPrep(),S.borclar.filter(isSabit));
const borcKalan=x=>r2((+x.t||0)-(+x.od||0));
function borcOzet(){const L=borcList(),top=r2(L.reduce((a,x)=>a+(+x.t||0),0)),od=r2(L.reduce((a,x)=>a+(+x.od||0),0)),kal=r2(L.reduce((a,x)=>a+Math.max(0,borcKalan(x)),0));
  return`<p class="hint" style="margin:0 0 10px">Sitenin firmalara, kişilere ve kurumlara olan borçları. Kayıtları yönetim girer; ödendikçe güncellenir.</p><div class="sum3"><div><small>Kalan borç</small><b style="color:var(${kal>0.004?"--bad":"--ok"})">${tl(kal)}</b></div><div><small>Toplam borç</small><b>${tl(top)}</b></div><div><small>Ödenen</small><b>${tl(od)}</b></div></div>`}
function borcTablo(admin){const L=[...borcList()].sort((a,b)=>{const pa=borcKalan(a)>0.004?0:1,pb=borcKalan(b)>0.004?0:1;return pa-pb||String(a.vade||a.d||"").localeCompare(String(b.vade||b.d||""))});
  if(!L.length)return`<p class="hint">Kayıtlı site borcu yok.</p>`;
  return`<div class="tbl"><table><thead><tr><th>Kime</th><th>Açıklama</th><th>Tarih</th><th>Son ödeme</th><th class="n">Tutar</th><th class="n">Ödenen</th><th class="n">Kalan</th><th>Görsel</th>${admin?"<th></th>":""}</tr></thead><tbody>${L.map(x=>{const k=borcKalan(x);return`<tr><td>${esc(x.kime||"")}</td><td>${esc(x.a||"")}</td><td>${x.d?dd(x.d):""}</td><td>${x.vade?dd(x.vade):"—"}</td><td class="n">${tl(+x.t||0)}</td><td class="n">${tl(+x.od||0)}</td><td class="n" style="font-weight:600;color:var(${k>0.004?"--bad":"--ok"})">${k>0.004?tl(k):"Ödendi"}</td><td>${x.fid?`<button class="ghost sm" type="button" data-bfile="${esc(x.fid)}">📎 Gör</button>`:""}</td>${admin?`<td><button class="ghost sm" data-bed="${x.id}">Düzenle</button></td>`:""}</tr>`}).join("")}</tbody></table></div>`}
function renderBorc(){borcPrep();const b=$("aBody"),t0=today(),X=bForm&&bForm!=="yeni"?S.borclar.find(x=>x.id===bForm):null;if(bForm&&bForm!=="yeni"&&!X)bForm=null;
  let h=borcOzet().replace("Kayıtları yönetim girer; ödendikçe güncellenir.","Buraya girdiğiniz borçlar sakinlerin uygulamasında Harcamalar > Site borçları'nda görünür.")+`<div class="row" style="gap:6px;margin:6px 0 10px"><button class="primary sm" id="bYeni">${bForm==="yeni"?"Formu kapat":"+ Borç ekle"}</button></div>`;
  if(bForm){const v=X||{};h+=`<form id="fB" class="edit" style="margin:0 0 14px"><h3>${X?"Borcu düzenle":"Yeni borç"}</h3><div class="grid2">
    <div><label for="bk">Kime (alacaklı)</label><input type="text" id="bk" value="${esc(v.kime||"")}" placeholder="ör. Asansör firması, doğalgaz, eski yönetim"></div><div><label for="bt">Tutar (TL)</label><input type="text" id="bt" inputmode="decimal" value="${v.t!=null?fmtIn(v.t):""}" placeholder="ör. 12.500,00"></div>
    <div class="full"><label for="ba">Açıklama</label><input type="text" id="ba" value="${esc(v.a||"")}" placeholder="ör. Kasım asansör bakımı"></div>
    <div><label for="bd">Tarih</label><input type="text" id="bd" value="${dd(v.d||t0)}"></div><div><label for="bv">Son ödeme tarihi (isteğe bağlı)</label><input type="text" id="bv" value="${v.vade?dd(v.vade):""}" placeholder="gg.aa.yyyy"></div>
    <div><label for="bo">Ödenen (TL)</label><input type="text" id="bo" inputmode="decimal" value="${v.od?fmtIn(v.od):""}" placeholder="0"></div>
    <div><label for="bf">Ekran görüntüsü / belge (isteğe bağlı)</label><input type="file" id="bf" accept="image/*,application/pdf">${v.fid?`<div class="hint" style="margin-top:4px">Yüklü görsel var · <button class="ghost sm" type="button" data-bfile="${esc(v.fid)}">Gör</button> <label style="display:inline;font-weight:400"><input type="checkbox" id="bfDel"> Görseli kaldır</label></div>`:""}</div></div>
    <div class="row"><button class="primary sm" type="submit">Kaydet</button>${X?`<button class="ghost sm" type="button" id="bOde">Tamamı ödendi</button><button class="ghost sm" type="button" id="bSil">Borcu sil</button>`:""}<button class="ghost sm" type="button" id="bVaz">Vazgeç</button></div></form>`}
  b.innerHTML=h+borcTablo(true)+sabitHtml(true);bindSabit();
  $("bYeni").onclick=()=>{bForm=bForm==="yeni"?null:"yeni";renderBorc()};
  b.querySelectorAll("[data-bed]").forEach(x=>x.onclick=()=>{bForm=x.dataset.bed;renderBorc();window.scrollTo(0,0)});
  if($("fB")){$("bVaz").onclick=()=>{bForm=null;renderBorc()};
    $("fB").onsubmit=async e=>{e.preventDefault();const kime=$("bk").value.trim(),t=parseMoney($("bt").value),od=$("bo").value.trim()?parseMoney($("bo").value):0,d=anyDate($("bd").value),vade=$("bv").value.trim()?anyDate($("bv").value):"";
      if(!kime)return toast("Kime borçlu olunduğunu yazın");if(!(t>0))return toast("Tutarı kontrol edin");if(isNaN(od)||od<0)return toast("Ödenen tutarı kontrol edin");if(!d)return toast("Tarihi kontrol edin");if(vade===null||($("bv").value.trim()&&!vade))return toast("Son ödeme tarihini kontrol edin");
      const btn=$("fB").querySelector("[type=submit]"),file=$("bf").files[0];let fid=X&&X.fid&&!($("bfDel")&&$("bfDel").checked)?X.fid:"";
      if(file){btn.disabled=true;const nf=await storeFile(file,"belge");btn.disabled=false;if(!nf)return;fid=nf}
      const o={kime,a:$("ba").value.trim(),t:r2(t),od:r2(od),d,vade:vade||"",fid};if(X)Object.assign(X,o);else S.borclar.push(Object.assign({id:rnd(8)},o));save();bForm=null;renderBorc();toast(X?"Borç güncellendi":"Borç eklendi, sakinler görebilir")};
    if($("bOde"))$("bOde").onclick=()=>{X.od=r2(+X.t||0);save();bForm=null;renderBorc();toast("Borç ödendi olarak işaretlendi")};
    if($("bSil"))$("bSil").onclick=()=>{if(!confirm("Bu borç kaydı silinsin mi?"))return;S.borclar=S.borclar.filter(x=>x.id!==X.id);save();bForm=null;renderBorc();toast("Borç silindi")}}}

/* Aylık sabit maliyetler (S.borclar içinde tip:"sabit"; borç toplamına girmez) */
let sForm=null;
function sabitHtml(admin){const L=sabitList().sort((a,b)=>(+a.gun||99)-(+b.gun||99)||String(a.ad).localeCompare(String(b.ad),"tr")),top=r2(L.reduce((a,x)=>a+(+x.t||0),0)),X=admin&&sForm&&sForm!=="yeni"?L.find(x=>x.id===sForm):null;
  let h=`<div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--line,#e3e8f2)"><h3 style="margin:0 0 6px">Aylık sabit maliyetler</h3><p class="hint" style="margin:0 0 10px">Sitenin her ay düzenli ödediği giderler (personel, asansör bakımı, temizlik, elektrik, su vb.).${admin?" Sakinler de bu listeyi görür.":""}</p>
    <div class="sum3"><div><small>Aylık toplam</small><b>${tl(top)}</b></div><div><small>Yıllık toplam</small><b>${tl(r2(top*12))}</b></div><div><small>Daire başına aylık</small><b>${tl(r2(top/N))}</b></div></div>`;
  if(admin){h+=`<div class="row" style="gap:6px;margin:6px 0 10px"><button class="primary sm" type="button" id="sYeni">${sForm==="yeni"?"Formu kapat":"+ Sabit gider ekle"}</button></div>`;
    if(sForm&&(sForm==="yeni"||X)){const v=X||{};h+=`<form id="fS" class="edit" style="margin:0 0 14px"><h3>${X?"Sabit gideri düzenle":"Yeni sabit gider"}</h3><div class="grid2">
      <div><label for="sa">Gider kalemi</label><input type="text" id="sa" value="${esc(v.ad||"")}" placeholder="ör. Kapıcı maaşı, asansör bakımı"></div><div><label for="st">Aylık tutar (TL)</label><input type="text" id="st" inputmode="decimal" value="${v.t!=null?fmtIn(v.t):""}" placeholder="ör. 25.000,00"></div>
      <div><label for="sk">Kime ödeniyor (isteğe bağlı)</label><input type="text" id="sk" value="${esc(v.kime||"")}" placeholder="ör. firma ya da kişi adı"></div><div><label for="sg">Ödeme günü (isteğe bağlı)</label><input type="number" id="sg" min="1" max="31" value="${v.gun||""}" placeholder="ör. 5"></div>
      <div class="full"><label for="sn">Not (isteğe bağlı)</label><input type="text" id="sn" value="${esc(v.a||"")}" placeholder="ör. SGK dahil, KDV dahil"></div></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button>${X?`<button class="ghost sm" type="button" id="sSil">Sil</button>`:""}<button class="ghost sm" type="button" id="sVaz">Vazgeç</button></div></form>`}}
  if(!L.length)return h+`<p class="hint">Henüz sabit gider girilmedi.</p></div>`;
  return h+`<div class="tbl"><table><thead><tr><th>Gider kalemi</th><th>Kime</th><th>Ödeme günü</th><th>Not</th><th class="n">Aylık tutar</th>${admin?"<th></th>":""}</tr></thead><tbody>${L.map(x=>`<tr><td>${esc(x.ad||"")}</td><td>${esc(x.kime||"")}</td><td>${x.gun?"Her ayın "+(+x.gun)+"'i":"—"}</td><td>${esc(x.a||"")}</td><td class="n" style="font-weight:600">${tl(+x.t||0)}</td>${admin?`<td><button class="ghost sm" type="button" data-sed="${x.id}">Düzenle</button></td>`:""}</tr>`).join("")}<tr><td colspan="4"><b>Toplam</b></td><td class="n"><b>${tl(top)}</b></td>${admin?"<td></td>":""}</tr></tbody></table></div></div>`}
function bindSabit(){const b=$("aBody");if(!$("sYeni"))return;
  $("sYeni").onclick=()=>{sForm=sForm==="yeni"?null:"yeni";renderBorc()};
  b.querySelectorAll("[data-sed]").forEach(x=>x.onclick=()=>{sForm=x.dataset.sed;renderBorc();$("fS")&&$("fS").scrollIntoView({block:"center"})});
  if(!$("fS"))return;const X=sForm!=="yeni"?S.borclar.find(x=>x.id===sForm):null;
  $("sVaz").onclick=()=>{sForm=null;renderBorc()};
  $("fS").onsubmit=e=>{e.preventDefault();const ad=$("sa").value.trim(),t=parseMoney($("st").value),g=$("sg").value.trim()?parseInt($("sg").value,10):0;
    if(!ad)return toast("Gider kalemini yazın");if(!(t>0))return toast("Aylık tutarı kontrol edin");if(g&&(g<1||g>31))return toast("Ödeme günü 1-31 arası olmalı");
    const o={tip:"sabit",ad,t:r2(t),kime:$("sk").value.trim(),gun:g||"",a:$("sn").value.trim()};if(X)Object.assign(X,o);else S.borclar.push(Object.assign({id:rnd(8)},o));save();sForm=null;renderBorc();toast(X?"Sabit gider güncellendi":"Sabit gider eklendi")};
  if($("sSil"))$("sSil").onclick=()=>{if(!confirm("Bu sabit gider silinsin mi?"))return;S.borclar=S.borclar.filter(x=>x.id!==X.id);save();sForm=null;renderBorc();toast("Sabit gider silindi")}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-bfile]");if(b){e.preventDefault();viewFile(b.dataset.bfile,"Borç görseli")}});
{const ra1=renderAdmin;renderAdmin=function(){if(aTab==="borc"){adminHead();return renderBorc()}return ra1.apply(this,arguments)}}

/* ===== Gider tanımları: gider grupları ve altındaki gider kalemleri (yalnız yönetim) =====
   Hazır kalemler (KALEM_G) rapor kategorilerine sabit bağlıdır, değiştirilemez. Yönetimin eklediği tanımlar S.gTanim [{id,ad,g,kapali}],
   gruplar S.gGrup [{id,ad,rk}]. rk: raporlardaki kategori; yoksa grubun kendi adı kullanılır. Gider kaydında yalnız kalem adı (g.k) durur. */
const KALEM_GRUP={"Doğalgaz":"fatura","Elektrik (ortak)":"fatura","Su (ortak)":"fatura","Personel":"personel","SGK / vergi":"personel","Güvenlik":"guvenlik","Asansör bakım":"bakim","Onarım":"bakim","Bina malzemesi":"bakim","Temizlik":"temizlik","Bahçe bakım":"cevre","Demirbaş":"demirbas","Sigorta":"genel","Yönetim giderleri":"genel","Nakit harcama":"genel","Banka masrafı":"banka","Aidat iadesi":"diger","Diğer":"diger"};
const adSira=(a,b)=>a.ad.localeCompare(b.ad,"tr"),grupBul=id=>S.gGrup.find(x=>x.id===id),grupSirali=()=>[...S.gGrup].sort(adSira);
const tanimlar=()=>[...KALEM_G.map(ad=>({ad,g:KALEM_GRUP[ad],hazir:1})),...S.gTanim];
/* Giderin raporlardaki kategorisi */
function katOf(k){if(GKAT[k])return GKAT[k];const t=S.gTanim.find(x=>x.ad===k),g=t&&grupBul(t.g);return g?g.rk||g.ad:"Diğer Gider"}
/* Kalem seçim listesi: gruplara ayrılmış; kullanımdan kalkan tanım yalnız seçiliyse görünür */
function kalemOpts(sel){const T=tanimlar().filter(t=>!t.kapali||t.ad===sel).sort(adSira),op=t=>`<option${t.ad===sel?" selected":""}>${esc(t.ad)}</option>`;
  return grupSirali().map(g=>{const L=T.filter(t=>t.g===g.id);return L.length?`<optgroup label="${esc(g.ad)}">${L.map(op).join("")}</optgroup>`:""}).join("")+T.filter(t=>!grupBul(t.g)).map(op).join("")+(sel&&sel!=="iade"&&!T.some(t=>t.ad===sel)?op({ad:sel}):"")}
let tnf={g:"",q:""},tnForm=null,tnGrup=null,tnAcik=false;
const tnAd=v=>String(v||"").replace(/\s+/g," ").trim();
const tnVar=(L,ad,x)=>L.some(y=>y!==x&&trLow(y.ad)===trLow(ad));
/* Bu kalem adını taşıyan kayıtlar: giderler, sınıflandırma bekleyenler ve Silinenler'deki giderler */
const tnKayit=k=>[...S.gider,...(S.cop||[]).filter(c=>c.tur==="gider"&&c.x).map(c=>c.x)].filter(g=>g.k===k);
const tnBekleyen=k=>S.giderPending.filter(p=>(p.selK??(p.sug||{}).k)===k);
function tnAdDegis(eski,yeni){const L=tnKayit(eski);L.forEach(g=>g.k=yeni);S.giderPending.forEach(p=>{if(p.selK===eski)p.selK=yeni;if(p.sug&&p.sug.k===eski)p.sug.k=yeni});
  Object.values(S.giderMap).forEach(m=>{if(m.k===eski)m.k=yeni});if(hf.k===eski)hf.k=yeni;return L.length}
function renderTanim(){const b=$("aBody"),G=grupSirali(),T=tanimlar(),say={};S.gider.forEach(g=>say[g.k]=(say[g.k]||0)+1);
  if(tnf.g&&!grupBul(tnf.g))tnf.g="";const X=tnForm&&tnForm.id?S.gTanim.find(t=>t.id===tnForm.id):null;if(tnForm&&tnForm.id&&!X)tnForm=null;
  const Y=tnGrup&&tnGrup!=="yeni"?grupBul(tnGrup):null;if(tnGrup&&tnGrup!=="yeni"&&!Y)tnGrup=null;
  const q=trLow(tnf.q.trim()),gAd=t=>(grupBul(t.g)||{ad:"—"}).ad;
  const L=T.filter(t=>(!tnf.g||t.g===tnf.g)&&(!q||trLow(t.ad).includes(q))).sort((a,c)=>gAd(a).localeCompare(gAd(c),"tr")||adSira(a,c));
  const kul=X?tnKayit(X.ad).length+tnBekleyen(X.ad).length:0;
  b.innerHTML=`<p class="hint" style="margin:0 0 10px">Gider grupları ve altındaki gider tanımları. Burada tanımladıklarınız, gider eklerken ve bankadan gelen ödemeleri sınıflandırırken Kalem listesinde çıkar.</p>
    <div class="row" style="gap:6px"><button class="primary sm" type="button" id="tnYeni">${tnForm&&!X?"Formu kapat":"+ Yeni gider tanımı"}</button><button class="ghost sm" type="button" id="tnGYeni">+ Yeni grup</button></div>
    ${tnForm?`<form id="fT" class="edit" style="margin-top:12px"><h3>${X?"Gider tanımını düzenle":"Yeni gider tanımı"}</h3><div class="grid2">
      <div><label for="tng">Gider grubu</label><select id="tng"><option value="">Grup seçin</option>${G.map(g=>`<option value="${esc(g.id)}"${g.id===(X?X.g:tnf.g)?" selected":""}>${esc(g.ad)}</option>`).join("")}</select></div>
      <div><label for="tna">Gider</label><input type="text" id="tna" maxlength="60" autocomplete="off" value="${esc(X?X.ad:"")}" placeholder="ör. Çim biçme makinesi, kamera kurulumu"></div></div>
      ${X&&kul?`<p class="hint" style="margin:0">${kul} kayıtta kullanılıyor. Adını ya da grubunu değiştirirseniz o kayıtlar da yeni ad ve grupla görünür; tutar, tarih ve açıklamaları değişmez.</p>`:""}
      <div class="row"><button class="primary sm" type="submit">Kaydet</button>${X?X.kapali?`<button class="ghost sm" type="button" id="tnAc">Yeniden kullan</button>`:`<button class="ghost sm" type="button" id="tnSil">${kul?"Listeden kaldır":"Tanımı sil"}</button>`:""}<button class="ghost sm" type="button" id="tnVaz">Vazgeç</button></div></form>`:""}
    ${tnGrup?`<form id="fTG" class="edit" style="margin-top:12px"><h3>${Y?"Gider grubunu düzenle":"Yeni gider grubu"}</h3><div><label for="tgad">Grup adı</label><input type="text" id="tgad" maxlength="60" autocomplete="off" value="${esc(Y?Y.ad:"")}" placeholder="ör. Havuz giderleri"></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button>${Y&&!T.some(t=>t.g===Y.id)?`<button class="ghost sm" type="button" id="tgSil">Grubu sil</button>`:""}<button class="ghost sm" type="button" id="tgVaz">Vazgeç</button></div></form>`:""}
    <div class="filters" style="margin-top:14px"><div><label for="tnfg">Gider grubu</label><select id="tnfg"><option value="">Tüm gruplar</option>${G.map(g=>`<option value="${esc(g.id)}"${g.id===tnf.g?" selected":""}>${esc(g.ad)}</option>`).join("")}</select></div>
      <div><label for="tnq">Ara</label><input type="search" id="tnq" value="${esc(tnf.q)}" placeholder="Gider tanımı"></div></div>
    ${L.length?`<div class="tbl"><table><thead><tr><th>Gider grubu</th><th>Gider</th><th>Raporlarda</th><th class="n">Kayıtlı gider</th><th></th></tr></thead><tbody>${L.map(t=>`<tr><td>${esc(gAd(t))}</td><td><b>${esc(t.ad)}</b>${t.kapali?' <span class="pill src">Kullanım dışı</span>':""}</td><td>${esc(katOf(t.ad))}</td><td class="n">${say[t.ad]||"—"}</td><td>${t.hazir?'<span class="hint">Hazır kalem</span>':`<button class="ghost sm" type="button" data-tned="${esc(t.id)}">Düzenle</button>`}</td></tr>`).join("")}</tbody></table></div>`:`<p class="hint" style="margin-top:12px">${q?"Aramaya uyan tanım yok.":"Bu grupta henüz tanım yok. \"+ Yeni gider tanımı\" ile ekleyebilirsiniz."}</p>`}
    <p class="hint" style="margin:10px 0 0">Hazır kalemler banka eşleştirmesine ve raporlara bağlı olduğu için değiştirilemez.</p>
    <details style="margin-top:18px" id="tnDet"${tnAcik?" open":""}><summary>Gider grupları (${G.length})</summary><div class="list">${G.map(g=>`<div class="li"><div><div class="t">${esc(g.ad)}</div><div class="hint">${T.filter(t=>t.g===g.id).length} tanım</div></div><button class="ghost sm" type="button" data-tged="${esc(g.id)}">Düzenle</button></div>`).join("")}</div></details>`;
  const basa=id=>{const e=$(id);if(e){e.focus();e.scrollIntoView({block:"center"})}};
  $("tnfg").onchange=e=>{tnf.g=e.target.value;renderTanim()};
  $("tnq").oninput=e=>{tnf.q=e.target.value;const pos=e.target.selectionStart;renderTanim();const i=$("tnq");i.focus();i.setSelectionRange(pos,pos)};
  $("tnDet").ontoggle=()=>{tnAcik=$("tnDet").open};
  $("tnYeni").onclick=()=>{tnForm=tnForm&&!X?null:{};tnGrup=null;renderTanim();if(tnForm)basa(tnf.g?"tna":"tng")};
  $("tnGYeni").onclick=()=>{tnGrup=tnGrup==="yeni"?null:"yeni";tnForm=null;renderTanim();if(tnGrup)basa("tgad")};
  b.querySelectorAll("[data-tned]").forEach(x=>x.onclick=()=>{tnForm={id:x.dataset.tned};tnGrup=null;renderTanim();basa("tna")});
  b.querySelectorAll("[data-tged]").forEach(x=>x.onclick=()=>{tnGrup=x.dataset.tged;tnForm=null;renderTanim();basa("tgad")});
  const emin=(x,f)=>{if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}f()};
  if($("fT")){$("tnVaz").onclick=()=>{tnForm=null;renderTanim()};
    $("fT").onsubmit=e=>{e.preventDefault();const g=$("tng").value,ad=tnAd($("tna").value);
      if(!g)return toast("Gider grubunu seçin");if(!ad)return toast("Giderin adını yazın");
      if(trLow(ad)==="iade"||tnVar(T,ad,X))return toast(`"${ad}" zaten tanımlı, başka bir ad yazın`);
      let m="Gider tanımı eklendi, gider eklerken Kalem listesinde çıkar";
      if(X){const n=X.ad!==ad?tnAdDegis(X.ad,ad):0;X.ad=ad;X.g=g;m="Gider tanımı güncellendi"+(n?` · ${n} kayıt yeni adla görünür`:"")}else S.gTanim.push({id:rnd(8),ad,g});
      tnf={g,q:""};save();tnForm=null;renderTanim();toast(m)};
    if($("tnAc"))$("tnAc").onclick=()=>{delete X.kapali;save();tnForm=null;renderTanim();toast("Tanım yeniden Kalem listesinde")};
    /* Kayıtlarda kullanılan tanım silinmez, yalnız listeden kalkar: eski giderlerin raporlardaki yeri değişmesin */
    if($("tnSil"))$("tnSil").onclick=e=>emin(e.currentTarget,()=>{Object.keys(S.giderMap).forEach(k=>{if(S.giderMap[k].k===X.ad)delete S.giderMap[k]});
      if(kul)X.kapali=1;else S.gTanim=S.gTanim.filter(t=>t!==X);save();tnForm=null;renderTanim();toast(kul?`Tanım listeden kaldırıldı, ${kul} kayıt olduğu gibi duruyor`:"Gider tanımı silindi")})}
  if($("fTG")){$("tgVaz").onclick=()=>{tnGrup=null;renderTanim()};
    $("fTG").onsubmit=e=>{e.preventDefault();const ad=tnAd($("tgad").value);if(!ad)return toast("Grubun adını yazın");if(tnVar(S.gGrup,ad,Y))return toast(`"${ad}" adında bir grup zaten var`);
      if(Y)Y.ad=ad;else{const g={id:rnd(8),ad};S.gGrup.push(g);tnf={g:g.id,q:""}}save();tnGrup=null;renderTanim();toast(Y?"Grup adı güncellendi":"Grup eklendi. Şimdi bu gruba gider tanımı ekleyebilirsiniz")};
    if($("tgSil"))$("tgSil").onclick=e=>emin(e.currentTarget,()=>{S.gGrup=S.gGrup.filter(g=>g!==Y);save();tnGrup=null;renderTanim();toast("Grup silindi")})}}
{const ra2=renderAdmin;renderAdmin=function(){if(aTab==="tanim"){adminHead();return renderTanim()}return ra2.apply(this,arguments)}}

/* ===== furkan süper kullanıcı: yönetimden gizli özel notlar ===== */
let SUPER=false,DEMO_SUPER=false,OZEL={gider:{},daire:{}},ozelT;
try{DEMO_SUPER=(typeof MODE!=="undefined"&&MODE!=="online")&&/[?&]furkan(=|&|$)/.test(location.search)}catch(e){}
const isSuper=()=>SUPER||DEMO_SUPER;
const ozelGider=id=>(OZEL.gider||{})[id]||"";
const ozelDaire=n=>(OZEL.daire||{})[n]||"";
async function ozelYukle(){if(!SUPER||typeof MODE==="undefined"||MODE!=="online"||!SES)return;try{const j=await api("ozelOku");if(j&&j.ok)OZEL={gider:(j.ozel&&j.ozel.gider)||{},daire:(j.ozel&&j.ozel.daire)||{}}}catch(e){}}
function ozelKaydet(){OZEL.gider=OZEL.gider||{};OZEL.daire=OZEL.daire||{};if(!SUPER||typeof MODE==="undefined"||MODE!=="online"||!SES)return;clearTimeout(ozelT);ozelT=setTimeout(()=>{api("ozelYaz",{ozel:OZEL}).then(()=>toast("Özel not kaydedildi")).catch(()=>{})},500)}
function setOzelGider(id,v){if(!id)return;OZEL.gider=OZEL.gider||{};v=(v||"").trim();if(v)OZEL.gider[id]=v;else delete OZEL.gider[id];ozelKaydet()}
function setOzelDaire(n,v){OZEL.daire=OZEL.daire||{};v=(v||"").trim();if(v)OZEL.daire[n]=v;else delete OZEL.daire[n];ozelKaydet()}
{const ea0=enterApp;enterApp=function(j){ea0.apply(this,arguments);SUPER=!!(j&&j.super);if(SUPER)ozelYukle().then(()=>{if(who==="admin")renderAdmin()})}}
{const se0=sesEnd;sesEnd=function(){SUPER=false;OZEL={gider:{},daire:{}};return se0.apply(this,arguments)}}
document.addEventListener("input",e=>{if(!isSuper())return;const t=e.target;
  if(t.id==="ge_ozel"){const f=t.closest("[data-gsave]");if(f)setOzelGider(f.dataset.gsave,t.value)}
  else if(t.id==="edozel"){setOzelDaire(t.dataset.n,t.value)}},true);
/* ===== Malik / kiracı değişikliği ve eski üyelerin hesapları (29.12.2026) =====
   Kiracı çıkınca ya da daire satılınca o güne kadarki hareketler eski kişinin kendi hesabına (S.eskiUye) taşınır;
   yeni oturan eski hareketleri görmez, borcundan sorumlu tutulmaz. Para hareketi değişmez: kasa ve raporlar iki hesabı da sayar.
   Kayıt: {id,n,rol,donem?,ad,tel,email,gir,cik,rows,gon,map,sec,talep,bildirim,tur,tip,yeni,not,ts,snap,elle?} */
let dMod="daire",uyF={d:"tum",b:"tum",q:""},uyEkle=false,hrAcik=false;
const UTUR=["aidat","eski","ek"],UTAD={aidat:"Aidat + ısınma",ek:EK,eski:"Eski dönem borcu"};
const DEVIR_AD={cikis:"Kiracı çıktı / değişti",giris:"Daireye kiracı girdi",satis:"Daire satıldı"};
const kisiKat=s=>trLow(s).replace(/ı/g,"i").replace(/ş/g,"s").replace(/ç/g,"c").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/[^a-z\s]/g," ").split(/\s+/).filter(Boolean);
/* Aynı kişinin adının düzeltilmesi mi, yeni bir kişi mi */
function kisiAyni(a,b){const A=kisiKat(a),B=kisiKat(b);if(!A.length||!B.length)return A.length===B.length;return A.every(w=>B.includes(w))||B.every(w=>A.includes(w))}
const tarih=d=>d?dd(d):"—";
const bakTxt=v=>v>0.5?`<b class="owe">${tl(v)}</b>`:v<-0.5?`<b class="paid">${tl(-v)} alacaklı</b>`:'<span class="paid">Borç yok</span>';
const turBak=(R,tur)=>r2(R.filter(x=>rowTur(x)===tur).reduce((s,x)=>s+(+x.t||0)-(+x.o||0),0));
const gonKey=x=>{const m=String(x.a||"").match(/banka \((.*?)\)(?: \(bankaya gelen.*)?$/);return m?toks(m[1]).join(" "):""};

/* ---- Değişikliği uygula / geri al ---- */
function devirVars(n,tip){const kir=!!S.users[n].kiraci;if(tip==="satis")return kir?{aidat:"kal",ek:"eski",eski:"kal"}:{aidat:"eski",ek:"eski",eski:"eski"};return{aidat:"eski",ek:"kal",eski:"eski"}}
const hesapDegisir=(n,tip)=>!(tip==="satis"&&S.users[n].kiraci);
function devirYap(n,tip,o){const u=S.users[n],kir=u.kiraci||"",malik=tip!=="cikis",hes=hesapDegisir(n,tip),id=rnd(8),h="e:"+id,mod=o.mod||devirVars(n,tip),
  e={id,n,rol:malik?"malik":"kiraci",tip,ad:(malik?u.ad:kir)||"",tel:(malik?u.tel:u.ktel)||"",email:hes?u.email||"":"",gir:(malik?u.gir:u.kgir)||"",cik:o.cik,rows:[],gon:[],map:[],sec:[],talep:[],bildirim:[],tur:UTUR.filter(t=>mod[t]!=="kal"),yeni:o.ad||"",not:"",ts:Math.max(Date.now(),...eskiler(n).map(x=>(+x.ts||0)+1)),
    snap:{ad:u.ad||"",tel:u.tel||"",gir:u.gir||"",kiraci:kir,ktel:u.ktel||"",kgir:u.kgir||"",email:u.email||"",hitap:u.hitap||"",kadi:u.kadi||""}};
  if(tip==="giris")e.donem=1;
  const kal=[];(S.rows[n]||[]).forEach(x=>(e.tur.includes(rowTur(x))&&String(x.d||"")<=o.cik?e.rows:kal).push(x));
  UTUR.forEach(t=>{if(mod[t]!=="devir")return;const v=turBak(e.rows,t);if(Math.abs(v)<0.005)return;const a=Math.abs(v),art=v>0;
    e.rows.push({id:rnd(6),d:o.cik,k:"Bakiye düzeltme",tur:t,a:"Bakiye daireye devredildi",t:art?0:a,o:art?a:0,dv:id});
    kal.push({id:rnd(6),d:o.cik,k:"Bakiye düzeltme",tur:t,a:"Önceki dönemden devir ("+dd(o.cik)+")",t:art?a:0,o:art?0:a,dv:id})});
  /* Bankada tanınan gönderenler: eski kişinin havalesi yeni oturana düşmesin (malik kaldıysa dokunulmaz) */
  if(tip!=="giris"){const kalan=tip==="cikis"?u.ad:kir,onun=k=>{const t=toks(kalan),K=k.split(" ");return t.length>0&&t.every(w=>K.includes(w))},G=new Set(e.rows.map(gonKey).filter(k=>k&&!onun(k)));
    Object.keys(S.bankMap).forEach(k=>{if(S.bankMap[k]===n&&!onun(k)&&(hes||G.has(k))){G.add(k);e.map.push(k);delete S.bankMap[k]}});
    Object.keys(S.bankSecim||{}).forEach(k=>{if(S.bankSecim[k]===n&&!onun(k)&&(hes||G.has(k))){G.add(k);e.sec.push(k);delete S.bankSecim[k]}});
    e.gon=[...G];const nasil="eski "+(malik?"malik":"kiracı")+" "+e.ad;
    S.bankPending.forEach(p=>{if(!G.has(toks(p.gon).join(" ")))return;if(p.sel===n)p.sel=h;if(p.sug===n){p.sug=h;p.how=nasil}})}
  S.rows[n]=kal;
  if(tip==="satis"){u.ad=o.ad;u.tel=o.tel||"";u.gir=o.gir||""}else{u.kiraci=o.ad||"";u.ktel=o.ad?o.tel||"":"";u.kgir=o.ad?o.gir||"":""}
  if(hes){const tas=x=>x.n===n&&(isOnayT(x)||x.status==="bitti"),bt=x=>x.n===n&&x.status!=="bekliyor";
    e.talep=S.talep.filter(tas);S.talep=S.talep.filter(x=>!tas(x));e.bildirim=S.bildirim.filter(bt);S.bildirim=S.bildirim.filter(x=>!bt(x));
    hesapSifirla(n);u.email="";u.hitap="";u.kadi=""}
  S.eskiUye.push(e);S.eskiVar=1;return e}
function hesapSifirla(n){const u=S.users[n];u.pass="";u.hp=false;delete SHOWPW[n];u.status="bekliyor";u.invite=rnd(10);
  /* Eski oturanın telefonuna bu dairenin bildirimi gitmesin */
  if(MODE==="online"&&SES&&SES.rol==="admin")api("pushListe").then(async j=>{for(const s of((j&&j.aboneler)||[]).filter(s=>s.rol!=="admin"&&+s.n===n))await api("pushSil",{endpoint:s.endpoint}).catch(()=>{});if(PUSHN)PUSHN.delete(n)}).catch(()=>{})}
function eskiBaglar(h,n){["bankMap","bankSecim"].forEach(f=>{const M=S[f]||{};Object.keys(M).forEach(k=>{if(M[k]===h){if(n)M[k]=n;else delete M[k]}})});
  S.bankPending.forEach(p=>{if(p.sel===h)p.sel=n||0;if(p.sug===h)p.sug=n||0});S.giderPending.forEach(p=>{if(p.selN===h)p.selN=n||0});(S.cop||[]).forEach(c=>{if(c.n===h)c.n=c.dn||n});if(rp.n===h)rp.n=n||1}
function devirGeriOlur(e){return!e.elle&&!eskiler(e.n).some(x=>!x.elle&&x.ts>e.ts)}
function devirGeri(id){const e=eskiBulId("e:"+id);if(!e||!devirGeriOlur(e))return false;const n=e.n,u=S.users[n],s=e.snap||{},hes=!(e.tip==="satis"&&s.kiraci);
  S.rows[n]=e.rows.concat(S.rows[n]).filter(x=>x.dv!==id);
  if(e.tip==="satis"){u.ad=s.ad;u.tel=s.tel;u.gir=s.gir}else{u.kiraci=s.kiraci;u.ktel=s.ktel;u.kgir=s.kgir}
  if(hes){S.talep=S.talep.concat(e.talep||[]);S.bildirim=S.bildirim.concat(e.bildirim||[]);hesapSifirla(n);u.email=s.email;u.hitap=s.hitap;u.kadi=s.kadi}
  eskiBaglar("e:"+id,n);(e.map||[]).forEach(k=>S.bankMap[k]=n);(e.sec||[]).forEach(k=>{S.bankSecim=S.bankSecim||{};S.bankSecim[k]=n});
  S.eskiUye=S.eskiUye.filter(x=>x!==e);return true}

/* ---- Değişiklik penceresi ---- */
function devirModal(n,tip,on){on=on||{};const u=S.users[n],kir=u.kiraci||"",hes=hesapDegisir(n,tip),t0=today(),P=S.bildirim.filter(x=>x.n===n&&x.status==="bekliyor");
  const eskiAd=(tip==="cikis"?kir:u.ad)||"—",eskiEt=tip==="cikis"?"Çıkan kiracı":tip==="satis"?"Eski malik":"Malik",D=devirVars(n,tip);
  if(hes&&P.length){modal("Daire "+n+" · "+DEVIR_AD[tip],`<div class="msg info">Bu dairenin onay bekleyen ${P.length} ödeme bildirimi var. Kimin hesabına yazılacağı karışmasın diye önce onları onaylayın ya da reddedin.</div><div class="row" style="margin-top:12px"><button class="primary" id="dvB">Banka hareketlerine git</button></div>`);$("dvB").onclick=()=>{closeModal();goAdmin("banka")};return}
  const eskiL=tip==="cikis"?"Eski kiracının borcu olarak kalsın":tip==="satis"?"Eski malikin borcu olarak kalsın":"Malikin önceki dönem hesabında kalsın",
    yeniL=tip==="cikis"?"Yeni oturana devret":tip==="satis"?"Yeni malike devret":"Kiracıya devret",kalL=tip==="satis"?"Kiracının hesabı, değişmez":"Malikin borcu, dairede kalsın",
    ops=t=>tip==="satis"&&kir&&t!=="ek"?[["kal",kalL]]:t==="ek"&&tip!=="satis"?[["kal",kalL],["eski",eskiL]]:[["eski",eskiL],["devir",yeniL]];
  modal("Daire "+n+" · "+DEVIR_AD[tip],`<form id="fDv" class="form"><p style="margin:0">${eskiEt}: <b>${esc(eskiAd)}</b>${kir&&tip==="satis"?`<br><span class="hint">Kiracı ${esc(kir)} dairede oturmaya devam eder, hesabı değişmez.</span>`:""}</p>
    <div class="grid2"><div><label for="dvC">${tip==="cikis"?"Çıkış tarihi":tip==="satis"?"Satış tarihi":"Kiracının giriş tarihi"}</label><input type="date" id="dvC" max="${t0}" value="${on.cik||t0}"></div>
      ${tip==="giris"?"":`<div><label for="dvG">${tip==="satis"?"Yeni malikin":"Yeni kiracının"} giriş tarihi</label><input type="date" id="dvG" value="${on.gir||""}"></div>`}
      <div><label for="dvA">${tip==="satis"?"Yeni malik":"Yeni kiracı"}</label><input type="text" id="dvA" autocomplete="off" value="${esc(on.ad||"")}" placeholder="${tip==="cikis"?"Yoksa boş bırakın":"Ad soyad"}"></div>
      <div><label for="dvT">Telefonu</label><input type="text" id="dvT" inputmode="tel" autocomplete="off" value="${esc(on.tel||"")}"></div></div>
    <div id="dvR"></div>
    ${hes?`<p class="hint" style="margin:0">Eski kişinin şifresi geçersiz olur, daire için yeni davet linki üretilir. Yeni oturan eski hareketleri görmez.${S.talep.some(x=>x.n===n&&!isOnayT(x)&&x.status!=="bitti")?" Dairenin açık talepleri dairede kalır.":""}</p>`:""}
    <div class="row"><button class="primary" type="submit">Kaydet</button>${on.duzelt?`<button class="ghost" type="button" id="dvD">${tip==="giris"?"Kiracı zaten oturuyordu, yalnız adını ekle":tip==="cikis"&&!on.ad?"Hesap ayırma, yalnız kiracıyı kaldır":"Aynı kişi, yalnız isim düzeltmesi"}</button>`:""}</div></form>`);
  const mod=Object.assign({},D),ciz=()=>{const c=$("dvC").value||t0,R=(S.rows[n]||[]).filter(x=>String(x.d||"")<=c);
    const sat=UTUR.map(t=>({t,v:turBak(R,t),o:ops(t)})).filter(x=>Math.abs(x.v)>0.5);let es=0;sat.forEach(x=>{if(mod[x.t]==="eski")es+=x.v});const yeni=r2(balance(n)-es);
    $("dvR").innerHTML=(sat.length?`<div class="dvb"><b>${dd(c)} itibarıyla bakiye</b>${sat.map(x=>`<div class="dvs"><span>${UTAD[x.t]}<br>${bakTxt(x.v)}</span>${x.o.length>1?`<select data-dvm="${x.t}" aria-label="${UTAD[x.t]}">${x.o.map(([k,l])=>`<option value="${k}"${mod[x.t]===k?" selected":""}>${x.v<0?l.replace("borcu","alacağı"):l}</option>`).join("")}</select>`:`<span class="hint">${x.o[0][1]}</span>`}</div>`).join("")}</div>`:`<p class="hint" style="margin:0">Bu tarihe kadar açık borç ya da alacak yok.</p>`)+
      `<div class="sum3 iki"><div><small>${esc(eskiAd)} hesabında kalacak</small>${bakTxt(es)}</div><div><small>Dairenin yeni bakiyesi</small>${bakTxt(yeni)}</div></div>`;
    $("dvR").querySelectorAll("[data-dvm]").forEach(s=>s.onchange=()=>{mod[s.dataset.dvm]=s.value;ciz()})};
  ciz();$("dvC").onchange=ciz;
  if($("dvD"))$("dvD").onclick=()=>{const v=S.users[n];if(tip==="satis"){v.ad=on.ad;v.tel=on.telF||"";v.gir=on.gir||v.gir||""}else{v.kiraci=on.ad||"";v.ktel=on.ad?on.telF||"":"";v.kgir=on.ad?on.gir||v.kgir||"":""}closeModal();(on.sonra||(()=>{save();renderAdmin()}))(null)};
  $("fDv").onsubmit=ev=>{ev.preventDefault();const c=$("dvC").value,ad=$("dvA").value.trim(),tel=$("dvT").value.trim(),gir=$("dvG")?$("dvG").value:c;
    if(!c||c>t0)return toast("Tarihi kontrol edin");if(!ad&&tip!=="cikis")return toast(tip==="satis"?"Yeni malikin adını yazın":"Yeni kiracının adını yazın");
    const e=devirYap(n,tip,{cik:c,ad,tel,gir:gir||(ad?c:""),mod});closeModal();
    if(on.sonra)return on.sonra(e);save();showAdminStats();updBadges();renderAdmin();devirSonuc(e)}}
function devirSonuc(e){const n=e.n,u=S.users[n],sk=sakinOf(u),hes=e.tip!=="satis"||!e.snap.kiraci,b=balance("e:"+e.id);
  modal("Daire "+n+" güncellendi",`<div class="msg ok">${esc(e.ad||"Eski kişi")} için ayrı hesap açıldı: ${b>0.5?`<b>${tl(b)}</b> borcu`:b<-0.5?`<b>${tl(-b)}</b> alacağı`:"borcu yok, geçmişi"} orada duruyor.</div>
    <p style="margin:12px 0">Daire ${n} artık <b>${esc(sk.ad||"—")}</b> adına${u.kiraci?" (kiracı)":" (ev sahibi)"}. Dairenin bakiyesi: ${bakTxt(balance(n))}</p>
    ${hes?`<p class="hint">Yeni oturanın portala girmesi için davet linkini gönderin.${MODE==="online"&&!GUV?" Eski kişinin telefonunda açık kalan oturum, sunucudaki güvenlik eki kurulunca kapanır.":""}</p>`:""}
    <div class="row">${hes?`<button class="primary" id="dsK">${ic("Link2")}Davet linkini kopyala</button>${waBtn(sk.tel,sk.ad,girisMsg(n)).replace(">WhatsApp</a>",">WhatsApp ile gönder</a>")}`:""}<button class="ghost" id="dsH">${esc(uyeDurum(e))} hesabını aç</button></div>`);
  if($("dsK"))$("dsK").onclick=()=>copy(inviteUrl(n));$("dsH").onclick=()=>uyeModal(e.id)}

/* Daire formu kaydı: malik ya da kiracı başka birine değiştiyse önce hesap ayırma penceresi açılır */
function uyeKaydet(n,F){const u=S.users[n],Q=[],fark={};
  [["kadi",F.kadi],["email",F.email],["hitap",F.hitap]].forEach(([k,v])=>{if(v!==String(u[k]||""))fark[k]=v});
  if(u.kiraci&&!kisiAyni(u.kiraci,F.kiraci))Q.push(["cikis",{ad:F.kiraci,tel:F.ktel===(u.ktel||"")?"":F.ktel,telF:F.ktel,gir:F.kgir!==(u.kgir||"")?F.kgir:""}]);
  if(u.ad&&F.ad&&!kisiAyni(u.ad,F.ad))Q.push(["satis",{ad:F.ad,tel:F.tel===(u.tel||"")?"":F.tel,telF:F.tel,gir:F.gir!==(u.gir||"")?F.gir:""}]);
  if(!u.kiraci&&F.kiraci&&(S.rows[n]||[]).length)Q.push(["giris",{ad:F.kiraci,tel:F.ktel,telF:F.ktel,cik:F.kgir&&F.kgir<=today()?F.kgir:"",gir:F.kgir}]);
  const var_=t=>Q.some(q=>q[0]===t);
  if(!var_("satis"))Object.assign(u,{ad:F.ad,tel:F.tel,gir:F.gir});
  if(!var_("cikis")&&!var_("giris"))Object.assign(u,{kiraci:F.kiraci,ktel:F.ktel,kgir:F.kiraci?F.kgir:""});
  let son=null;const adim=e=>{if(e)son=e;const q=Q.shift();if(q)return devirModal(n,q[0],Object.assign({duzelt:1,sonra:adim},q[1]));bitir()},
  bitir=()=>{const v=S.users[n],pw=F.pw;Object.assign(v,fark);
    if(pw&&MODE==="online"){save();renderAdmin();toast("Şifre kaydediliyor…");api("sifreBelirle",{n,p:pw}).then(j=>{if(!j.ok)return toast(j.hata||"Şifre kaydedilemedi");const w=S.users[n];SHOWPW[n]=pw;w.hp=true;w.status="aktif";w.invite=null;save();showAdminStats();renderAdmin();toast("Daire "+n+" şifresi kaydedildi. Yeni şifreyi sakine iletin.")}).catch(er=>toast(er.message));return}
    if(pw){v.pass=pw;v.status="aktif";v.invite=null}
    save();showAdminStats();updBadges();toast("Daire "+n+" bilgileri kaydedildi"+(pw?". Yeni şifreyi sakine iletin.":""));renderAdmin();if(son)devirSonuc(son)};
  adim()}

/* ---- Hesap hareketleri: sil / taşı ---- */
const bankaOdeme=x=>x.k==="Ödeme"&&!!((x.bk&&x.bk!=="elle")||x.bankFp);
/* "sil": elle girilmiş kayıt silinir; "banka": bankadan gelen ödeme eşleşmeyen havalelere döner; "": buradan silinmez */
function silTur(x){if(!x||x.dv||x.gz||x.iade)return"";if(x.k==="Ödeme")return bankaOdeme(x)?"banka":"sil";return x.k==="Bakiye düzeltme"?"sil":""}
function bankFpBul(x){if(x.bankFp)return x.bankFp;const g=gonKey(x),t=(+x.o||0).toFixed(2),dolu=new Set(S.bankPending.map(p=>p.fp));
  return Object.keys(S.bankSeen).find(k=>{if(S.bankSeen[k]!==x.bk||/^(o|ref):/.test(k)||dolu.has(k))return false;const p=k.replace(/#\d+$/,"").split("|");return p[0]===x.d&&p[1]===t&&p[2]===g})||""}
function odemeSil(h,x){const R=hedefRows(h),i=R.indexOf(x),tip=silTur(x);if(i<0||!tip)return"";const b=x.bildId&&hepBild().find(y=>y.id===x.bildId);
  if(tip==="banka"){const fp=bankFpBul(x),p=fp.replace(/#\d+$/,"").split("|"),m=String(x.a||"").match(/banka \((.*?)\)(?: \(bankaya gelen.*)?$/),gon=m?m[1]:trUp(p[2]||""),key=toks(gon).join(" ");
    S.bankPending.push(Object.assign({id:rnd(8),fp,batch:(fp&&S.bankSeen[fp])||x.bk||"elle",d:x.bankFp&&p[0]||x.d,gon,acik:p[3]||"",t:+x.o,bak:p[4]||"",tur:TUR_AD[x.tur]?x.tur:"aidat",sug:0,how:hedefAd(h)+" hesabından çıkarıldı",status:"bekliyor"},b?{bildId:b.id}:{}));
    if(key){if(S.bankMap[key]===h)delete S.bankMap[key];if(S.bankSecim&&S.bankSecim[key]===h)delete S.bankSecim[key]}}
  else copAt("odeme",x,{n:h,dn:daireNo(h)});
  if(b&&b.status==="onay"){b.status=S.bildirim.includes(b)?"bekliyor":"red";delete b.oto;delete b.bankFp}
  R.splice(i,1);save();updBadges();return tip}
const trUp=s=>String(s||"").toLocaleUpperCase("tr-TR");
const silMesaj=(tip,x)=>tip==="banka"?"Ödeme daireden çıkarıldı. Banka hareketleri > Eşleşmeyen havaleler'de doğru daireyi seçin":(x.k==="Ödeme"?"Ödeme silindi":"Kayıt silindi")+" · Silinenler'den geri alınabilir";
/* Silinen kaydın döneceği hesap: silindikten sonra daire el değiştirdiyse eski kişinin hesabı */
function geriHedef(c,x){if(typeof c.n==="string")return eskiBulId(c.n)?c.n:c.dn;const n=+c.n,e=eskiler(n).filter(e=>!e.elle&&e.ts>c.ts&&(e.tur||[]).includes(rowTur(x))&&String(x.d||"")<=e.cik).sort((a,b)=>a.ts-b.ts)[0];return e?"e:"+e.id:n}
function odemeGeri(c){const x=c.x,b=x.bildId&&hepBild().find(y=>y.id===x.bildId);
  if(b){if(b.status==="onay"&&hepRows(b.n).some(y=>y.bildId===b.id)){toast("Bu ödeme bildirimi yeniden onaylanmış. Geri alınırsa ödeme iki kez düşülür.");return false}b.status="onay"}
  hedefRows(geriHedef(c,x)).push(x);return true}
function tasinir(h){const n=daireNo(h);return[n,...eskiler(n).map(e=>"e:"+e.id)].filter(x=>x!==h)}
function satirTasi(h,x,h2){const R=hedefRows(h),i=R.indexOf(x);if(i<0||x.dv)return false;R.splice(i,1);hedefRows(h2).push(x);
  const a=eskiBulId(h),b=eskiBulId(h2),k=gonKey(x);
  if(x.bildId){const F=a?a.bildirim:S.bildirim,T=b?b.bildirim:S.bildirim,j=(F||[]).findIndex(y=>y.id===x.bildId);if(j>=0&&F!==T)T.push(F.splice(j,1)[0])}
  if(k&&b){b.gon=b.gon||[];if(!b.gon.includes(k))b.gon.push(k);if(S.bankMap[k]===daireNo(h2))delete S.bankMap[k]}
  save();return true}
const hedefKisa=h=>{const e=eskiBulId(h);return e?(e.ad||"—")+" · "+uyeDurum(e).toLocaleLowerCase("tr-TR"):"Daire "+h+" (bugünkü hesap)"};
function hareketHtml(h){const R=hedefRows(h),T=tasinir(h).length>0;if(!R.length)return'<p class="hint" style="margin:6px 0 0">Kayıtlı hareket yok.</p>';
  return`<div class="list uyh">${R.map((x,i)=>({x,i})).sort((a,b)=>a.x.d<b.x.d?1:a.x.d>b.x.d?-1:b.i-a.i).map(({x,i})=>{const v=r2((+x.t||0)-(+x.o||0)),s=silTur(x),k=esc([h,i,x.d,v].join("|"));
    return`<div class="li"><div><div class="t">${esc(x.k==="Ödeme"?(x.a||"Ödeme"):x.k)}</div><div class="hint">${dd(x.d)}${x.k!=="Ödeme"&&x.a?" · "+esc(x.a):""}${x.k==="Ödeme"&&!bankaOdeme(x)?" · elle girildi":""}</div></div>
      <div class="uyr"><b class="${v>0?"owe":"paid"}">${v>0?"+":"−"}${tl(Math.abs(v))}</b><div class="row">${T&&!x.dv?`<button type="button" class="linkbtn" data-htas="${k}">Taşı</button>`:""}${s?`<button type="button" class="linkbtn kir" data-hsil="${k}">${s==="banka"?"Daireden çıkar":"Sil"}</button>`:""}</div></div></div>`}).join("")}</div>`}
function satirBul(k){const p=k.split("|"),h=hedefVal(p[0]),x=hedefRows(h)[+p[1]];return x&&x.d===p[2]&&r2((+x.t||0)-(+x.o||0))===+p[3]?{h,x}:null}
function uyeTazele(){const m=!$("modal").hidden&&$("mBody").querySelector("[data-uyem]"),y=window.scrollY;renderAdmin();window.scrollTo(0,y);if(m){if(eskiBulId("e:"+m.dataset.uyem))uyeModal(m.dataset.uyem);else closeModal()}}
function tasiModal(h,x){const T=tasinir(h),geri=eskiBulId(h);
  modal("Kaydı taşı",`<p style="margin:0 0 10px"><b>${esc(x.k)}</b> · ${dd(x.d)} · ${tl(Math.abs(r2((+x.t||0)-(+x.o||0))))}<br><span class="hint">${esc(x.a||"")}</span></p><p class="hint" style="margin:0 0 10px">Kayıt seçtiğiniz kişinin hesabına geçer. Kasa ve banka bakiyesi değişmez.</p>
    <label for="tsH">Hangi hesaba</label><select id="tsH">${T.map(t=>`<option value="${t}">${esc(hedefKisa(t))}</option>`).join("")}</select><div class="row" style="margin-top:12px"><button class="primary" id="tsO">Taşı</button><button class="ghost" id="tsV">Vazgeç</button></div>`);
  const don=()=>geri?uyeModal(geri.id):closeModal();$("tsV").onclick=don;
  $("tsO").onclick=()=>{const t=hedefVal($("tsH").value);if(!satirTasi(h,x,t))return toast("Kayıt değişmiş, yeniden deneyin");don();uyeTazele();toast("Kayıt taşındı: "+hedefKisa(t))}}

/* ---- Eski üye hesabı ---- */
function uyeModal(id){const e=eskiBulId("e:"+id);if(!e)return closeModal();const h="e:"+id,b=balance(h),olur=devirGeriOlur(e);hesapPrep();
  const msg=`Merhaba ${e.ad||""}, Aşiyan Evleri yönetiminden yazıyorum. Daire ${e.n} için oturduğunuz döneme ait ${tl(Math.max(b,0))} borcunuz görünüyor. Ödeme için ne zaman müsait olursunuz?`;
  modal("Daire "+e.n+" · "+(e.ad||"—"),`<div data-uyem="${id}"><div class="row" style="justify-content:space-between"><div><span class="pill src">${esc(uyeDurum(e))}</span> <span class="hint">Giriş ${tarih(e.gir)} · Çıkış ${tarih(e.cik)}</span></div><div class="row" style="gap:8px">${e.tel?`<span>${esc(e.tel)}</span>`:""}${waBtn(e.tel,e.ad,b>0.5?msg:"")}</div></div>
    <div class="sum3">${UTUR.map(t=>`<div><small>${UTAD[t]}</small>${bakTxt(balanceBy(h,t))}</div>`).join("")}</div>
    <p style="margin:0 0 4px">Toplam: ${bakTxt(b)}</p>${e.not?`<p class="hint" style="margin:0">Not: ${esc(e.not)}</p>`:""}
    <form id="fUo" class="edit"><h3>Ödeme ya da borç işle</h3><div class="grid2">
      <div><label for="uoI">İşlem</label><select id="uoI"><option value="odeme">Ödeme alındı</option><option value="borc">Borç ekle</option><option value="dus">Borçtan düş (para girişi yok)</option></select></div>
      <div><label for="uoT">Tutar</label><input type="text" id="uoT" inputmode="decimal" value="${b>0.5?fmtIn(b):""}" placeholder="0,00"></div>
      <div><label for="uoU">Tür</label><select id="uoU">${UTUR.map(t=>`<option value="${t}"${t===(UTUR.find(t=>balanceBy(h,t)>0.5)||"aidat")?" selected":""}>${UTAD[t]}</option>`).join("")}</select></div>
      <div><label for="uoD">Tarih</label><input type="date" id="uoD" value="${today()}"></div>
      <div id="uoHw"><label for="uoH">Ödeme yeri</label><select id="uoH">${hesapOpts("banka")}</select></div><div><label for="uoA">Açıklama</label><input type="text" id="uoA" placeholder="isteğe bağlı"></div></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button></div></form>
    <h3 style="margin:16px 0 0">Hesap hareketleri</h3>${hareketHtml(h)}
    <details style="margin-top:14px"><summary>Bilgileri düzenle</summary><div class="form" style="margin-top:10px"><div class="grid2"><div><label for="ueA">Ad soyad</label><input type="text" id="ueA" value="${esc(e.ad||"")}"></div><div><label for="ueT">Telefon</label><input type="text" id="ueT" inputmode="tel" value="${esc(e.tel||"")}"></div>
      <div><label for="ueG">Giriş tarihi</label><input type="date" id="ueG" value="${esc(e.gir||"")}"></div><div><label for="ueC">Çıkış tarihi</label><input type="date" id="ueC" value="${esc(e.cik||"")}"></div><div class="full"><label for="ueN">Not</label><input type="text" id="ueN" value="${esc(e.not||"")}" placeholder="ör. yeni adresi, ödeme sözü"></div></div><div class="row"><button class="ghost sm" type="button" id="ueK">Bilgileri kaydet</button></div></div></details>
    <div class="row" style="margin-top:14px">${e.elle?`<button class="ghost sm" type="button" id="ueS">Kaydı sil</button>`:olur?`<button class="ghost sm" type="button" id="ueX">Değişikliği geri al</button><span class="hint">Hareketler daireye döner, eski kişi yeniden daireye yazılır.</span>`:""}</div></div>`);
  $("uoI").onchange=()=>{$("uoHw").hidden=$("uoI").value!=="odeme"};
  $("fUo").onsubmit=ev=>{ev.preventDefault();const i=$("uoI").value,t=parseMoney($("uoT").value),tur=$("uoU").value,d=$("uoD").value||today(),a=$("uoA").value.trim(),yer=$("uoH").value;if(!(t>0))return toast("Tutarı kontrol edin");
    hedefRows(h).push(i==="odeme"?Object.assign({id:rnd(6),d,k:"Ödeme",tur,a:TUR_OD[tur]+" ödemesi"+(a?" · "+a:""),t:0,o:r2(t)},yer&&yer!=="banka"?{h:yer}:{}):{id:rnd(6),d,k:"Bakiye düzeltme",tur,a:a||(i==="borc"?"Borç eklendi":"Borçtan düşüldü"),t:i==="borc"?r2(t):0,o:i==="borc"?0:r2(t)});
    save();uyeTazele();toast((e.ad||"Eski üye")+" bakiyesi: "+tl(balance(h)))};
  $("ueK").onclick=()=>{const x=eskiBulId(h);if(!x)return;const ad=$("ueA").value.trim();if(!ad)return toast("Ad soyad yazın");Object.assign(x,{ad,tel:$("ueT").value.trim(),gir:$("ueG").value,cik:$("ueC").value||x.cik,not:$("ueN").value.trim()});save();uyeTazele();toast("Bilgiler kaydedildi")};
  if($("ueX"))$("ueX").onclick=()=>{const x=$("ueX");if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz? Geri al";return}if(!devirGeri(id))return toast("Önce bu dairedeki daha yeni değişikliği geri alın");save();closeModal();showAdminStats();updBadges();renderAdmin();toast("Değişiklik geri alındı. Giriş için yeni davet linki gerekir.")};
  if($("ueS"))$("ueS").onclick=()=>{const x=$("ueS");if(hedefRows(h).some(y=>y.k==="Ödeme"))return toast("Bu hesapta ödeme kaydı var, önce ödemeyi silin ya da taşıyın");if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}
    copAt("uye",eskiBulId(h));S.eskiUye=S.eskiUye.filter(y=>y.id!==id);eskiBaglar(h,0);save();closeModal();updBadges();renderAdmin();toast("Kayıt silindi · Harcamalar > Silinenler'den geri alınabilir")}}

/* ---- Daire düzenleme kutusu: değişiklik düğmeleri, geçmiş, hareketler ---- */
function uyeKutu(n){const u=S.users[n],E=eskiler(n).sort((a,b)=>a.cik<b.cik?1:-1),bt=(t,l)=>`<button type="button" class="ghost sm" data-dvm0="${t}" data-n="${n}">${l}</button>`;
  const tr=(ad,p,g,c,b,h)=>`<tr><td>${esc(ad||"—")}</td><td>${p}</td><td>${tarih(g)}</td><td>${tarih(c)}</td><td class="n">${bakTxt(b)}</td><td class="n">${h?`<button type="button" class="linkbtn" data-uym="${h}">Hesabı aç</button>`:""}</td></tr>`;
  return`<h3 style="margin-top:6px">Malik ve kiracı geçmişi</h3>
    <div class="row">${u.kiraci?bt("cikis","Kiracı çıktı / değişti"):bt("giris","Kiracı girdi")}${bt("satis","Daire satıldı")}<span class="hint">Eski kişinin borcu kendi hesabında kalır.</span></div>
    <div class="tbl" style="margin-top:0"><table><thead><tr><th>Ad soyad</th><th>Durumu</th><th>Giriş</th><th>Çıkış</th><th class="n">Bakiye</th><th></th></tr></thead><tbody>
    ${tr(u.ad,'<span class="pill blue">Malik</span>',u.gir,"",u.kiraci?balanceBy(n,"ek"):balance(n))}${u.kiraci?tr(u.kiraci,'<span class="pill ok">Kiracı</span>',u.kgir,"",r2(balanceBy(n,"aidat")+balanceBy(n,"eski"))):""}
    ${E.map(e=>tr(e.ad,`<span class="pill src">${esc(uyeDurum(e))}</span>`,e.gir,e.cik,balance("e:"+e.id),e.id)).join("")}</tbody></table></div>
    <details class="hrdet"${hrAcik?" open":""}><summary>Dairenin hesap hareketleri (${(S.rows[n]||[]).length})</summary>${hareketHtml(n)}</details>`}
/* Daire listesinde, daireden ayrılmış ama hesabı kapanmamış kişiler */
function eskiNot(n){return eskiler(n).map(e=>({e,b:balance("e:"+e.id)})).filter(x=>Math.abs(x.b)>0.5).map(({e,b})=>`<button type="button" class="linkbtn uyn" data-uym="${e.id}">${esc(uyeDurum(e))}: ${esc(e.ad||"—")} · ${b>0?tl(b)+" borç":tl(-b)+" alacak"}</button>`).join("")}

/* ---- Üye listesi (malik, kiracı, eski malik, eski kiracı) ---- */
const UYD=[["tum","Tümü",()=>true],["aktif","Aktif malik ve kiracılar",x=>!x.e||x.e.donem],["oturan","Oturanlar",x=>x.otur],["malik","Malikler",x=>x.rol==="malik"&&(!x.e||x.e.donem)],["kiraci","Kiracılar",x=>x.rol==="kiraci"&&!x.e],["emalik","Eski malikler",x=>x.e&&x.rol==="malik"&&!x.e.donem],["ekiraci","Eski kiracılar",x=>x.e&&x.rol==="kiraci"]],
  UYB=[["tum","Tüm bakiyeler",()=>true],["borc","Borçlu",x=>x.b>0.5],["alacak","Alacaklı",x=>x.b<-0.5],["yok","Borcu yok",x=>Math.abs(x.b)<=0.5]];
function uyeler(){const L=[];for(let n=1;n<=N;n++){const u=S.users[n],k=!!u.kiraci;
  L.push({n,rol:"malik",ad:u.ad||"",tel:u.tel||"",gir:u.gir||"",cik:"",b:k?balanceBy(n,"ek"):balance(n),otur:!k,durum:"Malik"});
  if(k)L.push({n,rol:"kiraci",ad:u.kiraci,tel:u.ktel||"",gir:u.kgir||"",cik:"",b:r2(balanceBy(n,"aidat")+balanceBy(n,"eski")),otur:true,durum:"Kiracı"});
  eskiler(n).sort((a,b)=>a.cik<b.cik?1:-1).forEach(e=>L.push({n,rol:e.rol,ad:e.ad||"",tel:e.tel||"",gir:e.gir||"",cik:e.cik||"",b:balance("e:"+e.id),otur:false,durum:uyeDurum(e),e}))}return L}
function uyeListe(){const q=trLow(uyF.q.trim()),fd=UYD.find(x=>x[0]===uyF.d)[2],fb=UYB.find(x=>x[0]===uyF.b)[2];
  return uyeler().filter(x=>fd(x)&&fb(x)&&(!q||String(x.n)===q||pad(x.n)===q||trLow(x.ad).includes(q)||(q.replace(/\D/g,"").length>3&&x.tel.replace(/\D/g,"").includes(q.replace(/\D/g,"")))))}
function renderUye(){const b=$("aBody"),A=uyeler(),L=uyeListe(),bor=r2(L.reduce((s,x)=>s+Math.max(x.b,0),0)),al=r2(L.reduce((s,x)=>s+Math.max(-x.b,0),0)),odak=document.activeElement&&document.activeElement.id==="uq",poz=odak?$("uq").selectionStart:0;
  if($("aTop"))$("aTop").innerHTML="";const pil=x=>`<span class="pill ${x.e?"src":x.rol==="malik"?"blue":"ok"}">${esc(x.durum)}</span>`;
  const isl=(x,w)=>`<div class="acts">${w?waBtn(x.tel,x.ad):""}${x.e?`<button class="ghost sm" data-uym="${x.e.id}">${ic("ReceiptText")}Hesabı aç</button>`:`<button class="ghost sm" data-uyd="${x.n}">${ic("PenLine")}Düzenle</button>`}</div>`;
  let h=`<div class="dtool"><label class="search" for="uq">${ic("Search")}<input type="text" id="uq" placeholder="Daire, ad veya telefon ara" value="${esc(uyF.q)}"></label>
    <div class="row"><button class="ghost sm" id="uyX">${ic("FileSpreadsheet")}Excel indir</button><button class="primary sm" id="uyE">${uyEkle?"Formu kapat":"+ Eski üye ekle"}</button></div></div>
    <div class="row uysec"><label for="uyD">Durumu</label><select id="uyD">${UYD.map(([k,l,f])=>`<option value="${k}"${uyF.d===k?" selected":""}>${l} (${A.filter(f).length})</option>`).join("")}</select><label for="uyB">Bakiye</label><select id="uyB">${UYB.map(([k,l])=>`<option value="${k}"${uyF.b===k?" selected":""}>${l}</option>`).join("")}</select></div>`;
  if(uyEkle)h+=`<form id="fUe" class="edit" style="margin-top:12px"><h3>Eski üye ekle</h3><p class="hint" style="margin:0">Daha önce taşınmış bir kiracı ya da malik için. Bugünkü kiracı ya da malik değişiyorsa dairenin "Düzenle" ekranındaki düğmeleri kullanın; borç kendiliğinden ayrılır.</p><div class="grid2">
      <div><label for="ynN">Daire no</label><input type="number" id="ynN" min="1" max="${N}" inputmode="numeric"></div><div><label for="ynR">Durumu</label><select id="ynR"><option value="kiraci">Eski kiracı</option><option value="malik">Eski malik</option></select></div>
      <div><label for="ynA">Ad soyad</label><input type="text" id="ynA" autocomplete="off"></div><div><label for="ynT">Telefon</label><input type="text" id="ynT" inputmode="tel" autocomplete="off"></div>
      <div><label for="ynG">Giriş tarihi</label><input type="date" id="ynG"></div><div><label for="ynC">Çıkış tarihi</label><input type="date" id="ynC" max="${today()}"></div>
      <div><label for="ynB">Kalan borcu (TL)</label><input type="text" id="ynB" inputmode="decimal" placeholder="0"><span class="hint">Alacağı varsa başına eksi yazın.</span></div><div><label for="ynO">Not</label><input type="text" id="ynO"></div></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button></div></form>`;
  h+=`<div class="sum3"><div><small>Listelenen</small><b>${L.length}</b></div><div><small>Borç toplamı</small><b class="owe">${tlK(bor)}</b></div><div><small>Alacak toplamı</small><b class="paid">${tlK(al)}</b></div></div>
    <p class="hint" style="margin:0 0 8px">Kiracılı dairede aidat ve ısınma kiracının, demirbaş malikin satırında görünür.</p>`;
  h+=L.length?`<div class="tbl only-d"><table><thead><tr><th>Daire</th><th>Durumu</th><th>Ad soyad</th><th>Telefon</th><th>Giriş</th><th>Çıkış</th><th class="n">Bakiye</th><th class="n">İşlem</th></tr></thead><tbody>${L.map(x=>`<tr${x.e?' class="uye"':""}><td><span class="flat">${pad(x.n)}</span></td><td>${pil(x)}</td><td>${adBtn(x.e?"e:"+x.e.id:x.n,x.ad)}</td><td class="nw"><div class="telrow">${esc(x.tel||"—")}${waBtn(x.tel,x.ad)}</div></td><td class="nw">${tarih(x.gir)}</td><td class="nw">${tarih(x.cik)}</td><td class="n">${bakTxt(x.b)}</td><td class="nw">${isl(x)}</td></tr>`).join("")}</tbody></table></div>
    <div class="dlist only-m">${L.map(x=>`<div class="drow" style="flex-wrap:wrap"><div class="dtop"><span class="flat">${pad(x.n)}</span><div class="dname" style="flex:1;min-width:0">${adBtn(x.e?"e:"+x.e.id:x.n,x.ad)}<small>${esc(x.tel||"Telefon yok")}${x.cik?" · Çıkış "+dd(x.cik):x.gir?" · Giriş "+dd(x.gir):""}</small></div>${pil(x)}</div><div class="dbot">${bakTxt(x.b)}${isl(x,1)}</div></div>`).join("")}</div>`:`<p class="hint">${/^e/.test(uyF.d)&&!uyF.q?"Henüz eski üye kaydı yok. Bir dairede kiracı ya da malik değiştiğinde burada listelenir.":"Bu filtreye uyan üye yok."}</p>`;
  b.innerHTML=h;const inp=$("uq");inp.oninput=()=>{uyF.q=inp.value;renderUye();if(segD)segD()};if(odak){inp.focus();inp.setSelectionRange(poz,poz)}
  $("uyD").onchange=e=>{uyF.d=e.target.value;renderAdmin()};$("uyB").onchange=e=>{uyF.b=e.target.value;renderAdmin()};$("uyE").onclick=()=>{uyEkle=!uyEkle;renderAdmin()};
  $("uyX").onclick=()=>xlsxSave("asiyan-uye-listesi.xlsx",[["Daire","Durumu","Ad soyad","Telefon","Giriş tarihi","Çıkış tarihi","Bakiye (TL)"],...uyeListe().map(x=>[x.n,x.durum,x.ad,x.tel,x.gir?dd(x.gir):"",x.cik?dd(x.cik):"",x.b])],"Üyeler");
  if($("fUe"))$("fUe").onsubmit=ev=>{ev.preventDefault();const n=parseNo($("ynN").value),ad=$("ynA").value.trim(),t=$("ynB").value.trim()?parseMoney($("ynB").value):0,c=$("ynC").value||today();if(!n)return toast("Daire numarasını kontrol edin");if(!ad)return toast("Ad soyad yazın");if(isNaN(t))return toast("Borcu kontrol edin");
    const e={id:rnd(8),n,rol:$("ynR").value,elle:1,ad,tel:$("ynT").value.trim(),email:"",gir:$("ynG").value,cik:c,rows:Math.abs(t)>0.004?[{id:rnd(6),d:c,k:"Bakiye düzeltme",tur:"eski",a:"Açılış bakiyesi",t:t>0?r2(t):0,o:t<0?r2(-t):0}]:[],gon:[],talep:[],bildirim:[],not:$("ynO").value.trim(),ts:Date.now()};
    S.eskiUye.push(e);S.eskiVar=1;uyEkle=false;uyF={d:e.rol==="malik"?"emalik":"ekiraci",b:"tum",q:""};save();renderAdmin();toast(ad+" eklendi")}}
function segD(){const b=$("aBody"),c=(S.eskiUye||[]).length;b.insertAdjacentHTML("afterbegin",`<div class="seg">${[["daire","Daireler"],["uye","Üyeler"+(c?` · ${c} eski`:"")]].map(([k,l])=>`<button type="button" class="sm ${dMod===k?"primary":"ghost"}" data-dmod="${k}">${l}</button>`).join("")}</div>`)}
{const rd0=renderDaire;renderDaire=function(){if(dMod==="uye")renderUye();else rd0.apply(this,arguments);segD()}}

/* Banka ekstresi (Kasa ve hesaplar): satır silme ve sayfanın altında Silinenler */
function ekstreSil(e){if(e.row){const s=silTur(e.row);return s?(s==="banka"?"Daireden çıkar":"Sil"):""}return e.gid&&!e.hm?"Sil":""}
function ekstreBagla(b,L){b.querySelectorAll("[data-odel]").forEach(x=>x.onclick=()=>{const e=L[+x.dataset.odel];if(!e)return;if(!x.dataset.sure){x.dataset.sure="1";x.textContent="Emin misiniz?";return}const y=window.scrollY;let m="";
    if(e.row){const row=e.row,t=odemeSil(e.hd,row);m=t?silMesaj(t,row):"Kayıt değişmiş, liste yenilendi"}
    else{const g=S.gider.find(z=>z.id===e.gid);if(g){if(g.fp)S.bankSeen[g.fp]=S.bankSeen[g.fp]||"silindi";copAt("gider",g);S.gider=S.gider.filter(z=>z!==g);save()}m="Gider silindi · sayfanın altındaki Silinenler'den geri alınabilir"}
    renderHesap();window.scrollTo(0,y);toast(m)});
  b.insertAdjacentHTML("beforeend",silinenHtml());silinenBagla(b,renderHesap)}

document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("hrdet"))hrAcik=e.target.open},true);
document.addEventListener("click",e=>{if(who!=="admin"||!e.target.closest)return;const c=s=>e.target.closest(s);let b;
  if(b=c("[data-dmod]")){dMod=b.dataset.dmod;renderAdmin();return}
  if(b=c("[data-uym]")){uyeModal(b.dataset.uym);return}
  if(b=c("[data-dvm0]")){devirModal(+b.dataset.n,b.dataset.dvm0);return}
  if(b=c("[data-uyd]")){if(aTab!=="daire"){aTab="daire";syncTabs("aTabs","daire")}dMod="daire";openEdit=+b.dataset.uyd;dq="";if(typeof dFilt!=="undefined")dFilt="tum";renderAdmin();const k=[...document.querySelectorAll("#aBody .edit")].find(x=>x.offsetParent&&x.querySelector("#ekadi"));if(k)k.scrollIntoView({block:"start"});return}
  if(b=c("[data-hsil]")){const r=satirBul(b.dataset.hsil);if(!r){uyeTazele();return toast("Kayıt değişmiş, liste yenilendi")}if(!b.dataset.sure){b.dataset.sure="1";b.textContent="Emin misiniz?";return}const t=odemeSil(r.h,r.x);uyeTazele();if(t)toast(silMesaj(t,r.x));return}
  if(b=c("[data-htas]")){const r=satirBul(b.dataset.htas);if(!r){uyeTazele();return toast("Kayıt değişmiş, liste yenilendi")}tasiModal(r.h,r.x)}});
(()=>{const st=document.createElement("style");st.textContent=`input[type=date]{width:100%;font:inherit;padding:9px 12px;border:1px solid #B9C3D0;border-radius:8px;background:#fff;color:inherit;min-height:42px}
.dvb{border:1px solid var(--line);border-radius:12px;padding:10px 12px}.dvs{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line)}.dvb>b+.dvs{margin-top:6px}.dvs select{width:auto;max-width:60%}
.sum3.iki{grid-template-columns:repeat(2,minmax(0,1fr))}.sum3 .paid,.sum3 .owe{white-space:normal}
.uyh .li{align-items:flex-start}.uyh .li>div:first-child{min-width:0;overflow-wrap:anywhere}.uyr{text-align:right;flex:none}.uyr .row{gap:12px;justify-content:flex-end;margin-top:2px}.linkbtn.kir{color:#b42318}
.linkbtn.uyn{display:block;font-size:12.5px;text-align:left;color:#b94b08;margin-top:2px}tr.uye td{background:#fafbfd}td.nw{white-space:nowrap}.dbot,.dbot .acts{flex-wrap:wrap}.dbot .acts{justify-content:flex-end}
.uysec{gap:8px;margin-top:10px}.uysec label{margin:0}.uysec select{width:auto;min-width:0;padding:8px 10px}@media(max-width:560px){.dvs{flex-wrap:wrap}.dvs select{width:100%;max-width:none}.uysec{display:grid;grid-template-columns:auto 1fr}.uysec select{width:100%}}`;document.head.appendChild(st)})();
/* ===== Gider gruplarına göre toplamlar (yönetim) =====
   Havale masrafı (g.hm) aylık raporlardaki gibi ayrı tutulur, "Banka masrafı" kaleminde sayılır. */
const kalemGrup=k=>{const t=tanimlar().find(x=>x.ad===k);return t?grupBul(t.g)||null:null};
function kalemTop(L){const K={};L.forEach(g=>{K[g.k]=(K[g.k]||0)+(+g.t||0);if(+g.hm)K["Banka masrafı"]=(K["Banka masrafı"]||0)+(+g.hm)});return K}
function grupla(K){const M=new Map();Object.entries(K).forEach(([k,v])=>{const g=kalemGrup(k),id=g?g.id:"",o=M.get(id)||{id,ad:g?g.ad:"Grupsuz",t:0,L:[]};o.t+=v;o.L.push([k,v]);M.set(id,o)});
  return[...M.values()].map(o=>({...o,t:r2(o.t),L:o.L.sort((a,b)=>b[1]-a[1])})).sort((a,b)=>b.t-a.t)}
const ggAcik=new Set();
function grupHtml(K,yer,sayi){const G=grupla(K),top=G.reduce((s,g)=>s+g.t,0);if(!G.length)return'<p class="hint">Bu dönemde gider yok.</p>';
  return`<div class="ggr">${G.map(g=>`<details data-gga="${esc(yer+g.id)}"${ggAcik.has(yer+g.id)?" open":""}><summary><span>${esc(g.ad)}</span><b>${tl(g.t)}</b><small>%${top?Math.round(g.t/top*100):0}</small></summary><div>${g.L.map(([k,v])=>`<div class="ggk"><span>${esc(k)}</span><span>${tl(v)}</span></div>`).join("")}${sayi&&sayi[g.id]&&hf.g!==g.id?`<button type="button" class="linkbtn" data-ggf="${esc(g.id)}">Bu grubun ${sayi[g.id]} kaydını listele</button>`:""}</div></details>`).join("")}
    <div class="ggk ggt"><b>Toplam</b><b>${tl(r2(top))}</b></div></div>`}
function grupOzet(L){const n={};L.forEach(g=>{const x=kalemGrup(g.k);if(x)n[x.id]=(n[x.id]||0)+1});
  return`<h3 style="margin:18px 0 0">Gruplara göre toplam${hf.m?" · "+ayAd(hf.m):""}</h3><p class="hint" style="margin:2px 0 6px">${hf.m?"":"Tek bir ayın toplamı için yukarıdan ay seçin. "}Gruba dokununca altındaki kalemler açılır. Havale masrafları Banka masrafları grubunda sayılır.</p>${grupHtml(kalemTop(L),"h",n)}<h3 style="margin:20px 0 4px">Kayıtlar</h3>`}
function rapGrup(){const M=[...new Set(S.gider.map(g=>g.p))].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().slice(-12),A={},say=v=>v?r2(v):"";
  M.forEach((m,i)=>grupla(kalemTop(S.gider.filter(g=>g.p===m))).forEach(g=>{(A[g.ad]=A[g.ad]||M.map(()=>0))[i]=g.t}));
  const R=Object.entries(A).map(([ad,v])=>[ad,...v.map(say),r2(v.reduce((a,c)=>a+c,0))]).sort((a,b)=>b[b.length-1]-a[a.length-1]);
  return{title:"Gruplara göre aylık giderler",head:["Gider grubu",...M.map(ayAd),"Toplam"],num:[...M.map((_,i)=>i+1),M.length+1],rows:R,foot:["Toplam",...M.map((_,i)=>r2(R.reduce((s,r)=>s+(+r[i+1]||0),0))),r2(R.reduce((s,r)=>s+r[r.length-1],0))]}}
document.addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.gga;if(k!=null)ggAcik[e.target.open?"add":"delete"](k)},true);

/* ===== Daire hesap hareketleri: yönetim daire (ya da eski üye) seçer, hareketleri görür ve düzenler ===== */
let hh=1,hhG="hareket",hhT="",hhForm="";
const adBtn=(h,ad)=>`<button type="button" class="adbtn" data-hsp="${h}" title="Hesap hareketlerini aç">${esc(ad||"—")}</button>`;
const hhListe=()=>{const L=[];for(let n=1;n<=N;n++){L.push(n);eskiler(n).sort((a,b)=>a.cik<b.cik?1:-1).forEach(e=>L.push("e:"+e.id))}return L};
/* Neresi düzenlenebilir: "banka" yalnız tür (tutar ve tarih bankayla aynı kalmalı), "" hiç (gecikme bedeli, iade, el değiştirme satırı) */
function duzTur(x){if(!x||x.gz||x.dv||x.iade)return"";if(x.k==="Ödeme")return bankaOdeme(x)?"banka":"odeme";return x.k==="Bakiye düzeltme"||!(+x.t>0)?"duz":"borc"}
/* Borç ya da ödeme değişince o dairenin otomatik gecikme bedeli de hemen güncellensin */
function hhKaydet(h){if(typeof h==="number"&&S.gecikme&&S.gecikme.oto)gecikmeOtoDaire(h);save();showAdminStats();updBadges()}
function renderHareket(){const b=$("aBody");hesapPrep();if(typeof hh==="string"&&!eskiBulId(hh))hh=1;
  const e=eskiBulId(hh),n=daireNo(hh),u=S.users[n]||{},ki=e?{ad:e.ad,tel:e.tel}:sakinOf(u),R=hedefRows(hh),A=hhListe(),i=A.indexOf(hh),T=tasinir(hh).length>0;if(e)hhG="hareket";
  let run=0;const L=R.map((x,i)=>({x,i})).filter(o=>!hhT||rowTur(o.x)===hhT).sort((a,c)=>a.x.d<c.x.d?-1:a.x.d>c.x.d?1:a.i-c.i).map(o=>{const v=r2((+o.x.t||0)-(+o.x.o||0));run=r2(run+v);return{...o,v,run}});
  const tb=r2(L.reduce((s,o)=>s+(+o.x.t||0),0)),to=r2(L.reduce((s,o)=>s+(+o.x.o||0),0)),vt=UTUR.find(t=>balanceBy(hh,t)>0.5)||"aidat";
  const ek=x=>{const z=x.dz&&x.dz[x.dz.length-1],p=[];if(x.k==="Ödeme")p.push(bankaOdeme(x)?"bankadan":"elle girildi");if(x.so)p.push("son ödeme "+dd(x.so));if(z){const o=Math.abs(r2(z.t-z.o)),s=Math.abs(r2((+x.t||0)-(+x.o||0)));p.push("düzenlendi"+(Math.abs(o-s)>0.004?", önce "+tl(o):""))}return p.length?`<div class="hint">${esc(p.join(" · "))}</div>`:""};
  const sat=({x,i,v,run},tel)=>{const k=esc([hh,i,x.d,v].join("|")),d=duzTur(x),s=silTur(x),bt=[d?`<button type="button" class="linkbtn" data-hdz="${k}">Düzenle</button>`:"",T&&!x.dv?`<button type="button" class="linkbtn" data-htas="${k}">Taşı</button>`:"",x.k==="Ödeme"&&!e?`<button type="button" class="linkbtn" data-hmk="${k}">Makbuz</button>`:"",s?`<button type="button" class="linkbtn kir" data-hsil="${k}">${s==="banka"?"Daireden çıkar":"Sil"}</button>`:""].filter(Boolean).join("");
    if(tel)return`<div class="li"><div><div class="t">${esc(x.k)}</div><div class="hint">${dd(x.d)}${x.a?" · "+esc(x.a):""}</div>${ek(x)}${bt?`<div class="hhis" style="margin-top:4px">${bt}</div>`:""}</div><div class="uyr"><b class="${v>0?"owe":"paid"}">${v>0?"+":"−"}${tl(Math.abs(v))}</b><div class="hint">Bakiye ${tl(run)}</div></div></div>`;
    return`<tr><td class="nw">${dd(x.d)}</td><td><b>${esc(x.k)}</b></td><td>${esc(x.a||"")}${ek(x)}</td><td class="n">${+x.t?tl(x.t):""}</td><td class="n paid">${+x.o?tl(x.o):""}</td><td class="n"><b>${tl(run)}</b></td><td>${bt?`<div class="hhis">${bt}</div>`:x.gz?'<span class="hint">Otomatik</span>':""}</td></tr>`};
  b.innerHTML=`<div class="hhsec"><button type="button" class="ghost sm" data-gotab="daire">‹ Daireler</button><button type="button" class="ghost sm" id="hhO" aria-label="Önceki daire"${i<1?" disabled":""}>‹</button>
      <select id="hhS" aria-label="Daire seçin">${A.map(h=>{const y=eskiBulId(h);return`<option value="${h}"${h===hh?" selected":""}>${y?`${y.n} · ${esc(y.ad||"—")} (${esc(uyeDurum(y).toLocaleLowerCase("tr-TR"))})`:`${h} · ${esc(sakinOf(S.users[h]).ad||"—")}`}</option>`}).join("")}</select>
      <button type="button" class="ghost sm" id="hhN" aria-label="Sonraki daire"${i>=A.length-1?" disabled":""}>›</button></div>
    <div class="hhkart"><div style="min-width:0"><h3 style="margin:0">Daire ${n} · ${esc(ki.ad||"—")}</h3><div class="hint">${e?`${esc(uyeDurum(e))} · Giriş ${tarih(e.gir)} · Çıkış ${tarih(e.cik)}`:u.kiraci?`Kiracı · Sahip: ${esc(u.ad||"—")}`:"Ev sahibi"}</div><div class="telrow" style="margin-top:6px">${esc(ki.tel||"Telefon yok")}${waBtn(ki.tel,ki.ad)}</div></div>
      <div class="acts"><button type="button" class="${hhForm==="odeme"?"ghost":"primary"} sm" data-hhf="odeme">${hhForm==="odeme"?"Formu kapat":"+ Ödeme işle"}</button><button type="button" class="ghost sm" data-hhf="borc">${hhForm==="borc"?"Formu kapat":"+ Borçlandır"}</button>${e?`<button type="button" class="ghost sm" data-uym="${e.id}">Bilgileri düzenle</button>`:`<button type="button" class="ghost sm" data-uyd="${n}">Bilgileri düzenle</button>`}<button type="button" class="ghost sm dl" id="hhX">Excel indir</button></div></div>
    ${hhForm?`<form id="fHh" class="edit" style="margin-top:12px"><h3>${hhForm==="odeme"?"Ödeme işle":"Borçlandır"}</h3><div class="grid2">
      <div><label for="hhU">Tür</label><select id="hhU">${hhForm==="odeme"?turOpts(vt):UTUR.map(t=>`<option value="${t}"${t===vt?" selected":""}>${UTAD[t]}</option>`).join("")}</select></div>
      <div><label for="hhTt">Tutar (TL)</label><input type="text" id="hhTt" inputmode="decimal" value="${hhForm==="odeme"&&balanceBy(hh,vt)>0.5?fmtIn(balanceBy(hh,vt)):""}" placeholder="0,00"></div>
      <div><label for="hhD">Tarih</label><input type="date" id="hhD" value="${today()}"></div>
      ${hhForm==="odeme"?`<div><label for="hhH">Ödeme yeri</label><select id="hhH">${hesapOpts("banka")}</select></div>`:""}<div><label for="hhA">Açıklama</label><input type="text" id="hhA" placeholder="isteğe bağlı"></div></div>
      <div class="row"><button class="primary sm" type="submit">Kaydet</button></div></form>`:""}
    <div class="hhtur">${[["","Tümü",balance(hh)],...UTUR.map(t=>[t,UTAD[t],balanceBy(hh,t)])].map(([t,l,v])=>`<button type="button" data-hht="${t}" aria-pressed="${hhG==="hareket"&&hhT===t}"><small>${l}</small>${bakTxt(v)}</button>`).join("")}</div>
    ${e?"":`<div class="seg" style="margin:14px 0 0">${[["hareket","Hesap hareketleri"],["dokum","Borç dökümü"]].map(([k,l])=>`<button type="button" class="sm ${hhG===k?"primary":"ghost"}" data-hhg="${k}">${l}</button>`).join("")}</div>`}
    ${hhG==="dokum"?hesapDokum(n,1)||'<p class="hint" style="margin-top:12px">Kayıtlı borç ya da ödeme yok.</p>':L.length?`<div class="tbl hhtb only-d"><table><thead><tr><th>Tarih</th><th>Kalem</th><th>Açıklama</th><th class="n">Borç</th><th class="n">Ödeme</th><th class="n">Bakiye</th><th>İşlem</th></tr></thead><tbody>${[...L].reverse().map(o=>sat(o)).join("")}<tr><td colspan="3"><b>Toplam</b></td><td class="n"><b>${tl(tb)}</b></td><td class="n"><b>${tl(to)}</b></td><td class="n"><b>${tl(r2(tb-to))}</b></td><td></td></tr></tbody></table></div><div class="list uyh only-m" style="flex-direction:column;margin-top:8px">${[...L].reverse().map(o=>sat(o,1)).join("")}</div>`:`<p class="hint" style="margin-top:12px">${hhT?"Bu türde kayıt yok.":"Kayıtlı hareket yok."}</p>`}`;
  const git=h=>{hh=h;hhT="";hhForm="";renderHareket()};
  $("hhS").onchange=x=>git(hedefVal(x.target.value));$("hhO").onclick=()=>git(A[i-1]);$("hhN").onclick=()=>git(A[i+1]);
  b.querySelectorAll("[data-hht]").forEach(x=>x.onclick=()=>{hhT=x.dataset.hht;hhG="hareket";renderHareket()});
  b.querySelectorAll("[data-hhg]").forEach(x=>x.onclick=()=>{hhG=x.dataset.hhg;renderHareket()});
  b.querySelectorAll("[data-hhf]").forEach(x=>x.onclick=()=>{hhForm=hhForm===x.dataset.hhf?"":x.dataset.hhf;renderHareket();if(hhForm)$("hhTt").focus()});
  $("hhX").onclick=()=>xlsxSave(`asiyan-daire-${pad(n)}-hesap-hareketleri.xlsx`,[["Daire "+n,ki.ad||""],[],["Tarih","Kalem","Açıklama","Borç","Ödeme","Bakiye"],...L.map(({x,run})=>[dd(x.d),x.k,x.a||"",+x.t||"",+x.o||"",run]),["Toplam","","",tb,to,r2(tb-to)]],"Hesap hareketleri");
  if($("fHh")){const f=hhForm;if(f==="odeme")$("hhU").onchange=x=>{const v=balanceBy(hh,x.target.value);if(!$("hhTt").dataset.el)$("hhTt").value=v>0.5?fmtIn(v):""};$("hhTt").oninput=()=>$("hhTt").dataset.el="1";
    $("fHh").onsubmit=ev=>{ev.preventDefault();const t=parseMoney($("hhTt").value),tur=$("hhU").value,d=$("hhD").value,a=$("hhA").value.trim();if(!(t>0))return toast("Tutarı kontrol edin");if(!d)return toast("Tarihi kontrol edin");
      if(f==="odeme"){const y=$("hhH").value;R.push(Object.assign({id:rnd(6),d,k:"Ödeme",tur,a:(TUR_OD[tur]||"Aidat + ısınma")+" ödemesi"+(a?" · "+a:""),t:0,o:r2(t)},y&&y!=="banka"?{h:y}:{}))}
      else R.push({id:rnd(6),d,k:"Bakiye düzeltme",tur,a:a||"Borç eklendi",t:r2(t),o:0});
      hhForm="";hhKaydet(hh);renderHareket();toast((f==="odeme"?"Ödeme işlendi":"Borç eklendi")+" · yeni bakiye "+tl(balance(hh)))}}}
function duzModal(h,x){const d=duzTur(x),yan=+x.t>0?"t":"o",od=x.k==="Ödeme",tu=TUR_AD[x.tur]?x.tur:rowTur(x),alan=(id,l,ic)=>`<div><label for="${id}">${l}</label>${ic}</div>`;
  if(!d)return;
  modal("Kaydı düzenle · "+hedefAd(h),`<form id="fDz" class="form"><p style="margin:0"><b>${esc(x.k)}</b> · ${d==="borc"?ayAd(String(x.d).slice(0,7)):dd(x.d)} · ${tl(+x[yan]||0)}<br><span class="hint">${esc(x.a||"")}</span></p>
    ${d==="banka"?'<p class="hint" style="margin:0">Bu ödeme bankadan geldiği için tutarı ve tarihi değişmez, yalnız hangi borca sayılacağını değiştirebilirsiniz. Yanlış daireye düştüyse listede "Daireden çıkar" deyin.</p>':""}
    <div class="grid2">${od?alan("dzU","Hangi borca sayılsın",`<select id="dzU">${turOpts(tu)}</select>`):""}
      ${d!=="banka"?alan("dzT","Tutar (TL)",`<input type="text" id="dzT" inputmode="decimal" value="${fmtIn(x[yan])}">`):""}
      ${d==="odeme"||d==="duz"?alan("dzD","Tarih",`<input type="date" id="dzD" value="${esc(x.d)}">`):""}
      ${d==="odeme"?alan("dzH","Ödeme yeri",`<select id="dzH">${hesapOpts(x.h||"banka")}</select>`):""}
      ${d==="borc"?alan("dzS","Son ödeme tarihi",`<input type="date" id="dzS" value="${esc(x.so||"")}">`):""}
      ${d!=="banka"?`<div class="full"><label for="dzA">Açıklama</label><input type="text" id="dzA" value="${esc(x.a||"")}"></div>`:""}</div>
    ${d==="borc"?`<p class="hint" style="margin:0">Yalnız bu dairenin kaydı değişir. Son ödeme tarihi boş kalırsa ${dd(vadeOf(x))} sayılır.</p>`:""}
    <div class="row"><button class="primary" type="submit">Kaydet</button>${x.dz&&x.dz.length?'<button class="ghost" type="button" id="dzG">Önceki hâline döndür</button>':""}</div></form>`);
  const eski={ts:Date.now(),d:x.d,t:+x.t||0,o:+x.o||0,tur:x.tur||"",a:x.a||"",so:x.so||"",h:x.h||""},bit=m=>{closeModal();hhKaydet(h);uyeTazele();toast(m+" · bakiye "+tl(balance(h)))},var_=()=>hedefRows(h).includes(x);
  const yaz=y=>{x.d=y.d;x.t=y.t;x.o=y.o;x.a=y.a;["tur","so","h"].forEach(f=>{if(y[f])x[f]=y[f];else delete x[f]})};
  if($("dzG"))$("dzG").onclick=()=>{if(!var_())return closeModal(),uyeTazele(),toast("Kayıt değişmiş, liste yenilendi");yaz(x.dz.pop());if(!x.dz.length)delete x.dz;bit("Kayıt önceki hâline döndü")};
  $("fDz").onsubmit=ev=>{ev.preventDefault();if(!var_())return closeModal(),uyeTazele(),toast("Kayıt değişmiş, liste yenilendi");const y={...eski};
    if($("dzT")){const t=parseMoney($("dzT").value);if(!(t>0))return toast("Tutarı kontrol edin");y[yan]=r2(t)}
    if($("dzD")){if(!$("dzD").value)return toast("Tarihi kontrol edin");y.d=$("dzD").value}
    if($("dzA"))y.a=$("dzA").value.trim();if($("dzS"))y.so=$("dzS").value;if($("dzH"))y.h=$("dzH").value==="banka"?"":$("dzH").value;
    if($("dzU")&&$("dzU").value!==tu){y.tur=$("dzU").value;const p=(TUR_OD[tu]||"Aidat + ısınma")+" ödemesi";if(y.a.startsWith(p))y.a=TUR_OD[y.tur]+" ödemesi"+y.a.slice(p.length)}
    if(["d","t","o","tur","a","so","h"].every(f=>y[f]===eski[f]))return closeModal();
    (x.dz=x.dz||[]).push(eski);x.dz=x.dz.slice(-5);yaz(y);bit("Kayıt güncellendi")}}
document.addEventListener("click",e=>{if(who!=="admin"||!e.target.closest)return;const c=s=>e.target.closest(s);let b;
  if(b=c("[data-hsp]")){hh=hedefVal(b.dataset.hsp);hhG="hareket";hhT="";hhForm="";closeModal();goAdmin("hareket");return}
  if(b=c("[data-ggf]")){hf.g=b.dataset.ggf;hf.k="";renderGider();return}
  if(b=c("[data-hdz],[data-hmk]")){const m=b.dataset.hmk,r=satirBul(m||b.dataset.hdz);if(!r){uyeTazele();return toast("Kayıt değişmiş, liste yenilendi")}if(m)showReceipt(r.h,mkId(r.x));else duzModal(r.h,r.x)}});
{const ra3=renderAdmin;renderAdmin=function(){document.body.dataset.at=aTab;if(aTab==="hareket"){adminHead();return renderHareket()}return ra3.apply(this,arguments)}}
(()=>{const st=document.createElement("style");st.textContent=`body[data-at=hareket] #fab{display:none}.adbtn{background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--accent);text-align:left;cursor:pointer;display:block}.adbtn:hover{text-decoration:underline}
.hhsec{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.hhsec select{flex:1 1 200px;width:auto;min-width:0;font-weight:600}
.hhkart{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-top:16px}
.hhtur{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}.hhtur button{text-align:left;border:1px solid var(--line);border-radius:14px;background:#fff;padding:10px 12px;font:inherit;color:inherit;cursor:pointer;min-width:0}.hhtur small{display:block;font-size:12.5px;color:#53657e;margin-bottom:2px}.hhtur button[aria-pressed=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.hhis{display:flex;gap:4px 12px;flex-wrap:wrap}.ggr{border-top:1px solid var(--line)}.ggr details{border-bottom:1px solid var(--line)}.ggr summary{display:flex;align-items:center;gap:10px;padding:11px 2px;cursor:pointer;list-style:none;color:inherit}.ggr summary::-webkit-details-marker{display:none}.ggr summary::before{content:"›";font-weight:700;color:var(--muted);width:10px;flex:none}.ggr details[open] summary::before{transform:rotate(90deg)}
.ggr summary span{flex:1;min-width:0;font-weight:600}.ggr summary b{font-variant-numeric:tabular-nums;white-space:nowrap}.ggr summary small{width:44px;text-align:right;color:var(--muted);font-size:12.5px}.ggr details>div{padding:0 2px 12px 20px}
.ggk{display:flex;justify-content:space-between;gap:12px;padding:5px 54px 5px 0;font-size:14px}.ggk span:last-child,.ggk b:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}.ggt{padding:12px 56px 4px 22px}
@media(max-width:860px){.hhtur{grid-template-columns:repeat(2,minmax(0,1fr))}.hhkart .acts{flex-wrap:wrap;justify-content:flex-start}.hhsec{gap:6px}.hhsec select{flex-basis:110px}}`;document.head.appendChild(st)})();
/* >>> YASAL MODÜL */
/* ---------- Yasal metinler ve kullanıcı onayı (19.12.2026) ----------
   Sakin onayı sunucuya "KVKK onayı" türünde bir talep kaydı olarak gider (tarih ve saat sunucuda yazılır),
   yönetim talep listelerinde gösterilmez. Sürüm değişince (YASAL_V) herkese yeniden sorulur. */
const YASAL_V="1.0",YASAL_TARIH="19.12.2026",ONAY_KAT="KVKK onayı",BASVURU_KAT="KVKK başvurusu";
const YASAL={"kosullar": {"t": "Kullanım Koşulları", "f": "kullanim-kosullari.html", "h": "<p class=\"ylead\">Bu Kullanım Koşulları, Aşiyan Evleri Sitesi Yönetimi (“Yönetim”) tarafından site kat maliklerine ve sakinlerine sunulan Aşiyan Evleri Site Yönetim Portalı’nın (“Portal”) kullanımına ilişkin kuralları belirler. Portala giriş yaparak ve “Kabul ediyorum” diyerek bu koşulları kabul etmiş olursunuz.<\/p>\n\n<h2>1. Portalın amacı<\/h2>\n<p>Portal; aidat, ısınma ve demirbaş borçlarınızı, ödemelerinizi, tüketim bilgilerinizi, site gelir-giderlerini, duyuruları ve belgeleri görebilmeniz, ödeme bildirimi ve talep iletebilmeniz için sunulan ücretsiz bir bilgilendirme ve iletişim aracıdır. Portal, Kat Mülkiyeti Kanunu’ndan, yönetim planından ve kat malikleri kurulu kararlarından doğan hak ve yükümlülükleri değiştirmez.<\/p>\n\n<h2>2. Hesap<\/h2>\n<ul>\n<li>Her daire için bir hesap açılır. Hesap, Yönetim’in gönderdiği tek kullanımlık davet linkiyle oluşturulur.<\/li>\n<li>Hesabı açan kişi şifreyi hanesinde yaşayanlarla paylaşabilir. Şifrenin paylaşıldığı kişilerin portaldaki işlemlerinden hesabı açan kişi sorumludur.<\/li>\n<li>Şifrenizi başkalarıyla (hane dışından kişilerle) paylaşmayın. Hesabınızın izinsiz kullanıldığını düşünürseniz şifrenizi değiştirin ve Yönetim’e bildirin.<\/li>\n<li>Hesap açarken verdiğiniz e-posta adresi şifre sıfırlama için kullanılır; doğru ve size ait olmalıdır.<\/li>\n<li>Daire satıldığında ya da kiracı değiştiğinde Yönetim, hesabı kapatabilir veya yeni bir davet linki üretebilir.<\/li>\n<\/ul>\n\n<h2>3. Bilgilerin niteliği<\/h2>\n<ul>\n<li>Portalda gösterilen borç, ödeme ve tüketim bilgileri bilgilendirme amaçlıdır. Esas olan Yönetim’in defter ve kayıtları ile kat malikleri kurulu kararlarıdır.<\/li>\n<li>Bir bilginin hatalı olduğunu düşünürseniz portaldaki talep formuyla ya da e-postayla Yönetim’e bildirin; inceleme sonucunda kayıt düzeltilir.<\/li>\n<li>Portaldan gönderilen ödeme bildirimi ödeme yerine geçmez. Ödeme, tutarın site hesabına ya da kasasına geçtiği ve Yönetim tarafından onaylandığı tarihte yapılmış sayılır.<\/li>\n<li>Süresinde ödenmeyen borçlar için Kat Mülkiyeti Kanunu’nun 20. maddesindeki gecikme tazminatı Yönetim’in kararıyla uygulanabilir.<\/li>\n<\/ul>\n\n<h2>4. Kullanım kuralları<\/h2>\n<p>Portalı kullanırken şunları yapmamayı kabul edersiniz:<\/p>\n<ul>\n<li>Başka bir dairenin hesabına girmeye çalışmak ya da başkasının bilgilerine erişmeye çalışmak,<\/li>\n<li>Portalın çalışmasını bozacak, güvenliğini aşmaya yönelik ya da otomatik toplu işlemler yapmak,<\/li>\n<li>Gerçeğe aykırı dekont ya da ödeme bildirimi göndermek,<\/li>\n<li>Talep ve açıklamalarda hakaret, tehdit ya da hukuka aykırı içerik paylaşmak,<\/li>\n<li>Başkalarının kişisel verilerini (fotoğraf, telefon, sağlık bilgisi vb.) gerekmedikçe paylaşmak.<\/li>\n<\/ul>\n<p>Bu kurallara aykırılık hâlinde Yönetim hesabı geçici olarak kilitleyebilir.<\/p>\n\n<h2>5. Talepler, duyurular ve bildirimler<\/h2>\n<ul>\n<li>Talepler kayıt altına alınır ve Yönetim tarafından imkânlar ölçüsünde yanıtlanır. Acil durumlarda (yangın, gaz kaçağı, su baskını vb.) portalı beklemeden 112’yi ve Yönetim’i telefonla arayın.<\/li>\n<li>Duyurular portalda yayımlandığında tüm sakinlere duyurulmuş sayılır. Yasal bildirimler (kurul toplantısına çağrı, ihtar vb.) ayrıca kanunda öngörülen yollarla da yapılır.<\/li>\n<li>Telefon bildirimleri isteğe bağlıdır; cihaz ayarlarından kapatılabilir. Aidat hatırlatmaları kişiye özel gönderilir.<\/li>\n<\/ul>\n\n<h2>6. Hizmetin sürekliliği ve sorumluluk<\/h2>\n<p>Yönetim, Portal’ın kesintisiz ve hatasız çalışması için makul özeni gösterir; ancak altyapı sağlayıcılarından, internet bağlantısından ya da bakım çalışmalarından kaynaklanan kesintiler yaşanabilir. Portal’a erişilemediği dönemlerde aidat ve diğer yükümlülükler devam eder; ödeme bilgileri için Yönetim’e başvurabilirsiniz. Kanunen sınırlandırılamayan sorumluluklar saklıdır.<\/p>\n\n<h2>7. Fikri haklar<\/h2>\n<p>Portal yazılımı, tasarımı ve logoları Fi-Up Branding tarafından geliştirilmiş olup Yönetim’in kullanımına sunulmuştur. Portal içeriği izinsiz kopyalanamaz, çoğaltılamaz ve ticari amaçla kullanılamaz.<\/p>\n\n<h2>8. Kişisel veriler<\/h2>\n<p>Kişisel verileriniz <a href=\"kvkk-aydinlatma.html\" data-ydoc=\"aydinlatma\">KVKK Aydınlatma Metni<\/a> ve <a href=\"gizlilik.html\" data-ydoc=\"gizlilik\">Gizlilik Politikası<\/a>’na uygun olarak işlenir.<\/p>\n\n<h2>9. Hesabın kapatılması<\/h2>\n<p>Hesabınızın kapatılmasını dilediğiniz zaman portaldan ya da e-postayla isteyebilirsiniz. Hesabın kapatılması aidat ve diğer borçlarınızı ortadan kaldırmaz; mali kayıtlar kanuni süre boyunca saklanır.<\/p>\n\n<h2>10. Değişiklikler<\/h2>\n<p>Bu koşullar güncellenebilir. Güncel metin portalda yayımlanır; esaslı değişikliklerde ilk girişinizde yeniden onayınız istenir.<\/p>\n\n<h2>11. Uygulanacak hukuk<\/h2>\n<p>Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Kat Mülkiyeti Kanunu’ndan doğan uyuşmazlıklarda kanunen yetkili mahkemeler ve icra daireleri yetkilidir.<\/p>\n\n<h2>12. İletişim<\/h2>\n<p>Aşiyan Evleri Sitesi Yönetimi · Törekent Mahallesi 252. Cadde No: 33/3, Sincan / Ankara · <a href=\"mailto:asiyanyonetim@gmail.com\">asiyanyonetim@gmail.com<\/a><\/p>"}, "gizlilik": {"t": "Gizlilik Politikası", "f": "gizlilik.html", "h": "<p class=\"ylead\">Bu Gizlilik Politikası, Aşiyan Evleri Site Yönetim Portalı’nı (asiyanevleri.com ve telefona eklenen uygulaması) kullanırken bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu özetler. Kişisel verilerin işlenmesine ilişkin ayrıntılı bilgi <a href=\"kvkk-aydinlatma.html\" data-ydoc=\"aydinlatma\">KVKK Aydınlatma Metni<\/a>’ndedir.<\/p>\n\n<h2>1. Kısaca<\/h2>\n<ul>\n<li>Portal, sitenin yönetimi tarafından yalnızca site işleri için kullanılır.<\/li>\n<li>Her daire yalnızca kendi borç, ödeme ve tüketim bilgilerini görür. Başka bir dairenin bilgileri size, sizin bilgileriniz başka dairelere gösterilmez.<\/li>\n<li>Site giderleri sakinlere kalem ve açıklama olarak gösterilir; ödeme yapılan kişi ve firma bilgileri ile faturalar yalnızca yönetimde kalır.<\/li>\n<li>Reklam yoktur, izleme ya da analiz aracı kullanılmaz, verileriniz satılmaz.<\/li>\n<\/ul>\n\n<h2>2. Topladığımız bilgiler<\/h2>\n<p>Hesabınızı açarken verdiğiniz e-posta adresi ve belirlediğiniz şifre; yönetimin kayıtlarındaki ad, telefon, daire ve aidat bilgileri; portalda gönderdiğiniz ödeme bildirimleri, dekontlar, talepler ve fotoğraflar; giriş ve bildirim için gereken teknik bilgiler (oturum, cihaz türü, bildirim aboneliği). Tam liste Aydınlatma Metni’ndedir.<\/p>\n\n<h2>3. Cihazınızda saklanan bilgiler (çerez ve yerel depolama)<\/h2>\n<p>Portal çerez kullanmaz. Hizmetin çalışması için zorunlu olan şu bilgiler yalnızca tarayıcınızın yerel deposunda tutulur:<\/p>\n<ul>\n<li>Oturum anahtarı: her açılışta yeniden giriş yapmamanız için,<\/li>\n<li>Son görüntülenen bilgileriniz: internet yokken de portalın açılabilmesi için,<\/li>\n<li>Uygulama dosyalarının kopyası (servis çalışanı önbelleği): hızlı ve çevrimdışı açılış için,<\/li>\n<li>Bildirim ve kurulum tercihleriniz.<\/li>\n<\/ul>\n<p>Bunlar zorunlu (işlevsel) nitelikte olduğundan ayrıca izin istenmez. “Çıkış yap” dediğinizde oturum anahtarı, saklanan bilgileriniz ve o cihazın bildirim aboneliği silinir. Excel kütüphanesi gibi bazı yardımcı dosyalar herkese açık içerik dağıtım ağlarından (cdnjs, jsDelivr) indirilir; bu sırada bu hizmetler IP adresinizi teknik olarak görebilir.<\/p>\n\n<h2>4. Telefon bildirimleri<\/h2>\n<p>Bildirimler yalnızca izin verirseniz gönderilir. Duyurular, size özel aidat hatırlatmaları, ödeme onayları ve talep yanıtları için kullanılır. Bildirim içeriği cihazınızın bildirim hizmetine (Apple, Google ya da Mozilla) şifreli iletilir. Yönetim, bildirimin cihazınıza ulaşıp ulaşmadığını ve açılıp açılmadığını görebilir. İzni cihaz ayarlarınızdan dilediğiniz zaman kapatabilirsiniz.<\/p>\n\n<h2>5. Güvenlik<\/h2>\n<ul>\n<li>Bağlantılar HTTPS ile şifrelenir.<\/li>\n<li>Şifreniz açık olarak saklanmaz; yalnızca tuzlanmış, geri çevrilemez özeti tutulur.<\/li>\n<li>Tekrarlanan hatalı girişlerde hesap geçici olarak kilitlenir; davet ve sıfırlama linkleri tek kullanımlıktır.<\/li>\n<li>Veriler yalnızca yönetimin yetkili hesaplarıyla düzenlenebilir ve düzenli olarak yedeklenir.<\/li>\n<\/ul>\n<p>Hiçbir sistem tamamen risksiz değildir. Bir güvenlik ihlali olursa, KVKK’ya uygun olarak Kişisel Verileri Koruma Kurulu’na ve etkilenen kişilere en kısa sürede bildirim yapılır.<\/p>\n\n<h2>6. Hesap kapatma ve verilerinizin silinmesi<\/h2>\n<p>Hesabınızın kapatılmasını ya da verilerinizin silinmesini portaldaki <b>Hesabım &gt; Yasal metinler ve KVKK<\/b> bölümünden, ya da e-postayla isteyebilirsiniz. Hesabınız kapatılır; e-posta adresiniz, şifre özetiniz, oturumlarınız ve bildirim abonelikleriniz silinir. Aidat, borç ve ödeme kayıtları ise kanuni saklama yükümlülüğü nedeniyle Aydınlatma Metni’ndeki süre boyunca saklanır ve süre sonunda silinir.<\/p>\n\n<h2>7. Çocuklar<\/h2>\n<p>Portal, daire sahipleri ve yetişkin sakinler için tasarlanmıştır; 18 yaşından küçüklerden bilerek bilgi toplanmaz.<\/p>\n\n<h2>8. Değişiklikler ve iletişim<\/h2>\n<p>Bu politika değişirse güncel hâli portalda yayımlanır; önemli değişikliklerde ilk girişinizde size gösterilir. Sorularınız için: <a href=\"mailto:asiyanyonetim@gmail.com\">asiyanyonetim@gmail.com<\/a>.<\/p>"}, "aydinlatma": {"t": "KVKK Aydınlatma Metni", "f": "kvkk-aydinlatma.html", "h": "<p class=\"ylead\">Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 10. maddesi ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, Aşiyan Evleri Site Yönetim Portalı’nı (“Portal”) kullanan kat malikleri, kiracılar ve diğer sakinlerin kişisel verilerinin nasıl işlendiğini açıklamak için hazırlanmıştır.<\/p>\n\n<h2>1. Veri sorumlusu<\/h2>\n<p>Kişisel verileriniz, 634 sayılı Kat Mülkiyeti Kanunu kapsamında siteyi yöneten <b>Aşiyan Evleri Sitesi Yönetimi<\/b> (“Yönetim”) tarafından veri sorumlusu sıfatıyla işlenir.<\/p>\n<ul>\n<li>Adres: Aşiyan Evleri Sitesi, Törekent Mahallesi 252. Cadde No: 33/3, Sincan / Ankara<\/li>\n<li>E-posta: <a href=\"mailto:asiyanyonetim@gmail.com\">asiyanyonetim@gmail.com<\/a><\/li>\n<li>Portal: <a href=\"https://asiyanevleri.com\">asiyanevleri.com<\/a><\/li>\n<\/ul>\n\n<h2>2. İşlenen kişisel veriler<\/h2>\n<ul>\n<li><b>Kimlik:<\/b> ad, soyad, hitap; daire sahibi ve (varsa) kiracı bilgisi.<\/li>\n<li><b>İletişim:<\/b> telefon numarası, e-posta adresi.<\/li>\n<li><b>Gayrimenkul bilgisi:<\/b> daire numarası, malik ya da kiracı olma durumu.<\/li>\n<li><b>Finansal bilgiler:<\/b> aidat, ısınma ve demirbaş tahakkukları, borç ve ödeme kayıtları, gecikme tazminatı, ödeme dekontları, banka hesap hareketlerinde görünen gönderen adı, tutar, tarih ve açıklama.<\/li>\n<li><b>Tüketim bilgileri:<\/b> ısı pay ölçer, sıcak ve soğuk su gibi sayaç okumaları ve bunlara göre hesaplanan paylar.<\/li>\n<li><b>Talep ve iletişim kayıtları:<\/b> arıza ve talep bildirimleri, eklediğiniz fotoğraflar, yönetimin yanıtları, ödeme bildirimleri, size gönderilen duyuru ve hatırlatmalar.<\/li>\n<li><b>İşlem güvenliği bilgileri:<\/b> kullanıcı adı, şifrenin geri çevrilemez özeti (şifrenizin kendisi saklanmaz), oturum bilgisi, giriş denemeleri, cihaz türü, bildirim aboneliği ve bildirimin ulaşıp açıldığı bilgisi, sistem kayıtları.<\/li>\n<\/ul>\n<p>Portal; sağlık, din, etnik köken gibi özel nitelikli kişisel verileri işlemek amacıyla tasarlanmamıştır. Talep ve açıklama alanlarına bu tür bilgiler yazmamanızı rica ederiz.<\/p>\n\n<h2>3. İşleme amaçları<\/h2>\n<ul>\n<li>Kat Mülkiyeti Kanunu’ndan doğan aidat, gider ve avans paylarının hesaplanması, tahakkuku, tahsili ve takibi,<\/li>\n<li>Size ait borç, ödeme ve tüketim bilgilerinin yalnızca size gösterilmesi, ödeme bildirimlerinin alınması ve kontrolü,<\/li>\n<li>Site giderleri, gelir-gider ve kasa durumu hakkında kat maliklerine hesap verilmesi,<\/li>\n<li>Arıza, bakım ve diğer taleplerin alınması, takibi ve yanıtlanması,<\/li>\n<li>Duyuru, aidat hatırlatması ve ödeme onayı gibi bilgilendirmelerin portal, telefon bildirimi, e-posta ya da kişiye özel mesajla iletilmesi,<\/li>\n<li>Hesap oluşturma, giriş, şifre sıfırlama ve hesap güvenliğinin sağlanması,<\/li>\n<li>Yönetim defter ve kayıtlarının tutulması, yedeklenmesi, denetime ve kat malikleri kuruluna sunulması,<\/li>\n<li>Ödenmeyen borçlar için hukuki süreçlerin yürütülmesi ve yetkili kurumların taleplerinin karşılanması.<\/li>\n<\/ul>\n\n<h2>4. Hukuki sebepler<\/h2>\n<p>Kişisel verileriniz KVKK’nın 5. maddesinin 2. fıkrasındaki şu sebeplere dayanılarak işlenir:<\/p>\n<ul>\n<li><b>(a) Kanunlarda açıkça öngörülmesi:<\/b> 634 sayılı Kat Mülkiyeti Kanunu (özellikle gider ve avanslara katılma, yöneticinin görevleri ve hesap verme yükümlülüğüne ilişkin hükümler) ve 6098 sayılı Türk Borçlar Kanunu.<\/li>\n<li><b>(c) Sözleşmenin kurulması veya ifası:<\/b> Portal hesabınızın açılması ve Kullanım Koşulları kapsamında hizmetin sunulması.<\/li>\n<li><b>(ç) Hukuki yükümlülüğün yerine getirilmesi:<\/b> kayıtların tutulması, saklanması ve yetkili mercilere bilgi verilmesi.<\/li>\n<li><b>(e) Bir hakkın tesisi, kullanılması veya korunması:<\/b> aidat alacaklarının takibi ve olası uyuşmazlıklar.<\/li>\n<li><b>(f) Meşru menfaat:<\/b> hesap ve sistem güvenliği, kötüye kullanımın önlenmesi, bildirimlerin size ulaşıp ulaşmadığının takibi; temel hak ve özgürlüklerinize zarar vermemek kaydıyla.<\/li>\n<\/ul>\n<p>Bu amaçlar için açık rızanıza başvurulmaz. Telefon bildirimleri ise yalnızca cihazınızda izin verirseniz gönderilir; izni dilediğiniz zaman cihaz ayarlarından ya da “Çıkış yap” ile kapatabilirsiniz.<\/p>\n\n<h2>5. Toplama yöntemi<\/h2>\n<p>Verileriniz; davet linkiyle hesap açarken ve portalı kullanırken sizin girdiğiniz bilgilerden, yönetimin tuttuğu aidat ve daire kayıtlarından, bankanın yönetime sunduğu hesap hareketlerinden, sayaç okuma hizmeti veren firmanın gider paylaşım bildirgelerinden ve sizinle yapılan yazışmalardan elektronik ortamda, kısmen otomatik yollarla toplanır.<\/p>\n\n<h2>6. Kimlerle paylaşılır<\/h2>\n<ul>\n<li><b>Yönetim kurulu, yönetici ve denetçi:<\/b> görevleri için gerekli olduğu ölçüde.<\/li>\n<li><b>Kat malikleri:<\/b> Kat Mülkiyeti Kanunu gereği hesap verme kapsamında ve yalnızca gerekli bilgiyle sınırlı olarak; kapalı ortamlarda. Borç listeleri asansör, giriş, pano gibi ortak alanlara asılmaz ve herkese açık gruplarda paylaşılmaz (Kişisel Verileri Koruma Kurulu’nun 18.02.2026 tarihli ve 2026/348 sayılı kararı).<\/li>\n<li><b>Hizmet sağlayıcılar (veri işleyenler):<\/b> Portalın sunucu, veri depolama ve e-posta altyapısı için Google LLC; uygulama dosyalarının barındırılması için GitHub, Inc.; telefon bildirimlerinin iletilmesi için cihazınızın bildirim hizmeti (Apple, Google ya da Mozilla); yazılımın geliştiricisi ve teknik destek sağlayıcısı Fi-Up Branding (yalnızca bakım, hata giderme ve teknik destek için).<\/li>\n<li><b>Avukatlar, icra daireleri ve mahkemeler:<\/b> ödenmeyen borçların takibi ve uyuşmazlıklarda.<\/li>\n<li><b>Yetkili kamu kurum ve kuruluşları:<\/b> kanunen yetkili oldukları hâllerde.<\/li>\n<\/ul>\n<p>Kişisel verileriniz satılmaz, reklam ya da pazarlama amacıyla kullanılmaz ve üçüncü kişilere bu amaçla verilmez.<\/p>\n\n<h2>7. Yurt dışına aktarım<\/h2>\n<p>Portalın sunucusu ve veri deposu Google LLC’nin bulut altyapısında çalışır; uygulama dosyaları GitHub, Inc. tarafından barındırılır. Bu nedenle kişisel verileriniz başta Amerika Birleşik Devletleri olmak üzere bu şirketlerin veri merkezlerinin bulunduğu ülkelerde işlenir. Yönetim, bu aktarım için KVKK’nın 9. maddesinde öngörülen güvenceleri (Kurul’un ilan ettiği standart sözleşme ve Kurum’a bildirimi gibi) sağlamakla yükümlüdür ve bu kapsamda gerekli işlemleri yürütür. Telefon bildirimlerinin içeriği bildirim hizmetine şifreli olarak iletilir.<\/p>\n\n<h2>8. Saklama süreleri<\/h2>\n<ul>\n<li>Aidat, borç, ödeme, dekont ve gider kayıtları: ilgili hesap döneminin kapanmasından itibaren 10 yıl.<\/li>\n<li>Talep ve arıza kayıtları ile fotoğrafları: talep kapandıktan sonra 2 yıl.<\/li>\n<li>Hesap bilgileri (kullanıcı adı, e-posta, şifre özeti): hesap kapatılana ya da daire el değiştirene kadar; sonrasında yalnızca mali kayıtlarla bağlantılı kısmı yukarıdaki süreyle.<\/li>\n<li>Oturum ve telefon bildirimi aboneliği: çıkış yapılana ya da abonelik geçersiz olana kadar; bildirim geçmişi en fazla son 200 kayıt.<\/li>\n<li>Şifre sıfırlama linkleri: 1 saat; davet linkleri: kullanılana ya da yenilenene kadar.<\/li>\n<li>Kullanım koşullarını kabul kaydı: hesap kapatıldıktan sonra 10 yıl (ispat amacıyla).<\/li>\n<\/ul>\n<p>Süresi dolan veriler silinir, yok edilir ya da anonim hâle getirilir.<\/p>\n\n<h2>9. Haklarınız<\/h2>\n<p>KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, KVKK’nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.<\/p>\n\n<h2>10. Başvuru<\/h2>\n<p>Başvurularınızı Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak şu yollarla iletebilirsiniz:<\/p>\n<ul>\n<li>Portalda <b>Hesabım &gt; Yasal metinler ve KVKK &gt; KVKK başvurusu<\/b> formuyla,<\/li>\n<li>Portalda kayıtlı e-posta adresinizden <a href=\"mailto:asiyanyonetim@gmail.com\">asiyanyonetim@gmail.com<\/a> adresine,<\/li>\n<li>Islak imzalı dilekçeyle yukarıdaki adrese elden ya da posta yoluyla, veya kayıtlı elektronik posta (KEP), güvenli elektronik imza ya da mobil imza ile.<\/li>\n<\/ul>\n<p>Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır; işlemin ayrıca bir maliyet gerektirmesi hâlinde Kurul’un belirlediği tarife uygulanabilir. Başvurunuzun reddedilmesi, yanıtı yetersiz bulmanız ya da süresinde yanıt verilmemesi hâlinde Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.<\/p>"}, "yonetici": {"t": "Yönetici Gizlilik Taahhüdü", "f": "yonetici-taahhudu.html", "h": "<p class=\"ylead\">Yönetim paneline erişen herkes, sakinlerin kişisel ve finansal bilgilerine erişir. Bu bilgiler 6698 sayılı KVKK ve 634 sayılı Kat Mülkiyeti Kanunu kapsamında korunmalıdır. Paneli kullanarak aşağıdakileri taahhüt edersiniz.<\/p>\n\n<h2>Taahhütler<\/h2>\n<ul>\n<li>Sakinlerin bilgilerini yalnızca site yönetimi görevleri için ve gerektiği kadar kullanacağım.<\/li>\n<li>Borç listelerini asansör, giriş, pano gibi ortak alanlara asmayacağım; site WhatsApp grupları gibi herkese açık ya da kalabalık ortamlarda isim ve tutarla paylaşmayacağım. Hatırlatmaları kişiye özel yapacağım (KVKK Kurulu, 18.02.2026 tarihli ve 2026/348 sayılı karar).<\/li>\n<li>Paneldeki listeleri, Excel ve PDF çıktılarını, dekontları ve faturaları görevi olmayan kişilerle paylaşmayacağım; indirdiğim dosyaları güvenli tutacak, işim bitince sileceğim.<\/li>\n<li>Yönetim şifresini kimseyle paylaşmayacak, paneli yalnızca ekran kilidi olan kendi cihazlarımda açacak, ortak cihazlarda işim bitince “Çıkış yap” diyeceğim.<\/li>\n<li>Sakinlerin KVKK başvurularını ve hesap kapatma taleplerini en geç 30 gün içinde sonuçlandıracağım.<\/li>\n<li>Şifrenin ele geçirilmesi, yanlış kişiye bilgi gönderilmesi gibi bir veri ihlalini fark edersem hemen yönetim kuruluna bildireceğim; ihlal, öğrenildiği andan itibaren 72 saat içinde Kişisel Verileri Koruma Kurulu’na bildirilecektir.<\/li>\n<li>Görevim sona erdiğinde panele erişimimin kapatılmasını sağlayacak ve elimdeki kayıtları yönetime teslim edeceğim.<\/li>\n<\/ul>"}};
const isOnayT=x=>!!x&&x.kat===ONAY_KAT;
const yOnaylar=n=>(S.talep||[]).filter(x=>x.n===n&&isOnayT(x)).sort((a,b)=>((a.ts||0)-(b.ts||0))||(a.d<b.d?-1:a.d>b.d?1:0));
const ySon=n=>{const L=yOnaylar(n);return L[L.length-1]||null};
const ySurum=x=>((String(x&&x.m||"").match(/^\[v([^\]]+)\]/)||[])[1]||"");
const yGuncel=n=>yOnaylar(n).some(x=>ySurum(x)===YASAL_V);
const yDoc=k=>`<div class="ydoc">${YASAL[k].h}<p class="hint ysurum">Sürüm ${YASAL_V} · Son güncelleme ${YASAL_TARIH} · <a href="yasal/${YASAL[k].f}" target="_blank" rel="noopener">Ayrı sayfada aç</a></p></div>`;
const YG={lock:false,inGate:false,pre:false};
document.addEventListener("click",e=>{if(YG.lock&&e.target&&e.target.id==="modal"){e.stopPropagation();e.preventDefault()}},true);
window.addEventListener("keydown",e=>{if(YG.lock&&e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault()}},true);
{const m0=modal;modal=function(){if(YG.lock&&!YG.inGate)return;$("mClose").hidden=YG.lock;return m0.apply(this,arguments)}}
function yUnlock(){YG.lock=false;$("mClose").hidden=false}
{const se1=sesEnd;sesEnd=function(){yUnlock();YG.pre=false;return se1.apply(this,arguments)}}
function yGateGerek(){if(YG.lock||typeof who!=="number"||curOwner!==who)return false;if(MODE==="online"&&!(SES&&SES.rol==="daire"))return false;return !yGuncel(who)}
const yKayitMetin=()=>`[v${YASAL_V}] Kullanım Koşulları kabul edildi; KVKK Aydınlatma Metni ve Gizlilik Politikası okundu. ${cihazAd()} · ${new Date().toLocaleString("tr-TR")}`;
async function yKaydet(n){const m=yKayitMetin();
  if(MODE==="online"){const j=await api("talep",{x:{kat:ONAY_KAT,m}});if(!j.ok)throw new Error(j.hata||"Kaydedilemedi");applyData(j);return}
  S.talep.push({id:rnd(8),n,d:today(),kat:ONAY_KAT,m,fid:null,status:"bitti",yanit:"",ts:Date.now()});save()}
function yGate(){const n=who,eski=yOnaylar(n).length>0;YG.lock=true;YG.inGate=true;
  modal(eski?"Koşullarımız güncellendi":"Devam etmeden önce",`<div class="ygate">
    <p style="margin:0 0 10px">${eski?"Kullanım koşullarımız ve gizlilik metinlerimiz güncellendi. Portalı kullanmaya devam etmek için lütfen yeni metinleri okuyup onaylayın.":"Aşiyan Evleri portalını kullanmaya başlamadan önce lütfen aşağıdaki metinleri okuyup onaylayın."}</p>
    <ul class="yozet"><li>Borç, ödeme ve tüketim bilgileriniz yalnızca size gösterilir, başka dairelerle paylaşılmaz.</li><li>Bilgileriniz yalnızca site yönetimi işleri için kullanılır; reklam yoktur, satılmaz.</li><li>Portaldaki bilgiler bilgilendirme amaçlıdır; esas olan yönetimin kayıtlarıdır.</li></ul>
    <details id="ygd_kosullar"><summary>Kullanım Koşulları</summary>${yDoc("kosullar")}</details>
    <details id="ygd_aydinlatma"><summary>KVKK Aydınlatma Metni</summary>${yDoc("aydinlatma")}</details>
    <details id="ygd_gizlilik"><summary>Gizlilik Politikası</summary>${yDoc("gizlilik")}</details>
    <label class="ychk"><input type="checkbox" id="yc1"><span><a href="yasal/kullanim-kosullari.html" data-ydoc="kosullar">Kullanım Koşulları</a>’nı okudum ve kabul ediyorum.</span></label>
    <label class="ychk"><input type="checkbox" id="yc2"><span><a href="yasal/kvkk-aydinlatma.html" data-ydoc="aydinlatma">KVKK Aydınlatma Metni</a> ve <a href="yasal/gizlilik.html" data-ydoc="gizlilik">Gizlilik Politikası</a>’nı okudum, kişisel verilerimin işlenmesi hakkında bilgilendirildim.</span></label>
    <div class="msg err" id="yE" hidden></div>
    <div class="row"><button class="primary" id="yOk" disabled>Kabul et ve devam et</button><button class="ghost" id="yNo">Çıkış yap</button></div></div>`);
  YG.inGate=false;
  const upd=()=>{$("yOk").disabled=!($("yc1").checked&&$("yc2").checked)};$("yc1").onchange=upd;$("yc2").onchange=upd;
  $("yNo").onclick=()=>{yUnlock();closeModal();$("logout").click()};
  $("yOk").onclick=async()=>{const b=$("yOk");b.disabled=true;b.textContent="Kaydediliyor…";$("yE").hidden=true;
    try{await yKaydet(n);yUnlock();closeModal();renderOwner();toast("Teşekkürler, onayınız kaydedildi");if(typeof izinSorBelki==="function")izinSorBelki()}
    catch(e){$("yE").textContent="Onayınız kaydedilemedi: "+(e.message||"bağlantı hatası")+" İnternet bağlantınızı kontrol edip tekrar deneyin.";$("yE").hidden=false;b.textContent="Kabul et ve devam et";upd()}}}
function yKontrol(){if(!yGateGerek())return;
  if(YG.pre){YG.pre=false;yKaydet(who).then(()=>{if(typeof who==="number")renderOwner()}).catch(()=>{if(yGateGerek())yGate()});return}
  yGate()}
{const so0=showOwner;showOwner=function(){const r=so0.apply(this,arguments);yKontrol();return r}}
{const z0=izinSorBelki;izinSorBelki=function(){if(YG.lock||yGateGerek())return;return z0.apply(this,arguments)}}
/* Yönetim paneli: yönetici gizlilik taahhüdü (cihaz başına bir kez, her yeni sürümde yeniden) */
const YT_KEY="asiyan-yonetici-taahhut";
function yAdminGerek(){if(who!=="admin"||YG.lock)return false;try{return localStorage.getItem(YT_KEY)!==YASAL_V}catch(e){return false}}
function yAdminGate(){YG.lock=true;YG.inGate=true;
  modal("Yönetici gizlilik taahhüdü",`<div class="ygate">${yDoc("yonetici")}
    <label class="ychk"><input type="checkbox" id="yc1"><span>Okudum; sakinlerin bilgilerini bu taahhüde uygun kullanacağım.</span></label>
    <div class="row"><button class="primary" id="yOk" disabled>Onayla ve devam et</button><button class="ghost" id="yNo">Çıkış yap</button></div></div>`);
  YG.inGate=false;
  $("yc1").onchange=()=>{$("yOk").disabled=!$("yc1").checked};
  $("yNo").onclick=()=>{yUnlock();closeModal();$("logout").click()};
  $("yOk").onclick=()=>{try{localStorage.setItem(YT_KEY,YASAL_V)}catch(e){}
    S.yasal=S.yasal||{};S.yasal.adm=(S.yasal.adm||[]).concat({v:YASAL_V,d:today(),ts:Date.now(),c:cihazAd(),k:(typeof SUPER!=="undefined"&&SUPER)?"furkan":"yonetim"}).slice(-100);save();
    yUnlock();closeModal();toast("Taahhüdünüz kaydedildi")}}
{const sa0=showAdmin;showAdmin=function(){const r=sa0.apply(this,arguments);if(yAdminGerek())yAdminGate();return r}}
/* Metni aç, menü, KVKK başvurusu */
function yAc(k,geri){if(!YASAL[k])return;modal(YASAL[k].t,yDoc(k)+(geri?`<div class="row" style="margin-top:12px"><button class="ghost" data-yasal="1">← Yasal metinler</button></div>`:""))}
function yMenu(){const own=typeof who==="number"&&curOwner===who&&(MODE!=="online"||(SES&&SES.rol==="daire")),adm=who==="admin";
  const docs=["kosullar","gizlilik","aydinlatma"].concat(adm?["yonetici"]:[]);
  let h=`<div class="ylist">${docs.map(k=>`<button class="ghost" data-ydoc="${k}" data-yback="1">${ic("FileText")}${esc(YASAL[k].t)}</button>`).join("")}</div>`;
  if(own){const o=ySon(who);
    h+=`<p class="hint" style="margin:10px 0 0">${o?`Koşulları ${dd(o.d)} tarihinde onayladınız (sürüm ${esc(ySurum(o)||"?")}).`:"Henüz onay kaydınız yok."}</p>
    <form id="fYb" class="form ybas"><h3 style="margin:0">KVKK başvurusu</h3><p class="hint" style="margin:0">Kişisel verilerinizle ilgili bilgi, düzeltme, silme ya da hesap kapatma isteğinizi buradan iletebilirsiniz. Başvurunuz yönetime gider ve en geç 30 gün içinde yanıtlanır; yanıtı Taleplerim bölümünde görürsünüz.</p>
    <div><label for="ybt">Konu</label><select id="ybt"><option>Hakkımdaki kayıtların bir kopyasını istiyorum</option><option>Yanlış ya da eksik bilginin düzeltilmesini istiyorum</option><option>Hesabımın kapatılmasını ve verilerimin silinmesini istiyorum</option><option>Verilerimin işlenmesine itiraz ediyorum</option><option>Diğer</option></select></div>
    <div><label for="ybm">Açıklama</label><textarea id="ybm" rows="3" maxlength="800" placeholder="İsteğinizi kısaca yazın"></textarea></div>
    <div class="msg err" id="ybE" hidden></div><button class="primary" type="submit">Başvuruyu gönder</button></form>`}
  if(adm){let akt=0,ok=0;for(let n=1;n<=N;n++){const u=S.users[n]||{};if(u.status==="aktif"){akt++;if(yGuncel(n))ok++}}
    const L=((S.yasal||{}).adm||[]).slice(-5).reverse();
    h+=`<div class="ybas"><h3 style="margin:0 0 6px">Onay durumu</h3><p class="hint" style="margin:0">Hesabı açık ${akt} dairenin ${ok} tanesi güncel koşulları (sürüm ${YASAL_V}) onayladı. Onaylamayanlar Daireler sayfasındaki “Koşul onayı yok” filtresinde; ilk girişlerinde onay ekranı çıkar. Sakinlerin KVKK başvuruları Talepler bölümüne “${BASVURU_KAT}” olarak düşer.</p>
      ${L.length?`<p class="hint" style="margin:8px 0 0">Yönetici taahhüdü: ${L.map(x=>`${dd(x.d)} · ${esc(x.k)} · ${esc(x.c)}`).join("<br>")}</p>`:""}</div>`}
  modal("Yasal metinler ve KVKK",h);
  const f=$("fYb");if(f)f.onsubmit=async e=>{e.preventDefault();const t=$("ybt").value,mm=$("ybm").value.trim(),m=`[${t}] ${mm}`.trim(),sb=f.querySelector("[type=submit]");
    if(/Diğer|düzelt|itiraz/.test(t)&&!mm){$("ybE").textContent="Lütfen isteğinizi kısaca açıklayın.";$("ybE").hidden=false;return}
    sb.disabled=true;$("ybE").hidden=true;
    try{if(MODE==="online"){const j=await api("talep",{x:{kat:BASVURU_KAT,m}});if(!j.ok)throw new Error(j.hata||"Gönderilemedi");applyData(j)}
      else{S.talep.push({id:rnd(8),n:who,d:today(),kat:BASVURU_KAT,m,fid:null,status:"yeni",yanit:"",ts:Date.now()});save()}
      closeModal();renderOwner();toast("Başvurunuz yönetime iletildi")}
    catch(er){$("ybE").textContent=er.message||"Gönderilemedi";$("ybE").hidden=false;sb.disabled=false}}}
document.addEventListener("click",e=>{const d=e.target.closest("[data-ydoc]");
  if(d){e.preventDefault();const k=d.dataset.ydoc;
    if(d.closest(".ygate")){const g=$("ygd_"+k);if(g){g.open=true;g.scrollIntoView({behavior:"smooth",block:"start"})}return}
    return yAc(k,!!d.dataset.yback||!!d.closest(".ydoc"))}
  const y=e.target.closest("[data-yasal]");if(y){e.preventDefault();yMenu()}});
/* Davet formu: hesap açarken onay kutusu */
{const v0=view;view=function(id){const r=v0.apply(this,arguments);const b=$("invYasal");if(b){b.hidden=!(id==="vInvite"&&inv&&inv.kind==="davet");if(id==="vInvite")$("iyc").checked=false}return r}}
document.addEventListener("submit",e=>{if(e.target.id!=="fInvite")return;const b=$("invYasal");if(!b||b.hidden){YG.pre=false;return}
  if(!$("iyc").checked){e.preventDefault();e.stopImmediatePropagation();$("iErr").textContent="Devam etmek için Kullanım Koşulları’nı kabul edin.";$("iErr").hidden=false;return}
  YG.pre=true},true);
/* Daire düzenleme: onay durumu */
{const e0=editHtml;editHtml=function(n){const s=e0.apply(this,arguments),o=ySon(n),g=yGuncel(n);
  return s.replace("<h3>Giriş bilgileri</h3>",`<h3>Giriş bilgileri</h3><div class="hint yhint">${ic("ShieldCheck")}${o?`Kullanım koşullarını ${dd(o.d)} tarihinde onayladı${g?"":" (eski sürüm, ilk girişte yeniden sorulacak)"}`:"Kullanım koşullarını henüz onaylamadı"}</div>`)}}
(()=>{const st=document.createElement("style");st.textContent=`.ydoc{font-size:14px;line-height:1.6;color:#0c2244}.ydoc h2{font-size:15.5px;margin:18px 0 6px}.ydoc p{margin:0 0 8px}.ydoc ul{margin:0 0 8px;padding-left:20px}.ydoc li{margin:3px 0}.ydoc .ylead{color:#3c4f6e}.ydoc .ysurum{margin-top:14px}
.ygate details{border:1px solid #d6dfec;border-radius:12px;padding:10px 14px;margin:8px 0;background:#f9fbfe}.ygate summary{cursor:pointer;font-weight:700;color:#1457e8}.ygate details .ydoc{max-height:42vh;overflow:auto;margin-top:8px;padding-right:6px}
.ygate .yozet{margin:0 0 6px;padding-left:20px;font-size:14px;line-height:1.55}.ychk{display:flex!important;gap:10px;align-items:flex-start;font-weight:400!important;margin:12px 0;line-height:1.45;cursor:pointer}.ychk input{width:20px!important;height:20px;flex:none;margin:1px 0 0;accent-color:#1457e8}
.ygate .row{margin-top:6px}.ylist{display:grid;gap:8px}.ylist button{justify-content:flex-start}.ybas{margin-top:16px;padding-top:14px;border-top:1px solid #e3e9f3}.yhint{display:flex;gap:6px;align-items:center;margin:-2px 0 10px}
.ylinks{margin:18px 0 0;font-size:12.5px;color:#5b6b85;line-height:1.7}.ylinks a{color:#5b6b85;text-decoration:underline;text-underline-offset:2px}#invYasal a,.ychk a{color:#1457e8}`;document.head.appendChild(st)})();
/* <<< YASAL MODÜL */
if(MODE==="online")onlineBoot();else route();

/* ---------- Daireler: filtreler, bildirim izni, bildirim kısayolu (18.12) ---------- */
let dFilt="tum",PUSHN=null,PUSHL=false;
function pushNLoad(force){if(MODE!=="online"||!SES||SES.rol!=="admin")return;if((PUSHL||PUSHN)&&!force)return;PUSHL=true;
  api("pushListe").then(j=>{const m=new Map();(j&&j.aboneler||[]).forEach(s=>{if(s.rol!=="admin"&&s.n)m.set(+s.n,(m.get(+s.n)||0)+1)});PUSHN=m;PUSHL=false;if(who==="admin"&&aTab==="daire")renderDaireKeep()}).catch(()=>{PUSHL=false})}
function renderDaireKeep(){const a=document.activeElement,isQ=a&&a.id==="dq",pos=isQ?a.selectionStart:0,y=window.scrollY;renderDaire();const df=document.querySelector(".dfilt"),on=df&&df.querySelector(".chip.on");if(on)df.scrollLeft=on.offsetLeft-df.offsetLeft-(df.clientWidth-on.offsetWidth)/2;if(isQ){const i=$("dq");i.focus();i.setSelectionRange(pos,pos)}window.scrollTo(0,y)}
const pushOn=n=>!!(PUSHN&&PUSHN.get(n));
const DFILT=[["tum","Tümü",()=>true],["aktif","Aktif",n=>S.users[n].status==="aktif"],["bekliyor","Davet bekliyor",n=>S.users[n].status==="bekliyor"||!S.users[n].status],
  ["borclu","Borçlu",n=>balance(n)>0.5],["borcyok","Borcu yok",n=>balance(n)<=0.5],["kiraci","Kiracılı",n=>!!S.users[n].kiraci],["sahip","Ev sahibi oturuyor",n=>!S.users[n].kiraci],
  ["bil","Bildirim açık",n=>pushOn(n),1],["bilyok","Bildirim kapalı",n=>!pushOn(n),1],["kilitli","Kilitli",n=>S.users[n].status==="kilitli"]];
function dFiltOk(n){const f=DFILT.find(x=>x[0]===dFilt);return !f||f[2](n)}
function dFiltHtml(){const cnt=fn=>{let c=0;for(let n=1;n<=N;n++)if(fn(n))c++;return c};
  return `<div class="dfilt" role="group" aria-label="Daire filtresi">${DFILT.filter(([k,l,fn,on])=>(!on||MODE==="online")&&(k!=="kilitli"||cnt(fn)>0||dFilt==="kilitli")).map(([k,l,fn,on])=>
    `<button type="button" class="chip${dFilt===k?" on":""}" data-df="${k}">${l}<span>${on&&MODE==="online"&&!PUSHN?"…":cnt(fn)}</span></button>`).join("")}</div>`+
    (MODE==="online"&&PUSHN?`<p class="hint" style="margin:6px 0 0">🔔 Bildirim açık: <b>${PUSHN.size}</b> daire (${[...PUSHN.values()].reduce((a,b)=>a+b,0)} cihaz). Bildirimi açmayanlara izin penceresini <button type="button" class="linkbtn" data-act="pushgo">Bildirim sayfasından</button> yeniden gösterebilirsiniz.</p>`:"")}
const pushPill=n=>MODE==="online"&&pushOn(n)?`<span class="pill bell" title="${PUSHN.get(n)} cihazda bildirim açık">🔔<span class="bt"> Bildirim açık</span></span>`:"";
const pushBtn=n=>MODE==="online"&&pushOn(n)?`<button class="iconbtn" data-act="push1" data-n="${n}" title="Bu daireye bildirim gönder" aria-label="Daire ${n} için bildirim gönder">${ic("Bell")}</button>`:"";
function goPush(target,n){msgTab="bil";goAdmin("sms");setTimeout(()=>{const s=$("pht");if(!s)return;s.value=target;s.dispatchEvent(new Event("change",{bubbles:true}));if(n&&$("phn"))$("phn").value=n;const m=$("phm");if(m)m.focus()},0)}
document.addEventListener("click",e=>{const c=e.target.closest("[data-df]");if(c&&who==="admin"){dFilt=c.dataset.df;renderDaireKeep();return}
  const p=e.target.closest('[data-act="pushgo"]');if(p&&who==="admin"){e.stopPropagation();goPush(dFilt==="borclu"?"borclu":"tum");return}
  const o=e.target.closest('[data-act="push1"]');if(o&&who==="admin"){e.stopPropagation();goPush("daire",+o.dataset.n)}},true);
(()=>{const st=document.createElement("style");st.textContent=`.dfilt{display:flex;gap:8px;overflow-x:auto;padding:4px 0 2px;margin-top:10px;scrollbar-width:none}.dfilt::-webkit-scrollbar{display:none}
.dfilt .chip{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid #d6dfec;background:#fff;color:#0c2244;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.dfilt .chip span{background:#eef3fb;color:#1457e8;border-radius:999px;padding:1px 7px;font-size:12px}
.dfilt .chip.on{background:#1457e8;border-color:#1457e8;color:#fff}.dfilt .chip.on span{background:rgba(255,255,255,.22);color:#fff}
.pill.bell{background:#eef3fb;color:#1457e8;margin-left:6px;white-space:nowrap}@media(max-width:860px){.pill.bell .bt{display:none}.pill.bell{padding:3px 7px}}`;document.head.appendChild(st)})();
/* >>> YASAL FİLTRE */
if(typeof DFILT!=="undefined"&&!DFILT.some(x=>x[0]==="yasalyok"))DFILT.splice(DFILT.length-1,0,["yasalyok","Koşul onayı yok",n=>S.users[n].status==="aktif"&&!yGuncel(n)]);
/* <<< YASAL FİLTRE */
