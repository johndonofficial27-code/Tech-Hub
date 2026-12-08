const products = [
  {
    "id": "hp-starvision",
    "name": "HP StarVision Pro S27 27-inch Monitor",
    "price": "KSh 35,500",
    "specs": "Full HD · 100Hz · slim bezels · built-in speakers"
  },
  {
    "id": "lg-32mr50c",
    "name": "LG 32MR50C-B 32-inch Curved Monitor",
    "price": "KSh 48,000",
    "specs": "FHD · 100Hz · AMD FreeSync · offer price"
  },
  {
    "id": "lg-34wq60c",
    "name": "LG 34WQ60C-B 34-inch UltraWide Monitor",
    "price": "KSh 69,999",
    "specs": "IPS · WQHD 3440×1440 · 60Hz"
  },
  {
    "id": "lg-34u640b",
    "name": "LG 34U640B-B 34-inch Curved UltraWide Monitor",
    "price": "KSh 75,000",
    "specs": "WQHD 3440×1440 · 144Hz · AMD FreeSync Premium · HDR10 · USB-C 65W"
  },
  {
    "id": "twisted-minds",
    "name": "Twisted Minds TM27FHD120IPS 27-inch Gaming Monitor",
    "price": "KSh 27,000",
    "specs": "Open box · FHD · 120Hz · HDMI + DisplayPort"
  },
  {
    "id": "samsung-s26-ultra-512",
    "name": "Samsung Galaxy S26 Ultra 12GB + 512GB",
    "price": "KSh 148,000",
    "specs": "Samsung East Africa warranty",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/samsung-galaxy-stock.jpg"
  },
  {
    "id": "samsung-s26-ultra-256",
    "name": "Samsung Galaxy S26 Ultra 12GB + 256GB",
    "price": "KSh 130,000",
    "specs": "Samsung East Africa warranty",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/samsung-galaxy-stock.jpg"
  },
  {
    "id": "samsung-s25-ultra-512",
    "name": "Samsung Galaxy S25 Ultra 12GB + 512GB",
    "price": "KSh 110,000",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-a57-256",
    "name": "Samsung Galaxy A57 8GB + 256GB",
    "price": "KSh 53,000",
    "specs": "Samsung East Africa warranty · 24-month Africa warranty shown on supplied box",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/samsung-galaxy-stock.jpg"
  },
  {
    "id": "samsung-a37-256",
    "name": "Samsung Galaxy A37 8GB + 256GB",
    "price": "KSh 44,500",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-a27-256",
    "name": "Samsung Galaxy A27 8GB + 256GB",
    "price": "KSh 39,000",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-a17-256",
    "name": "Samsung Galaxy A17 8GB + 256GB",
    "price": "KSh 32,500",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-a17-128",
    "name": "Samsung Galaxy A17 4GB + 128GB",
    "price": "KSh 22,200",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-a07s-64",
    "name": "Samsung Galaxy A07s 4GB + 64GB",
    "price": "KSh 16,600",
    "specs": "Samsung East Africa warranty"
  },
  {
    "id": "samsung-25w-charger",
    "name": "Samsung 25W Charger",
    "price": "KSh 2,500",
    "specs": "Samsung accessory"
  },
  {
    "id": "samsung-45w-charger",
    "name": "Samsung 45W Charger with Cable",
    "price": "KSh 4,500",
    "specs": "Samsung accessory · cable included"
  },
  {
    "id": "samsung-buds-core",
    "name": "Samsung Buds Core",
    "price": "KSh 6,300",
    "specs": "Samsung accessory"
  },
  {
    "id": "iphone-xs-max-64",
    "name": "iPhone XS Max 64GB",
    "price": "From KSh 175,000",
    "specs": "Gold: KSh 175,000 · Silver: KSh 175,000 · Space Gray: KSh 175,000 · Available now",
    "videoUrl": null
  },
  {
    "id": "iphone-xs-max-256",
    "name": "iPhone XS Max 256GB",
    "price": "From KSh 185,000",
    "specs": "Gold: KSh 185,000 · Silver: KSh 185,000 · Space Gray: KSh 193,000 · Available now"
  },
  {
    "id": "iphone-xs-max-512",
    "name": "iPhone XS Max 512GB",
    "price": "KSh 250,000",
    "specs": "Gold, Silver, or Space Gray · KSh 250,000 · Available now"
  },
  {
    "id": "iphone-xs-64",
    "name": "iPhone XS 64GB",
    "price": "KSh 160,000",
    "specs": "Gold, Silver, or Space Gray · KSh 160,000 · Available now"
  },
  {
    "id": "iphone-xs-256",
    "name": "iPhone XS 256GB",
    "price": "KSh 177,000",
    "specs": "Gold, Silver, or Space Gray · KSh 177,000 · Available now"
  },
  {
    "id": "iphone-xs-512",
    "name": "iPhone XS 512GB",
    "price": "From KSh 220,000",
    "specs": "Gold: KSh 220,000 · Silver: KSh 220,000 · Space Gray: KSh 222,000 · Available now"
  },
  {
    "id": "hp-probook-450-g10",
    "name": "HP ProBook 450 G10",
    "price": "KSh 74,000",
    "specs": "Intel Core i7 13th Gen · 8GB DDR4 RAM · 512GB NVMe SSD · 15.6-inch FHD · fingerprint reader · USB-C, HDMI, USB 3.0, Bluetooth · Windows 11 Pro 64-bit",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/hp-probook-450.jpg"
  },
  {
    "id": "hp-probook-450-g9",
    "name": "HP ProBook 450 G9",
    "price": "KSh 78,000",
    "specs": "Intel Core i7 12th Gen · 16GB DDR4 RAM · 512GB NVMe SSD · 2GB dedicated NVIDIA GeForce MX570A GDDR5 · 15.6-inch FHD · fingerprint reader · USB-C, HDMI, USB 3.0, Bluetooth · Windows 11 Pro 64-bit"
  },
  {
    "id": "hp-spectre-13-x360",
    "name": "HP Spectre 13 X360 Gem Cut Gold",
    "price": "KSh 79,000",
    "specs": "Intel Core i7 10th Gen · 16GB DDR4 RAM · 512GB NVMe SSD · 13.3-inch 360° touch FHD · backlit keyboard · fingerprint reader · USB-C, HDMI, USB 3.0, Bluetooth, Wi-Fi · Windows 11 Pro 64-bit",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/hp-spectre-x360.jpg"
  },
  {
    "id": "iphone-12-pro-max-256",
    "name": "iPhone 12 Pro Max 256GB",
    "price": "KSh 50,000",
    "specs": "Battery health: 100%",
    "photoUrl": "https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/telegram-bot/assets/iphone-12-pro-max.jpg"
  },
  {
    "id": "g50-robot-vacuum-mop",
    "name": "G50 Robot Vacuum and Mop",
    "price": "KSh 19,500",
    "specs": "Let the G50 Robot Vacuum and Mop do the cleaning for you"
  }
];

