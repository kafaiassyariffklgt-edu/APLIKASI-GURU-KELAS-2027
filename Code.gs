const S={TETAPAN:['kunci','nilai'],JADUAL:['hari','mula','tamat','kelas','tahun','subjek','kod_rpt'],RPH:['id','tarikh','hari','mula','tamat','kelas','tahun','subjek','tajuk','tajuk_kecil','objektif','aktiviti','refleksi','status','catatan_semak','dikemaskini'],TEMPLAT:['subjek','objektif','aktiviti','refleksi'],LOG:['masa','jenis','mesej']};
const HARI=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],STATUS=['Draf','Dihantar','Disemak','Perlu baiki'];
const TEMPLAT_ASAL=[
 ['*','Pada akhir pengajaran, murid dapat memahami {tajuk}.','1. Guru menyampaikan {tajuk}.\n2. Murid melaksanakan aktiviti berdasarkan {tajuk_kecil}.\n3. Guru membimbing murid.\n4. Penutup: rumusan dan pengukuhan.','Murid dapat memahami {tajuk} dengan bimbingan guru.'],
 ['quran','Pada akhir pengajaran, murid dapat membaca {tajuk} dengan sebutan dan tajwid yang betul.','1. Guru membacakan {tajuk} secara talaqqi.\n2. Murid membaca {tajuk_kecil} secara individu dan tasmi\'.\n3. Guru membetulkan bacaan dan tajwid murid.\n4. Penutup: rumusan dan pengukuhan.','Murid dapat membaca {tajuk_kecil} dengan sebutan dan tajwid yang betul.'],
 ['hafazan','Pada akhir pengajaran, murid dapat menghafaz {tajuk} dengan lancar.','1. Guru membacakan {tajuk} secara talaqqi.\n2. Murid menghafaz {tajuk_kecil} secara berulang.\n3. Murid mendemonstrasikan hafazan secara individu.\n4. Penutup: tasmi\' dan rumusan.','Murid dapat menghafaz {tajuk_kecil} dengan lancar.'],
 ['tajwid','Pada akhir pengajaran, murid dapat mengenal pasti dan membaca hukum {tajuk} dengan betul.','1. Guru menerangkan {tajuk}.\n2. Murid membaca contoh bacaan {tajuk_kecil}.\n3. Murid membuat latihan pengukuhan.\n4. Penutup: rumusan.','Murid dapat mengenal pasti hukum {tajuk} dengan betul.'],
 ['tauhid','Pada akhir pengajaran, murid dapat menerangkan {tajuk} dengan betul.','1. Guru menerangkan {tajuk}.\n2. Murid membaca dan memahami {tajuk_kecil}.\n3. Soal jawab dan perbincangan kelas.\n4. Penutup: rumusan.','Murid dapat menerangkan {tajuk} dengan bimbingan guru.'],
 ['feqah','Pada akhir pengajaran, murid dapat menerangkan {tajuk} dan mengamalkannya dalam kehidupan harian.','1. Guru menerangkan {tajuk}.\n2. Murid membaca dan memahami {tajuk_kecil}.\n3. Perbincangan dan soal jawab.\n4. Penutup: rumusan.','Murid dapat menerangkan {tajuk} dengan bimbingan guru.'],
 ['jawi','Pada akhir pengajaran, murid dapat membaca dan menulis {tajuk} dengan ejaan Jawi yang betul.','1. Guru menunjukkan {tajuk}.\n2. Murid membaca {tajuk_kecil}.\n3. Murid menulis {tajuk_kecil} dengan ejaan Jawi yang betul.\n4. Penutup: semakan dan rumusan.','Murid dapat membaca dan menulis {tajuk_kecil} dengan betul.'],
 ['imlak','Pada akhir pengajaran, murid dapat menulis {tajuk} dengan ejaan yang betul.','1. Guru membacakan {tajuk_kecil}.\n2. Murid menulis imlak {tajuk_kecil}.\n3. Guru menyemak dan membetulkan ejaan.\n4. Penutup: rumusan.','Murid dapat menulis {tajuk_kecil} dengan ejaan yang betul.'],
 ['bahasa-arab','Pada akhir pengajaran, murid dapat menggunakan {tajuk} dengan betul.','1. Guru memperkenalkan {tajuk}.\n2. Murid membaca {tajuk_kecil}.\n3. Murid membuat latihan lisan dan tulisan.\n4. Penutup: rumusan.','Murid dapat menggunakan {tajuk} dengan bimbingan guru.'],
 ['sirah','Pada akhir pengajaran, murid dapat menceritakan {tajuk} dengan betul.','1. Guru menceritakan {tajuk}.\n2. Murid membaca {tajuk_kecil}.\n3. Perbincangan dan soal jawab.\n4. Penutup: rumusan dan pengukuhan.','Murid dapat menceritakan {tajuk} dengan bimbingan guru.'],
 ['akhlak','Pada akhir pengajaran, murid dapat menghayati {tajuk} dalam kehidupan harian.','1. Guru menerangkan {tajuk}.\n2. Murid membaca {tajuk_kecil}.\n3. Perbincangan dan contoh situasi.\n4. Penutup: rumusan.','Murid dapat menghayati {tajuk} dengan bimbingan guru.'],
 ['khat','Pada akhir pengajaran, murid dapat menulis {tajuk} dengan tulisan khat yang kemas.','1. Guru menunjukkan contoh tulisan {tajuk}.\n2. Murid meniru dan menulis {tajuk_kecil}.\n3. Guru membimbing dan membetulkan tulisan.\n4. Penutup: pameran dan rumusan.','Murid dapat menulis {tajuk_kecil} dengan tulisan khat yang kemas.']
];
const ss=()=>SpreadsheetApp.getActive(),sh=n=>{const s=ss().getSheetByName(n);if(!s)throw Error('Tab '+n+' tiada. Jalankan setup.');return s};
const rows=n=>{const v=sh(n).getDataRange().getDisplayValues(),h=v.shift();return v.filter(r=>r[0]).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))};
const cfg=()=>Object.fromEntries(rows('TETAPAN').map(r=>[r.kunci,r.nilai.trim()]));
const prop=()=>PropertiesService.getScriptProperties();
const log=(j,m)=>{console.log(j+' '+m);sh('LOG').appendRow([new Date(),j,String(m)])};
const safe=v=>/^[=+\-@]/.test(v)?"'"+v:v;

