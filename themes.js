(() => {
'use strict';
// Vietnamese non-leap month starts by UTC day number, generated with lunar-date-vn 1.0.6.
const lunarMonths={"20028":10,"20058":11,"20088":12,"20117":1,"20147":2,"20176":3,"20206":4,"20235":5,"20264":6,"20323":7,"20353":8,"20382":9,"20412":10,"20442":11,"20472":12,"20501":1,"20531":2,"20560":3,"20590":4,"20619":5,"20648":6,"20678":7,"20707":8,"20736":9,"20766":10,"20796":11,"20826":12,"20855":1,"20885":2,"20915":3,"20944":4,"20974":5,"21003":6,"21032":7,"21062":8,"21091":9,"21120":10,"21150":11,"21180":12,"21209":1,"21239":2,"21269":3,"21299":4,"21328":5,"21387":6,"21416":7,"21446":8,"21475":9,"21504":10,"21534":11,"21564":12,"21593":1,"21623":2,"21653":3,"21682":4,"21712":5,"21741":6,"21771":7,"21800":8,"21830":9,"21859":10,"21888":11,"21918":12,"21947":1,"21977":2,"22007":3,"22036":4,"22066":5,"22096":6,"22125":7,"22155":8,"22184":9,"22214":10,"22243":11,"22273":12,"22302":1,"22331":2,"22361":3,"22420":4,"22450":5,"22479":6,"22509":7,"22539":8,"22568":9,"22598":10,"22627":11,"22657":12,"22686":1,"22715":2,"22745":3,"22774":4,"22804":5,"22833":6,"22863":7,"22893":8,"22922":9,"22952":10,"22982":11,"23011":12,"23041":1,"23070":2,"23100":3,"23129":4,"23158":5,"23188":6,"23217":7,"23247":8,"23276":9,"23306":10,"23336":11,"23395":12,"23425":1,"23454":2,"23484":3,"23513":4,"23542":5,"23572":6,"23601":7,"23630":8,"23660":9,"23690":10,"23720":11,"23749":12,"23779":1,"23809":2,"23838":3,"23868":4,"23897":5,"23926":6,"23956":7,"23985":8,"24014":9,"24044":10,"24074":11,"24103":12,"24133":1,"24163":2,"24193":3,"24222":4,"24252":5,"24281":6,"24340":7,"24369":8,"24398":9,"24428":10,"24457":11,"24487":12,"24517":1,"24547":2,"24576":3,"24606":4,"24636":5,"24665":6,"24694":7,"24724":8,"24753":9,"24782":10,"24812":11,"24841":12,"24871":1,"24901":2,"24930":3,"24960":4,"24990":5,"25019":6,"25049":7,"25078":8,"25108":9,"25137":10,"25166":11,"25196":12,"25225":1,"25255":2,"25285":3,"25314":4,"25344":5,"25403":6,"25433":7,"25462":8,"25492":9,"25521":10,"25550":11,"25580":12,"25609":1,"25639":2,"25668":3,"25698":4,"25728":5,"25757":6,"25787":7,"25816":8,"25846":9,"25876":10,"25905":11,"25935":12,"25964":1,"25993":2,"26023":3,"26052":4,"26082":5,"26111":6,"26141":7,"26170":8,"26200":9,"26230":10,"26260":11,"26289":12,"26319":1,"26348":2,"26407":3,"26436":4,"26466":5,"26495":6,"26525":7,"26554":8,"26584":9,"26614":10,"26643":11,"26673":12,"26703":1,"26732":2,"26762":3,"26791":4,"26820":5,"26850":6,"26879":7,"26908":8,"26938":9,"26968":10,"26997":11,"27027":12,"27057":1,"27087":2,"27116":3,"27146":4,"27175":5,"27204":6,"27234":7,"27292":8,"27322":9,"27351":10,"27381":11,"27411":12,"27441":1,"27471":2,"27500":3,"27530":4,"27559":5,"27588":6,"27618":7,"27647":8,"27676":9,"27706":10,"27735":11,"27765":12,"27795":1,"27825":2,"27854":3,"27884":4,"27913":5,"27943":6,"27972":7,"28002":8,"28031":9,"28060":10,"28090":11,"28119":12,"28149":1,"28179":2,"28208":3,"28238":4,"28268":5,"28327":6,"28356":7,"28386":8,"28415":9,"28444":10,"28474":11,"28503":12,"28533":1,"28562":2,"28592":3,"28622":4,"28651":5,"28681":6,"28711":7,"28740":8,"28770":9,"28799":10,"28828":11,"28858":12,"28887":1,"28917":2,"28946":3,"28976":4,"29005":5,"29035":6,"29065":7,"29094":8,"29124":9,"29153":10,"29183":11,"29213":12,"29242":1,"29271":2,"29301":3,"29360":4,"29389":5,"29419":6,"29448":7,"29478":8,"29508":9,"29537":10,"29567":11,"29597":12,"29626":1,"29655":2,"29685":3,"29714":4,"29744":5,"29773":6,"29802":7,"29832":8,"29862":9,"29891":10,"29921":11,"29951":12,"29981":1,"30010":2,"30040":3,"30069":4,"30098":5,"30128":6,"30157":7,"30186":8,"30245":9,"30275":10,"30305":11,"30335":12,"30364":1,"30394":2,"30424":3,"30453":4,"30482":5,"30512":6,"30541":7,"30570":8,"30600":9,"30629":10,"30659":11,"30689":12,"30719":1,"30748":2,"30778":3,"30807":4,"30837":5,"30866":6,"30896":7,"30925":8,"30954":9,"30984":10,"31013":11,"31043":12,"31073":1,"31102":2,"31132":3,"31162":4,"31191":5,"31221":6,"31280":7,"31309":8,"31338":9,"31368":10,"31397":11,"31427":12,"31456":1,"31486":2,"31516":3,"31545":4,"31575":5,"31605":6,"31634":7,"31664":8,"31693":9,"31722":10,"31752":11,"31781":12,"31811":1,"31840":2,"31870":3,"31899":4,"31929":5,"31959":6,"31988":7,"32018":8,"32047":9,"32077":10,"32106":11,"32136":12,"32165":1,"32195":2,"32224":3,"32254":4,"32313":5,"32342":6,"32372":7,"32402":8,"32431":9,"32461":10,"32490":11,"32520":12,"32549":1,"32579":2,"32608":3,"32638":4,"32667":5,"32697":6,"32726":7,"32756":8,"32785":9,"32815":10,"32845":11,"32874":12,"32904":1,"32933":2,"32963":3,"32992":4,"33022":5,"33051":6,"33080":7,"33110":8,"33139":9,"33169":10,"33199":11,"33229":12,"33258":1,"33288":2,"33318":3,"33376":4,"33406":5,"33435":6,"33464":7,"33494":8,"33523":9,"33553":10,"33583":11,"33613":12,"33642":1,"33672":2,"33702":3,"33731":4,"33760":5,"33790":6,"33819":7,"33848":8,"33878":9,"33907":10,"33937":11,"33966":12,"33996":1,"34026":2,"34056":3,"34085":4,"34115":5,"34144":6,"34174":7,"34232":8,"34262":9,"34291":10,"34321":11,"34350":12,"34380":1,"34410":2,"34440":3,"34469":4,"34499":5,"34528":6,"34558":7,"34587":8,"34616":9,"34646":10,"34675":11,"34705":12,"34734":1,"34764":2,"34794":3,"34823":4,"34853":5,"34883":6,"34912":7,"34941":8,"34971":9,"35000":10,"35030":11,"35059":12,"35089":1,"35118":2,"35148":3,"35177":4,"35207":5,"35266":6,"35296":7,"35325":8,"35355":9,"35384":10,"35414":11,"35443":12,"35473":1,"35502":2,"35532":3,"35561":4,"35591":5,"35620":6,"35650":7,"35680":8,"35709":9,"35739":10,"35768":11,"35798":12,"35827":1,"35857":2,"35886":3,"35916":4,"35945":5,"35974":6,"36004":7,"36034":8,"36063":9,"36093":10,"36123":11,"36152":12,"36182":1,"36211":2,"36241":3,"36270":4,"36329":5,"36358":6,"36388":7,"36417":8,"36447":9,"36477":10,"36507":11,"36536":12,"36566":1,"36595":2,"36625":3,"36654":4,"36684":5,"36713":6,"36742":7,"36772":8,"36801":9,"36831":10,"36860":11,"36890":12,"36920":1,"36950":2,"36979":3,"37009":4,"37038":5,"37068":6,"37097":7,"37126":8,"37185":9,"37215":10,"37244":11,"37274":12,"37304":1,"37334":2,"37363":3,"37393":4,"37422":5,"37452":6,"37481":7,"37510":8,"37540":9,"37569":10,"37598":11,"37628":12,"37658":1,"37688":2,"37717":3,"37747":4,"37777":5,"37806":6,"37836":7,"37865":8,"37894":9,"37924":10,"37953":11,"37982":12,"38012":1,"38042":2,"38071":3,"38101":4,"38131":5,"38160":6,"38219":7,"38249":8,"38278":9,"38308":10,"38337":11,"38367":12,"38396":1,"38426":2,"38455":3,"38485":4,"38514":5,"38544":6,"38574":7,"38603":8,"38633":9,"38662":10,"38692":11,"38721":12,"38751":1,"38780":2,"38810":3,"38839":4,"38869":5,"38898":6,"38928":7,"38957":8,"38987":9,"39017":10,"39046":11,"39076":12,"39105":1,"39135":2,"39164":3,"39194":4,"39252":5,"39282":6,"39311":7,"39341":8,"39371":9,"39400":10,"39430":11,"39460":12,"39489":1,"39519":2,"39548":3,"39578":4,"39607":5,"39636":6,"39666":7,"39695":8,"39725":9,"39754":10,"39784":11,"39814":12,"39844":1,"39873":2,"39903":3,"39932":4,"39962":5,"39991":6,"40020":7,"40050":8,"40079":9,"40109":10,"40138":11,"40168":12,"40198":1,"40228":2,"40257":3,"40316":4,"40346":5,"40375":6,"40404":7,"40433":8,"40463":9,"40492":10,"40522":11,"40552":12,"40582":1,"40611":2,"40641":3,"40671":4,"40700":5,"40730":6,"40759":7,"40788":8,"40818":9,"40847":10,"40876":11,"40906":12,"40936":1,"40965":2,"40995":3,"41025":4,"41054":5,"41084":6,"41113":7,"41172":8,"41202":9,"41231":10,"41260":11,"41290":12,"41320":1,"41349":2,"41379":3,"41409":4,"41438":5,"41468":6,"41497":7,"41527":8,"41556":9,"41586":10,"41615":11,"41645":12,"41674":1,"41704":2,"41733":3,"41763":4,"41792":5,"41822":6,"41852":7,"41881":8,"41911":9,"41940":10,"41970":11,"41999":12,"42029":1,"42058":2,"42087":3,"42117":4,"42146":5,"42206":6,"42235":7,"42265":8,"42294":9,"42324":10,"42354":11,"42383":12,"42413":1,"42442":2,"42471":3,"42501":4,"42530":5,"42560":6,"42589":7,"42619":8,"42649":9,"42678":10,"42708":11,"42738":12,"42767":1,"42797":2,"42826":3,"42856":4,"42885":5,"42914":6,"42944":7,"42973":8,"43003":9,"43032":10,"43062":11,"43092":12,"43122":1,"43151":2,"43181":3,"43210":4,"43269":5,"43298":6,"43327":7,"43357":8,"43386":9,"43416":10,"43446":11,"43476":12,"43505":1,"43535":2,"43565":3,"43594":4,"43624":5,"43653":6,"43682":7,"43711":8,"43741":9,"43770":10,"43800":11,"43830":12,"43859":1,"43889":2,"43919":3,"43949":4,"43978":5,"44008":6,"44037":7,"44066":8,"44125":9,"44154":10,"44184":11,"44213":12,"44243":1,"44273":2,"44303":3,"44332":4,"44362":5,"44391":6,"44421":7,"44450":8,"44480":9,"44509":10,"44538":11,"44568":12,"44597":1,"44627":2,"44657":3,"44686":4,"44716":5,"44746":6,"44775":7,"44805":8,"44834":9,"44864":10,"44893":11,"44922":12,"44952":1,"44981":2,"45011":3,"45040":4,"45070":5,"45100":6,"45159":7,"45189":8,"45218":9,"45248":10,"45277":11,"45307":12,"45336":1,"45365":2,"45395":3,"45424":4,"45454":5,"45483":6,"45513":7,"45543":8,"45572":9,"45602":10,"45632":11,"45661":12,"45691":1,"45720":2,"45749":3,"45779":4,"45808":5,"45838":6,"45867":7,"45897":8,"45926":9,"45956":10,"45986":11,"46016":12,"46045":1,"46075":2,"46104":3,"46134":4,"46192":5,"46222":6,"46251":7,"46280":8,"46310":9,"46340":10,"46370":11,"46399":12,"46429":1,"46459":2,"46488":3,"46518":4,"46547":5,"46576":6,"46605":7,"46635":8,"46664":9,"46694":10,"46724":11,"46753":12,"46783":1,"46813":2,"46843":3,"46872":4,"46902":5,"46931":6,"46960":7,"46989":8,"47019":9,"47048":10,"47078":11,"47107":12,"47137":1,"47167":2,"47226":3,"47256":4,"47285":5,"47315":6,"47344":7,"47373":8,"47403":9,"47432":10,"47462":11,"47491":12,"47521":1,"47551":2,"47580":3,"47610":4,"47640":5,"47669":6,"47699":7,"47728":8,"47758":9,"47787":10,"47816":11,"47846":12};

// Month/day in Vietnam. A denotes a lunar date.
const occasions=[
[101,'Tết Dương lịch',6],[109,'Ngày Học sinh, Sinh viên',11],
[203,'Ngày thành lập Đảng',9],[214,'Lễ Tình nhân','heart'],[227,'Ngày Thầy thuốc Việt Nam','health'],
[308,'Quốc tế Phụ nữ',12],[320,'Quốc tế Hạnh phúc','heart'],[322,'Ngày Nước thế giới',1],[326,'Ngày thành lập Đoàn',7],[327,'Ngày Thể thao Việt Nam','kite'],
[401,'Cá tháng Tư','fish'],['qingming','Tiết Thanh minh','willow'],[407,'Ngày Sức khỏe Thế giới','health'],[421,'Ngày Sách Việt Nam',11],[422,'Ngày Trái Đất',0],[430,'Ngày Thống nhất',7],
[501,'Quốc tế Lao động',8],[507,'Chiến thắng Điện Biên Phủ',9],[515,'Ngày thành lập Đội','kite'],[519,'Ngày sinh Chủ tịch Hồ Chí Minh','lotus'],
[601,'Quốc tế Thiếu nhi','kite'],[605,'Ngày Môi trường Thế giới',0],[608,'Ngày Đại dương Thế giới',1],[621,'Báo chí cách mạng Việt Nam',11],[628,'Ngày Gia đình Việt Nam','heart'],
[711,'Ngày Dân số Thế giới','heart'],[727,'Tri ân thương binh, liệt sĩ','candle'],[728,'Ngày Công đoàn Việt Nam',8],
[819,'Cách mạng Tháng Tám',7],[902,'Quốc khánh',9],[905,'Ngày hội đến trường',11],
[1001,'Quốc tế Người cao tuổi','lotus'],[1010,'Giải phóng Thủ đô','temple'],[1013,'Ngày Doanh nhân Việt Nam',0],[1020,'Phụ nữ Việt Nam',10],[1031,'Halloween','pumpkin'],
[1109,'Ngày Pháp luật Việt Nam',11],[1118,'Ngày hội Đại đoàn kết',9],[1119,'Quốc tế Nam giới',1],[1120,'Ngày Nhà giáo Việt Nam',11],[1123,'Ngày Di sản văn hóa','temple'],[1123,'Ngày Chữ thập đỏ Việt Nam','health'],[1124,'Ngày Văn hóa Việt Nam','temple'],
[1201,'Thế giới phòng chống AIDS','health'],[1219,'Toàn quốc kháng chiến','candle'],[1222,'Ngày Quân đội Nhân dân',9],[1224,'Đêm Giáng sinh',5],[1225,'Giáng sinh',5],[1231,'Đón năm mới',6],
['mother','Ngày của Mẹ','heart'],['father','Ngày của Cha','heart'],
['A101','Tết Nguyên Đán',4],['A106','Khai hội Chùa Hương','temple'],['A110','Ngày vía Thần Tài',4],['A113','Hội Lim','temple'],['A115','Tết Nguyên Tiêu','moon'],
['A303','Tết Hàn thực','rice'],['A310','Giỗ Tổ Hùng Vương','temple'],['A408','Hội Gióng','temple'],['A415','Lễ Phật Đản','lotus'],['A505','Tết Đoan Ngọ','fruit'],
['A707','Lễ Thất Tịch','heart'],['A715','Lễ Vu Lan','candle'],['A815','Tết Trung thu','moon'],['A909','Tết Trùng Cửu',2],['A1010','Tết Trùng Thập','rice'],['A1015','Tết Hạ Nguyên','rice'],['A1223','Ông Công ông Táo','fish'],['eve','Giao thừa âm lịch',4]
];
function calendarScenes(time){
  const day=Math.floor((time.getTime()+25200000)/86400000);
  const vn=new Date(day*86400000),m=vn.getUTCMonth()+1,d=vn.getUTCDate();
  const keys=[m*100+d];
  // Two-day decoration window around the solar term, independent of lunar 3/3.
  if(m===4&&(d===4||d===5))keys.push('qingming');
  if(!vn.getUTCDay()&&m===5&&d>=8&&d<=14)keys.push('mother');
  if(!vn.getUTCDay()&&m===6&&d>=15&&d<=21)keys.push('father');
  for(let i=0;i<30;i++)if(lunarMonths[day-i]){
    keys.push('A'+(100*lunarMonths[day-i]+i+1));break;
  }
  if(lunarMonths[day+1]===1)keys.push('eve');
  const matches=occasions.filter(([key])=>keys.includes(key));
  const tet=Array.from({length:14},(_,i)=>lunarMonths[day-6+i]).includes(1);
  if(tet&&!matches.some(r=>r[2]===4))matches.push(occasions.find(r=>r[0]==='A101'));
  if(m===12&&d>=15&&d<=25&&!matches.some(r=>r[2]===5))matches.push([1225,'Giáng sinh',5]);
  const season=Math.floor((m+10)%12/3);
  return matches.length?matches:[[0,themes[season][0],season]];
}

function drawScenery(index){
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const motion=(name,body,delay=0)=>`<g class="scene-${name}" style="animation-delay:-${delay}s">${body}</g>`;
  const star='<path class="scene-star" fill="#ffdc72" d="M0-15 4-5 15-5 6 2 9 13 0 7-9 13-6 2-15-5-4-5Z"/>';
  const tree=(x,y,s)=>group(x,y,s,`<rect x="-6" y="-35" width="12" height="35" rx="3" fill="#88513e"/>
    ${repeat(3,i=>group(0,-19-i*33,1-i*.17,`<path fill="${['#096459','#108678','#19a38a'][i]}" d="M0-76 Q-16-34-51-5 Q-54 5-36 4 Q0 14 40 4 Q55 3 49-6 Q20-35 0-76"/>
    <path fill="#dffbff" d="M0-76 Q-8-53-26-32 Q-16-29-9-36 Q0-24 9-36 Q16-28 26-32 Q10-52 0-76"/>
    ${index===5?`<path d="M-36-18 Q-2 9 35-17" fill="none" stroke="#ffd171" stroke-width="2"/>
    ${repeat(5,j=>motion("light",dot(j*15-30,-5-(j-2)**2*2,4,['#ff6164','#fff5ab','#ffa23d'][(j+i)%3]),(i+j)*.37))}`:''}`))}
    ${index===5?group(0,-139,1,star):''}`);
  const snowman=`<path d="M-22-32L-59-62m9 7-1-15" stroke="#ad7353" stroke-width="5" stroke-linecap="round"/><path class="scene-wave" d="M22-32l39-36m-9 8 14 1" stroke="#ad7353" stroke-width="5" stroke-linecap="round"/>
    ${dot(0,-30,34,'#c0e7fa')}${dot(-4,-34,30,'#fff')}${dot(-2,-75,26,'#d2eeff')}${dot(-5,-78,23,'white')}
    <path d="M-25-56Q-3-44 22-56M11-52Q13-33 31-28" stroke="#ed414a" stroke-width="11" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-9 0 -90)"><rect x="-25" y="-119" width="46" height="30" rx="12" fill="#e53543"/><rect x="-31" y="-99" width="58" height="11" rx="5" fill="#ffefe3"/>${dot(-1,-121,8,'white')}</g>
    <g class="scene-blink">${[-14,4].map(x=>dot(x,-79,3,'#173453')).join('')}</g>${dot(-19,-70,4,'#ffb1a4')}${dot(11,-70,4,'#ffb1a4')}
    <path fill="#ff8523" d="M-4-77 -25-71 -4-69Z"/><path d="M-12-65q7 6 14 0" fill="none" stroke="#264762" stroke-width="2"/>
    ${dot(-4,-33,3,'#25415c')}${dot(-4,-19,3,'#25415c')}`;
  const flower=(color)=>repeat(5,i=>`<ellipse transform="rotate(${72*i})" cy="-10" rx="8" ry="11" fill="${color}"/>`)+dot(0,0,5,'#ffbb32');
  const lantern=`<path d="M0-95V55" stroke="#ffcb55" stroke-width="3"/><rect x="-11" y="-34" width="22" height="68" fill="#ffc456"/><ellipse rx="31" ry="28" fill="#e52f3e"/><ellipse rx="16" ry="28" fill="#ff604a" stroke="#ffd071" stroke-width="2"/>${group(0,0,.55,star)}`;
  const burst=(x,y,c)=>group(x,y,1,motion("burst",repeat(14,i=>`<path transform="rotate(${i*360/14})" d="M0-10V-29 M0-36V-38" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`),x%7*.48));
  const winter=index===3||index===5;
  let art='';
  if(winter){
    art=tree(85,179,.63)+tree(405,178,.87)+tree(291,173,1.07)+group(175,182,1.13,snowman);
    if(index===5)art+=group(341,156,1,motion("gift",`<rect width="44" height="29" rx="3" fill="#ef4351"/><path d="M22 0V29M0 6H44M22 0Q-1-20 8-5L22 0Q45-20 36-5Z" fill="none" stroke="#ffdc76" stroke-width="5"/>`));
  }else if(index===1){
    art=dot(167,95,50,'#ffb441')+dot(167,91,46,'#ffe28c')+
    '<path d="M30 136Q120 114 210 135T460 133V210H30" fill="#209bb8"/><path class="scene-water" d="M80 155h95m-76 11h58m79-12h128" stroke="#a5f5ff" stroke-width="4" stroke-linecap="round"/><g class="scene-boat"><path d="M270 128H205L270 45Z" fill="#fff7da"/><path d="M278 128V68L318 128Z" fill="#fc7654"/><path d="M199 134H325L306 150H220Z" fill="#913b38"/></g><path d="M391 191Q349 117 375 62" fill="none" stroke="#bd7342" stroke-width="13"/>'+
    group(375,72,1,motion("palm",repeat(6,i=>`<path transform="rotate(${i*58})" fill="#45c59a" d="M0 0Q25-40 69-5Q35-14 0 0"/>`)));
  }else if([6,7,8,9].includes(index)){
    art=burst(112,74,'#ffc555')+burst(402,82,'#ff8989')+burst(333,44,'#9ae9ff');
    art+=index===6?'<text x="240" y="153" text-anchor="middle" fill="#ffe293" font-size="90" font-weight="800">‘'+String(new Date(Date.now()+25200000).getUTCFullYear()).slice(-2)+'</text>':
    '<path d="M191 183V28" stroke="#ffdb92" stroke-width="6"/><g class="scene-flag"><path d="M194 34C248 3 279 63 350 34V131C279 160 248 100 194 131Z" fill="#ed303b"/>'+group(270,83,2,star)+'</g>';
  }else{
    const autumn=index===2,tet=index===4;
    art='<path d="M25 185Q115 173 191 79L241 33M126 137Q125 91 90 54M166 109L267 94M204 67L149 27" stroke="#986051" stroke-width="9" fill="none" stroke-linecap="round"/>';
    art+=[[95,56],[126,92],[140,134],[165,107],[194,73],[239,34],[155,31],[221,99],[260,91],[186,47],[77,147],[115,39]].map(([x,y],i)=>group(x,y,.65+i%4*.16,motion("bloom",autumn?`<path fill="${i%2?'#ed7736':'#ffbf42'}" d="M0 19Q-34-6 12-28Q32 10 0 19"/>`:flower(tet?'#ffdc54':i%2?'#ff8cab':'#ffcadc'),i*.31))).join('');
    if(tet)art+=group(323,76,1.15,motion("lantern",lantern,1.15*2))+group(410,48,.8,motion("lantern",lantern,.8*2))+'<g transform="translate(283 126) rotate(-8)"><rect width="68" height="66" rx="8" fill="#68a445"/><path d="M20 0V66M48 0V66M0 20H68M0 46H68" stroke="#fff1a1" stroke-width="4"/></g>';
    else if(index===11)art+='<path d="M242 99Q292 75 342 104Q392 75 442 99V171Q392 147 342 178Q292 147 242 171Z" fill="#fff3cf" stroke="#cf9657" stroke-width="5"/><path class="scene-writing" d="M342 104V178M266 116h45m-45 17h52m48-17h48m-48 17h38" stroke="#ba8f6a" stroke-width="4"/>';
    else if(autumn)art+=dot(350,78,48,'#ffda91')+group(310,104,.88,motion("lantern",lantern,.88*2))+group(410,72,.62,motion("lantern",lantern,.62*2));
    else art+=group(348,149,1.4,motion("bouquet",'<path d="M-51-41 0 32 54-43Z" fill="#f1a26e"/>'+group(-29,-49,1.1,flower('#ff789f'))+group(28,-48,1.2,flower('#ffb9cc'))+group(0,-65,1.3,flower('#ff547f'))+group(0,-33,1,flower('#fff2cd'))));
  }
  return `<svg viewBox="0 0 480 210" aria-hidden="true"><defs><linearGradient id="drift"><stop stop-color="#edfaff" stop-opacity="0"/><stop offset=".25" stop-color="#edfaff"/><stop offset=".8" stop-color="#c1e0f8"/><stop offset="1" stop-color="#c1e0f8" stop-opacity="0"/></linearGradient></defs>
  ${repeat(32,i=>dot(25+i*173%434,8+i*47%139,i%3+1,'#ffffff66'))}
  <path d="M0 194Q123 122 230 164T480 151V210H0" fill="${winter?'url(#drift)':'#ffffff10'}"/>
  ${art}<path d="M0 195Q133 172 233 188T480 179V210H0" fill="${winter?'url(#drift)':'#ffffff18'}"/>
  </svg>`;
}

function holidayArt(kind){
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const moving=(name,svg)=>`<g class="scene-${name}">${svg}</g>`;
  const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const moon=disk(250,92,76,'#fff1ad');
  const water='<path d="M20 178Q140 157 240 179T460 174V210H20" fill="#227e96"/>'+moving('water','<path d="M120 188h75m32 9h80m15-12h40" stroke="#98e6ef" stroke-width="4" stroke-linecap="round"/>');
  const lotus=repeat(7,i=>`<ellipse transform="rotate(${i*25-75} 240 166)" cx="240" cy="124" rx="21" ry="45" fill="${['#ec639b','#ff9cc0','#ffcad6'][i%3]}" stroke="#ffd8dc" stroke-width="2"/>`);
  const star='<path d="M240 27 259 81 318 82 271 117 288 173 240 139 192 173 209 117 162 82 221 81Z" fill="#ff7734" stroke="#ffda60" stroke-width="6"/><path d="M240 27 271 117 192 173 221 81 318 82 240 139 162 82 259 81 288 173 209 117Z" fill="none" stroke="#ffdf77" stroke-width="3"/>';
  const art={
    willow:disk(311,75,47,'#ffdd97')+
      '<path d="M0 180Q96 32 200 124T380 97Q430 76 480 146V210H0" fill="#458d85"/>'+
      '<path d="M0 176Q85 95 193 150T373 140Q428 106 480 166V210H0" fill="#23675f"/>'+water+
      moving('water','<path d="M194 64q11-7 20 5q8-14 20-9m5-21q9-6 16 4q7-11 16-7" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round"/>')+
      '<path d="M28 208Q46 108 67 77T185 25" fill="none" stroke="#594740" stroke-width="13" stroke-linecap="round"/>'+
      moving('bloom',repeat(7,i=>{
        const x=72+i*18,y=73-i*8;
        return `<g transform="translate(${x} ${y})"><path d="M0 0q13 38 0 72" fill="none" stroke="#8dcc83" stroke-width="2"/>${repeat(5,j=>`<ellipse cx="7" cy="${10+j*14}" rx="4" ry="10" transform="rotate(${j%2?32:-32} 7 ${10+j*14})" fill="${j%2?'#88c973':'#c3e58c'}"/>`)}</g>`;
      })),
    moon:disk(327,84,70,'#ffe99c')+'<path d="M240 110V210" stroke="#f1c174" stroke-width="6"/>'+moving('star',star)+moving('water','<path d="M55 143q20-40 46-15q20-54 52 0q25-10 36 15" fill="#e9f5ff"/>'),
    lotus:moon+water+moving('bloom',lotus),
    candle:water+moving('water',lotus)+'<rect x="227" y="79" width="26" height="64" rx="5" fill="#fff2d7"/>'+moving('light','<path d="M240 23Q201 82 240 79Q266 76 240 23" fill="#ffad34"/>'+disk(239,67,8,'#fff097')),
    temple:moon+'<path d="M128 185H352M148 171H332M166 155H314" stroke="#abbfce" stroke-width="12"/>'+repeat(2,i=>`<g transform="translate(240 ${154-i*63}) scale(${1-i*.32})"><path d="M-71 0V-50H71V0" fill="#bd3735"/><path d="M-43 0V-51M43 0V-51" stroke="#ffc869" stroke-width="8"/><path d="M-119-67Q-86-42 0-98Q86-42 119-67L82-41H-82Z" fill="#724333" stroke="#ffc376" stroke-width="5"/></g>`)+moving('water','<path d="M65 50q10-10 20 0q10-10 20 0m244 21q12-12 24 0q12-12 24 0" stroke="white" stroke-width="3" fill="none"/>'),
    fish:water+moving('boat','<path d="M160 118Q78 43 119 114Q77 192 160 133" fill="#ff8d38"/><ellipse cx="236" cy="115" rx="90" ry="48" fill="#ffb23c"/><path d="M172 86Q225 22 248 73M231 117Q188 122 194 146" fill="#ef6436"/>'+disk(287,102,10,'white')+disk(289,102,5,'#172949'))+moving('light',disk(346,83,9,'#8adbee')+disk(371,49,6,'#8adbee')),
    kite:moving('palm','<path d="M246 128Q340 160 254 195" fill="none" stroke="#ffcd61" stroke-width="4"/><path d="M240 21 319 70 246 139 164 70Z" fill="#ff735c"/><path d="M240 21 246 139 164 70H319Z" fill="#ffe176"/>'),
    heart:moving('star','<path d="M240 174C43 47 205-10 240 68C275-10 437 47 240 174" fill="#f46587"/><path d="M176 78q5-22 24-21" fill="none" stroke="#ffcad4" stroke-width="8" stroke-linecap="round"/>'),
    health:moving('light','<path d="M80 107H196L221 58 251 155 272 97H400" stroke="#73edcc" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'),
    pumpkin:moon+moving('gift',repeat(3,i=>`<ellipse cx="${200+i*40}" cy="126" rx="51" ry="60" fill="#ff902e" stroke="#e56617" stroke-width="4"/>`)+'<path d="M195 120l15-23 15 23m30 0 15-23 15 23M197 136Q240 189 283 136Q240 149 197 136" fill="#442038"/>'),
    rice:'<ellipse cx="240" cy="155" rx="129" ry="31" fill="#79b5d5"/>'+moving('water',repeat(5,i=>disk(157+42*i,132-i%2*28,27,'#fff6df')+disk(153+42*i,122-i%2*28,4,'#ebb45e'))),
    fruit:moving('bloom',repeat(6,i=>disk(156+34*i,116+i%2*22,31,i%2?'#e84447':'#ffb02b'))+'<path d="M232 89Q159 85 162 39Q215 32 232 89M238 86Q247 22 316 38Q295 86 238 86" fill="#62cd84"/>')
  };
  return `<svg viewBox="0 0 480 210" aria-hidden="true">${repeat(26,i=>disk(15+i*127%450,12+i*37%166,i%3+1,'#ffffff50'))}${art[kind]}</svg>`;
}

const themes=[["Mùa xuân","🌸","147655","65e1af"],["Mùa hè","☀️","006e83","53d9ec"],["Mùa thu","🍁","974912","ffb670"],["Mùa đông","❄️","345db3","98c5ff"],["Tết Nguyên Đán","🧧","b51d32","ffbd52"],["Giáng sinh","🎄","086445","74e4b0"],["Năm mới","🎆","7043a1","dbb5ff"],["Ngày Thống nhất","🇻🇳","b51d32","ffbb64"],["Quốc tế Lao động","⭐","ad361c","ffb87e"],["Quốc khánh","🇻🇳","b51d32","ffce57"],["Phụ nữ Việt Nam","🌷","a42761","ffaad1"],["Nhà giáo Việt Nam","📚","6040a1","ceb4ff"],["Quốc tế Phụ nữ","🌹","a42761","ffaad1"]];
const rimPaths={
  blossom:'M8 5C0 -3 1 12 8 7C3 16 18 14 11 7C21 12 19 -3 11 5C15 -3 4 -3 8 5Z',
  wave:'M0 4Q6 0 12 4T24 4T36 4T48 4V6Q42 10 36 6T24 6T12 6T0 6Z',
  leaf:'M2 10Q3 0 18 1Q16 12 4 11L13 4Z',
  star:'M9 0L11 4H16L12 7L14 12L9 9L4 12L6 7L2 4H7Z',
  heart:'M9 12C-9 1 7 -3 9 4C12 -3 27 1 9 12Z',
  lantern:'M6 0H14V2C20 3 18 10 12 10V12H8V10C2 10 0 3 6 2Z',
  spark:'M9 0L11 5L17 6L11 7L9 12L7 7L1 6L7 5ZM30 1L31 4L35 5L31 6L30 9L29 6L25 5L29 4Z',
  moon:'M13 0A6 6 0 1 0 15 10A6 6 0 0 1 13 0Z',
  cross:'M7 0H11V4H15V8H11V12H7V8H3V4H7Z',
  book:'M1 1Q6 0 10 3Q14 0 19 1V10Q14 9 10 12Q6 9 1 10Z'
};
const rims={
  0:['blossom','ff8fb5'],1:['wave','31cbe3'],2:['leaf','f49a42'],
  4:['lantern','ffbc37'],6:['spark','cc94ff'],7:['star','ffb42e'],
  8:['star','ff8756'],9:['star','ffcb45'],10:['blossom','fa759c'],
  11:['book','aa93ff'],12:['blossom','ed72b2'],
  moon:['moon','ffcf56'],temple:['lantern','ef9c39'],lotus:['blossom','f393bf'],
  candle:['spark','eeb669'],kite:['star','42ccdc'],health:['cross','44c9ae'],
  heart:['heart','ff7198'],fish:['wave','53c5ed'],fruit:['leaf','8acc55'],
  rice:['leaf','ebbb55'],pumpkin:['moon','ff913f'],willow:['leaf','69bf92']
};
function setRim(root,index){
  const [shape,hex]=rims[index]||['spark','7cdaff'];
  root.style.setProperty('--rim-color','#'+hex);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="48" height="12"><path fill="#'+hex+'" d="'+rimPaths[shape]+'"/></svg>';
  root.style.setProperty('--rim-art','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
  root.dataset.rim=shape;
}
const palette={willow:0,moon:2,temple:4,lotus:10,candle:2,kite:1,health:0,heart:12,fish:2,fruit:0,rice:2,pumpkin:2};
// Resolve by calendar event, not the shared palette. Local coordinates: 0..180.
function festivalScene(key,id){
  const red='#fa5265',gold='#ffcb56',cream='#fff1cc',blue='#69cafa',green='#44d7a3',ink='#233957',pink='#ff9ac6',orange='#ff8949',violet='#b59aff';
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const line=(d,c=cream,w=6)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const group=(x,y,k,art,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">${art}</g>`;
  const move=(art,type='boat')=>`<g class="scene-${type}">${art}</g>`;
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const star=path('M0-20 6-6 21-6 10 4 13 19 0 11-13 19-10 4-21-6-6-6Z',gold);
  const heart=path('M0 17C-46-13-10-31 0-13C10-31 46-13 0 17',red);
  const flower=(x,y,k,c)=>group(x,y,k,many(8,i=>group(0,0,1,dot(0,-15,9,c),45*i))+dot(0,0,9,gold));
  const flag=line('M0 0V100',cream,4)+path('M2 0Q25-12 65 0V45Q25 33 2 45Z',red)+group(32,20,.66,star);
  const hills=path('M-65 156Q-10 6 65 121Q137-22 251 156Z','#398f93')+path('M-82 166Q14 82 94 145Q166 83 262 166Z','#20656d');
  const waves=move(line('M-55 155q22-9 44 0t44 0t44 0t44 0t44 0t44 0M34 170h112',blue,5),'water');
  const book=c=>box(0,0,116,26,c)+box(10,5,107,16,cream)+line('M21 13h82','#e9b878',2);
  const pages=group(29,131,1,book(red))+group(39,104,1,book(blue));
  const caseArt=c=>line('M63 58V33H117V58',cream,10)+box(12,50,156,110,c,17);
  const people=(x,y,k,c)=>group(x,y,k,dot(0,-24,19,cream)+path('M-32 39V15Q0-17 32 15V39Z',c));
  const globe=dot(90,91,66,blue)+path('M35 55L65 31 93 32 87 53 65 60 58 83 80 93 67 109 40 93Z M99 79L133 58 153 93 130 102 121 138 103 131 110 110 91 96Z',green);
  const sun=dot(125,60,44,gold);
  const gear=many(12,i=>group(90,90,1,box(-9,-74,18,28,blue,2),i*30))+dot(90,90,61,blue)+dot(90,90,36,ink);
  const bell=dot(0,46,10,gold)+path('M-42 40Q-26 25-26-13A26 26 0 0 1 26-13Q26 25 42 40Z',gold)+line('M-34 32H34',orange);
  const grain=many(6,i=>group(0,-i*13,1,path('M0 0Q-23-4-18-20Q-3-17 0 0Q23-4 18-20Q3-17 0 0',gold)))+line('M0 25V-80',gold,3);
  const petals=(c)=>many(3,i=>flower(46+i*44,70-(i%2)*28,.96,c));
  const temple=path('M15 68H165L90 16Z',red)+box(30,68,120,83,orange,1)+box(69,96,42,55,ink,18)+line('M12 68H168M20 151H160M42 77V140M138 77V140',gold,8);
  const lantern=box(-18,-50,36,100,gold)+dot(0,0,45,red)+line('M-10-39Q-38 0-10 39M10-39Q38 0 10 39M0 50V71',gold,4);
  const designs={
    109:()=>pages+move(path('M23 48L90 18 164 48 90 79Z',violet)+path('M49 66V88Q90 111 131 88V66L90 84Z',blue)+line('M90 48H151V88',gold,4)+dot(151,90,6,gold)),
    203:()=>line('M12 166V16',cream,6)+move(path('M15 15H182V131H15Z',red)+path('M72 43L98 27 115 42 101 53 143 100 131 111 89 64 73 78 57 61Z',gold)+path('M110 22C184 76 101 138 60 78L43 99 53 111 70 94C142 151 196 53 110 22',gold),'flag'),
    227:()=>line('M44 25H28V64A40 40 0 0 0 108 64V25H94',cream,9)+line('M68 105V122A39 39 0 0 0 146 122V94',green,9)+dot(146,80,21,cream)+dot(146,80,13,blue)+move(group(68,52,.83,heart),'star'),
    308:()=>line('M90 161V54M87 135Q50 137 48 105M92 117Q139 113 143 87',green,10)+move(path('M42 32Q66 30 74 44L90 14 108 44Q130 33 138 32Q140 99 90 99Q40 99 42 32',pink)+path('M44 34Q96 54 114 93Q46 118 44 34',red),'bloom'),
    320:()=>dot(90,90,70,gold)+move(line('M47 77q12-19 24 0M109 77q12-19 24 0M56 107Q90 147 124 107',ink,8),'blink')+dot(43,94,8,orange)+dot(137,94,8,orange),
    322:()=>waves+move(path('M90 9C56 61 37 78 37 100A53 53 0 1 0 143 100C143 78 124 50 90 9',blue)+line('M57 99Q58 119 77 127',cream,8)),
    326:()=>move(path('M88 158Q-8 125 60 49L64 84Q103 48 84 6Q148 47 128 93L153 66Q174 134 88 158',red)+path('M91 157Q45 133 92 73Q148 135 91 157',gold),'light')+group(91,124,.8,star),
    327:()=>path('M45 12H75L112 88H80Z',red)+path('M105 12H135L100 90H70Z',blue)+move(dot(90,115,51,gold)+dot(90,115,41,orange)+group(90,115,1.55,star),'star'),
    421:()=>pages+move(group(9,82,1,book(green),-18)+path('M105 60L130 53V103L119 95 105 105Z',red)),
    422:()=>move(globe)+group(150,41,.8,heart),
    // Dinh Độc Lập: rooftop flag, bamboo-shaped concrete fins, gates and tank.
    430:()=>move(group(90,0,.62,flag),'flag')+
      box(-60,67,300,70,'#556980',0)+box(51,47,78,22,cream,1)+box(58,53,64,12,ink,0)+
      many(3,i=>box(-68,66+i*24,316,6,cream,1))+
      many(27,i=>group(-53+11*i,72,1,path('M-3 0H3L1 11 4 21 1 31 3 42H-3L-1 31-4 21-1 11Z',cream)))+
      box(36,109,108,28,ink,0)+box(27,106,126,7,cream,1)+many(6,i=>box(40+19*i,113,5,24,cream,0))+
      many(2,i=>group(i?233:-53,117,1,line('M0 25V-40','#915736',6)+many(7,j=>group(0,-40,1,path('M0 0Q14-24 36-2Q22-9 0 0',green),j*51))))+
      box(-101,137,382,10,'#407e63')+many(2,i=>group(i?169:-96,122,1,box(0,0,107,43,ink,0)+many(13,j=>box(3+8*j,0,3,43,'#91adbc',0))+box(i?0:102,-6,13,51,cream,0)))+
      move(group(22,128,1,box(0,23,117,26,ink,13)+many(6,i=>dot(12+i*18,36,7,'#96ac75'))+path('M-6 27L7 12H104L129 27Z','#739a43')+box(28,-3,56,21,'#95b959',9)+line('M79 3L161-9','#9cbe66',7)+group(50,8,.4,star)),'water'),
    501:()=>move(gear,'star')+group(90,90,1,path('M-10 68V-26H10V68Z',orange)+box(-47,-43,94,31,cream),39),
    507:()=>sun+hills+move(group(83,13,.96,flag),'flag')+path('M-28 166L86 99 205 166Z',green),
    515:()=>path('M14 27L90 65 166 27 90 130Z',red)+move(path('M74 94L36 159 86 137 111 168 105 90Z','#dc3448'),'flag')+group(90,90,1,star),
    519:()=>sun+hills+box(32,81,116,49,orange)+path('M13 83L52 53H130L169 83Z',cream)+line('M42 130V157M138 130V157M58 97H76M108 97H126',ink,9)+move(flower(16,140,.7,pink),'bloom'),
    605:()=>path('M13 130Q90 97 167 130L138 167H42Z','#b57852')+move(line('M90 130V65',green)+path('M90 101Q20 100 17 40Q87 42 90 101M90 77Q87 18 161 14Q161 81 90 77',green),'bloom'),
    608:()=>waves+move(path('M120 90Q179 100 153 59L128 37 155 40 175 21Q188 123 100 141Q21 156 6 99Q39 30 120 90',blue)+dot(41,100,5,ink)+line('M20 115Q36 125 51 115',cream,4))+line('M67 58Q51 10 29 35M70 57Q93 7 110 32',blue),
    621:()=>box(18,24,144,137,cream)+box(32,42,115,16,ink)+box(32,70,52,52,blue)+many(5,i=>line('M98 '+(74+i*12)+'h48',ink,4))+move(line('M32 140H146',red),'writing'),
    628:()=>path('M27 78L90 32 153 78V161H27Z',cream)+line('M8 82L90 20 172 82',red,15)+people(57,119,.8,blue)+people(125,119,.8,pink)+people(91,131,.62,green)+move(group(90,69,.8,heart),'star'),
    711:()=>move(group(24,0,.72,globe))+people(31,121,.85,orange)+people(149,121,.85,violet)+people(90,121,1.12,green),
    728:()=>group(41,1,.55,gear)+move(path('M0 91L38 69 89 88 141 69 185 97 132 126 98 155 51 122Z',cream)+path('M-12 91L30 66 57 125 12 145Z',blue)+path('M192 91L150 66 123 125 168 145Z',red)+line('M118 108L90 88 72 104M75 130l12-13',orange,5)),
    819:()=>sun+many(3,i=>move(group(16+i*62,i===1?13:51,i===1?1.27:.82,flag),'flag'))+path('M-18 168Q44 105 94 137Q156 102 205 168Z',ink),
    905:()=>line('M63 44Q90-5 117 44',gold,10)+box(22,39,136,127,blue,26)+box(39,98,102,55,violet,14)+line('M51 115H128',cream)+move(group(90,69,.9,star),'star'),
    1001:()=>box(144,80,30,43,cream,14)+box(31,64,118,88,green,31)+line('M22 154H160M38 79H142',cream,8)+move(line('M67 49q-18-12 0-31M103 49q-18-12 0-31',cream,4))+flower(90,111,.7,cream),
    1010:()=>waves+box(20,131,140,16,cream)+many(3,i=>group(90,114-i*34,1-i*.19,box(-50,-21,100,40,cream,1)+many(3,j=>box(-39+j*29,-12,18,31,ink,8))+path('M-60-20L0-39 60-20Z',orange)))+move(dot(151,29,14,gold),'light'),
    1013:()=>caseArt(orange)+path('M12 66L90 103 168 66V53H12Z',gold)+box(78,87,24,25,cream)+move(line('M43 142l22-16 24 9 48-29h-16m16 0v15',ink,5),'writing'),
    1020:()=>move(petals(pink)+path('M18 80L90 163 162 80 90 100Z',cream)+path('M20 79L102 119 90 164Z',violet)+group(91,122,.7,heart),'bloom'),

    1109:()=>line('M90 21V150M49 154H131M24 48H156',gold,9)+move(many(2,i=>group(31+118*i,47,1,line('M-31 64L0 0 31 64',cream,3)+path('M-34 62H34Q0 119-34 62',gold))),'lantern'),
    1118:()=>many(8,i=>group(90,90,1,people(0,-54,.62,[pink,blue,gold,green][i%4]),45*i))+move(group(90,90,1.4,heart),'star'),
    1119:()=>path('M16 163V56L61 19H119L164 56V163Z',blue)+path('M61 19L90 158 119 19Z',cream)+move(path('M73 30H107L96 55 106 118 90 149 74 118 84 55Z',red),'lantern')+line('M48 47L35 66 68 117M132 47L145 66 112 117',ink,5),
    '1123-temple':()=>dot(90,90,80,orange)+dot(90,90,74,gold)+dot(90,90,66,'#9c5129')+many(16,i=>group(90,90,1,path('M-6-60L0-46 6-60Z',gold),i*22.5))+move(group(90,90,1,many(14,i=>group(0,0,1,path('M-6-18L0-43 6-18Z',gold),i*360/14))+dot(0,0,20,gold)),'light'),
    '1123-health':()=>caseArt(cream)+move(box(76,62,28,86,red,2)+box(47,91,86,28,red,2),'star'),
    1124:()=>move(path('M90 156L-25 72Q90-51 205 72Z',pink)+many(11,i=>group(90,156,1,line('M0 0V-130',gold,3),i*10-50))+flower(90,70,1,cream)+dot(90,156,9,orange),'bloom'),
    1201:()=>move(line('M43 155C149 28 113 28 90 28S31 28 137 155','#ca234c',24)+line('M43 155Q146 27 90 27',red,22),'light'),
    1219:()=>box(28,121,124,40,cream)+box(42,83,96,42,orange)+box(57,51,66,32,cream)+path('M42 54L90 20 138 54Z',red)+many(3,i=>box(46+i*37,132,15,29,ink))+move(line('M22 98L158 37M22 37L158 98',gold,5),'light')+group(90,85,1.3,star),
    1222:()=>hills+path('M18 118Q20 30 90 30Q159 30 162 118Z','#68944e')+box(3,106,174,24,'#355d44',12)+line('M19 102H161','#cf4045',12)+move(group(90,83,1,star),'light'),
    1224:()=>line('M90 12V46',cream)+move(group(54,83,.89,bell,24)+group(126,83,.89,bell,-24)+path('M90 42Q-5-12 32 57L88 47Q181 89 147 17Z',red)+dot(90,42,12,orange),'lantern'),
    1231:()=>dot(90,90,76,gold)+dot(90,90,68,ink)+many(12,i=>group(90,90,1,line('M0-58V-51',cream,4),30*i))+line('M90 90L67 49',cream,7)+move(line('M90 90V35',red,5),'light')+dot(90,90,7,gold),
    mother:()=>dot(90,90,76,pink)+people(75,92,1.38,violet)+people(111,114,.82,gold)+line('M41 102Q74 165 130 117',cream,12)+move(group(131,55,.82,heart),'star'),
    father:()=>people(93,120,1.12,blue)+people(90,53,.78,gold)+line('M62 130L46 93 66 62M121 130L138 93 114 62',cream,9)+move(path('M65 29Q90-1 115 29Z',red)+line('M62 31H129',red,5)),
    A106:()=>hills+waves+move(path('M-5 117Q90 144 185 117L148 151H27Z',orange)+line('M130 99l-47 69',cream,4)+people(132,101,.68,pink)+path('M103 77L132 57 161 77Z',cream),'boat')+group(7,41,.32,temple),
    A110:()=>many(3,i=>many(i+1,j=>box(60-30*i+j*60,46+35*i,58,32,gold)))+move(dot(90,78,49,orange)+dot(90,78,41,gold)+box(78,66,24,24,'#a15c26',2),'star'),
    A113:()=>line('M38 88Q-10 174 72 146M123 86Q198 174 104 147',pink,8)+group(57,84,1,dot(0,0,58,cream)+dot(0,0,47,orange)+dot(0,0,33,gold))+move(line('M128 98V36L168 25V86',blue,7)+dot(117,99,13,blue)+dot(157,87,13,blue)),
    A115:()=>dot(90,72,61,cream)+many(3,i=>group(i*112-20,i===1?123:76,i===1?.67:.92,move(lantern,'lantern'))),
    A408:()=>many(4,i=>line('M'+(-12+i*18)+' 158l-15-131',green,6))+move(path('M62 106L-9 78 10 119 55 124 22 166 46 166 88 129 130 123 173 154 188 150 148 98 153 60 192 76 199 55 148 13 136 29Q100 31 99 92Z',gold)+path('M120 39L64 67 100 64 78 86 108 76Z',red)+dot(157,43,4,ink)+path('M199 55L246 33 230 58 260 74 199 67Z',orange)),
    A707:()=>move(line('M-8 144Q90 21 188 144',violet,12)+many(5,i=>line('M'+(17+36*i)+' '+(97-Math.sin(i*.78)*38)+'q11-15 22 0q11-15 22 0',cream,4)))+group(90,29,.86,heart)+waves,
    A715:()=>line('M47 70L109 166M135 70L72 166',green,7)+move(flower(47,66,1.55,red)+flower(135,66,1.55,cream),'bloom')+path('M60 128L90 144 120 128V165L90 148 60 165Z',pink),
    A909:()=>sun+hills+move(many(3,i=>flower(22+i*56,144-i*22,1.23,i===1?orange:gold)),'bloom'),
    A1010:()=>path('M27 43H153L130 157H50Z',green)+many(5,i=>line('M'+(43+i*24)+' 49L'+(57+i*17)+' 152',cream,4))+box(19,38,142,18,orange)+move(group(90,43,.67,grain,58),'bloom'),
    A1015:()=>move(many(5,i=>group(90,131,1.24,grain,i*20-40)),'bloom')+path('M53 125L126 118 110 165H70Z',red),
    A1223:()=>waves+many(3,i=>group(-17+i*106,i===1?52:72,.93,
      path('M-34 27L-43-20-21-8 0-38 21-8 43-20 34 27Z',[red,blue,red][i])+
      box(-39,18,78,12,gold)+dot(0,1,9,gold)+dot(0,1,5,green)))+
      move(group(93,121,.86,path('M-40 0L-75-25-66 0-75 24Z',orange)+path('M-40 0Q-5-48 56-4Q20 47-40 0',red)+dot(32,-4,5,cream)+line('M-14-7q14 10 0 17M0-9q14 10 0 17',gold,4)),'boat'),
    eve:()=>many(3,i=>group(i*130-40,i===1?92:63,i===1?1:.63,move(many(14,j=>group(0,0,1,line('M0-29V-61',[gold,pink,blue][i],5)+dot(0,-73,4,cream),j*360/14)),'star')))+path('M-119 180V140H-56V114H-15V151H8V134H42V157H115V99H151V136H205V122H300V180Z',ink)
  };
  // Secondary objects share a baseline with the main subject. Keep the center clear.
  const cloud=path('M-39 6Q-37-11-19-7Q-8-35 12-13Q34-17 39 6Z','#d9f3ffac');
  const birds=move(line('M-31 2q10-10 20 0q9-11 19-3M3-13q7-8 14-2q6-9 15-5',cream,3),'water');
  const reed=many(3,i=>group((i-1)*13,0,.7+i*.08,line('M0 1V-85',green,4)+many(4,j=>group(0,-18-j*15,1,path('M0 0Q8-24 28-20Q21-4 0 0',j%2?'#86d896':'#43ac85'),j%2?0:-104)),(i-1)*12));
  const leaf=path('M-30 8Q-17-26 28-17Q15 19-30 8',green)+line('M-25 7L17-13',cream,2);
  const sprig=move(line('M0 0Q-15-30 0-70',green,4)+group(7,-24,.47,leaf)+group(-17,-47,.42,leaf,85)+flower(0,-69,.67,pink),'bloom');
  const pen=group(0,0,1,box(-7,-81,14,81,gold,2)+box(-7,-83,14,12,red)+path('M-7 0H7L0 16Z',cream)+path('M-2 10H2L0 16Z',ink),23);
  const note=move(line('M-9 0V-35L17-42V-7',cream,4)+dot(-15,0,7,gold)+dot(11,-7,7,pink));
  const parcel=box(-28,-44,56,44,red)+box(-31,-50,62,13,pink)+box(-5,-50,10,50,gold,0)+line('M0-50Q-36-56-19-68Q-10-72 0-50Q16-81 23-63Q26-54 0-50',gold,5);
  const letter=box(-34,-43,68,43,cream)+path('M-34-41L0-14 34-41Z',gold)+group(0,-19,.45,heart);
  const flame=box(-10,-42,20,42,cream)+move(path('M0-44Q-15-51 0-73Q16-50 0-44',gold),'light');
  const cross=box(-8,-23,16,46,red)+box(-23,-8,46,16,red);
  const pulse=line('M-40 0H-15L-7-21 5 18 13 0H40',green,4);
  const ball=dot(0,0,24,cream)+path('M0-10L10-3 6 9H-6L-10-3Z',ink)+many(5,i=>group(0,0,1,path('M-8-22L0-16 8-22Z',ink),72*i));
  const balloon=move(line('M0 0Q-8-13 0-30',cream,2)+dot(0,-51,23,red)+line('M-13-56L-9-62',cream,4));
  const sail=move(path('M-34-9H34L22 3H-21Z',orange)+path('M-25-14H0V-59Z',cream)+path('M5-14H27L5-46Z',gold),'boat');
  const ripple=move(line('M-33 0H35M-16 10H14',blue,3),'water');
  const pine=many(3,i=>group(0,-i*18,1-i*.17,path('M-30 0L0-43 30 0Z',i%2?'#248e81':'#35bc99')+path('M-13-25L0-43 13-25 0-29Z',cream)));
  const drum=box(-29,-42,58,42,red)+line('M-30-40H30M-30-2H30M-26-34L-13-7 0-34 13-7 26-34',gold,4)+line('M-21-69L4-45M24-69L-2-45',cream,4);
  const rice=group(0,-14,.72,grain,-16)+group(6,-10,.7,grain,18);
  const tea=path('M-27-22H27Q25 2 0 1Q-25 2-27-22',cream)+line('M-23-21H23',green,4)+move(line('M-6-30q-8-9 0-17M6-30q-8-9 0-17',cream,3));
  const skyline=many(5,i=>box(i*14-35,-[34,48,74,29,52][i],13,[34,48,74,29,52][i],'#60a7cb80',1)+many(3,j=>box(i*14-31,-10-j*8,5,3,gold,0)));
  const medal=path('M-21-50H-7L1-26 9-50H23L8-15H-8Z',red)+dot(0,-12,16,gold)+group(0,-12,.54,star);
  const gearSmall=group(0,-24,.36,group(-90,-90,1,gear));
  const coin=dot(0,0,21,gold)+dot(0,0,16,orange)+box(-6,-6,12,12,gold,0);
  const droplet=move(path('M0-31Q-29 4 0 7Q29 4 0-31',blue)+dot(-5,-5,3,cream));
  const envelope=box(-19,-56,38,56,red)+path('M-19-54H19Q0-30-19-54',orange)+group(0,-26,.51,coin);
  const burst=move(many(10,i=>group(0,0,1,line('M0-13V-28',i%2?gold:pink,3)+dot(0,-35,2,cream),i*36)),'star');
  const butterfly=move(path('M0 0Q-36-39-28-4Q-24 5-9 4Q-28 16-12 20L0 4Q12 29 21 12L10 4Q36 2 30-19Q18-26 0 0',pink)+line('M0-4V10',ink,3),'bloom');

  const smallFlag=group(-14,-75,.75,flag);
  const leaves=group(0,0,.7,leaf,-20)+group(-9,18,.48,leaf,54);
  const bookStack=group(-33,-34,.53,book(blue)+group(5,27,1,book(red)));

  const sprout=path('M0 0Q-2-50-35-46Q-33-10 0-18Q1-62 35-54Q28-20 0-21',green)+line('M0 0V-28',green,4);
  const kite=move(path('M0-63L24-39 0-6-24-39Z',gold)+path('M0-63V-6L24-39Z',red)+line('M0-6q24 13 1 23',cream,2));

  const bat=move(path('M-32-16Q-10-17 0-3Q10-17 32-16Q18-3 21 10Q7 3 0 16Q-7 3-21 10Q-18-3-32-16',violet));
  const companion={
    101:[burst,skyline],109:[pen,smallFlag],203:[rice,gearSmall],214:[letter,flower(0,0,1,pink)],
    227:[cross,pulse],308:[butterfly,sprig],320:[balloon,butterfly],322:[droplet,reed],326:[smallFlag,bookStack],327:[ball,medal],
    401:[droplet,ripple],qingming:[null,birds],407:[cross,heart],421:[pen,tea],422:[sprout,leaves],430:[birds,cloud],
    501:[skyline,gearSmall],507:[reed,birds],515:[drum,smallFlag],519:[reed,flower(0,0,1,pink)],
    601:[balloon,ball],605:[butterfly,droplet],608:[sail,ripple],621:[pen,bookStack],628:[sprig,sprout],
    711:[leaf,heart],727:[flame,flame],728:[gearSmall,skyline],819:[birds,smallFlag],902:[null,null],905:[pen,ball],
    1001:[sprig,tea],1010:[reed,birds],1013:[coin,skyline],1020:[letter,butterfly],1031:[bat,bat],
    1109:[bookStack,pen],1118:[rice,leaf],1119:[gearSmall,medal],1120:[null,null],
    '1123-temple':[rice,reed],'1123-health':[pulse,droplet],1124:[note,flower(0,0,1,pink)],1201:[flame,heart],
    1219:[reed,smallFlag],1222:[smallFlag,medal],1224:[pine,parcel],1225:[null,null],1231:[burst,burst],
    mother:[sprig,letter],father:[kite,ball],A101:[null,null],A106:[reed,birds],A110:[envelope,coin],A113:[reed,note],
    A115:[null,null],A303:[tea,sprig],A310:[drum,smallFlag],A408:[null,null],A415:[flame,flame],A505:[rice,tea],
    A707:[star,star],A715:[flame,letter],A815:[null,null],A909:[rice,birds],A1010:[tea,rice],A1015:[rice,sprout],A1223:[null,null],eve:[null,null]
  };
  const event=key===1123?key+'-'+id:key;
  const design=designs[event];
  const subdued=[727,1219,1201,'A715','A415','qingming'].includes(key);
  const high=[cloud,birds,butterfly,bat,burst,note,star];
  const grounded=[rice,skyline,flame,reed,smallFlag,bookStack,tea,sprout,pine,parcel,gearSmall,drum,medal,sail,envelope,kite,sprig,pen,balloon];
  const accents=(companion[event]||[]).map((item,i)=>{
    if(!item)return '';
    const x=key===430?(i?426:47):i?391:89;
    const y=key===430?34:high.includes(item)?(i?60:78):grounded.includes(item)?174:136;
    return group(x,y,i ? .83 : .72,item);
  }).join('');
  const lights=many(2,i=>group(i?355:125,i?105:37,.65,move(path('M0-12L3-3 11 0 3 3 0 12-3 3-11 0-3-3Z','#ffeba8bc'),'light')));
  const detail=subdued?'':lights;
  if(!design){
    const base=typeof id==='number'?drawScenery(id):holidayArt(id);
    const seasonal=key===0?[
      group(280,45,.76,butterfly)+group(417,80,.5,butterfly),
      group(74,54,.8,birds)+group(312,34,.59,cloud),
      group(82,65,.68,birds)+group(398,175,.62,tea),
      group(83,36,.75,cloud)+group(378,38,.66,cloud)
    ][id]:'';
    const special={1120:group(427,143,.84,pen),A101:group(248,170,.74,envelope,-15),
      1225:group(225,31,.5,star),902:group(63,172,.76,skyline),A815:group(72,166,.64,parcel),
      A115:group(32,125,.38,lantern),A408:group(30,165,.65,reed)};
    return base.replace('</svg>',()=>seasonal+accents+(special[key]||'')+detail+'</svg>');
  }
  const sparks=many(14,i=>dot(30+i*91%424,15+i*47%152,1+i%3,'#ffffff45'));
  const shade=dot(240,104,96,'#ffffff06')+dot(240,104,81,'#ffffff08');
  const ground='<ellipse cx="240" cy="193" rx="142" ry="9" fill="#07172d33"/>';
  return `<svg viewBox="0 0 480 210" aria-hidden="true">${shade+sparks+ground+accents+detail+group(150,14,1,design())}</svg>`;
}
// Interactive SVGs own their listeners, so replacing a scene also removes its controls.
const fallingPairs={
  spring:'🌸 🍃',summer:'🫧 💧',autumn:'🍁 🍂',winter:'❄️ ❅',
  101:'🎆 ✨',109:'🎓 📘',203:'⭐ 🚩',214:'💗 💌',227:'🩺 🩹',
  308:'🌹 💗',320:'🌈 ☀️',322:'💧 🫧',326:'🔥 ⭐',327:'🏅 ⚽',
  401:'🐟 🫧',qingming:'🍃 🌿',407:'❤️ 🩺',421:'📚 🔖',422:'🌍 🌱',430:'🕊️ 🇻🇳',
  501:'⚙️ 🛠️',507:'⛰️ ⭐',515:'🚩 🥁',519:'🪷 🍃',
  601:'🎈 🪁',605:'🌱 🍃',608:'🐚 🐠',621:'📰 🖋️',628:'🏠 💕',
  711:'🌐 💛',727:'🕯️ 🌼',728:'🤝 ⚙️',819:'🚩 ✨',902:'🇻🇳 ⭐',905:'🎒 ✏️',
  1001:'🍵 🌿',1010:'🕊️ 🍂',1013:'💼 📈',1020:'💐 🦋',1031:'🎃 🦇',
  1109:'⚖️ 📜',1118:'🤝 🌸',1119:'👔 ✨',1120:'✏️ 🌹',
  '1123-temple':'🏛️ 📜','1123-health':'🩹 ❤️',1124:'🎭 🎶',
  1201:'🎗️ ❤️',1219:'🕯️ 🕊️',1222:'🪖 ⭐',1224:'🔔 ❄️',1225:'❄️ 🎁',1231:'🎊 🎉',
  mother:'🌷 💞',father:'👔 💙',
  A101:'🧧 🌼',A106:'🪷 🌿',A110:'🪙 ✨',A113:'🎶 🍃',A115:'🏮 ✨',
  A303:'🍡 🌸',A310:'🥁 🌾',A408:'🐎 🎋',A415:'🪷 🕯️',A505:'🍒 🌿',
  A707:'💜 🌧️',A715:'🌹 🕯️',A815:'🏮 🌕',A909:'🌼 🍂',
  A1010:'🌾 🍚',A1015:'🍚 🌱',A1223:'🐠 ☁️',eve:'🎇 🧧'
};
function buildSeasonBank(svg,key,index){
  const winter=index===3||index===5;
  const id=key===0?['spring','summer','autumn','winter'][index]:key===1123?key+'-'+index:key;
  const pair=fallingPairs[id].split(' ');
  const bank=document.createElementNS(svg.namespaceURI,'g');
  bank.setAttribute('class','vn-bank');
  bank.setAttribute('aria-hidden','true');
  const snowman=`
    <g class="vn-base"><circle cx="54" cy="179" r="22" fill="#c9e8ff"/><circle cx="51" cy="176" r="19" fill="#f9fdff"/></g>
    <g class="vn-head"><circle cx="54" cy="145" r="17" fill="#eaf7ff"/><circle cx="51" cy="143" r="14" fill="white"/></g>
    <g class="vn-face">
      <path d="M35 171l-16-12m6 4-1-10m49 18 17-13m-7 5 1-10" fill="none" stroke="#a36d49" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 158q13 7 27 0m-4 4 11 15" stroke="#ef455c" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path fill="#19344a" d="M47 142a2 2 0 1 0 4 0a2 2 0 1 0-4 0M59 142a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/>
      <path d="M54 144l18 3-18 3Z" fill="#ff8b27"/>
      <path d="M49 151q6 5 12 0" stroke="#19344a" stroke-width="1.6" fill="none"/>
      <circle cx="54" cy="173" r="2.5" fill="#19344a"/><circle cx="54" cy="184" r="2.5" fill="#19344a"/>
      <path d="M36 137Q45 109 68 132Z" fill="#ef455c"/><circle cx="40" cy="126" r="5" fill="white"/>
    </g>`;
  const symbol=(value,x,y,size,cls)=>`<text class="${cls}" text-anchor="middle" x="${x}" y="${y}" font-size="${size}" font-family="Apple Color Emoji,Segoe UI Emoji,sans-serif">${value}</text>`;
  bank.innerHTML=`<path class="vn-drift" fill="${winter?'#dbf1ff':'var(--rim-color,#ffd786)'}" opacity="${winter?1:.44}" d="M0 205Q38 178 90 193T199 200T312 201T420 197Q454 191 480 202V210H0Z"/>`+
    (winter?snowman:symbol(pair[0],48,190,42,'vn-base')+symbol(pair[1],78,158,25,'vn-head')+symbol(pair[1],410,198,19,'vn-face'))+
    `<path class="vn-drift" fill="${winter?'#fff':'var(--rim-color,#ffd786)'}" d="M0 203Q55 192 117 204T269 205T411 204Q458 199 480 205V210H0Z"/>`;
  svg.append(bank);
}

function enableSceneArt(host,choice){
  const svg=host.querySelector('svg');
  if(!svg||host.closest('button,a,label'))return;
  const [key,label,id]=choice;
  buildSeasonBank(svg,key,id);
  host.removeAttribute('aria-hidden');
  svg.removeAttribute('aria-hidden');
  svg.setAttribute('role','button');
  svg.setAttribute('tabindex','0');
  svg.setAttribute('aria-label','Phát hiệu ứng · '+label);
  svg.classList.add('vn-play');
  const quiet=[727,1219,1201,'qingming','A715','A415',519].includes(key);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let last=-Infinity;
  function play(e){
    if(e.type==='keydown'){
      if(!['Enter',' '].includes(e.key))return;
      e.preventDefault();
      if(e.repeat)return;
    }
    e.stopPropagation();
    if(performance.now()-last<650)return;
    last=performance.now();
    if(reduced.matches||!svg.animate){
      svg.style.filter='brightness(1.2)';
      setTimeout(()=>svg.style.removeProperty('filter'),350);
      return;
    }
    const box=svg.getBoundingClientRect();
    const scale=Math.min(box.width/480,box.height/210);
    if(!scale)return;
    const x=e.detail?Math.max(18,Math.min(462,240+(e.clientX-box.left-box.width/2)/scale)):240;
    const y=e.detail?Math.max(20,Math.min(190,105+(e.clientY-box.top-box.height/2)/scale)):100;
    const animate=(selector,frames,duration=1100)=>{
      const parts=svg.querySelectorAll(selector);
      parts.forEach((part,i)=>part.animate(frames,{duration,delay:i*45,easing:'ease-in-out'}));
      return parts.length;
    };
    const swing={rotate:['0deg','-18deg','14deg','-9deg','5deg','0deg']};
    const hop={translate:['0 0','0 -15px','0 0','0 -5px','0 0']};
    const pulse={scale:[1,1.15,.98,1.07,1]};
    if(quiet)animate('.scene-light,.scene-bloom,.scene-water',{filter:['brightness(1)','brightness(1.45)','brightness(1)']},1900);
    else if(key===430){
      animate('.scene-water',{translate:['0 0','38px 0','38px 0','0 0']},2100);
      animate('.scene-flag',swing);
    }else if(id===5||id===3){
      animate('.scene-wave',swing);animate('.scene-gift',hop);animate('.scene-light',{opacity:[1,.1,1,.2,1]},700);
    }else if(key==='A408'||id==='fish'||key===608){
      animate('.scene-boat',{translate:['0 0','25px -16px','40px 0','0 0']},1500);
    }else if(!animate('.scene-lantern,.scene-flag,.scene-palm',swing)&&
             !animate('.scene-bloom,.scene-star,.scene-bouquet,.scene-gift',pulse)&&
             !animate('.scene-boat,.scene-water,.scene-writing',hop)){
      animate('.scene-light',pulse);
    }
    const fireworks=[101,1231,'eve',902].includes(key);
    const symbol=quiet?'✧':id===5||id===3?'❄':id==='heart'?'♥':id===2?'🍁':
      id===1||id==='fish'||key===322?'●':id===0||id===10||id===12?'✿':id===4?'◆':'★';
    const points=fireworks?[[x,y],[92,80],[388,65]]:[[x,y]];
    svg.querySelectorAll('[data-vn-fx]').forEach(node=>node.remove());
    points.forEach(([cx,cy],j)=>{
      const count=quiet?6:fireworks?14:12;
      for(let i=0;i<count;i++){
        const node=document.createElementNS(svg.namespaceURI,'text');
        const angle=i*2*Math.PI/count,dist=44+i%4*13;
        node.setAttribute('data-vn-fx','');
        node.setAttribute('x',cx);node.setAttribute('y',cy);
        node.setAttribute('text-anchor','middle');
        node.setAttribute('font-size',quiet?14:12+i%4*3);
        node.setAttribute('fill',quiet?'#ffe9aa':['#fff6cc','var(--rim-color,#ffc667)','#fff'][i%3]);
        node.textContent=symbol;
        svg.append(node);
        const dx=Math.round(Math.cos(angle)*(quiet?26:dist));
        const dy=quiet?-60:Math.round(Math.sin(angle)*dist);
        const fx=node.animate({translate:['0 0',dx+'px '+dy+'px',dx*1.25+'px '+(dy+(quiet?-15:24))+'px'],opacity:[0,1,0]},{
          duration:quiet?1800:950+i%3*120,delay:j*200+i*10,fill:'both',easing:'ease-out'});
        fx.onfinish=()=>node.remove();
      }
    });
  }
  svg.addEventListener('click',play);
  svg.addEventListener('keydown',play);
}

const choices=[...themes.slice(0,4).map(([name],i)=>[0,name,i]),...occasions];
let serial=0;
function mount(root,key='vn.theme'){
  const pick=root.querySelector('[data-vn-picker]');
  const slots=()=>root.querySelectorAll('[data-vn-art]');
  const names=choices.map(c=>c[1]);
  let value='auto',last,svg;
  try{value=localStorage.getItem(key)||'auto'}catch{}
  if(!['auto','plain',...names].includes(value))value='auto';
  if(pick){
    pick.replaceChildren(new Option('Mặc định · Không trang trí','plain'),new Option('Tự động theo mùa và ngày lễ','auto'));
    for(const [label,list] of [['Cố định · Bốn mùa',names.slice(0,4)],['Cố định · Ngày lễ',names.slice(4)]]){
      const g=document.createElement('optgroup');g.label=label;
      list.forEach(n=>g.append(new Option(n,n)));pick.append(g);
    }
    pick.value=value;
  }
  const visibilityObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('vn-away',!entry.isIntersecting);
}):null;
  function reset(){
    visibilityObserver?.disconnect();
    delete root.dataset.vnScene;delete root.dataset.rim;delete root.dataset.vnWinter;
    for(const prop of ['--vn-light','--vn-dark','--rim-color','--rim-art'])root.style.removeProperty(prop);
    slots().forEach(el=>el.replaceChildren());
    root.querySelectorAll('[data-vn-label]').forEach(el=>el.textContent='');
  }
  function refresh(){
    root.classList.toggle("vn-paused",document.hidden);
    if(document.hidden)return;
    const now=new Date(),live=value==='auto'?calendarScenes(now):null;
    const choice=value==='auto'?live[Math.floor(+now/15000)%live.length]:choices.find(c=>c[1]===value);
    if(last===choice?.[1])return;
    reset();svg=null;last=choice?.[1];if(!choice)return;
    const [,label,id]=choice;
    const [,,light,dark]=themes[palette[id]??id];
    root.dataset.vnScene=label;
    root.style.setProperty('--vn-light','#'+light);
    root.style.setProperty('--vn-dark','#'+dark);
    setRim(root,id);
    if(id===3||id===5)root.dataset.vnWinter='';
    
    svg=festivalScene(choice[0],id);
    sync();
  }
  // SPA slots are replaced on navigation. Keep one picker and one clock.
  function sync(){
    if(!svg)return;
    root.querySelectorAll('[data-vn-label]').forEach(el=>{if(el.textContent!==last)el.textContent=last});
    slots().forEach(el=>{if(!el.childElementCount && !el.closest('dialog:not([open])')){el.innerHTML=svg.replaceAll('drift','vn-drift-'+(++serial));visibilityObserver?.observe(el);enableSceneArt(el,choices.find(c=>c[1]===last))}});
  }
  function change(){
    value=pick.value;
    try{localStorage.setItem(key,value)}catch{}
    refresh();
  }
  pick?.addEventListener('change',change);
  refresh();
  const timer=setInterval(()=>{if(!document.hidden&&value==="auto")refresh()},15000);
  document.addEventListener('visibilitychange',refresh);
  const dispose=()=>{clearInterval(timer);root.classList.remove("vn-paused");document.removeEventListener('visibilitychange',refresh);pick?.removeEventListener('change',change);reset()};
  dispose.sync=sync;return dispose;
}
window.VietThemes={mount,choices,calendarScenes};
})();