const keyboard = (rows) => ({ inline_keyboard:rows });
const enc = encodeURIComponent;
function homeKeyboard(inviteUrl) {
  const shareUrl='https://t.me/share/url?url='+encodeURIComponent(inviteUrl)+'&text='+encodeURIComponent('Follow Tech Hub Electronics for new deals in Kenya.');
  return keyboard([
    [{text:'🛍 Browse product offers',callback_data:'products'}],
    [{text:'🏢 Request a business quote',callback_data:'business'}],
    [{text:'💬 Talk to Tech Hub',callback_data:'contact'}],
    [{text:'📣 Join the Telegram channel',url:inviteUrl}],
    [{text:'🔗 Share channel invite',url:shareUrl}]
  ]);
}
async function tg(env, method, body) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body)
  });
  const data = await res.json();
  if (!data.ok) throw new Error(`${method}: ${data.description || 'Telegram API error'}`);
  return data.result;
}
async function getChannelInvite(env) {
  return (env.POST_QUEUE&&await env.POST_QUEUE.get('settings:channel-invite'))||'https://t.me/naielectronicsstores';
}
async function tgMultipart(env, method, form) {
  const res=await fetch('https://api.telegram.org/bot'+env.BOT_TOKEN+'/'+method,{method:'POST',body:form});
  const data=await res.json();
  if(!data.ok)throw new Error(method+': '+(data.description||'Telegram API error'));
  return data.result;
}
async function updateBotAvatar(env) {
  const image=await fetch('https://raw.githubusercontent.com/johndonofficial27-code/Tech-Hub/main/assets/tech-hub-avatar.jpg');
  if(!image.ok)throw new Error('Could not load the Tech Hub profile image');
  const form=new FormData();
  form.append('photo',JSON.stringify({type:'static',photo:'attach://profile'}));
  form.append('profile',await image.blob(),'tech-hub-avatar.jpg');
  return tgMultipart(env,'setMyProfilePhoto',form);
}
async function say(env, chatId, text, reply_markup) {
  return tg(env,'sendMessage',{chat_id:chatId,text,parse_mode:'HTML',disable_web_page_preview:true,...(reply_markup?{reply_markup}:{})});
}
async function welcome(env, chatId) {
  const invite=await getChannelInvite(env);
  return say(env,chatId,'Karibu! Welcome to <b>Tech Hub Electronics</b> 🇰🇪\n\nBrowse current offers, request a business IT quote, or speak with our team. Join our channel for new product posts and deals.',homeKeyboard(invite));
}
async function showInvite(env, chatId) {
  const invite=await getChannelInvite(env);
  const links=await getCommunityLinks(env);
  const rows=[[{text:'📣 Join Tech Hub channel',url:invite}]];
  if(links.group)rows.push([{text:'💬 Join discussion group',url:links.group}]);
  rows.push([{text:'⬅ Main menu',callback_data:'home'}]);
  return say(env,chatId,'Join Tech Hub Electronics for product updates and deals. Share these links with anyone who chooses to follow.',keyboard(rows));
}
async function showWebsite(env, chatId) {
  return say(env,chatId,'Open the Tech Hub Electronics website to browse the store and business services.',keyboard([[{text:'🌐 Open Tech Hub website',url:env.SITE_URL}],[{text:'⬅ Main menu',callback_data:'home'}]]));
}
async function showProducts(env, chatId) {
  const rows=products.map((p,i)=>[{text:`${p.name} · ${p.price}`,callback_data:`product:${i}`}]);
  rows.push([{text:'📣 Join Telegram channel',url:await getChannelInvite(env)}]);
  const community=await getCommunityLinks(env);
  if(community.group)rows.push([{text:'💬 Join discussion group',url:community.group}]);
  rows.push([{text:'⬅ Main menu',callback_data:'home'}]);
  return say(env,chatId,'Browse all current product offers. Please contact us to confirm stock, colour, condition and final details:',keyboard(rows));
}
async function showProduct(env, chatId, index) {
  const p=products[index]; if(!p) return showProducts(env,chatId);
  const wa=`https://wa.me/${env.BUSINESS_PHONE}?text=${enc(`Hello Tech Hub, I’m interested in the ${p.name} at ${p.price}. Please confirm availability.`)}`;
  const text=`<b>${escapeHtml(p.name)}</b>\n${escapeHtml(p.specs)}\n<b>${escapeHtml(p.price)}</b>\n\nAvailability and final purchase details are confirmed by the Tech Hub team.`;
  return say(env,chatId,text,keyboard([[{text:'Ask on WhatsApp',url:wa}],[{text:'⬅ All product offers',callback_data:'products'}]]));
}
async function showBusiness(env, chatId) {
  const wa=`https://wa.me/${env.BUSINESS_PHONE}?text=${enc('Hello Tech Hub, I’d like to request a business quote. My requirements are: ')}`;
  return say(env,chatId,'We take enquiries for servers, switches, storage, RAM, racks, CCTV, biometrics and solar systems. Share the specifications, quantity and delivery location with our team.',keyboard([[{text:'Prepare an RFQ on WhatsApp',url:wa}],[{text:'⬅ Main menu',callback_data:'home'}]]));
}
async function showContact(env, chatId) {
  return say(env,chatId,'I’m an automated assistant. Call or WhatsApp +254 735 919 109 to speak directly with Tech Hub.',keyboard([[{text:'WhatsApp Tech Hub',url:`https://wa.me/${env.BUSINESS_PHONE}`}],[{text:'⬅ Main menu',callback_data:'home'}]]));
}
async function handleUpdate(update, env) {
  if(update.message_reaction_count||update.chat_member||(update.message?.chat?.type&&update.message.chat.type!=='private'))return handleCommunityUpdate(update,env);
  if(update.callback_query){
    const q=update.callback_query; await tg(env,'answerCallbackQuery',{callback_query_id:q.id});
    const chatId=q.message?.chat?.id; if(!chatId)return;
    if(q.data==='home')return welcome(env,chatId);
    if(q.data==='products')return showProducts(env,chatId);
    if(q.data==='business')return showBusiness(env,chatId);
    if(q.data==='contact')return showContact(env,chatId);
    if(q.data?.startsWith('product:'))return showProduct(env,chatId,Number(q.data.split(':')[1]));
    return;
  }
  const m=update.message;
  // Private, user-initiated chats only. No DMs to channel members or scraped contacts.
  if(!m?.chat||m.chat.type!=='private'||m.from?.is_bot)return;
  const text=(m.text||'').trim(), lower=text.toLowerCase(), chatId=m.chat.id;
  if(text.startsWith('/start'))return welcome(env,chatId);
  if(text==='/join'||text==='/invite')return showInvite(env,chatId);
  if(text==='/stats')return showStats(env,chatId);
  if(text==='/website')return showWebsite(env,chatId);
  if(text==='/contact')return showContact(env,chatId);
  if(text==='/help')return welcome(env,chatId);
  if(text==='/products'||/price|monitor|screen|model|offer|cost|product|phone|iphone|samsung|galaxy|laptop|probook|spectre|vacuum|mop|charger|buds|accessor|robot/.test(lower))return showProducts(env,chatId);
  if(text==='/rfq'||/server|switch|storage|rack|cctv|camera|biometric|solar|rfq|quote|business/.test(lower))return showBusiness(env,chatId);
  if(/stock|available|availability|deliver|shipping|warranty|condition|payment/.test(lower)){
    const wa=`https://wa.me/${env.BUSINESS_PHONE}?text=${enc(`Hello Tech Hub, please help me with this question: ${text}`)}`;
    return say(env,chatId,'Our team needs to confirm current stock and purchase details. I’ve prepared a WhatsApp message for you to review and send.',keyboard([[{text:'Ask Tech Hub on WhatsApp',url:wa}],[{text:'Main menu',callback_data:'home'}]]));
  }
  if(/^(hi|hello|hey|habari|mambo)\b/.test(lower))return welcome(env,chatId);
  const wa=`https://wa.me/${env.BUSINESS_PHONE}?text=${enc(`Hello Tech Hub, please help me with this question: ${text}`)}`;
  return say(env,chatId,'I’m the Tech Hub automated assistant. I can show monitor offers, help with a business quote, or connect you with our team.',keyboard([[{text:'Monitor offers',callback_data:'products'}],[{text:'Business IT / RFQ',callback_data:'business'}],[{text:'Ask a person on WhatsApp',url:wa}]]));
}