function onOpen(){SpreadsheetApp.getUi().createMenu('Buku RPH').addItem('Setup','setup').addItem('Semak sistem (debug)','debug').addItem('Jana RPH minggu ini','janaMingguIni').addItem('Segar dashboard','dashboard').addToUi()}

function setup(){
  Object.entries(S).forEach(([n,h])=>{const s=ss().getSheetByName(n)||ss().insertSheet(n);
    if(!s.getRange(1,1).getValue()){s.getRange(1,1,s.getMaxRows(),h.length).setNumberFormat('@');s.getRange(1,1,1,h.length).setValues([h]).setFontWeight('bold').setBackground('#14503c').setFontColor('#fff');s.setFrozenRows(1)}});
  const t=sh('TETAPAN'),ada=rows('TETAPAN').map(r=>r.kunci);
  ['NAMA_PROGRAM','NAMA_GURU','URL_RPT','URL_TAKWIM'].filter(k=>!ada.includes(k)).forEach(k=>t.appendRow([k,'']));
  ['TOKEN_GURU','TOKEN_SEMAK'].forEach(k=>{if(!prop().getProperty(k))prop().setProperty(k,Utilities.getUuid().replace(/-/g,''))});
  if(!rows('TEMPLAT').length){sh('TEMPLAT').getRange(2,1,TEMPLAT_ASAL.length,4).setNumberFormat('@').setValues(TEMPLAT_ASAL);console.log('Templat asal dimasukkan: '+TEMPLAT_ASAL.length+' baris')}
  dashboard();
  console.log('Token guru: '+prop().getProperty('TOKEN_GURU')+'\nToken penyemak: '+prop().getProperty('TOKEN_SEMAK'));
}

function dashboard(){
  const d=ss().getSheetByName('DASHBOARD')||ss().insertSheet('DASHBOARD',0);d.clear();
  d.getRange('A1').setValue('Ringkasan RPH').setFontSize(18).setFontWeight('bold');
  d.getRange(3,1,1,4).setValues([STATUS]).setBackground('#14503c').setFontColor('#fff');
  d.getRange(4,1,1,4).setFormulas([STATUS.map(x=>'=COUNTIF(RPH!N2:N,"'+x+'")')]).setFontSize(24);
  d.getRange('A6').setValue('Mengikut subjek dan status').setFontWeight('bold');
  d.getRange('A7').setFormula('=IFERROR(QUERY(RPH!A2:P,"select H,count(A) where A is not null group by H pivot N",0),"Belum ada RPH")');
  d.setColumnWidths(1,5,120);
}

