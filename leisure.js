/* Team XD — Leisure content: English word game list and English fables with Thai readings/meanings */
window.LEI = (() => {
const cats = {
  work:['งานและโรงงาน','Work & factory','工作与工厂'],
  home:['ของใช้ในบ้าน','Home','家居'],
  food:['อาหาร','Food','食物'],
  animal:['สัตว์','Animals','动物'],
  body:['ร่างกายและสุขภาพ','Body & health','身体与健康'],
  verb:['คำกริยา','Verbs','动词'],
  adj:['คำคุณศัพท์ อารมณ์','Adjectives & feelings','形容词与情绪'],
  place:['การเดินทาง สถานที่','Travel & places','出行与地点'],
  nature:['ธรรมชาติ เวลา','Nature & time','自然与时间'],
  job:['อาชีพ','Jobs','职业'],
  color:['สีและตัวเลข','Colors & numbers','颜色与数字']
};
const raw = {
work:`machine:เครื่องจักร repair:ซ่อม engineer:วิศวกร technician:ช่างเทคนิค factory:โรงงาน product:สินค้า quality:คุณภาพ safety:ความปลอดภัย helmet:หมวกนิรภัย glove:ถุงมือ tool:เครื่องมือ screw:สกรู hammer:ค้อน wrench:ประแจ cable:สายเคเบิล power:พลังงานไฟฟ้า switch:สวิตช์ sensor:เซ็นเซอร์ motor:มอเตอร์ belt:สายพาน shift:กะทำงาน overtime:ทำงานล่วงเวลา salary:เงินเดือน manager:ผู้จัดการ leader:หัวหน้า team:ทีม meeting:การประชุม report:รายงาน schedule:ตารางเวลา deadline:กำหนดส่ง test:ทดสอบ error:ข้อผิดพลาด battery:แบตเตอรี่ printer:เครื่องพิมพ์ computer:คอมพิวเตอร์ network:เครือข่าย software:ซอฟต์แวร์ update:อัปเดต inspect:ตรวจสอบ measure:วัดขนาด`,
home:`house:บ้าน door:ประตู window:หน้าต่าง table:โต๊ะ chair:เก้าอี้ bed:เตียง kitchen:ห้องครัว bathroom:ห้องน้ำ mirror:กระจกเงา pillow:หมอน blanket:ผ้าห่ม clock:นาฬิกา phone:โทรศัพท์ key:กุญแจ money:เงิน wallet:กระเป๋าสตางค์ umbrella:ร่ม shirt:เสื้อเชิ้ต shoes:รองเท้า bag:กระเป๋า book:หนังสือ pencil:ดินสอ paper:กระดาษ bottle:ขวด cup:ถ้วย spoon:ช้อน plate:จาน towel:ผ้าเช็ดตัว soap:สบู่ light:ไฟ/แสงสว่าง`,
food:`rice:ข้าว noodle:เส้นก๋วยเตี๋ยว chicken:ไก่ pork:เนื้อหมู beef:เนื้อวัว fish:ปลา shrimp:กุ้ง egg:ไข่ vegetable:ผัก fruit:ผลไม้ banana:กล้วย mango:มะม่วง orange:ส้ม apple:แอปเปิ้ล coconut:มะพร้าว water:น้ำ coffee:กาแฟ tea:ชา milk:นม sugar:น้ำตาล salt:เกลือ pepper:พริกไทย bread:ขนมปัง soup:ซุป spicy:เผ็ด sweet:หวาน sour:เปรี้ยว salty:เค็ม breakfast:อาหารเช้า dinner:อาหารเย็น`,
animal:`dog:สุนัข cat:แมว bird:นก elephant:ช้าง tiger:เสือ lion:สิงโต monkey:ลิง snake:งู rabbit:กระต่าย turtle:เต่า horse:ม้า cow:วัว buffalo:ควาย duck:เป็ด frog:กบ mouse:หนู bear:หมี fox:สุนัขจิ้งจอก wolf:หมาป่า butterfly:ผีเสื้อ ant:มด bee:ผึ้ง spider:แมงมุม shark:ฉลาม whale:วาฬ crocodile:จระเข้ giraffe:ยีราฟ zebra:ม้าลาย penguin:เพนกวิน owl:นกฮูก`,
body:`head:ศีรษะ hair:ผม eye:ตา ear:หู nose:จมูก mouth:ปาก tooth:ฟัน hand:มือ finger:นิ้วมือ arm:แขน leg:ขา foot:เท้า heart:หัวใจ stomach:ท้อง back:หลัง doctor:หมอ hospital:โรงพยาบาล medicine:ยา fever:ไข้ headache:ปวดหัว`,
verb:`eat:กิน drink:ดื่ม sleep:นอนหลับ walk:เดิน run:วิ่ง swim:ว่ายน้ำ read:อ่าน write:เขียน speak:พูด listen:ฟัง watch:ดู learn:เรียนรู้ teach:สอน work:ทำงาน play:เล่น buy:ซื้อ sell:ขาย open:เปิด close:ปิด wait:รอ help:ช่วย think:คิด remember:จำได้ forget:ลืม understand:เข้าใจ believe:เชื่อ travel:เดินทาง cook:ทำอาหาร clean:ทำความสะอาด wash:ล้าง carry:ถือ/แบก build:สร้าง finish:ทำเสร็จ start:เริ่ม choose:เลือก arrive:มาถึง borrow:ยืม laugh:หัวเราะ cry:ร้องไห้ smile:ยิ้ม`,
adj:`happy:มีความสุข sad:เศร้า angry:โกรธ tired:เหนื่อย hungry:หิว thirsty:กระหายน้ำ sleepy:ง่วงนอน busy:ยุ่ง lazy:ขี้เกียจ brave:กล้าหาญ kind:ใจดี honest:ซื่อสัตย์ clever:ฉลาด beautiful:สวยงาม strong:แข็งแรง weak:อ่อนแอ fast:เร็ว slow:ช้า big:ใหญ่ small:เล็ก hot:ร้อน cold:หนาว/เย็น new:ใหม่ old:เก่า/แก่ expensive:แพง cheap:ถูก(ราคา) easy:ง่าย difficult:ยาก dirty:สกปรก quiet:เงียบ noisy:เสียงดัง early:เช้า/ก่อนเวลา late:สาย/ช้า important:สำคัญ`,
place:`car:รถยนต์ bus:รถเมล์ train:รถไฟ airplane:เครื่องบิน bicycle:จักรยาน motorcycle:มอเตอร์ไซค์ road:ถนน bridge:สะพาน station:สถานี airport:สนามบิน market:ตลาด school:โรงเรียน temple:วัด beach:ชายหาด mountain:ภูเขา river:แม่น้ำ island:เกาะ city:เมือง village:หมู่บ้าน ticket:ตั๋ว map:แผนที่ hotel:โรงแรม restaurant:ร้านอาหาร bank:ธนาคาร police:ตำรวจ`,
nature:`sun:ดวงอาทิตย์ moon:ดวงจันทร์ star:ดาว rain:ฝน wind:ลม cloud:เมฆ tree:ต้นไม้ flower:ดอกไม้ sky:ท้องฟ้า sea:ทะเล today:วันนี้ tomorrow:พรุ่งนี้ yesterday:เมื่อวาน morning:ตอนเช้า evening:ตอนเย็น night:กลางคืน week:สัปดาห์ month:เดือน year:ปี weekend:วันหยุดสุดสัปดาห์`,
job:`teacher:ครู nurse:พยาบาล farmer:ชาวนา driver:คนขับรถ chef:พ่อครัว soldier:ทหาร lawyer:ทนายความ dentist:หมอฟัน pilot:นักบิน singer:นักร้อง actor:นักแสดง artist:ศิลปิน writer:นักเขียน student:นักเรียน worker:คนงาน seller:คนขาย mechanic:ช่างยนต์ electrician:ช่างไฟฟ้า programmer:โปรแกรมเมอร์ accountant:นักบัญชี guard:ยาม cleaner:แม่บ้าน/พนักงานทำความสะอาด`,
color:`red:สีแดง blue:สีน้ำเงิน green:สีเขียว yellow:สีเหลือง black:สีดำ white:สีขาว pink:สีชมพู purple:สีม่วง brown:สีน้ำตาล gray:สีเทา one:หนึ่ง two:สอง three:สาม four:สี่ five:ห้า six:หก seven:เจ็ด eight:แปด nine:เก้า ten:สิบ twenty:ยี่สิบ hundred:ร้อย thousand:พัน million:ล้าน`
};
const words = [];
for (const c in raw) raw[c].trim().split(/\s+/).forEach(p => { const i = p.indexOf(':'); words.push({w:p.slice(0,i), th:p.slice(i+1), c}); });

/* glossary: word -> [Thai reading, Thai meaning] — used for every word in the stories */
const gloss = {
a:['อะ','หนึ่ง'], an:['แอน','หนึ่ง'], the:['เดอะ','ตัวนั้น/นั้น'], and:['แอนด์','และ'], but:['บัท','แต่'], so:['โซ','ดังนั้น/มาก'], or:['ออร์','หรือ'],
lion:['ไล-เอิน','สิงโต'], was:['วอซ','เป็น/อยู่(อดีต)'], sleeping:['สลีป-ปิ้ง','กำลังนอนหลับ'], under:['อัน-เดอร์','ใต้'], big:['บิ๊ก','ใหญ่'], tree:['ทรี','ต้นไม้'],
little:['ลิท-เทิล','ตัวเล็ก'], mouse:['เมาส์','หนู'], ran:['แรน','วิ่ง(อดีต)'], across:['อะ-ครอส','ข้าม'], his:['ฮิส','ของเขา'], nose:['โนส','จมูก'],
woke:['โวค','ตื่น(อดีต)'], up:['อัพ','ขึ้น'], caught:['คอท','จับ(อดีต)'], please:['พลีส','ได้โปรด'], let:['เล็ท','ปล่อย/ให้'], me:['มี','ฉัน'], go:['โก','ไป'],
said:['เซด','พูด(อดีต)'], one:['วัน','หนึ่ง'], day:['เดย์','วัน'], i:['ไอ','ฉัน'], will:['วิล','จะ'], help:['เฮลพ์','ช่วย'], you:['ยู','คุณ'],
laughed:['ลาฟท์','หัวเราะ(อดีต)'], him:['ฮิม','เขา'], later:['เล-เทอร์','ต่อมา'], in:['อิน','ใน'], "hunter's":['ฮัน-เทอร์ส','ของนายพราน'], net:['เน็ท','ตาข่าย'],
heard:['เฮิร์ด','ได้ยิน(อดีต)'], roar:['รอร์','คำราม'], he:['ฮี','เขา'], came:['เคม','มา(อดีต)'], bit:['บิท','กัด(อดีต)'], ropes:['โรปส์','เชือก'], free:['ฟรี','อิสระ'],
thank:['แธงค์','ขอบคุณ'], my:['มาย','ของฉัน'], friend:['เฟรนด์','เพื่อน'],
hare:['แฮร์','กระต่ายป่า'], at:['แอท','ที่/ใส่'], slow:['สโลว์','ช้า'], tortoise:['ทอร์-เทิส','เต่าบก'], us:['อัส','พวกเรา'], have:['แฮฟ','มี'], race:['เรซ','การแข่งขัน'],
very:['เว-รี่','มาก'], fast:['ฟาสท์','เร็ว'], soon:['ซูน','ไม่นาน'], far:['ฟาร์','ไกล'], ahead:['อะ-เฮด','ข้างหน้า'], lay:['เลย์','นอนลง(อดีต)'], down:['ดาวน์','ลง'],
fell:['เฟล','ตก/หลับไป(อดีต)'], asleep:['อะ-สลีพ','หลับ'], walked:['วอล์คท์','เดิน(อดีต)'], slowly:['สโลว์-ลี่','อย่างช้าๆ'], never:['เน-เวอร์','ไม่เคย'], stopped:['สต็อปท์','หยุด(อดีต)'],
when:['เวน','เมื่อ'], finish:['ฟิน-นิช','เส้นชัย/จบ'], line:['ไลน์','เส้น'], steady:['สเตด-ดี้','สม่ำเสมอ'], wins:['วินส์','ชนะ'],
summer:['ซัม-เมอร์','ฤดูร้อน'], ant:['แอนท์','มด'], worked:['เวิร์คท์','ทำงาน(อดีต)'], hard:['ฮาร์ด','หนัก/ขยัน'], every:['เอฟ-วรี่','ทุก'], carried:['แคร์-รีด','แบก(อดีต)'],
food:['ฟูด','อาหาร'], to:['ทู','ไปยัง'], home:['โฮม','บ้าน'], grasshopper:['กราส-ฮอป-เปอร์','ตั๊กแตน'], sang:['แซง','ร้องเพลง(อดีต)'], played:['เพลย์ด','เล่น(อดีต)'], all:['ออล','ทั้งหมด'],
why:['วาย','ทำไม'], do:['ดู','ทำ'], work:['เวิร์ค','ทำงาน'], asked:['อาสค์ท','ถาม(อดีต)'], am:['แอม','เป็น/อยู่'], saving:['เซฟ-วิ่ง','กำลังเก็บออม'], for:['ฟอร์','สำหรับ'],
winter:['วิน-เทอร์','ฤดูหนาว'], had:['แฮด','มี(อดีต)'], no:['โน','ไม่มี'], cold:['โคลด์','หนาว'], hungry:['ฮัง-กรี้','หิว'], warm:['วอร์ม','อบอุ่น'], plenty:['เพลน-ตี้','มากมาย'], eat:['อีท','กิน'],
boy:['บอย','เด็กชาย'], watched:['วอทช์ท','เฝ้าดู(อดีต)'], sheep:['ชีพ','แกะ'], near:['เนียร์','ใกล้'], village:['วิล-เลจ','หมู่บ้าน'], bored:['บอร์ด','เบื่อ'], shouted:['เชาท์-ทิด','ตะโกน(อดีต)'],
wolf:['วูล์ฟ','หมาป่า'], villagers:['วิล-เล-เจอร์ส','ชาวบ้าน'], there:['แดร์','ที่นั่น/มี'], did:['ดิด','ทำ(อดีต)'], it:['อิท','มัน'], again:['อะ-เกน','อีกครั้ง'], next:['เน็กซ์','ถัดไป'],
then:['เดน','จากนั้น'], real:['เรียล','จริง'], this:['ดิส','นี้'], time:['ไทม์','ครั้ง/เวลา'], nobody:['โน-บอด-ดี้','ไม่มีใคร'], believes:['บี-ลีฟส์','เชื่อ'], liar:['ไล-เออร์','คนโกหก'],
even:['อี-เวิน','แม้แต่'], tells:['เทลส์','บอก'], truth:['ทรูธ','ความจริง'],
crow:['โคร','อีกา'], thirsty:['เธิร์ส-ตี้','กระหายน้ำ'], found:['ฟาวด์','พบ(อดีต)'], pot:['พ็อท','หม้อ/โถ'], with:['วิธ','กับ/ด้วย'], water:['วอ-เทอร์','น้ำ'], of:['ออฟ','ของ'],
bottom:['บอท-ทอม','ก้น'], could:['คูด','สามารถ(อดีต)'], not:['น็อท','ไม่'], reach:['รีช','เอื้อมถึง'], idea:['ไอ-เดีย','ความคิด'], dropped:['ดร็อปท์','หย่อน(อดีต)'],
stones:['สโตนส์','ก้อนหิน'], into:['อิน-ทู','เข้าไปใน'], rose:['โรส','สูงขึ้น(อดีต)'], higher:['ไฮ-เออร์','สูงขึ้น'], drank:['แดรงค์','ดื่ม(อดีต)'], where:['แวร์','ที่ไหน'], "there's":['แดร์ส','มี'],
way:['เวย์','ทาง'], small:['สมอล','เล็ก']
};

const art = {
lion:`<svg viewBox="0 0 640 360" role="img" aria-label="สิงโตกับหนู"><defs><linearGradient id="ls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#ffeccc"/></linearGradient></defs>
<rect width="640" height="360" fill="url(#ls)"/><circle cx="520" cy="80" r="44" fill="#fff4d6"/><path d="M0 270 Q160 230 320 262 T640 250 V360 H0Z" fill="#e8b866"/><path d="M0 300 Q200 280 400 300 T640 292 V360 H0Z" fill="#d79f4c"/>
<rect x="88" y="120" width="26" height="160" rx="10" fill="#8a5a2b"/><circle cx="100" cy="110" r="70" fill="#5f8f3e"/><circle cx="50" cy="140" r="44" fill="#6fa148"/><circle cx="150" cy="135" r="48" fill="#6fa148"/>
<g transform="translate(300 214)"><ellipse cx="60" cy="40" rx="120" ry="44" fill="#e0a548"/><ellipse cx="60" cy="60" rx="110" ry="18" fill="#c98d34" opacity=".5"/>
<circle cx="-40" cy="10" r="62" fill="#a8641f"/><circle cx="-40" cy="14" r="44" fill="#eab35a"/><path d="M-58 8 q8 6 16 0 M-30 8 q8 6 16 0" stroke="#5a3410" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="-40" cy="30" rx="12" ry="8" fill="#5a3410"/><path d="M170 36 q40 -10 46 -40" stroke="#c98d34" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="216" cy="-8" r="12" fill="#a8641f"/>
<text x="-6" y="-46" font-size="26" fill="#5a3410" font-family="sans-serif">z z</text></g>
<g transform="translate(232 232)"><ellipse cx="0" cy="0" rx="22" ry="14" fill="#8d8d99"/><circle cx="-18" cy="-6" r="9" fill="#8d8d99"/><circle cx="-20" cy="-16" r="7" fill="#b9b9c6"/><circle cx="-24" cy="-6" r="2.5" fill="#222"/><path d="M20 2 q22 4 26 -10" stroke="#8d8d99" stroke-width="3" fill="none"/></g></svg>`,
hare:`<svg viewBox="0 0 640 360" role="img" aria-label="กระต่ายกับเต่า"><rect width="640" height="360" fill="#cfe8ff"/><circle cx="90" cy="70" r="36" fill="#fff6c9"/>
<path d="M0 220 Q200 180 400 210 T640 196 V360 H0Z" fill="#9ad16b"/><path d="M0 300 C200 250 420 330 640 270 V360 H0Z" fill="#c9a46a"/><path d="M0 312 C200 262 420 342 640 282" stroke="#e8d3a8" stroke-width="6" fill="none" stroke-dasharray="18 14"/>
<rect x="560" y="170" width="6" height="110" fill="#5a4630"/><path d="M566 172 h56 v34 h-56z" fill="#fff"/><path d="M566 172 h14 v8.5h-14zM594 172h14v8.5h-14zM580 180.5h14v8.5h-14zM608 180.5h14v8.5h-14zM566 189h14v8.5h-14zM594 189h14v8.5h-14zM580 197.5h14v8.5h-14zM608 197.5h14v8.5h-14z" fill="#1f2937"/>
<rect x="170" y="110" width="20" height="120" rx="8" fill="#7b5230"/><circle cx="180" cy="100" r="58" fill="#4f8f3a"/><circle cx="140" cy="126" r="36" fill="#5fa046"/>
<g transform="translate(206 230)"><ellipse cx="0" cy="0" rx="46" ry="22" fill="#d9d3cc"/><circle cx="-40" cy="-8" r="18" fill="#e7e2dc"/><ellipse cx="-50" cy="-34" rx="7" ry="22" fill="#e7e2dc" transform="rotate(-30 -50 -34)"/><ellipse cx="-36" cy="-34" rx="7" ry="22" fill="#e7e2dc" transform="rotate(-10 -36 -34)"/>
<path d="M-48 -8 q5 4 10 0" stroke="#444" stroke-width="3" fill="none"/><circle cx="44" cy="-4" r="9" fill="#fff"/><text x="-20" y="-40" font-size="22" fill="#33507a" font-family="sans-serif">z z</text></g>
<g transform="translate(468 258)"><ellipse cx="0" cy="0" rx="44" ry="28" fill="#5d8a3c"/><path d="M-30 -8 h60 M-20 -22 v28 M0 -27 v32 M20 -22 v28" stroke="#3f6a26" stroke-width="4"/><circle cx="52" cy="2" r="14" fill="#9cc46a"/><circle cx="57" cy="-2" r="2.6" fill="#222"/>
<rect x="-30" y="18" width="14" height="14" rx="5" fill="#9cc46a"/><rect x="18" y="18" width="14" height="14" rx="5" fill="#9cc46a"/></g></svg>`,
ant:`<svg viewBox="0 0 640 360" role="img" aria-label="มดกับตั๊กแตน"><rect width="320" height="360" fill="#ffe6a8"/><rect x="320" width="320" height="360" fill="#d6e6f5"/><circle cx="70" cy="64" r="34" fill="#fff3b0"/>
<path d="M0 270 Q160 240 320 262 V360 H0Z" fill="#8cc152"/><path d="M320 262 Q480 240 640 268 V360 H320Z" fill="#f4f8fc"/><g fill="#fff">${[[380,40],[440,90],[520,50],[590,110],[470,150],[360,130],[560,180],[610,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
<g transform="translate(150 230)"><ellipse cx="-30" cy="0" rx="12" ry="10" fill="#4a2c17"/><ellipse cx="-8" cy="0" rx="10" ry="8" fill="#4a2c17"/><ellipse cx="16" cy="-2" rx="16" ry="12" fill="#4a2c17"/>
<path d="M-12 6 l-8 18 M-6 6 l0 18 M0 6 l8 18" stroke="#4a2c17" stroke-width="3"/><circle cx="-28" cy="-40" r="16" fill="#e9c46a"/><circle cx="-34" cy="-46" r="7" fill="#f4a261"/><path d="M-30 -10 l0 -14" stroke="#4a2c17" stroke-width="3"/></g>
<g transform="translate(470 250)"><ellipse cx="0" cy="0" rx="40" ry="12" fill="#a3b86c" transform="rotate(-10)"/><circle cx="-38" cy="2" r="11" fill="#a3b86c"/><path d="M-10 6 l20 -30 l16 34" stroke="#7c8f48" stroke-width="5" fill="none"/>
<path d="M-44 -6 q-10 -20 -2 -30" stroke="#7c8f48" stroke-width="3" fill="none"/><circle cx="-42" cy="0" r="2.6" fill="#222"/><path d="M-50 10 q6 4 10 0" stroke="#222" stroke-width="2" fill="none"/></g>
<path d="M330 30 v300" stroke="#fff" stroke-width="4" stroke-dasharray="10 12" opacity=".7"/></svg>`,
wolf:`<svg viewBox="0 0 640 360" role="img" aria-label="เด็กเลี้ยงแกะกับหมาป่า"><rect width="640" height="360" fill="#ffd8c2"/><circle cx="540" cy="70" r="38" fill="#ffefc9"/>
<path d="M0 230 Q140 170 300 214 T640 200 V360 H0Z" fill="#8fbf5a"/><path d="M0 290 Q220 250 420 284 T640 276 V360 H0Z" fill="#6fa344"/>
<g fill="#b9775a"><rect x="540" y="150" width="60" height="44"/><path d="M532 152 l38 -30 l38 30z" fill="#8a4f39"/></g>
<g>${[[340,250],[400,262],[300,270],[450,244]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle cx="0" cy="0" r="16" fill="#fff"/><circle cx="14" cy="-4" r="13" fill="#fff"/><circle cx="-12" cy="-6" r="12" fill="#fff"/><circle cx="24" cy="-2" r="8" fill="#333"/><rect x="-8" y="10" width="4" height="12" fill="#333"/><rect x="8" y="10" width="4" height="12" fill="#333"/></g>`).join('')}</g>
<g transform="translate(190 210)"><rect x="-14" y="0" width="28" height="44" rx="10" fill="#2e86de"/><circle cx="0" cy="-16" r="16" fill="#f1c27d"/><path d="M-16 -22 q16 -16 32 0" fill="#3d2914"/>
<ellipse cx="0" cy="-10" rx="6" ry="5" fill="#7a3b2e"/><rect x="-12" y="44" width="8" height="22" fill="#333"/><rect x="4" y="44" width="8" height="22" fill="#333"/><path d="M14 6 l24 -18" stroke="#f1c27d" stroke-width="7" stroke-linecap="round"/><path d="M-14 6 l-22 -18" stroke="#f1c27d" stroke-width="7" stroke-linecap="round"/></g>
<g transform="translate(60 262)"><ellipse cx="0" cy="0" rx="38" ry="18" fill="#6b7280"/><path d="M30 -6 l26 -8 l-6 16z" fill="#6b7280"/><path d="M40 -16 l4 -16 l8 14z" fill="#4b5563"/><circle cx="48" cy="-8" r="2.6" fill="#fff"/>
<path d="M-36 -4 q-24 -10 -30 -26" stroke="#6b7280" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="-26" y="12" width="7" height="18" fill="#4b5563"/><rect x="18" y="12" width="7" height="18" fill="#4b5563"/></g></svg>`,
crow:`<svg viewBox="0 0 640 360" role="img" aria-label="อีกากับโถน้ำ"><rect width="640" height="360" fill="#fde2b8"/><circle cx="520" cy="70" r="40" fill="#fff1d0"/><path d="M0 280 Q320 250 640 280 V360 H0Z" fill="#d9b382"/>
<g transform="translate(320 170)"><path d="M-60 0 Q-70 110 0 120 Q70 110 60 0 Q48 -20 30 -24 H-30 Q-48 -20 -60 0Z" fill="#c4683d"/><rect x="-34" y="-34" width="68" height="14" rx="6" fill="#a8532c"/>
<path d="M-56 30 Q0 50 56 30 Q60 70 50 96 Q0 120 -50 96 Q-60 70 -56 30Z" fill="#5aa9e6" opacity=".85"/><g fill="#8b8b8b">${[[-30,92],[-8,98],[16,94],[34,86],[-18,80],[8,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g></g>
<g transform="translate(450 150)"><ellipse cx="0" cy="0" rx="40" ry="26" fill="#1f2937"/><circle cx="-36" cy="-18" r="18" fill="#1f2937"/><path d="M-52 -18 l-26 6 l26 6z" fill="#f59e0b"/><circle cx="-40" cy="-22" r="3" fill="#fff"/>
<path d="M30 -4 l40 -18 l-14 26z" fill="#111827"/><path d="M-8 22 v26 M8 22 v26" stroke="#f59e0b" stroke-width="4"/><circle cx="-80" cy="-8" r="8" fill="#8b8b8b"/></g>
<g fill="#8b8b8b"><circle cx="520" cy="290" r="10"/><circle cx="546" cy="296" r="8"/><circle cx="500" cy="300" r="7"/></g></svg>`
};

const stories = [
{id:'lion', en:'The Lion and the Mouse', th:'ราชสีห์กับหนู', art:'lion',
 text:`A lion was sleeping under a big tree. A little mouse ran across his nose. The lion woke up and caught the mouse. "Please let me go," said the mouse. "One day I will help you." The lion laughed and let him go. Later, the lion was caught in a hunter's net. The mouse heard him roar. He came and bit the ropes. The lion was free. "Thank you, my little friend," said the lion.`,
 moral:'อย่าดูถูกคนตัวเล็ก ความดีที่ทำไว้ย่อมได้รับการตอบแทน'},
{id:'hare', en:'The Tortoise and the Hare', th:'กระต่ายกับเต่า', art:'hare',
 text:`A hare laughed at a slow tortoise. "Let us have a race," said the tortoise. The hare ran very fast. Soon he was far ahead, so he lay down and fell asleep. The tortoise walked slowly and never stopped. When the hare woke up, the tortoise was at the finish line. Slow and steady wins the race.`,
 moral:'ช้า ๆ ได้พร้าเล่มงาม ความตั้งใจสม่ำเสมอชนะความประมาท'},
{id:'ant', en:'The Ant and the Grasshopper', th:'มดกับตั๊กแตน', art:'ant',
 text:`In summer, an ant worked hard every day. He carried food to his home. A grasshopper sang and played all day. "Why do you work so hard?" he asked. "I am saving food for winter," said the ant. When winter came, the grasshopper had no food. He was cold and hungry. The ant was warm and had plenty to eat.`,
 moral:'ขยันวันนี้ สบายวันหน้า ควรเตรียมพร้อมไว้ล่วงหน้าเสมอ'},
{id:'wolf', en:'The Boy Who Cried Wolf', th:'เด็กเลี้ยงแกะ', art:'wolf',
 text:`A boy watched sheep near a village. He was bored, so he shouted, "Wolf! Wolf!" The villagers ran to help him, but there was no wolf. The boy laughed. He did it again the next day. Then a real wolf came. The boy shouted, "Wolf! Wolf!" This time nobody came. Nobody believes a liar, even when he tells the truth.`,
 moral:'คนโกหกจนเคยตัว แม้พูดความจริงก็ไม่มีใครเชื่อ'},
{id:'crow', en:'The Crow and the Pot', th:'อีกากับโถน้ำ', art:'crow',
 text:`A thirsty crow found a pot with a little water at the bottom. He could not reach the water. Then he had an idea. He dropped small stones into the pot, one by one. The water rose higher and higher. At last the crow drank the water. Where there's a will, there's a way.`,
 moral:'ความพยายามอยู่ที่ไหน ความสำเร็จอยู่ที่นั่น ใช้ปัญญาแก้ปัญหา'}
];
Object.assign(gloss, {by:['บาย','โดย/ทีละ'], last:['ลาสท์','สุดท้าย'], 'will':['วิล','จะ/ความตั้งใจ']});
return {cats, words, gloss, stories, art};
})();