function escapeHtml(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}
const POST_PREFIX='channel-post:';
const POST_CURSOR_KEY='state:last-channel-post-key';
const DAILY_DATE_KEY='state:last-daily-date';
const BOT_POST_IDS_KEY='state:bot-post-ids';
const BOT_POST_MARKER='🤖 Tech Hub daily post';

function channelMatches(message, env){
  const configured=String(env.CHANNEL_ID||'').trim();
  if(configured.startsWith('@'))return String(message.chat?.username||'').toLowerCase()===configured.slice(1).toLowerCase();
  return String(message.chat?.id||'')===configured;
}
async function rememberBotPost(env, messageId){
  if(!env.POST_QUEUE||messageId==null)return;
  const ids=JSON.parse(await env.POST_QUEUE.get(BOT_POST_IDS_KEY)||'[]');
  ids.push(String(messageId));
  await env.POST_QUEUE.put(BOT_POST_IDS_KEY,JSON.stringify(ids.slice(-50)));
}
async function isBotPost(env, message){
  if((message.text||message.caption||'').includes(BOT_POST_MARKER))return true;
  if(!env.POST_QUEUE)return false;
  const ids=JSON.parse(await env.POST_QUEUE.get(BOT_POST_IDS_KEY)||'[]');
  return ids.includes(String(message.message_id));
}
async function captureChannelPost(message, env){
  if(!env.POST_QUEUE||message.chat?.type!=='channel'||!channelMatches(message,env)||await isBotPost(env,message))return;
  const text=String(message.text||message.caption||'').trim();
  const photo=message.photo?.at(-1)?.file_id||null;
  const video=message.video?.file_id||null;
  if(!text&&!photo&&!video)return;
  const key=POST_PREFIX+String(message.date||0).padStart(12,'0')+':'+String(message.message_id).padStart(12,'0');
  await env.POST_QUEUE.put(key,JSON.stringify({text,photo,video}),{expirationTtl:15552000});
}
async function nextChannelPost(env){
  if(!env.POST_QUEUE)return null;
  const after=await env.POST_QUEUE.get(POST_CURSOR_KEY)||'';
  let listCursor;
  do{
    const page=await env.POST_QUEUE.list({prefix:POST_PREFIX,limit:1000,...(listCursor?{cursor:listCursor}:{})});
    const entry=page.keys.find(key=>key.name>after);
    if(entry)return {key:entry.name,...JSON.parse(await env.POST_QUEUE.get(entry.name)||'{}')};
    if(page.list_complete)break;
    listCursor=page.cursor;
  }while(listCursor);
  return null;
}
function appendFooter(body, limit){
  const footer=`\n\n${BOT_POST_MARKER}\nCall/WhatsApp +254 735 919 109\nFollow: https://t.me/naielectronicsstores\nReact if you’d like more offers like this.`;
  return `${String(body||'').trim().slice(0,Math.max(0,limit-footer.length))}${footer}`;
}
async function sendQueuedPost(env, post){
  const chat_id=env.CHANNEL_ID;
  let sent;
  if(post.photo)sent=await tg(env,'sendPhoto',{chat_id,photo:post.photo,caption:appendFooter(post.text,1024)});
  else if(post.video)sent=await tg(env,'sendVideo',{chat_id,video:post.video,caption:appendFooter(post.text,1024),supports_streaming:true});
  else sent=await tg(env,'sendMessage',{chat_id,text:appendFooter(post.text,4096),disable_web_page_preview:true});
  await rememberBotPost(env,sent.message_id);
}

