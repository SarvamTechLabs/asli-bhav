// Hindi for the whole page. Loaded only when the reader chose it (or their phone is in Hindi). Texts are translated as they appear; anything unknown stays as it is.
/*TR*/
const UN={kg:'किलो',litre:'लीटर',piece:'पीस'},un=u=>UN[u]||u;
const EX={
'Set':'सेट करें','Set pincode':'पिनकोड सेट करें','Your pincode':'आपका पिनकोड','Pincode':'पिनकोड','Enter your 6-digit pincode':'6 अंकों का पिनकोड डालिए','Find an item':'सामान खोजें','Find an item: atta, toor dal, घी':'सामान खोजें: आटा, दाल, घी','Items':'सामान','Filters':'छाँटें',
'What does one kilo really cost?':'एक किलो का असली भाव क्या है?','Brands and pack sizes from up to nine stores, lowest price per kg first.':'नौ स्टोर तक के ब्रांड और पैकेट, सबसे कम प्रति किलो भाव पहले।','No login, no OTP, no ads.':'न लॉगिन, न OTP, न विज्ञापन।',
'My monthly list':'मेरी महीने की लिस्ट','Which store is cheapest for all of it?':'पूरी लिस्ट किस स्टोर पर सबसे सस्ती?','Pick items and amounts, not brands.':'सामान और मात्रा चुनिए, ब्रांड नहीं।','See which store is cheapest for all of it.':'देखिए पूरी लिस्ट किस स्टोर पर सबसे सस्ती है।','Open the shared list instead of mine':'मेरी लिस्ट की जगह भेजी हुई लिस्ट खोलें','Start with a common monthly list':'महीने की आम लिस्ट से शुरू करें','One moment…':'एक मिनट…','Share this list on WhatsApp':'यह लिस्ट WhatsApp पर भेजें','Totals':'कुल खर्च','Remove':'हटाएँ','Enter your pincode to see totals.':'कुल खर्च देखने के लिए पिनकोड डालिए।','Totals can still change.':'कुल अभी बदल सकता है।','Any brand, lowest cost for the amount.':'कोई भी ब्रांड, इतनी मात्रा का सबसे कम खर्च।','Delivery fees are extra.':'डिलीवरी का पैसा अलग है।','before delivery fees':'डिलीवरी का पैसा जोड़े बिना',
'Set your pincode to see live prices per kg where you live.':'अपने इलाके का ताज़ा भाव देखने के लिए पिनकोड डालिए।','Set your pincode to see live prices per litre where you live.':'अपने इलाके का ताज़ा भाव देखने के लिए पिनकोड डालिए।','Enter your pincode to see prices where you live.':'अपने इलाके का भाव देखने के लिए पिनकोड डालिए।',
'Delivery fees':'डिलीवरी का पैसा','Not included in the rates below.':'नीचे के भाव में शामिल नहीं है।','For shoppers without a paid membership.':'यह उनके लिए है जिनके पास पेड मेंबरशिप नहीं है।','Fees change by city, time and order size, so check the total before you pay.':'यह शहर, समय और ऑर्डर के हिसाब से बदलता है, इसलिए पैसे देने से पहले कुल देख लें।','Share':'भेजें','Share on WhatsApp':'WhatsApp पर भेजें','+ My list':'+ मेरी लिस्ट','My list ›':'मेरी लिस्ट ›','Add to my list':'मेरी लिस्ट में जोड़ें','In my list. See totals':'लिस्ट में है। कुल खर्च देखें',
'lowest':'सबसे कम','same rate':'बराबर भाव','Did you find what you wanted?':'जो चाहिए था, वो मिला?','Yes':'हाँ','No':'नहीं','Thank you.':'धन्यवाद।','What went wrong?':'क्या दिक्कत हुई?','My item or brand is not here':'मेरा सामान या ब्रांड नहीं है','A price looked wrong':'कोई दाम गलत लगा','My store is not here':'मेरा स्टोर नहीं है','Hard to understand':'समझ नहीं आया','Noted, thank you.':'लिख लिया, धन्यवाद।','Under that product, open Details and tap "Price wrong? Check again".':'उस सामान में "जानकारी" खोलकर "दाम गलत है? फिर से जाँचें" दबाएँ।','See it on Blinkit':'Blinkit पर देखें','Details':'जानकारी','Price wrong? Check again':'दाम गलत है? फिर से जाँचें','Checking again…':'फिर से जाँच रहे हैं…','Check prices again':'भाव फिर से देखें','Clear filters':'छाँटना हटाएँ','Nothing matches these filters.':'इस छँटाई में कुछ नहीं मिला।','Source':'स्रोत',
'Type':'किस्म','Pack size':'पैकेट','Store':'स्टोर','Delivery':'डिलीवरी','Brand':'ब्रांड','Organic':'ऑर्गेनिक','Unpolished':'बिना पॉलिश','Regular':'सामान्य',
'Within an hour':'एक घंटे में','Today':'आज','Tomorrow':'कल','In 2 days':'2 दिन में','Within a week':'एक हफ़्ते में','Over a week':'एक हफ़्ते से ज़्यादा','By courier':'कुरियर से','Not stated':'नहीं बताया',
'by courier, delivery may be extra':'कुरियर से, डिलीवरी का पैसा अलग हो सकता है','outside seller, delivery may be extra':'बाहरी विक्रेता, डिलीवरी का पैसा अलग हो सकता है','Ballygunge shop, check your area':'बालीगंज की दुकान, अपना इलाका जाँचें',
'We don’t track that yet.':'यह सामान अभी हमारे पास नहीं है।','Try atta, dal, rice, oil or sugar.':'आटा, दाल, चावल, तेल या चीनी लिखकर देखिए।',
'More stores have answered.':'और स्टोर के भाव आ गए।','Show their prices':'वे भी दिखाएँ',
'Live prices are not available right now.':'ताज़ा भाव अभी नहीं मिल रहे।','It may be our service or your internet.':'दिक्कत हमारी तरफ़ हो सकती है या आपके इंटरनेट में।','You seem to be offline.':'लगता है आपका इंटरनेट बंद है।','Please try again in a few minutes.':'कुछ मिनट बाद फिर कोशिश करें।','Below is what we last saw in some cities.':'नीचे कुछ शहरों के भाव हैं जो हमने पिछली बार देखे थे।','Your list is saved.':'आपकी लिस्ट सुरक्षित है।','Try again':'फिर कोशिश करें','Enter a 6-digit pincode':'6 अंकों का पिनकोड डालिए',
'Where should we check prices?':'भाव कहाँ का देखें?','Use my location':'मेरी जगह लें','or type your society, area or pincode':'या अपनी सोसाइटी, इलाका या पिनकोड लिखें','Kondapur, Hyderabad or 500084':'कोंडापुर, हैदराबाद या 500084','Places':'जगहें','Go':'देखें','Stores near you can differ by street.':'पास की दुकानें गली से भी बदलती हैं।','We save your place only on this phone and send it only to find prices.':'आपकी जगह सिर्फ़ इसी फ़ोन में सहेजी जाती है और सिर्फ़ दाम खोजने के लिए भेजी जाती है।','Place search: Photon,':'जगह की खोज: Photon,','Change':'बदलें','Change place':'जगह बदलें','Add your area':'अपना इलाका जोड़ें','Tell us your place to see totals.':'कुल खर्च देखने के लिए अपनी जगह बताइए।','Tell us your place to see prices near you.':'पास के भाव देखने के लिए अपनी जगह बताइए।','Finding your place…':'आपकी जगह खोज रहे हैं…','No problem.':'कोई बात नहीं।','Type your society or area.':'अपनी सोसाइटी या इलाका लिखिए।','Your phone shared only a rough spot.':'आपके फ़ोन ने सिर्फ़ मोटी-मोटी जगह बताई।','Your spot':'आपकी जगह','DMart, JioMart and Amazon need it.':'DMart, JioMart और Amazon को यह चाहिए।','Place search is not answering.':'जगह की खोज अभी नहीं चल रही।','Type your pincode.':'अपना पिनकोड लिखिए।','We could not find that place.':'यह जगह नहीं मिली।','Try the area name with the city, or your pincode.':'इलाके के साथ शहर लिखिए, या पिनकोड डालिए।','Choose your place from the list.':'लिस्ट में से अपनी जगह चुनिए।',
'Prices with a time on them were seen earlier, within the last day.':'जिन भाव पर समय लिखा है, वे पिछले एक दिन में पहले देखे गए थे।',
'City':'शहर','Lowest':'सबसे कम','Typical':'आम भाव','Typical is the middle price.':'आम भाव यानी बीच का भाव।','Tap a city for live prices.':'ताज़ा भाव के लिए शहर दबाइए।','Delhi':'दिल्ली','Mumbai':'मुंबई','Hyderabad':'हैदराबाद','Kolkata':'कोलकाता','Patna':'पटना','Bengaluru':'बेंगलुरु',
'Thank you, we have noted your report.':'धन्यवाद, आपकी शिकायत लिख ली गई है।','Rate worked out from weight.':'भाव वज़न से निकाला गया है।','Rate worked out from volume.':'भाव मात्रा (लीटर) से निकाला गया है।',
'Open an item for live prices.':'ताज़ा भाव के लिए सामान खोलिए।','Open an item and we ask all nine stores now.':'कोई सामान खोलिए, हम अभी सभी नौ स्टोर से पूछेंगे।',
'Prices come from each store\'s website for your pincode, at the time shown.':'भाव हर स्टोर की वेबसाइट से, आपके पिनकोड के लिए, लिखे हुए समय का है।','Delivery and handling fees, coupons and card offers are not included.':'डिलीवरी और हैंडलिंग का पैसा, कूपन और कार्ड ऑफ़र शामिल नहीं हैं।','We see these prices without logging in, so your own account may show a different price.':'हम बिना लॉगिन के भाव देखते हैं, इसलिए आपके अकाउंट में भाव अलग हो सकता है।','We never ask for your store login.':'हम कभी आपका स्टोर लॉगिन नहीं माँगते।','Asli Bhav is independent and not run by any of these stores.':'असली भाव स्वतंत्र है, इनमें से कोई स्टोर इसे नहीं चलाता।','The order is by rate only.':'क्रम सिर्फ़ भाव से बनता है।','Nobody can pay to rank higher, and today no link here earns us money.':'पैसे देकर कोई ऊपर नहीं आ सकता, और आज किसी लिंक से हमें कमाई नहीं होती।','How it works, and questions':'यह कैसे काम करता है, और सवाल-जवाब','· Made by Sarvam Tech Labs, Patna':'· बनाया: Sarvam Tech Labs, पटना',
'₹49 on every home delivery, whatever the order size.':'हर होम डिलीवरी पर ₹49, ऑर्डर कितना भी हो।','Free if you collect it.':'खुद लेने जाएँ तो मुफ़्त।','Planned delivery: ₹50 under ₹600, ₹10 to ₹15 up to ₹1,000, free above.':'तय समय की डिलीवरी: ₹600 से कम पर ₹50, ₹1,000 तक ₹10 से ₹15, उससे ऊपर मुफ़्त।','Fast delivery: the fee changes, see checkout.':'जल्दी वाली डिलीवरी: पैसा बदलता रहता है, भुगतान के समय देखें।','Fresh: ₹59, free from ₹499 or ₹799 depending on the city.':'Fresh: ₹59, शहर के हिसाब से ₹499 या ₹799 से मुफ़्त।','Other Amazon items: free from ₹499.':'Amazon का बाकी सामान: ₹499 से मुफ़्त।','A ₹5 fee can be added.':'₹5 और लग सकते हैं।','₹79 to ₹99 on every home delivery.':'हर होम डिलीवरी पर ₹79 से ₹99।','Free above about ₹199, up to ₹30 below that, plus ₹4 to ₹11 handling.':'करीब ₹199 से ऊपर मुफ़्त, उससे कम पर ₹30 तक, साथ में ₹4 से ₹11 हैंडलिंग।','Amount not published.':'रकम बताई नहीं गई है।','Shown at checkout.':'भुगतान के समय दिखती है।','We could not confirm the current fee.':'अभी की फ़ीस हम पक्की नहीं कर पाए।','Check it at checkout.':'भुगतान के समय देखें।',
'Atta & flour':'आटा','Rice & grains':'चावल और अनाज','Dal & pulses':'दाल','Oil & ghee':'तेल और घी','Sugar, salt & tea':'चीनी, नमक और चाय','Dry fruits':'सूखे मेवे','Milk & dairy':'दूध और डेयरी','Spices':'मसाले','Vegetables':'सब्ज़ियाँ','Fruits':'फल'};
// Sentences with a number, a store or an item in them. n() turns an item's English name into its Hindi one, also inside a comma list.
const RX=[
[/^From (₹\S+) a (\w+)$/,(_,p,u)=>`${p} प्रति ${un(u)} से शुरू`],
[/^from a local store, (₹\S+) by courier\.$/,(_,p)=>`पास के स्टोर से, कुरियर से ${p}।`],
[/^at (\d{6})\.$/,(_,p)=>`(${p})।`],
[/^Half of all packs cost (₹\S+) to (₹\S+) a (\w+)\.$/,(_,a,b,u)=>`आधे पैकेट ${a} से ${b} प्रति ${un(u)} के बीच हैं।`],
[/^No store showed this in stock at (\d+) right now\.$/,(_,p)=>`${p} पर अभी किसी स्टोर में यह नहीं मिला।`],
[/^Asking (\d+) stores for (\d+)…$/,(_,n,p)=>`${p} के लिए ${n} स्टोर से पूछ रहे हैं…`],
[/^Asking stores: (\d+) of (\d+) done$/,(_,a,b)=>`स्टोर से पूछ रहे हैं: ${b} में से ${a} हो गए`],
[/^(\d+) of (\d+) stores, (.+)$/,(_,a,b,t)=>`${b} में से ${a} स्टोर, ${t==='none answered'?'किसी ने जवाब नहीं दिया':t}`],
[/^We are asking (.+) again now\.$/,(_,s)=>`${s} से अभी फिर पूछ रहे हैं।`],
[/^Nothing from (.+) at the centre of (\d+)\.$/,(_,s,p)=>`${p} के बीच की जगह पर ${s} से कुछ नहीं मिला।`],
[/^Nothing from (.+) at your spot\.$/,(_,s)=>`आपकी जगह पर ${s} से कुछ नहीं मिला।`],
[/^Tell us your place to see live prices per (\w+) near you\.$/,(_,u)=>`पास के ताज़ा भाव (प्रति ${un(u)}) देखने के लिए अपनी जगह बताइए।`],
[/^Which pincode is (.+) in\?$/,(_,n)=>`${n} किस पिनकोड में है?`],[/^(\d{6}) is not my pincode$/,(_,p)=>`${p} मेरा पिनकोड नहीं है`],[/^(\d{6}) · Change$/,(_,p)=>`${p} · बदलें`],[/^Prices for (.+)\.$/,(_,p)=>`${p} के भाव।`],[/^Asking (\d+) stores for (.+)…$/,(_,n,p)=>`${p} के लिए ${n} स्टोर से पूछ रहे हैं…`],
[/^Your street may differ\.$/,()=>'आपकी गली में अलग हो सकता है।'],
[/^Set (\d+) in the store too, or it may show another area’s price\.$/,(_,p)=>`स्टोर में भी ${p} डालिए, नहीं तो वह दूसरे इलाके का भाव दिखा सकता है।`],
[/^(.+) (is not letting us check prices now|took too long|did not answer|asked us to slow down|gave no list for this pincode)\.$/,(_,s,w)=>`${s}: ${{'is not letting us check prices now':'अभी हमें दाम नहीं देखने दे रहा','took too long':'बहुत देर लगी','did not answer':'जवाब नहीं आया','asked us to slow down':'थोड़ी देर बाद पूछने को कहा','gave no list for this pincode':'इस पिनकोड की लिस्ट नहीं दी'}[w]}।`],
[/^(\d+) products?, lowest rate first$/,(_,n)=>`${n} सामान, सबसे कम भाव पहले`],
[/^(\d+) broken, shown apart$/,(_,n)=>`${n} टूटे वाले, अलग रखे हैं`],[/^Broken \/ mogra$/,()=>'टूटा / मोगरा'],[/^Broken \/ split$/,()=>'टूटा / टुकड़ा'],
[/^Show (\d+) more of (\d+)$/,(_,a,b)=>`${b} में से ${a} और दिखाएँ`],
[/^([\d.]+ \w+) · (.+)$/,(_,k,g)=>`${k} · ${g.split(', ').map(x=>one(x)||x).join(', ')}`],
[/^\/(kg|litre|piece)$/,(_,u)=>'/'+un(u)],
[/^(.+(?:am|pm)) price$/i,(_,t)=>`${t} का भाव`],
[/^Under 1 (\w+)$/,(_,u)=>`1 ${u} से कम`],[/^5 (\w+) and up$/,(_,u)=>`5 ${u} या ज़्यादा`],[/^1 to 4\.9 (\w+)$/,(_,u)=>`1 से 4.9 ${u}`],[/^Up to 6$/,()=>'6 तक'],[/^7 to 12$/,()=>'7 से 12'],[/^Over 12$/,()=>'12 से ज़्यादा'],
[/^We opened (.+) without checking again\.$/,(_,s)=>`हमने दोबारा जाँचे बिना ${s} खोल दिया।`],
[/^The price was (₹\S+) at (.+)\.$/,(_,p,t)=>`${t} पर दाम ${p} था।`],
[/^(.+) no longer shows this pack in stock at (\d+)\.$/,(_,s,p)=>`${p} पर ${s} में यह पैकेट अब नहीं है।`],
[/^The price changed from (₹\S+) to (₹\S+)( \(.+\))?\.$/,(_,a,b,c)=>`दाम ${a} से ${b} हो गया${(c||'').replace(/\/(\w+)\)/,(_,u)=>'/'+un(u)+')')}।`],
[/^Checked just now for (\d+)\.$/,(_,p)=>`${p} के लिए अभी जाँचा।`],
[/^(.+): still (₹\S+?)\.?$/,(_,s,p)=>`${s}: अब भी ${p}।`],[/^(.+): now (₹\S+), not (₹\S+?)\.?$/,(_,s,a,b)=>`${s}: अब ${a}, ${b} नहीं।`],[/^(.+): no longer in stock\.?$/,(_,s)=>`${s}: अब नहीं मिल रहा।`],[/^(.+): no answer\.?$/,(_,s)=>`${s}: जवाब नहीं आया।`],
[/^Earlier here\.$/,()=>'यहाँ पहले का दाम।'],
[/^Lowest rates seen at (\d+) in the last day\.$/,(_,p)=>`${p} पर पिछले एक दिन के सबसे कम भाव।`],
[/^Nobody has checked (\d+) today\.$/,(_,p)=>`आज ${p} का भाव अभी किसी ने नहीं देखा।`],
[/^Checking prices at (\d+): (\d+) of (\d+) items\.$/,(_,p,a,b)=>`${p} के भाव देख रहे हैं: ${b} में से ${a} सामान।`],
[/^We got prices for only (\d+) of (\d+) items\.$/,(_,a,b)=>`${b} में से सिर्फ़ ${a} सामान के भाव मिले।`],
[/^Prices at (\d+), (.+)\.$/,(_,p,t)=>`${p} के भाव, ${t}।`],
[/^all (\d+) items$/,(_,n)=>`सभी ${n} सामान`],[/^(\d+) of (\d+) items\.$/,(_,a,b)=>`${b} में से ${a} सामान।`],
[/^No pack near this size: (.+)\.$/,(_,l)=>`इतने का पैकेट नहीं: ${names(l)}।`],[/^No answer for: (.+)\.$/,(_,l)=>`इनका जवाब नहीं आया: ${names(l)}।`],
[/^Best price for each item: (.+)$/,(_,l)=>`हर सामान सबसे सस्ता: ${l}`],
[/^(₹\S+) less than (.+), but you pay (\d+) delivery fees, which can cost more than that$/,(_,p,s,n)=>`${s} से ${p} कम, लेकिन डिलीवरी का पैसा ${n} बार लगेगा, जो इससे ज़्यादा हो सकता है`],
[/^(₹\S+) at$/,(_,p)=>p],[/^(₹\S+) at (.+)$/,(_,p,s)=>`${p}, ${s}`],[/^at (.+)$/,(_,s)=>`(${s})`],
[/^Delivery: (.+)$/,(_,x)=>'डिलीवरी: '+tr(x)],
[/^Amount of (.+)$/,(_,i)=>`${names(i)} की मात्रा`],[/^Remove (.+)$/,(_,i)=>`${names(i)} हटाएँ`],[/^Open (.+), (₹\S+)$/,(_,s,p)=>`${s} खोलें, ${p}`],[/^Open (.+)$/,(_,s)=>`${s} खोलें`],
[/^All (\d+) items$/,(_,n)=>`सभी ${n} सामान`],[/^More in (.+)$/,(_,g)=>`और देखें: ${EX[Object.keys(EX).find(k=>k.toLowerCase()===g)]||g}`],
[/^(.+): price per (\w+) by city$/,(_,i,u)=>`${names(i)}: शहरों में प्रति ${un(u)} भाव`],
[/^Seen on (.+) at one pincode in each city, across (\d+) packs from stores that deliver locally\.$/,(_,d,n)=>`${d} को हर शहर के एक पिनकोड पर, पास से डिलीवरी करने वाले स्टोर के ${n} पैकेट में देखा गया।`],
[/^(store page|news report), (.+)$/,(_,k,d)=>`${k==='store page'?'स्टोर का पेज':'समाचार'}, ${d}`],
[/^only (.+)$/,(_,b)=>`सिर्फ़ ${b}`],
[/^(.+) is owned by (.+)\.$/,(_,b,c)=>`${b} की मालिक कंपनी: ${c}।`],[/^Brand since (\d+)\.$/,(_,y)=>`ब्रांड ${y} से।`],[/^Company since (\d+)\.$/,(_,y)=>`कंपनी ${y} से।`],[/^Founded by (.+)\.$/,(_,f)=>`शुरू करने वाले: ${f}।`],[/^Largest owners on record: (.+)\.$/,(_,f)=>`सबसे बड़े हिस्सेदार: ${f}।`],[/^The whole company sold (₹.+) crore of goods in (.+)\.$/,(_,r,y)=>`पूरी कंपनी ने ${y} में ${r} करोड़ का सामान बेचा।`]];
let NM={};const names=l=>l.split(', ').map(x=>NM[x]||x).join(', ');
for(const k of['Within an hour','Today','Tomorrow','In 2 days','Within a week','Over a week'])EX[k.toLowerCase()]=EX[k];
const one=t=>{if(EX[t])return EX[t];for(const[r,f]of RX)if(r.test(t))return t.replace(r,f);return null};
// Sentence by sentence, so one pattern can never swallow a paragraph.
const tr=t=>{const m=t.match(/^(\s*)([\s\S]*?)(\s*)$/),x=m[2].replace(/\s+/g,' ');if(!x||!/[a-z]/i.test(x))return t;return m[1]+(EX[x]??x.split(/(?<=[.?!…])\s+/).map(s=>one(s)??s).join(' '))+m[3]};
/*END*/
const skip=e=>e.closest('script,style,.meta,[lang=hi]:not(html)'),named=e=>e.querySelector('[lang=hi]')||e.parentElement?.querySelector(':scope>.hi');
const text=n=>{const e=n.parentElement;if(!e||skip(e))return;const t=n.data.trim();if(NM[t]){if(!named(e))n.data=n.data.replace(t,NM[t]);return}const v=tr(n.data);if(v!==n.data)n.data=v};
const attrs=e=>{for(const a of['placeholder','title','aria-label'])if(e.hasAttribute(a)){const v=tr(e.getAttribute(a));if(v!==e.getAttribute(a))e.setAttribute(a,v)}};
const walk=r=>{if(r.nodeType===3)return text(r);if(r.nodeType!==1)return;attrs(r);r.querySelectorAll('[placeholder],[title],[aria-label]').forEach(attrs);const w=document.createTreeWalker(r,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(text)};
document.documentElement.lang='hi';walk(document.body);
new MutationObserver(M=>M.forEach(m=>m.type==='childList'?m.addedNodes.forEach(walk):m.type==='attributes'?attrs(m.target):text(m.target))).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
getItems().then(L=>{for(const i of L)NM[i.e]=i.h;walk(document.body)}).catch(()=>{});