function debug(){
  const cek=(n,f)=>{try{log('OK',n+': '+f())}catch(e){log('RALAT',n+': '+e.message)}};
  Object.keys(S).forEach(n=>cek('Tab '+n,()=>sh(n).getLastRow()+' baris'));
  cek('Token',()=>{if(!prop().getProperty('TOKEN_GURU'))throw Error('tiada');return 'ada'});
  cek('Takwim',()=>cfg().URL_TAKWIM?ambil(cfg().URL_TAKWIM).persekolahan.length+' penggal':'URL kosong (cuti tidak ditapis)');
  cek('Jadual',()=>{const j=rows('JADUAL');if(!j.length)throw Error('kosong');j.forEach(r=>{if(!HARI.includes(r.hari))throw Error('hari tidak sah: '+r.hari)});return j.length+' waktu'});
  [...new Set(rows('JADUAL').map(r=>r.kod_rpt+'|'+r.tahun))].forEach(k=>{const [s,t]=k.split('|');cek('RPT '+s+' T'+t,()=>rpt(s,t).minggu.length+' minggu')});
  ss().toast('Siap. Lihat tab LOG.');
}

const memo={};
function ambil(u){if(!memo[u]){const r=UrlFetchApp.fetch(u,{muteHttpExceptions:true});if(r.getResponseCode()!==200)throw Error('HTTP '+r.getResponseCode()+' '+u);memo[u]=JSON.parse(r.getContentText())}return memo[u]}
const rpt=(s,t)=>ambil(cfg().URL_RPT.replace(/\/$/,'')+'/rpt/'+s+'/tahun-'+t+'.json');
const iso=d=>Utilities.formatDate(d,'GMT','yyyy-MM-dd');
const tambah=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const isnin=s=>tambah(s,-((new Date(s+'T00:00:00Z').getUTCDay()+6)%7));

function sebabCuti(tk,d){if(!tk)return'';
  const c=[...tk.cuti_umum,...tk.cuti_tambahan_kpm].find(x=>x.tarikh===d);if(c)return c.nama||'Cuti '+c.perayaan;
  return tk.persekolahan.some(p=>d>=p.mula&&d<=p.tamat)?'':'Cuti persekolahan';}

const templatCari=s=>{const t=rows('TEMPLAT');return t.find(r=>String(r.subjek).toLowerCase()===String(s).toLowerCase())||t.find(r=>r.subjek==='*'||String(r.subjek).toLowerCase()==='umum')};
const gantiTeks=(teks,d)=>String(teks||'').replace(/\{(\w+)\}/g,(m,k)=>d[k]==null?'':String(d[k])).replace(/\(\s*\)/g,'').replace(/[ \t]{2,}/g,' ').trim();

