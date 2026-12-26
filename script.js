// Deekool’s details: number with country code, digits only (e.g. 27821234567); handles without @
const C={number:'2347048191274',instagram:'da_vibeman_deekool',tiktok:'deekool_da_vibeman',email:'classicdjdeekool@gmail.com'};
const social=document.getElementById('social');
[['Instagram',C.instagram,'https://instagram.com/'+C.instagram],['TikTok',C.tiktok,'https://tiktok.com/@'+C.tiktok],['Email',C.email,'mailto:'+C.email],['Call',C.number,'tel:+'+C.number],['WhatsApp',C.number,'https://wa.me/message/SXCWFN2HGOGUJ1']].forEach(([name,value,url])=>{const a=document.createElement('a');a.className='btn';a.style.margin='0 8px 8px 0';if(value){a.href=url;a.target='_blank';a.rel='noopener';a.innerHTML='<i class="'+{Instagram:'fa-brands fa-instagram',TikTok:'fa-brands fa-tiktok',Email:'fa-solid fa-envelope',Call:'fa-solid fa-phone',WhatsApp:'fa-brands fa-whatsapp'}[name]+'" aria-hidden="true"></i> '+name}else{a.style.opacity='.55';a.style.cursor='default';a.textContent=name+' coming soon'}social.append(a)});
let vibe='Dance floor fire';
const buttons=document.querySelectorAll('.vibes button');
buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));vibe=b.textContent.trim()});
const f=document.getElementById('f'),out=document.getElementById('out'),result=document.getElementById('result'),status=document.getElementById('status');
f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
out.textContent=`Hi Deekool! I’d like to book you.\n\nName: ${d.get('name')}\nContact: ${d.get('contact')}\nDate: ${d.get('date')}\nEvent: ${d.get('type')}\nVibe: ${vibe}\nDetails: ${d.get('notes')||'To be discussed'}`;
result.hidden=false;const wa=document.getElementById('wa');wa.hidden=!C.number;
if(C.number){wa.href='https://wa.me/'+C.number+'?text='+encodeURIComponent(out.textContent);status.textContent='Tap Open WhatsApp, then press send to deliver your request.'}else{status.textContent='WhatsApp booking isn’t set up yet. Copy the message and send it to Deekool.'}
result.scrollIntoView({block:'nearest'})};
document.getElementById('copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);status.textContent='Copied. Now send it to Deekool.'}catch(e){getSelection().selectAllChildren(out);status.textContent='Message selected. Copy it with your device’s copy command.'}};