async function webhookSecret(env){
  const source=new TextEncoder().encode(`tech-hub-telegram-webhook:${env.BOT_TOKEN}`);
  const digest=await crypto.subtle.digest('SHA-256',source);
  return Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
}

const REACTION_PREFIX='stats:reaction:';
const COMMUNITY_KEY='settings:community-links';
async function getCommunityLinks(env){
  return JSON.parse((env.POST_QUEUE&&await env.POST_QUEUE.get(COMMUNITY_KEY))||'{}');
}
async function showStats(env, chatId){
  if(!env.POST_QUEUE)return say(env,chatId,'Reaction totals are not available yet. Telegram manages post views automatically; the bot cannot change or reliably read view counts.');
  const page=await env.POST_QUEUE.list({prefix:REACTION_PREFIX,limit:1000});
  const items=[];
  for(const key of page.keys.slice(-7)){
    const snap=JSON.parse(await env.POST_QUEUE.get(key.name)||'{}');
    items.push(snap);
  }
  const sums={};
  for(const item of items)for(const r of (item.reactions||[])){
    const label=r.emoji||r.type||'reaction';
    sums[label]=(sums[label]||0)+Number(r.count||0);
  }
  const detail=Object.entries(sums).map(([k,v])=>k+' '+v).join(' · ')||'No reaction totals received yet';
  return say(env,chatId,'Recent channel post reactions (last '+items.length+' tracked posts): '+detail+'\n\nTelegram controls views; this bot cannot add or inflate views or reactions.');
}
async function configureCommunity(env){
  const result={channel_username:'@naielectronicsstores',channel_description_updated:false,linked_group_found:false,group_admin:false,group_invite_link:null,broadcast:{channel:false,group:false}};
  const links=await getCommunityLinks(env);
  links.channel=await getChannelInvite(env);
  let channel;
  try{channel=await tg(env,'getChat',{chat_id:env.CHANNEL_ID});}
  catch(error){result.channel_error=error.message;return result;}
  result.channel_username=channel.username?'@'+channel.username:null;
  result.channel_title=channel.title||null;
  result.search_note=channel.username?'Public channel username is set; users can search for '+result.channel_username+'.':'A public username is needed for Telegram search.';
  if(channel.description&&!/electronics|smartphones|computers|kenya/i.test(channel.description)){
    try{
      const extra=' Phones, laptops, monitors, accessories and business IT in Kenya. Call/WhatsApp +254735919109.';
      const next=(channel.description+extra).slice(0,255);
      await tg(env,'setChatDescription',{chat_id:env.CHANNEL_ID,description:next});
      result.channel_description_updated=true;
    }catch(error){result.channel_description_error=error.message;}
  }else if(!channel.description){
    try{await tg(env,'setChatDescription',{chat_id:env.CHANNEL_ID,description:'Tech Hub Electronics Kenya: phones, laptops, monitors, accessories and business IT. Call/WhatsApp +254735919109.'});result.channel_description_updated=true;}
    catch(error){result.channel_description_error=error.message;}
  }
  if(channel.linked_chat_id){
    result.linked_group_found=true;
    result.group_id=channel.linked_chat_id;
    try{
      const group=await tg(env,'getChat',{chat_id:channel.linked_chat_id});
      result.group_title_before=group.title||null;
      const me=await tg(env,'getMe',{});
      const member=await tg(env,'getChatMember',{chat_id:group.id,user_id:me.id});
      result.group_admin=member.status==='creator'||member.status==='administrator';
      result.group_can_invite=member.status==='creator'||member.can_invite_users===true;
      result.group_can_pin=member.status==='creator'||member.can_pin_messages===true;
      if(result.group_admin&&group.title!=='Tech Hub Electronics Community'){
        try{await tg(env,'setChatTitle',{chat_id:group.id,title:'Tech Hub Electronics Community'});result.group_title_updated=true;}
        catch(error){result.group_title_error=error.message;}
      }else result.group_title_updated=group.title==='Tech Hub Electronics Community';
      const description='Official Tech Hub Electronics discussion group for phone, laptop, monitor, accessory and business IT offers in Kenya. Be respectful; no unrelated promotions or spam. Call/WhatsApp +254 735 919 109.';
      if(result.group_admin&&group.description!==description){
        try{await tg(env,'setChatDescription',{chat_id:group.id,description});result.group_description_updated=true;}
        catch(error){result.group_description_error=error.message;}
      }else result.group_description_updated=group.description===description;
      links.group=group.invite_link||links.group||null;
      if(result.group_can_invite&&!links.group){
        try{
          const invite=await tg(env,'createChatInviteLink',{chat_id:group.id,name:'Tech Hub Electronics'});
          links.group=invite.invite_link;
          result.group_invite_created=true;
        }catch(error){result.group_invite_error=error.message;}
      }
      result.group_invite_link=links.group;
      if(result.group_admin){
        const rules='Welcome to the Tech Hub Electronics Community 🇰🇪\n\nThis group is for phone, laptop, monitor, accessory and business IT offers and questions.\n• Keep discussions respectful and on topic.\n• No spam, scams, or unrelated promotions.\n• Confirm stock and prices with Tech Hub before ordering.\n\nCall/WhatsApp: +254 735 919 109\nChannel: https://t.me/naielectronicsstores';
        let rulesMessage;
        try{
          rulesMessage=await say(env,group.id,rules);
          result.group_welcome_posted=true;
          if(result.group_can_pin){
            if(group.pinned_message?.message_id){
              try{await tg(env,'unpinChatMessage',{chat_id:group.id,message_id:group.pinned_message.message_id});}
              catch(error){result.old_pin_remove_error=error.message;}
            }
            try{await tg(env,'pinChatMessage',{chat_id:group.id,message_id:rulesMessage.message_id,disable_notification:true});result.group_rules_pinned=true;}
            catch(error){result.group_pin_error=error.message;}
          }
        }catch(error){result.group_welcome_error=error.message;}
      }
    }catch(error){result.group_error=error.message;}
  }
  await env.POST_QUEUE?.put(COMMUNITY_KEY,JSON.stringify(links));
  const already=await env.POST_QUEUE?.get('settings:invite-broadcast-v1');
  if(!already){
    const msg='📣 <b>Join the Tech Hub Electronics community</b>\n\nFollow our public channel for product offers and updates.'+(links.channel?'\nChannel: '+links.channel:'')+(links.group?'\n\nJoin the discussion group: '+links.group:'');
    try{await say(env,env.CHANNEL_ID,msg);result.broadcast.channel=true;}catch(error){result.broadcast.channel_error=error.message;}
    if(result.group_admin){
      try{await say(env,channel.linked_chat_id,'📣 Join the Tech Hub Electronics channel for product offers and updates: '+(links.channel||'https://t.me/naielectronicsstores')+(links.group?'\nJoin the group: '+links.group:''));result.broadcast.group=true;}
      catch(error){result.broadcast.group_error=error.message;}
    }
    if(result.broadcast.channel||result.broadcast.group)await env.POST_QUEUE?.put('settings:invite-broadcast-v1','true');
  }else result.broadcast.already_sent=true;
  const groupInvitePosted=await env.POST_QUEUE?.get('settings:group-invite-broadcast-v1');
  if(result.group_admin&&links.group&&!groupInvitePosted){
    const groupMsg='📣 Tech Hub Electronics community links:\nChannel: https://t.me/naielectronicsstores\nGroup invite: '+links.group;
    try{
      await say(env,channel.linked_chat_id,groupMsg);
      await say(env,env.CHANNEL_ID,'📣 Join our electronics discussion group: '+links.group+'\nFollow channel updates: https://t.me/naielectronicsstores');
      result.broadcast.group_invite=true;
      await env.POST_QUEUE?.put('settings:group-invite-broadcast-v1','true');
    }catch(error){result.broadcast.group_invite_error=error.message;}
  }else result.broadcast.group_invite_already_sent=!!groupInvitePosted;
  return result;
}
const LINKED_GROUP_ID_KEY='settings:linked-group-id';
const DISALLOWED_SPAM=/\b(?:forex|crypto(?:currency)?|bitcoin|investment scheme|trading signals?|casino|gambling|sports? betting|double your money|guaranteed profit|free money|make money fast|earn money fast|adult content|porn|onlyfans|loan offers?|quick loans?)\b/i;
function hasLink(message){
  const text=String(message.text||message.caption||'');
  const entities=[...(message.entities||[]),...(message.caption_entities||[])];
  return /(?:https?:\/\/|www\.|t\.me\/|telegram\.me\/|wa\.me\/|bit\.ly\/|tinyurl\.com\/|\b[a-z0-9-]+\.(?:com|co\.ke|org|net|io)\b)/i.test(text)
    ||entities.some(entity=>entity.type==='url'||entity.type==='text_link');
}
async function linkedGroupId(env){
  if(!env.POST_QUEUE)return null;
  const saved=await env.POST_QUEUE.get(LINKED_GROUP_ID_KEY);
  if(saved)return saved;
  const channel=await tg(env,'getChat',{chat_id:env.CHANNEL_ID});
  if(!channel.linked_chat_id)return null;
  await env.POST_QUEUE.put(LINKED_GROUP_ID_KEY,String(channel.linked_chat_id));
  return String(channel.linked_chat_id);
}
async function moderateGroupMessage(message,env){
  const chat=message?.chat, sender=message?.from;
  if(!chat||!sender?.id||sender.is_bot||message.sender_chat||!['group','supergroup'].includes(chat.type))return false;
  try{
    if(String(chat.id)!==await linkedGroupId(env))return false;
    const member=await tg(env,'getChatMember',{chat_id:chat.id,user_id:sender.id});
    if(['creator','administrator','left','kicked'].includes(member.status))return false;
    const text=String(message.text||message.caption||'');
    if(!hasLink(message)&&!DISALLOWED_SPAM.test(text))return false;
    try{await tg(env,'deleteMessage',{chat_id:chat.id,message_id:message.message_id});}
    catch(error){console.error('Moderation could not delete message; check bot can_delete_messages:',error.message);}
    try{await tg(env,'banChatMember',{chat_id:chat.id,user_id:sender.id});}
    catch(error){console.error('Moderation could not ban sender; check bot can_restrict_members:',error.message);}
    return true;
  }catch(error){
    console.error('Group moderation check failed; message left untouched:',error.message);
    return false;
  }
}
async function handleCommunityUpdate(update,env){
  if(update.message_reaction_count){
    const m=update.message_reaction_count;
    if(!channelMatches(m,env)||!env.POST_QUEUE)return;
    const reactions=(m.reactions||[]).map(r=>({emoji:r.type?.emoji||r.type?.custom_emoji_id||r.type?.type||'reaction',count:r.total_count||0}));
    await env.POST_QUEUE.put(REACTION_PREFIX+String(m.message_id).padStart(12,'0'),JSON.stringify({message_id:m.message_id,reactions}),{expirationTtl:2592000});
    return;
  }
  if(update.chat_member)return;
  const m=update.message||update.edited_message;
  if(!m?.chat||m.chat.type==='private'||m.from?.is_bot)return;
  if(await moderateGroupMessage(m,env))return;
  const text=(m.text||'').trim().split('@')[0];
  if(text==='/modstatus'){
    const requester=await tg(env,'getChatMember',{chat_id:m.chat.id,user_id:m.from.id});
    if(!['creator','administrator'].includes(requester.status))return;
    const me=await tg(env,'getMe',{});
    const bot=await tg(env,'getChatMember',{chat_id:m.chat.id,user_id:me.id});
    const isAdmin=bot.status==='creator'||bot.status==='administrator';
    return say(env,m.chat.id,'Group moderation status: '+(isAdmin?'active':'not active')+'\\nDelete messages: '+(bot.status==='creator'||bot.can_delete_messages?'enabled':'needs permission')+'\\nBan members: '+(bot.status==='creator'||bot.can_restrict_members?'enabled':'needs permission')+'\\nAdmins are exempt. Trigger rules: links and obvious spam/scam terms.');
  }
  if(text==='/join'||text==='/invite'){
    const links=await getCommunityLinks(env);
    return say(env,m.chat.id,'Tech Hub community links:\nChannel: '+(links.channel||'https://t.me/naielectronicsstores')+(links.group?'\nGroup: '+links.group:''));
  }
  if(text==='/help')return say(env,m.chat.id,'Welcome to the Tech Hub discussion group. Use /join for community links or contact +254735919109 for product and business IT enquiries.');
}