function jana(tarikh){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{const m=isnin(tarikh),c=cfg(),tk=c.URL_TAKWIM?ambil(c.URL_TAKWIM):null,ada=new Map(rows('RPH').map(r=>[r.id,r])),kira={},baru=[],s=sh('RPH');let diisi=0;
    const off=h=>h==='Ahad'?-1:HARI.indexOf(h)-1;
    rows('JADUAL').sort((a,b)=>off(a.hari)-off(b.hari)||a.mula.localeCompare(b.mula)).forEach(j=>{
      const d=tambah(m,off(j.hari)),k=j.kelas+j.kod_rpt,i=kira[k]=(kira[k]??-1)+1,id=d+'|'+j.mula+'|'+j.kelas;
      if(sebabCuti(tk,d))return;
      let w,x={};try{w=rpt(j.kod_rpt,j.tahun).minggu.find(w=>w.tarikh_mula>=m&&w.tarikh_mula<tambah(m,7));x=(w&&w.sesi[i])||{}}catch(e){log('RALAT',e.message)}
      const t=templatCari(j.subjek),d0={tajuk:w?w.tajuk:'',tajuk_kecil:x.tajuk_kecil||'',subjek:j.subjek,kelas:j.kelas,tahun:j.tahun,masa:j.mula+'-'+j.tamat,minit:x.minit||'',kurikulum:x.kurikulum||''},guna=t&&(d0.tajuk||d0.tajuk_kecil);
      const ob=guna?gantiTeks(t.objektif,d0):'',ak=guna?gantiTeks(t.aktiviti,d0):'',rf=guna?gantiTeks(t.refleksi,d0):'';
      const lama=ada.get(id);
      if(lama){
        if(lama.status==='Draf'&&!lama.objektif&&!lama.aktiviti&&!lama.refleksi&&(ob||ak||rf)){
          const b=s.getRange('A:A').getDisplayValues().findIndex(r=>r[0]===id);
          if(b>0){const g=s.getRange(b+1,1,1,S.RPH.length),v=g.getDisplayValues()[0];
            v[S.RPH.indexOf('objektif')]=ob;v[S.RPH.indexOf('aktiviti')]=ak;v[S.RPH.indexOf('refleksi')]=rf;v[S.RPH.indexOf('dikemaskini')]=new Date().toISOString();
            g.setValues([v.map(safe)]);diisi++}
        }
        return;
      }
      baru.push([id,d,j.hari,j.mula,j.tamat,j.kelas,j.tahun,j.subjek,d0.tajuk,d0.tajuk_kecil,ob,ak,rf,'Draf','',new Date().toISOString()].map(safe));});
    if(baru.length)s.getRange(s.getLastRow()+1,1,baru.length,S.RPH.length).setNumberFormat('@').setValues(baru);
    return baru.length+diisi;
  }finally{lock.releaseLock()}
}
function janaMingguIni(){ss().toast(jana(Utilities.formatDate(new Date(),ss().getSpreadsheetTimeZone(),'yyyy-MM-dd'))+' RPH dijana')}

function kemas(id,data){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{const s=sh('RPH'),i=s.getRange('A:A').getDisplayValues().findIndex(r=>r[0]===id);if(i<1)throw Error('RPH tidak ditemui');
    const g=s.getRange(i+1,1,1,S.RPH.length),v=g.getDisplayValues()[0];
    Object.entries({...data,dikemaskini:new Date().toISOString()}).forEach(([k,x])=>v[S.RPH.indexOf(k)]=String(x).slice(0,3000));
    g.setValues([v.map(safe)]);
  }finally{lock.releaseLock()}
}

function doPost(e){
  let o;try{
    const q=JSON.parse(e.postData.contents),p=prop();
    const peranan=q.t&&q.t===p.getProperty('TOKEN_GURU')?'guru':q.t&&q.t===p.getProperty('TOKEN_SEMAK')?'semak':null;
    if(!peranan)throw Error('Token tidak sah');
    if(q.a==='jana'){if(peranan!=='guru')throw Error('Hanya guru boleh jana');jana(q.tarikh)}
    if(q.a==='simpan'){if(peranan!=='guru')throw Error('Hanya guru boleh menulis');
      const r=rows('RPH').find(r=>r.id===q.id);if(r&&r.status==='Disemak')throw Error('RPH sudah disemak');
      const d={status:q.data.status==='Dihantar'?'Dihantar':'Draf'};['tajuk','tajuk_kecil','objektif','aktiviti','refleksi'].forEach(k=>d[k]=q.data[k]||'');kemas(q.id,d)}
    if(q.a==='semak'){if(peranan!=='semak')throw Error('Hanya penyemak');if(!['Disemak','Perlu baiki'].includes(q.status))throw Error('Status tidak sah');kemas(q.id,{status:q.status,catatan_semak:q.catatan||''})}
    const m=isnin(q.tarikh),c=cfg(),tk=c.URL_TAKWIM?ambil(c.URL_TAKWIM):null;
    o={ok:1,peranan,program:c.NAMA_PROGRAM,guru:c.NAMA_GURU,isnin:m,cuti:[-1,0,1,2,3,4,5].map(n=>({tarikh:tambah(m,n),sebab:sebabCuti(tk,tambah(m,n))})),
      rph:rows('RPH').filter(r=>r.tarikh>=tambah(m,-1)&&r.tarikh<=tambah(m,5))};
  }catch(err){o={ok:0,ralat:err.message}}
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
