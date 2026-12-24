(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const cfg=window.HELPCAR_CONFIG||{}, base=(cfg.supabaseUrl||'').replace(/\/+$/,''), key=cfg.supabaseKey||'';
  const configured=Boolean(base&&key);
  const keys='directory eyebrow headline subhead service searchPlaceholder city cityPlaceholder radius find locate explore categories market latest results create backHome photoCredit login logout register email password phone google or new have profile save title category price description publish call edit remove confirmDelete cancel empty setup error saved deleted needPhone invalidPhone photo photos photoHint location useGps coordinates latitude longitude locationHint locationRequired locationDenied located address open details distance noPhoto searchResults allListings oil tire wrench battery oilSub tireSub wrenchSub batterySub signInFirst verify'.split(' ');
  const translations={
    uk:['Каталог автопослуг','АВТОПОСЛУГИ У ПОЛЬЩІ','Знайди автосервіс поруч','Шукай заміну масла, ремонт і шиномонтаж поблизу.','Послуга','Наприклад, заміна масла','Місто','Наприклад, Lublin','Радіус','Знайти','◎ Використати моє місцезнаходження','ОБЕРИ НАПРЯМОК','Категорії послуг','КАТАЛОГ','Автооголошення','Знайдено','Створити оголошення','← На головну','Фото: Leotard / Wikimedia Commons, public domain','Увійти','Вийти','Створити акаунт','Електронна пошта','Пароль','Телефон','Продовжити з Google','або','Ще немає акаунта?','Вже маєш акаунт?','Мій профіль','Зберегти','Назва','Категорія','Ціна (PLN)','Опис послуги','Опублікувати','Подзвонити','Редагувати','Видалити','Видалити оголошення?','Скасувати','Оголошень за цими умовами немає.','Підключи Supabase за інструкцією README, щоб публікувати оголошення.','Сталася помилка','Збережено','Видалено','Вкажи телефон у профілі.','Перевір номер телефону.','Фото оголошення','Фотографії','До 5 фото JPG, PNG або WebP, до 5 МБ кожне.','Місцезнаходження','Взяти GPS','Координати','Широта','Довгота','Вкажи точку сервісу через GPS або координати.','Вибери місто з підказок або введи координати.','Не вдалося отримати місцезнаходження.','Місцезнаходження визначено','Адреса','Відкрити оголошення','Оголошення','Відстань','Без фото','Результати пошуку','Усі оголошення','Заміна масла','Шиномонтаж','Ремонт авто','Електрика','Масло та фільтри','Шини та колеса','Діагностика і ремонт','Акумулятори та проводка','Для публікації увійди або створи акаунт.','Перевір пошту для підтвердження.'],
    pl:['Katalog usług samochodowych','USŁUGI MOTORYZACYJNE W POLSCE','Znajdź warsztat w pobliżu','Szukaj wymiany oleju, napraw i wulkanizacji w okolicy.','Usługa','Na przykład wymiana oleju','Miasto','Na przykład Lublin','Promień','Szukaj','◎ Użyj mojej lokalizacji','WYBIERZ KATEGORIĘ','Kategorie usług','KATALOG','Ogłoszenia motoryzacyjne','Znaleziono','Dodaj ogłoszenie','← Strona główna','Zdjęcie: Leotard / Wikimedia Commons, domena publiczna','Zaloguj się','Wyloguj się','Utwórz konto','E-mail','Hasło','Telefon','Kontynuuj z Google','lub','Nie masz konta?','Masz już konto?','Mój profil','Zapisz','Tytuł','Kategoria','Cena (PLN)','Opis usługi','Opublikuj','Zadzwoń','Edytuj','Usuń','Usunąć ogłoszenie?','Anuluj','Brak ogłoszeń dla tych kryteriów.','Skonfiguruj Supabase zgodnie z README, aby publikować ogłoszenia.','Wystąpił błąd','Zapisano','Usunięto','Podaj telefon w profilu.','Sprawdź numer telefonu.','Zdjęcia ogłoszenia','Zdjęcia','Do 5 zdjęć JPG, PNG lub WebP, do 5 MB każde.','Lokalizacja','Użyj GPS','Współrzędne','Szerokość','Długość','Podaj punkt warsztatu przez GPS lub współrzędne.','Wybierz miasto z podpowiedzi lub wpisz współrzędne.','Nie udało się ustalić lokalizacji.','Lokalizacja ustalona','Adres','Otwórz ogłoszenie','Ogłoszenie','Odległość','Brak zdjęcia','Wyniki wyszukiwania','Wszystkie ogłoszenia','Wymiana oleju','Wulkanizacja','Naprawa auta','Elektromechanika','Olej i filtry','Opony i koła','Diagnostyka i naprawa','Akumulatory i instalacja','Zaloguj się lub utwórz konto.','Sprawdź pocztę i potwierdź konto.'],
    ru:['Каталог автосервисов','АВТОУСЛУГИ В ПОЛЬШЕ','Найди автосервис рядом','Ищи замену масла, ремонт и шиномонтаж поблизости.','Услуга','Например, замена масла','Город','Например, Lublin','Радиус','Найти','◎ Моё местоположение','ВЫБЕРИ НАПРАВЛЕНИЕ','Категории услуг','КАТАЛОГ','Автообъявления','Найдено','Создать объявление','← На главную','Фото: Leotard / Wikimedia Commons, общественное достояние','Войти','Выйти','Создать аккаунт','Электронная почта','Пароль','Телефон','Продолжить с Google','или','Нет аккаунта?','Уже есть аккаунт?','Мой профиль','Сохранить','Название','Категория','Цена (PLN)','Описание услуги','Опубликовать','Позвонить','Редактировать','Удалить','Удалить объявление?','Отмена','Объявлений по этим условиям нет.','Подключи Supabase по инструкции README для публикации.','Произошла ошибка','Сохранено','Удалено','Укажи телефон в профиле.','Проверь номер телефона.','Фото объявления','Фотографии','До 5 фото JPG, PNG или WebP, до 5 МБ каждое.','Местоположение','Использовать GPS','Координаты','Широта','Долгота','Укажи точку сервиса через GPS или координаты.','Выбери город из подсказок или введи координаты.','Не удалось определить местоположение.','Местоположение определено','Адрес','Открыть объявление','Объявление','Расстояние','Без фото','Результаты поиска','Все объявления','Замена масла','Шиномонтаж','Ремонт авто','Электрика','Масло и фильтры','Шины и колёса','Диагностика и ремонт','Аккумуляторы и проводка','Войди или создай аккаунт.','Подтверди почту.'],
    en:['Auto service directory','AUTO SERVICES IN POLAND','Find a garage nearby','Search for oil changes, repairs and tire services near you.','Service','For example, oil change','City','For example, Lublin','Radius','Search','◎ Use my location','BROWSE SERVICES','Service categories','DIRECTORY','Car service listings','Found','Create listing','← Home','Photo: Leotard / Wikimedia Commons, public domain','Sign in','Sign out','Create account','Email','Password','Phone','Continue with Google','or','New here?','Already have an account?','My profile','Save','Title','Category','Price (PLN)','Service description','Publish','Call','Edit','Delete','Delete this listing?','Cancel','No listings match these filters.','Connect Supabase using the README to publish listings.','Something went wrong','Saved','Deleted','Add a phone number to your profile.','Check the phone number.','Listing photos','Photos','Up to 5 JPG, PNG or WebP photos, 5 MB each.','Location','Use GPS','Coordinates','Latitude','Longitude','Enter the garage location using GPS or coordinates.','Choose a suggested city or enter coordinates.','Could not get your location.','Location found','Address','Open listing','Listing','Distance','No photo','Search results','All listings','Oil change','Tire service','Car repair','Auto electrics','Oil and filters','Tires and wheels','Diagnostics and repair','Batteries and wiring','Sign in or create an account to publish.','Check your email to confirm.']
  };
  let lang=localStorage.getItem('helpcar.lang')||'uk'; if(!translations[lang])lang='uk';
  const authMessages={
    uk:{googleOff:'Вхід через Google ще не налаштовано. Поки можеш увійти через пошту й пароль.',googleCheck:'Перевіряємо доступність Google…',googleError:'Не вдалося перевірити Google-вхід. Спробуй ще раз або увійди через пошту.'},
    pl:{googleOff:'Logowanie Google nie jest jeszcze skonfigurowane. Możesz użyć e-maila i hasła.',googleCheck:'Sprawdzanie logowania Google…',googleError:'Nie udało się sprawdzić logowania Google. Spróbuj ponownie lub użyj e-maila.'},
    ru:{googleOff:'Вход через Google ещё не настроен. Можно войти по почте и паролю.',googleCheck:'Проверяем вход через Google…',googleError:'Не удалось проверить вход через Google. Попробуй снова или войди по почте.'},
    en:{googleOff:'Google sign-in is not configured yet. You can sign in with email and password.',googleCheck:'Checking Google sign-in…',googleError:'Could not check Google sign-in. Try again or use email.'}
  };
  const t=k=>k==='photoCredit'?'Photo: Bembety / Wikimedia Commons · CC0':authMessages[lang][k]||translations[lang][keys.indexOf(k)]||k;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categories=['oil','tire','wrench','battery'];
  const searchTerms={
    oil:'oil change engine oil wymiana oleju olej замена масла заміна масла',
    tire:'tire tyre tires wheels wulkanizacja opony koła шиномонтаж шины шини',
    wrench:'car repair mechanic diagnostics naprawa mechanik diagnostyka ремонт авто діагностика',
    battery:'auto electrics battery wiring elektromechanika akumulator электрика аккумулятор електрика акумулятор'
  };
  const symbols={oil:'◉',tire:'◎',wrench:'⚒',battery:'ϟ'};
  // Approximate city centres, used only when a city is selected for search.
  const cityData={
    Lublin:[51.2465,22.5684],Warszawa:[52.2297,21.0122],Kraków:[50.0647,19.945],Wrocław:[51.1079,17.0385],Poznań:[52.4064,16.9252],Gdańsk:[54.352,18.6466],Gdynia:[54.5189,18.5305],Szczecin:[53.4285,14.5528],Łódź:[51.7592,19.455],Katowice:[50.2649,19.0238],Białystok:[53.1325,23.1688],Rzeszów:[50.0412,21.9991],Bydgoszcz:[53.1235,18.0084],Toruń:[53.0138,18.5984],Kielce:[50.8661,20.6286],Opole:[50.6751,17.9213],Olsztyn:[53.7784,20.4801],Radom:[51.4027,21.1471],Sosnowiec:[50.2863,19.1041],BielskoBiała:[49.8224,19.0444],Gliwice:[50.2945,18.6714],Zabrze:[50.3249,18.7857],Bytom:[50.348,18.9157],Częstochowa:[50.8118,19.1203],Kalisz:[51.7611,18.091],Legnica:[51.207,16.155],Tarnów:[50.0121,20.9858],Chełm:[51.1431,23.4716],Zamość:[50.7231,23.2519]
  };
  const cityAliases={
    'люблін':'Lublin','люблин':'Lublin','варшава':'Warszawa','warsaw':'Warszawa',
    'краків':'Kraków','краков':'Kraków','krakow':'Kraków','вроцлав':'Wrocław',
    'познань':'Poznań','poznan':'Poznań','гданськ':'Gdańsk','гданьск':'Gdańsk',
    'лодзь':'Łódź','lodz':'Łódź','катовиці':'Katowice','катовице':'Katowice',
    'білосток':'Białystok','белосток':'Białystok','жешув':'Rzeszów','жешов':'Rzeszów'
  };
  const cityMatch=s=>{const q=String(s).trim().toLocaleLowerCase('pl');return Object.keys(cityData).find(c=>c.toLocaleLowerCase('pl')===q)||cityAliases[q];};
  const cityOptions=()=>Object.keys(cityData).map(c=>'<option value="'+esc(c)+'"></option>').join('');
  const validCoords=(a,b)=>a!==''&&b!==''&&a!=null&&b!=null&&Number.isFinite(+a)&&Number.isFinite(+b)&&Math.abs(+a)<=90&&Math.abs(+b)<=180;
  function distance(a,b,c,d){const r=Math.PI/180, x=(c-a)*r,y=(d-b)*r; const h=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 6371*2*Math.asin(Math.min(1,Math.sqrt(h)));}
  const params=new URLSearchParams(location.search), detailId=params.get('listing'), results=params.get('view')==='search';
  let session=null;try{session=JSON.parse(localStorage.getItem('helpcar.session')||'null');}catch{}
  let profile=null, listings=[], selectedPoint=null, timer, refreshPromise=null;
  const saveSession=s=>{session=s;localStorage.setItem('helpcar.session',JSON.stringify(s));profile=null;};
  function toast(s){$('toast').textContent=s;$('toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('toast').style.display='none',4500);}
  function translate(){document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));document.querySelectorAll('[data-placeholder]').forEach(e=>e.placeholder=t(e.dataset.placeholder));$('language').value=lang;$('account').textContent=t(session?'profile':'login');$('listing-title').textContent=t(results?'searchResults':'latest');}
  function modal(html){$('modal-content').innerHTML=html;if(!$('modal').open)$('modal').showModal();}
  const close=()=>$('modal').close();
  const field=(label,name,type='text',value='',extra='')=>'<label>'+esc(t(label))+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+' required></label>';
  const errorBox='<div class="form-error" role="alert"></div>';
  function bindForm(fn){const f=$('modal-content').querySelector('form');f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector('[type=submit]');btn.disabled=true;f.querySelector('.form-error').textContent='';try{await fn(Object.fromEntries(new FormData(f)),f);}catch(err){f.querySelector('.form-error').textContent=err.message||t('error');}finally{btn.disabled=false;}};}
  async function api(path,options={},token=''){
    if(!configured)throw new Error(t('setup'));
    const r=await fetch(base+path,{...options,headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(options.headers||{})}});
    const text=await r.text();let data=null;try{data=text?JSON.parse(text):null;}catch{data=text;}
    if(!r.ok)throw new Error(data?.msg||data?.message||data?.error_description||data?.error||t('error'));return data;
  }
  const post=data=>({method:'POST',body:JSON.stringify(data)});
  const authRedirect=()=>window.HelpCarAndroid?'helpcar://auth':new URL('index.html',location.href).href.split(/[?#]/)[0];
  async function token(){
    if(!session?.access_token)return '';
    if(session.expires_at&&session.expires_at*1000<Date.now()+60000&&session.refresh_token){
      if(!refreshPromise)refreshPromise=api('/auth/v1/token?grant_type=refresh_token',post({refresh_token:session.refresh_token})).then(s=>{saveSession(s);return s.access_token;}).catch(()=>{saveSession(null);return '';}).finally(()=>refreshPromise=null);
      return refreshPromise;
    }return session.access_token;
  }
  async function loadProfile(){const tok=await token();if(!tok)return;const user=await api('/auth/v1/user',{},tok);session.user=user;localStorage.setItem('helpcar.session',JSON.stringify(session));const rows=await api('/rest/v1/profiles?id=eq.'+user.id+'&select=*',{},tok);profile=rows[0]||{id:user.id,phone:''};}
  async function loadListings(){if(!configured){listings=[];return;}let all=[],offset=0;while(true){const rows=await api('/rest/v1/listings?select=*&order=created_at.desc&limit=500&offset='+offset,{},await token());all.push(...rows);if(rows.length<500)break;offset+=500;}listings=all;}
  function route(query={}){const u=new URL('index.html',location.href);u.search='';u.hash='';Object.entries(query).forEach(([k,v])=>{if(v!==''&&v!=null)u.searchParams.set(k,v);});return u;}
  function openPage(url){
    if(window.HelpCarAndroid){window.HelpCarAndroid.openPage(url.search);return;}
    const a=document.createElement('a');a.href=url.href;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
  }
  function link(url,html,cls=''){return '<a class="'+cls+'" href="'+esc(url.href)+'" target="_blank" rel="noopener" data-page>'+html+'</a>';}
  function imageUrl(s){try{const u=new URL(s);return u.protocol==='https:'&&u.origin===new URL(base).origin&&u.pathname.startsWith('/storage/v1/object/public/listing-images/')?u.href:'';}catch{return '';}}
  function photos(l){return (Array.isArray(l.image_urls)?l.image_urls:[]).map(imageUrl).filter(Boolean).slice(0,5);}
  const price=n=>Number(n).toLocaleString(lang==='uk'?'uk-UA':lang==='pl'?'pl-PL':lang==='ru'?'ru-RU':'en-GB',{maximumFractionDigits:2})+' zł';
  const phoneOk=p=>/^[+\d\s()\-]{7,25}$/.test(p||'')&&(p.match(/\d/g)||[]).length>=7;
  const tel=p=>'tel:'+String(p).replace(/[^+\d]/g,'');
  function point(){return new Promise((resolve,reject)=>{if(!navigator.geolocation){reject(new Error(t('locationDenied')));return;}navigator.geolocation.getCurrentPosition(p=>resolve([p.coords.latitude,p.coords.longitude]),()=>reject(new Error(t('locationDenied'))),{enableHighAccuracy:true,timeout:15000,maximumAge:60000});});}
  function auth(register=false){
    if(!configured){modal('<h2>HelpCar</h2><p>'+t('setup')+'</p>');return;}
    modal('<h2>'+t(register?'register':'login')+'</h2><form class="form-stack">'+field('email','email','email','','autocomplete="email"')+field('password','password','password','','minlength="8" autocomplete="'+(register?'new-password':'current-password')+'"')+(register?field('phone','phone','tel','','autocomplete="tel"'):'')+errorBox+'<button type="submit" class="button primary">'+t(register?'register':'login')+'</button></form><p class="modal-note">'+t('or')+'</p><button id="google" class="button secondary">'+t('google')+'</button><p class="modal-note">'+t(register?'have':'new')+' <button id="switch" class="text-button">'+t(register?'login':'register')+'</button></p>');
    $('switch').onclick=()=>auth(!register);
    const google=$('google'), status=document.createElement('p');
    status.className='modal-note';status.setAttribute('role','status');google.after(status);
    async function checkGoogle(){
      google.disabled=true;status.textContent=t('googleCheck');
      try{
        const settings=await api('/auth/v1/settings');
        const enabled=settings?.external?.google===true;
        if(!google.isConnected)return false;
        google.disabled=!enabled;status.textContent=enabled?'':t('googleOff');return enabled;
      }catch{
        if(google.isConnected){google.disabled=false;status.textContent=t('googleError');}
        return false;
      }
    }
    google.onclick=async()=>{
      if(!await checkGoogle())return;
      const url=base+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(authRedirect());
      if(window.HelpCarAndroid)window.HelpCarAndroid.openOAuth(url);else location.href=url;
    };
    checkGoogle();
    bindForm(async f=>{if(register&&!phoneOk(f.phone))throw new Error(t('invalidPhone'));const redirect=authRedirect();const s=register?await api('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect),post({email:f.email.trim(),password:f.password,data:{phone:f.phone.trim()}})):await api('/auth/v1/token?grant_type=password',post({email:f.email.trim(),password:f.password}));if(!s?.access_token){close();toast(t('verify'));return;}saveSession(s);await loadProfile();close();translate();await refresh();toast(t('saved'));});
  }
  function profileForm(){
    modal('<h2>'+t('profile')+'</h2><form class="form-stack"><p>'+esc(session?.user?.email||'')+'</p>'+field('phone','phone','tel',profile?.phone||'')+errorBox+'<button type="submit" class="button primary">'+t('save')+'</button></form><p><button id="logout" class="text-button">'+t('logout')+'</button></p>');
    $('logout').onclick=async()=>{try{await api('/auth/v1/logout?scope=local',{method:'POST'},await token());}catch{}saveSession(null);close();translate();render();};
    bindForm(async f=>{if(!phoneOk(f.phone))throw new Error(t('invalidPhone'));await api('/rest/v1/profiles?on_conflict=id',{...post({id:session.user.id,phone:f.phone.trim()}),headers:{Prefer:'resolution=merge-duplicates'}},await token());profile={...profile,phone:f.phone.trim()};close();toast(t('saved'));});
  }
  async function uploadPhoto(file,uid){
    const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type];
    const path=uid+'/'+crypto.randomUUID()+'.'+ext;
    await api('/storage/v1/object/listing-images/'+path,{method:'POST',body:file,headers:{'Content-Type':file.type,'x-upsert':'false'}},await token());
    return {path,url:base+'/storage/v1/object/public/listing-images/'+path};
  }
  async function removePhotos(paths){
    if(!paths.length)return;
    try{await api('/storage/v1/object/listing-images',{method:'DELETE',body:JSON.stringify({prefixes:paths})},await token());}catch{}
  }
  function ownPath(url,uid){
    const prefix=base+'/storage/v1/object/public/listing-images/'+uid+'/';
    return url.startsWith(prefix)?uid+'/'+url.slice(prefix.length):'';
  }
  function listingForm(id=''){
    if(!configured){modal('<h2>HelpCar</h2><p>'+t('setup')+'</p>');return;}
    if(!session){auth();toast(t('signInFirst'));return;}
    if(!profile?.phone){profileForm();toast(t('needPhone'));return;}
    const l=listings.find(x=>x.id===id)||{}, existing=photos(l).map(url=>({url}));let chosen=existing.slice();
    modal('<h2>'+t(id?'edit':'create')+'</h2><form class="form-stack">'+field('title','title','text',l.title||'','maxlength="100"')+
      '<label>'+t('category')+'<select name="category">'+categories.map(c=>'<option value="'+c+'" '+(l.category===c?'selected':'')+'>'+t(c)+'</option>').join('')+'</select></label>'+
      field('city','city','text',l.city||'','maxlength="80" list="form-cities"')+'<datalist id="form-cities">'+cityOptions()+'</datalist>'+
      '<label>'+t('address')+'<input name="address" value="'+esc(l.address||'')+'" maxlength="160"></label>'+
      '<div class="location-tools"><button type="button" class="button secondary" id="form-gps">'+t('useGps')+'</button></div><p class="modal-note">'+t('locationHint')+'</p>'+
      '<div class="coordinates">'+field('latitude','latitude','number',l.latitude??'','min="-90" max="90" step="any"')+field('longitude','longitude','number',l.longitude??'','min="-180" max="180" step="any"')+'</div>'+
      field('price','price','number',l.price??'','min="0" max="999999" step="0.01"')+field('phone','phone','tel',l.phone||profile.phone,'maxlength="25"')+
      '<label>'+t('description')+'<textarea name="description" maxlength="2000" required>'+esc(l.description||'')+'</textarea></label>'+
      '<label>'+t('photos')+'<input id="photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><p class="modal-note">'+t('photoHint')+'</p><div id="photo-previews" class="photo-previews"></div>'+
      errorBox+'<button type="submit" class="button primary">'+t(id?'save':'publish')+'</button></form>');
    function previews(){
      $('photo-previews').innerHTML=chosen.map((p,i)=>'<button type="button" data-remove-photo="'+i+'" aria-label="'+esc(t('remove'))+'"><img src="'+esc(p.preview||p.url)+'" alt=""><span>×</span></button>').join('');
    }
    previews();
    $('photo-input').onchange=e=>{
      const files=Array.from(e.target.files||[]);e.target.value='';
      if(chosen.length+files.length>5||files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>5*1024*1024)){toast(t('photoHint'));return;}
      chosen.push(...files.map(file=>({file,preview:URL.createObjectURL(file)})));previews();
    };
    $('photo-previews').onclick=e=>{const b=e.target.closest('[data-remove-photo]');if(!b)return;const [p]=chosen.splice(+b.dataset.removePhoto,1);if(p.preview)URL.revokeObjectURL(p.preview);previews();};
    $('modal').addEventListener('close',()=>chosen.forEach(p=>{if(p.preview)URL.revokeObjectURL(p.preview);}),{once:true});
    const form=$('modal-content').querySelector('form');
    $('form-gps').onclick=async()=>{try{const p=await point();form.elements.latitude.value=p[0];form.elements.longitude.value=p[1];toast(t('located'));}catch(e){toast(e.message);}};
    bindForm(async f=>{
      if(!phoneOk(f.phone))throw new Error(t('invalidPhone'));
      if(!validCoords(f.latitude,f.longitude))throw new Error(t('locationRequired'));
      const uid=session.user?.id;if(!uid)throw new Error(t('error'));
      const uploaded=[];let committed=false;
      try{
        for(const p of chosen)if(p.file)uploaded.push(await uploadPhoto(p.file,uid));
        let next=0;const urls=chosen.map(p=>p.url||uploaded[next++].url);
        const data={title:f.title.trim(),category:f.category,city:f.city.trim(),address:f.address.trim(),latitude:+f.latitude,longitude:+f.longitude,price:+f.price,phone:f.phone.trim(),description:f.description.trim(),image_urls:urls};
        if(!data.title||!data.city||!data.description)throw new Error(t('error'));
        await api('/rest/v1/listings'+(id?'?id=eq.'+encodeURIComponent(id):''),id?{method:'PATCH',body:JSON.stringify(data)}:post({...data,user_id:uid}),await token());
        committed=true;
        if(id)await removePhotos(existing.map(p=>p.url).filter(u=>!urls.includes(u)).map(u=>ownPath(u,uid)).filter(Boolean));
        close();await refresh();toast(t('saved'));
        if(!id&&results)toast(t('saved'));
      }catch(e){if(!committed)await removePhotos(uploaded.map(p=>p.path));throw e;}
    });
  }
  function deleteListing(id){
    const l=listings.find(x=>x.id===id);
    modal('<h2>'+t('confirmDelete')+'</h2><form class="form-stack">'+errorBox+'<button type="submit" class="button danger">'+t('remove')+'</button><button type="button" id="cancel" class="button secondary">'+t('cancel')+'</button></form>');
    $('cancel').onclick=close;
    bindForm(async()=>{await api('/rest/v1/listings?id=eq.'+encodeURIComponent(id),{method:'DELETE'},await token());await removePhotos(photos(l||{}).map(u=>ownPath(u,session.user.id)).filter(Boolean));close();await refresh();toast(t('deleted'));if(detailId)location.href=route().href;});
  }
  function listingCard(l,km){
    const img=photos(l)[0];
    const pic=img?'<img class="listing-image" loading="lazy" src="'+esc(img)+'" alt="">':'<div class="image-fallback" role="img" aria-label="'+esc(t('noPhoto'))+'"></div>';
    return '<article class="listing-card">'+link(route({listing:l.id}),pic,'listing-link')+'<div class="card-body"><span class="tag">'+esc(t(l.category))+'</span>'+
      link(route({listing:l.id}),'<h3>'+esc(l.title)+'</h3>','listing-link')+'<span class="card-meta">⌖ '+esc(l.city)+(km!=null?' · '+km.toFixed(1)+' km':'')+'</span>'+
      '<p>'+esc(l.description.length>140?l.description.slice(0,140)+'…':l.description)+'</p><div class="card-bottom"><span class="price">'+price(l.price)+'</span>'+link(route({listing:l.id}),esc(t('open')),'button call')+'</div></div></article>';
  }
  function renderDetail(){
    const l=listings.find(x=>x.id===detailId);
    if(!l){$('detail-content').innerHTML='<div class="empty">'+t('empty')+'</div>';return;}
    const imgs=photos(l), own=session?.user?.id===l.user_id;
    $('detail-content').innerHTML='<div class="detail-layout"><article class="detail-panel">'+
      (imgs.length?'<img id="gallery-main" class="gallery-main" src="'+esc(imgs[0])+'" alt="'+esc(l.title)+'"><div class="gallery-thumbs">'+imgs.map((u,i)=>'<button type="button" data-photo="'+i+'"><img src="'+esc(u)+'" alt=""></button>').join('')+'</div>':'<div class="image-fallback" role="img" aria-label="'+esc(t('noPhoto'))+'"></div>')+
      '<span class="tag">'+esc(t(l.category))+'</span><h1>'+esc(l.title)+'</h1><p>'+esc(l.description)+'</p></article><aside class="detail-info"><div class="price">'+price(l.price)+'</div><p>⌖ '+esc(l.city)+(l.address?', '+esc(l.address):'')+'</p><a class="button primary" href="'+esc(tel(l.phone))+'">'+t('call')+' · '+esc(l.phone)+'</a>'+
      (own?'<button class="button secondary" data-edit="'+esc(l.id)+'">'+t('edit')+'</button><button class="button danger" data-delete="'+esc(l.id)+'">'+t('remove')+'</button>':'')+'</aside></div>';
    $('detail-content').onclick=e=>{const p=e.target.closest('[data-photo]'),ed=e.target.closest('[data-edit]'),del=e.target.closest('[data-delete]');if(p)$('gallery-main').src=imgs[+p.dataset.photo];if(ed)listingForm(ed.dataset.edit);if(del)deleteListing(del.dataset.delete);};
  }
  function render(){
    if(detailId){renderDetail();return;}
    let rows=listings.slice();
    const q=(params.get('q')||'').trim().toLocaleLowerCase(), cat=params.get('category')||'';
    const city=params.get('city')||'', lat=params.get('lat'), lon=params.get('lon');
    let center=validCoords(lat,lon)?[+lat,+lon]:cityData[cityMatch(city)]||null;
    const radius=[5,10,25,50].includes(+params.get('radius'))?+params.get('radius'):10;
    const normalize=s=>String(s).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');
    if(cat)rows=rows.filter(l=>l.category===cat);
    if(q)rows=rows.filter(l=>normalize([l.title,l.description,l.city,l.category,t(l.category),searchTerms[l.category]||''].join(' ')).includes(normalize(q)));
    if(results&&center)rows=rows.filter(l=>validCoords(l.latitude,l.longitude)).map(l=>({l,km:distance(center[0],center[1],+l.latitude,+l.longitude)})).filter(x=>x.km<=radius).sort((a,b)=>a.km-b.km);
    else rows=rows.map(l=>({l,km:null}));
    $('result-count').textContent=t('results')+': '+rows.length+(results&&center?' · '+radius+' km':'');
    $('listing-grid').innerHTML=rows.length?rows.map(x=>listingCard(x.l,x.km)).join(''):'<div class="empty">'+t('empty')+'</div>';
    $('mode-note').hidden=configured;$('mode-note').textContent=t('setup');
    $('category-grid').innerHTML=categories.map(c=>'<button class="category-card" data-category="'+c+'"><span class="category-symbol" aria-hidden="true">'+symbols[c]+'</span><strong>'+t(c)+'</strong><small>'+t(c+'Sub')+'</small></button>').join('');
  }
  function searchRoute(e){
    const city=$('city').value.trim(), match=cityMatch(city), center=selectedPoint||cityData[match];
    if(!center){e.preventDefault();coordinateSearch();return;}
    const url=route({view:'search',q:$('query').value.trim(),city:selectedPoint?'':match,lat:center[0],lon:center[1],radius:$('radius').value});
    if(window.HelpCarAndroid){e.preventDefault();openPage(url);return;}
    const form=$('search-form');form.querySelectorAll('[data-route-field]').forEach(x=>x.remove());
    for(const [name,value] of url.searchParams){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;input.dataset.routeField='';form.appendChild(input);}
  }
  function coordinateSearch(category=''){
    modal('<h2>'+t('location')+'</h2><form class="form-stack"><p class="modal-note">'+t('locationHint')+'</p>'+
      '<div class="coordinates">'+field('latitude','latitude','number','','min="-90" max="90" step="any"')+field('longitude','longitude','number','','min="-180" max="180" step="any"')+'</div>'+
      errorBox+'<button type="submit" class="button primary">'+t('find')+'</button></form>');
    bindForm(async f=>{if(!validCoords(f.latitude,f.longitude))throw new Error(t('locationRequired'));close();openPage(route({view:'search',category,q:$('query').value.trim(),lat:f.latitude,lon:f.longitude,radius:$('radius').value}));});
  }
  $('search-form').onsubmit=searchRoute;
  $('city').oninput=()=>{selectedPoint=null;$('locate').textContent=t('locate');};
  $('locate').onclick=async()=>{try{selectedPoint=await point();$('city').value='';$('locate').textContent='✓ '+t('located');}catch(e){toast(e.message);}};
  $('category-grid').onclick=e=>{const b=e.target.closest('[data-category]');if(!b)return;const city=cityMatch($('city').value);const center=selectedPoint||cityData[city];if(!center){coordinateSearch(b.dataset.category);return;}openPage(route({view:'search',category:b.dataset.category,city:city||'',lat:center[0],lon:center[1],radius:$('radius').value}));};
  $('city').setAttribute('list','cities');$('cities').innerHTML=cityOptions();
  $('create').onclick=()=>listingForm();$('account').onclick=()=>session?profileForm():auth();
  $('close-modal').onclick=close;
  $('modal').addEventListener('click',e=>{if(e.target===$('modal'))close();});
  $('language').onchange=()=>{lang=$('language').value;localStorage.setItem('helpcar.lang',lang);translate();render();};
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-page]');
    if(a&&window.HelpCarAndroid){e.preventDefault();openPage(new URL(a.href));}
    const ed=e.target.closest('[data-edit]'),del=e.target.closest('[data-delete]');
    if(!detailId&&ed)listingForm(ed.dataset.edit);if(!detailId&&del)deleteListing(del.dataset.delete);
  });
  window.helpCarAuthCallback=async url=>{
    if(!configured)return;
    let u;try{u=new URL(url);}catch{return;}
    const p=new URLSearchParams(u.hash.slice(1));if(!p.get('access_token'))return;
    saveSession({access_token:p.get('access_token'),refresh_token:p.get('refresh_token'),expires_at:Math.floor(Date.now()/1000)+Number(p.get('expires_in')||3600)});
    try{await loadProfile();translate();await refresh();toast(t('saved'));}catch(e){toast(e.message);}
  };
  async function refresh(){await loadListings();render();}
  async function init(){
    if(!session?.access_token||!configured)saveSession(null);
    if(configured&&location.hash.includes('access_token=')){await window.helpCarAuthCallback(location.href);history.replaceState(null,'',location.pathname+location.search);}
    $('home-view').hidden=Boolean(detailId);$('detail-view').hidden=!detailId;
    if(results)document.body.classList.add('results-view');
    $('photo-credit').textContent=t('photoCredit');
    if(window.HelpCarAndroid)$('photo-credit').removeAttribute('target');
    if(results){
      $('query').value=params.get('q')||'';$('city').value=params.get('city')||'';
      $('radius').value=params.get('radius')||'10';
      if(!$('city').value&&validCoords(params.get('lat'),params.get('lon'))){selectedPoint=[+params.get('lat'),+params.get('lon')];$('locate').textContent='✓ '+t('located');}
    }else $('city').value='Lublin';
    translate();render();
    try{if(session)await loadProfile();await refresh();}catch(e){toast(e.message);}
  }
  if(configured){setInterval(()=>{if(!document.hidden&&!$('modal').open)refresh().catch(()=>{});},30000);window.addEventListener('focus',()=>refresh().catch(()=>{}));}
  init();
})();
