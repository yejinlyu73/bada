/* 추가 기능: 홈 화면에 추가 버튼, 최근 소식 숨김 */
(()=>{
const head=document.head;
const link=(rel,href)=>{const e=document.createElement('link');e.rel=rel;e.href=href;head.append(e)};
link('manifest','manifest.json');
fetch('manifest.json').then(r=>r.json()).then(m=>link('apple-touch-icon',m.icons[0].src)).catch(()=>{});
const css=document.createElement('style');
css.textContent='.cols{grid-template-columns:minmax(0,1fr)!important}.feed{display:none!important}.inst p{margin:0;font-size:18px;line-height:1.6}';
head.append(css);

if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)return;
let ask=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
const me=document.getElementById('meBtn');
const btn=document.createElement('button');
btn.type='button';btn.className='me';btn.id='instBtn';btn.textContent='홈 화면에 추가';
me.parentNode.insertBefore(btn,me);
addEventListener('appinstalled',()=>{btn.hidden=true});

const ua=navigator.userAgent;
const how=/iPhone|iPad|iPod/.test(ua)
  ?['사파리(Safari)로 이 화면을 엽니다.','화면 아래의 공유 버튼(네모에서 화살표가 나오는 모양)을 누릅니다.','목록에서 "홈 화면에 추가"를 누릅니다.']
  :/Android/.test(ua)
  ?['화면 위나 아래의 메뉴 버튼(점 세 개 또는 줄 세 개)을 누릅니다.','"홈 화면에 추가" 또는 "앱 설치"를 누릅니다.']
  :['주소창 오른쪽 끝의 설치 아이콘(모니터에 화살표 모양)을 누릅니다.','아이콘이 없으면 오른쪽 위 메뉴(점 세 개)에서 "앱 설치" 또는 "바로가기 만들기"를 누릅니다.'];
const dlg=document.createElement('dialog');
const box=document.createElement('div');box.className='dlg inst';
const h=document.createElement('h2');h.textContent='홈 화면에 추가하는 방법';box.append(h);
how.forEach((t,i)=>{const p=document.createElement('p');p.textContent=(i+1)+'. '+t;box.append(p)});
const row=document.createElement('div');row.className='row';
const ok=document.createElement('button');ok.type='button';ok.className='btn main';ok.textContent='확인';
ok.addEventListener('click',()=>dlg.close());row.append(ok);box.append(row);dlg.append(box);document.body.append(dlg);

btn.addEventListener('click',async()=>{
  if(ask){const e=ask;ask=null;e.prompt();try{await e.userChoice}catch(x){}return}
  dlg.showModal()});
})();