async function configureTelegram(env) {
  const commands=[
    {command:'start',description:'Open the Tech Hub assistant'},
    {command:'products',description:'Browse current product offers'},
    {command:'rfq',description:'Request a business IT quote'},
    {command:'contact',description:'Call or WhatsApp Tech Hub'},
    {command:'join',description:'Get our channel invite'},
    {command:'stats',description:'See recent reaction totals'},
    {command:'website',description:'Open the Tech Hub website'},
    {command:'help',description:'See bot help and options'},
    {command:'modstatus',description:'Check group moderation permissions'}
  ];
  const [name,description,shortDescription,commandResult,menu]=await Promise.all([
    tg(env,'setMyName',{name:'Tech Hub Electronics'}),
    tg(env,'setMyDescription',{description:'Browse current phone, laptop, monitor and accessory offers. Request business IT quotes for servers, switches, storage, RAM, racks, CCTV, biometrics and solar systems. Prices and availability are confirmed by our team. Join the Tech Hub channel for updates.'}),
    tg(env,'setMyShortDescription',{short_description:'Tech Hub Kenya — product deals, business IT quotes, WhatsApp support and channel updates.'}),
    tg(env,'setMyCommands',{commands}),
    tg(env,'setChatMenuButton',{menu_button:{type:'web_app',text:'Open Tech Hub',web_app:{url:env.SITE_URL}}})
  ]);
  let invite=await getChannelInvite(env), inviteCreated=false;
  if(env.POST_QUEUE&&invite==='https://t.me/naielectronicsstores'){
    try{
      const created=await tg(env,'createChatInviteLink',{chat_id:env.CHANNEL_ID,name:'Tech Hub bot invite'});
      invite=created.invite_link;
      await env.POST_QUEUE.put('settings:channel-invite',invite);
      inviteCreated=true;
    }catch(error){console.error('Invite link creation failed:',error.message);}
  }
  let profilePhotoSet=false, profilePhotoError='';
  try{
    const previouslySet=env.POST_QUEUE&&await env.POST_QUEUE.get('settings:avatar-set');
    if(previouslySet==='true')profilePhotoSet=true;
    else{
      await updateBotAvatar(env);
      if(env.POST_QUEUE)await env.POST_QUEUE.put('settings:avatar-set','true');
      profilePhotoSet=true;
    }
  }catch(error){profilePhotoError=error.message;console.error('Profile photo update failed:',error.message);}
  return {
    name_set:!!name,
    description_set:!!description,
    short_description_set:!!shortDescription,
    commands_set:!!commandResult,
    mini_app_menu_set:!!menu,
    profile_photo_set:profilePhotoSet,
    ...(profilePhotoError?{profile_photo_error:profilePhotoError}:{}),
    invite_link:invite,
    invite_link_created:inviteCreated
  };
}

async function publishDaily(env, date) {
  if(env.POST_QUEUE){
    if(await env.POST_QUEUE.get(DAILY_DATE_KEY)===date)return;
    const queued=await nextChannelPost(env);
    if(queued){
      await sendQueuedPost(env,queued);
      await env.POST_QUEUE.put(POST_CURSOR_KEY,queued.key);
      await env.POST_QUEUE.put(DAILY_DATE_KEY,date);
      return;
    }
  }
  const index=Math.floor(Date.parse(`${date}T00:00:00Z`)/86400000)%products.length;
  const p=products[index];
  const wa=`https://wa.me/${env.BUSINESS_PHONE}?text=${enc(`Hello Tech Hub, I’m interested in ${p.name}. Please confirm availability.`)}`;
  const message=`<b>${BOT_POST_MARKER}</b>\n<b>Today at Tech Hub Electronics</b>\n${escapeHtml(p.name)}\n${escapeHtml(p.specs)}\n<b>${escapeHtml(p.price)}</b>\n\nAvailability and final details are confirmed on enquiry.\n<a href="${wa}">Ask Tech Hub on WhatsApp</a> · <a href="https://t.me/naielectronicsstores">Follow our channel</a>\nCall +254 735 919 109.`;
  let sent;
  if(p.videoUrl)sent=await tg(env,'sendVideo',{chat_id:env.CHANNEL_ID,video:p.videoUrl,caption:message,parse_mode:'HTML',supports_streaming:true});
  else if(p.photoUrl)sent=await tg(env,'sendPhoto',{chat_id:env.CHANNEL_ID,photo:p.photoUrl,caption:message,parse_mode:'HTML'});
  else sent=await tg(env,'sendMessage',{chat_id:env.CHANNEL_ID,text:message,parse_mode:'HTML',disable_web_page_preview:true});
  await rememberBotPost(env,sent.message_id);
  if(env.POST_QUEUE)await env.POST_QUEUE.put(DAILY_DATE_KEY,date);
}

export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url);
    if(request.method==='GET'&&url.pathname==='/health')return new Response('ok');
    if(request.method==='GET'&&url.pathname==='/setup'){
      if(!env.BOT_TOKEN)return new Response('Bot token is not configured',{status:503});
      const webhookUrl=`${url.origin}/telegram-webhook`;
      const result=await tg(env,'setWebhook',{url:webhookUrl,secret_token:await webhookSecret(env),allowed_updates:['message','edited_message','callback_query','channel_post','chat_member','message_reaction_count'],max_connections:10});
      const bot_settings=await configureTelegram(env);
      const community=await configureCommunity(env);
      return Response.json({ok:true,webhook_set:result,bot_settings,community});
    }
    if(request.method==='POST'&&url.pathname==='/telegram-webhook'){
      if(!env.BOT_TOKEN||request.headers.get('x-telegram-bot-api-secret-token')!==await webhookSecret(env))return new Response('Unauthorized',{status:401});
      let update; try{update=await request.json();}catch{return new Response('Bad request',{status:400});}
      if(update.channel_post){
        ctx.waitUntil(captureChannelPost(update.channel_post,env).catch(error=>console.error('Channel post capture failed:',error.message)));
      }else ctx.waitUntil(handleUpdate(update,env).catch(error=>console.error('Update handling failed:',error.message)));
      return new Response('ok');
    }
    return new Response('Not found',{status:404});
  },
  async scheduled(controller,env,ctx){
    if(env.DAILY_POSTING!=='true')return;
    const date=new Date(controller.scheduledTime).toISOString().slice(0,10);
    ctx.waitUntil(publishDaily(env,date).catch(error=>console.error('Daily channel post failed:',error.message)));
  }
};
