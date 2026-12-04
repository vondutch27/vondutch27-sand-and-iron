/* Days 7-13: fever, hunger, the first games, the march begins */
(function(){
var pell=function(s){return s.flags.pell==='ally'};
var skill=function(s){return s.stats.courage+s.stats.cunning};

/* ---------- DAY 7: fever ---------- */
D('d7a',{cp:true,stamp:'DAY 7 · MORNING · The House of Cicero',say:[
  'Voice. there’s a fever in the cells',
  'three boys didn’t get up this morning. the guards carried them out like laundry',
  F(pell,'Felix is shaking and his lips are blue. he keeps saying he’s fine'),
  F(function(s){return !pell(s)},'the boy beside me is burning up. he keeps calling me Atticus'),
  'there’s a jar of willow bark in the infirmary. the guards are drinking at the gate',
  'what do I do?'
 ],ask:[
  C('Nurse him. Stay close.','d7_nurse',{fx:{mercy:2,health:-2,prov:-1},tag:'Nursed a sick friend through the fever',hint:'Risk of catching it'}),
  C('Keep away from the sick.','d7_away',{fx:{cunning:1,mercy:-1},tag:'Kept away from the fever'}),
  C('Steal the willow bark.',G(function(s){return s.stats.cunning>=3},'d7_steal','d7_caught'),{tag:'Stole medicine from the infirmary',hint:'Needs cunning. Guards drink, but not forever'})
 ]});
D('d7_nurse',{say:['I held his head while he shook. I gave him my gruel and a wet rag','the night is long when someone is trying not to die next to you','by dawn he opened his eyes and said my name. the right one','he’s sleeping now. I’m going to sit here until I’m sure he keeps breathing'],act:{v:'sitting beside the sick'},next:'d7n'});
D('d7_away',{say:['I pressed myself against the far wall and breathed through my sleeve','I heard him call for water. I told myself it was not mine to give','the guards took him out at noon. he was quiet by then','I’m going out to the yard. I need air that doesn’t smell like this'],act:{v:'hiding in the yard'},next:'d7n'});
D('d7_steal',{say:['I waited until the guards were arguing about a dice game','the jar was heavier than it looked. I took two handfuls of bark and walked out like I owned the place','I boiled it in a helmet over a candle. it tastes like a burnt tree. it works','three of us lived who might not have. nobody asked me how','I have to hide the rest before the guards count the jar'],act:{v:'brewing bark tea in the dark'},next:'d7n'});
D('d7_caught',{say:['the jar rattled on the shelf. a guard turned','I told him I was cleaning. he hit me with the empty jar','Cicero walked in. he looked at me. he looked at the shelf. “That’s coming out of your supper,” he said','I think I got off lightly. I don’t feel light','they’re putting me in the stocks in the yard until dark. I’ll write when they let me out'],act:{v:'locked in the stocks'},next:'d7n_hurt'});
D('d7n_hurt',{stamp:'DAY 7 · NIGHT · The House of Cicero',night:true,say:['my wrists are raw and my stomach is a fist','I need to be better at this'],act:{v:'asleep in the stocks'},next:'d8a',fxOnEnter:{health:-1,prov:1}});
D('d7n',{stamp:'DAY 7 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['the cells are quieter tonight. fewer of us in them','Titus came by with a lamp and counted heads. his lips moved. I think he’s praying'],act:{v:'asleep in the cell'},next:'d8a'});

/* ---------- DAY 8: hunger ---------- */
D('d8a',{cp:true,stamp:'DAY 8 · MORNING · The House of Cicero',say:[
  'Cicero has halved the rations. the fever scared off the grain merchants',
  'we get gruel once a day now. it’s mostly water and the idea of barley',
  'I counted my provisions. it isn’t many',
  'the kitchen has a storeroom. the cook, a big woman named Portia, hums while she works',
  'what do I do?'
 ],ask:[
  C('Break into the storeroom.',G(function(s){return s.stats.cunning>=3},'d8_break','d8_burn'),{need:'nail',tag:'Broke into the storeroom',hint:'A lot of food, if you’re quick'}),
  C('Show Portia Lucia’s bead.','d8_bead',{need:'bead',fx:{prov:3,heart:1},set:{marl:'ally'},tag:'Found Lucia’s sister in the kitchen'}),
  C('Ask Portia for kitchen work.','d8_work',{fx:{prov:2,mercy:1},tag:'Worked in Portia’s kitchen'}),
  C('Hunt rats in the cellar.','d8_rats',{fx:{prov:1,health:-1,courage:1},tag:'Hunted rats for food'})
 ]});
D('d8_break',{say:['I lifted the latch with the bent nail. quiet as a cat','a sack of barley, a ham hock, two bricks of cheese. I took what I could carry and left the door the way I found it','Portia knows. I’m sure Portia knows. she was humming extra loud when I walked by','I have to hide all this before the guards do their rounds'],act:{v:'hiding the stolen food'},next:'d8n_loot'});
D('d8n_loot',{stamp:'DAY 8 · NIGHT · The House of Cicero',night:true,say:['I ate a little, and I shared with the cell. nobody asked where it came from','we ate in the dark like thieves. which we are'],act:{v:'asleep in the cell'},next:'d9a',fxOnEnter:{prov:4}});
D('d8_burn',{say:['the latch was stiffer than I thought','the door groaned. Portia was standing behind it with a ladle','“Sit,” she said. I sat','she gave me a bowl of soup and a lecture. then she told Titus. he gave me twenty laps of the yard in chains'],act:{v:'running laps in chains'},next:'d8n'});
D('d8_work',{say:['Portia looked me up and down. “Can you peel?” I can peel. I’ve peeled things Atticus swore were potatoes','she works me hard, but she slips a heel of bread into my sleeve every time she thinks nobody’s looking','she sings while she chops. one of the songs is one Atticus used to hum. I peeled slower so I could hear the end. I’ll write tonight'],act:{v:'peeling vegetables in the kitchen'},next:'d8n'});
D('d8_bead',{say:['I was peeling turnips when Portia saw the green bead on my string','she went completely still. she put down her knife. “Where did you get that.”','I told her. the wagon. the fever. the crust','“Lucia is my sister,” Portia said. her voice broke right down the middle','she cried into the stew. then she fed me until I couldn’t stand, and packed a sack for later','“Anyone who feeds my sister eats in my kitchen,” she said. “Forever. Now peel.”','I’m peeling. I have never been so happy to peel. I’ll write tonight'],act:{v:'peeling vegetables in the kitchen'},next:'d8n'});
D('d8_rats',{say:['the cellar is dark and full of eyes','I caught four. I ate two. I’m not going to tell you how','one bit me. my thumb is the size of a plum. but I’m full','I’m going to go wash my hands for about a year. I’ll write tonight'],act:{v:'hunting in the cellar'},next:'d8n'});
D('d8n',{stamp:'DAY 8 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['the yard is silent at night. I like that. you can hear the walls creaking','Titus says the games will happen no matter how many are left. “Cicero has promised the Magistrate a show.”'],act:{v:'asleep in the cell'},next:'d9a'});

/* ---------- DAY 9: spar ---------- */
D('d9a',{cp:true,stamp:'DAY 9 · MORNING · The Sand Yard',say:[
  'Voice. something strange happened at the water trough this morning',
  'I saw a man in the water and I nearly said excuse me. it was me',
  'nine days of ludus porridge, Portia’s stolen bread and Titus shouting. there’s meat on my arms now. my shoulders don’t look like coat hooks any more',
  'Atticus wouldn’t know me. I barely know me',
  FORM(2),
  'Titus put me in the ring with Brutus today. in front of everyone',
  F(function(s){return s.flags.borga==='deal'},'Brutus grinned and said “a show,” and tipped me a small bow'),
  F(function(s){return s.flags.borga==='enemy'},'Brutus cracked his knuckles. he hasn’t forgotten the trough'),
  F(function(s){return s.flags.borga==='rival'},'Brutus yawned. I’ve been watching his left knee for three days'),
  'he’s heavy and slow. but he has a reach like a barn door',
  'how do I fight him?'
 ],ask:[
  C('Stay behind your guard. Wait.','d9_wait',{fx:{cunning:1},tag:'Fought Brutus patiently'}),
  C('Charge before he sets his feet.','d9_charge',{fx:{courage:2,health:-2},tag:'Charged Brutus',hint:'Brave, and painful'}),
  C('Go for the knee.',G(function(s){return s.flags.borga==='rival'||s.stats.cunning>=3},'d9_knee','d9_miss'),{tag:'Targeted the champion’s knee',hint:'Needs sharp eyes'})
 ]});
D('d9_wait',{say:['he swung. I stepped. he swung. I stepped','by the tenth swing he was breathing like a bellows. Titus nodded once, which from Titus is a parade','he grunted. “Again tomorrow, little rat.” I think that was a compliment','Titus has us running drills until dark. I’ll write tonight'],act:{v:'drilling in the sand'},next:'d9n'});
D('d9_charge',{say:['I went in low. he caught me with a forearm that I felt in my teeth','I got one hit in. his ribs. he laughed','then he sat on me. politely. for a while','Titus says courage is a good start and a bad finish. I’m off to the infirmary to get my teeth counted'],act:{v:'recovering in the infirmary'},next:'d9n'});
D('d9_knee',{say:['I went for the left knee. he went down so loud I felt it in my feet','nobody said anything. then the yard erupted','Brutus lay on his back and looked at me like I’d shown him a new colour. “Again,” he said','Titus didn’t say anything. he just wrote something on his wax tablet. I’ve never seen him write before','back to drills. I’ll write tonight'],act:{v:'drilling in the sand'},next:'d9n',fx:null});
D('d9_miss',{say:['I swung at his knee. he wasn’t where I thought he’d be','he picked me up and set me in the water trough. gently. like laundry','everyone laughed. even Titus, a little. I’m going to sit in the sun, dry off and think about what I did wrong'],act:{v:'drying out in the yard'},next:'d9n'});
D('d9n',{stamp:'DAY 9 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['I’m so tired my bones sing','tomorrow Titus says he’ll tell me something'],act:{v:'asleep in the cell'},next:'d10a'});

/* ---------- DAY 10: Atticus ---------- */
D('d10a',{cp:true,stamp:'DAY 10 · MORNING · The Sand Yard',say:[
  'Titus took me aside after breakfast',
  '“The old man you mentioned. Atticus. Grey beard, bad right knee, laughs through his nose?”',
  'I said yes. I said it twice',
  '“He trained here, long before Cicero. He was the best I ever stood beside. He walked out the gates one day. Cicero never forgave him.”',
  '“He told me once he’d found a baby at a well,” Titus said. “He said the child deserved a quieter life.”',
  'Voice I don’t know what to do with my hands',
  'Titus says I have to decide what I want to do with this'
 ],ask:[
  C('Ask Titus to teach you everything he knows.','d10_learn',{fx:{courage:1,cunning:1,heart:1},tag:'Asked Titus to teach him everything'}),
  C('Ask Titus about escaping.','d10_escape',{fx:{cunning:1},set:{plan:'escape'},tag:'Asked Titus about an escape'}),
  C('Say nothing. Work.','d10_work',{fx:{prov:1},tag:'Said nothing and worked'})
 ]});
D('d10_learn',{say:['he went very still. then he gave me a wooden sword and said, “Again.”','I think that’s how Titus says yes','he showed me Atticus’s old guard. low and loose, like you’re about to sit down. “He said it was how you hold a sleeping goat.”','I laughed so hard I fell over. Titus didn’t laugh. then he did','we’re training until I can’t lift my arms. I’ll write tonight'],act:{v:'training in the sand'},next:'d10n'});
D('d10_escape',{say:['“There’s no escape from here,” he said. “The walls are thirty feet. The guards are paid by results. But there are ways out through the arena.”','“The Magistrate frees a man who fights well. A wooden sword, the rudis. It’s a stick. It’s also everything.”','he handed me a wooden sword. “So. You want out. Then win.” we’re training until dark. I’ll write tonight'],act:{v:'training in the sand'},next:'d10n'});
D('d10_work',{say:['I went back to the kitchen. Portia handed me an onion and a look','sometimes you need something to peel while you think','Portia asked what was wrong. I said onions. she knows. I’m going to finish this sack. I’ll write tonight'],act:{v:'peeling onions in the kitchen'},next:'d10n'});
D('d10n',{stamp:'DAY 10 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['I keep turning the amulet over in my hand. it’s on a string around my neck again, hidden under my shirt','tomorrow is the last day of training'],act:{v:'asleep in the cell'},next:'d11a'});

/* ---------- DAY 11 ---------- */
D('d11a',{cp:true,stamp:'DAY 11 · MORNING · The Sand Yard',say:[
  'Cicero came to the yard himself today',
  'rings flashing like fish scales. “Tomorrow, my little investments, you earn your keep.”',
  'he looked at me. “Thirty-one. The Magistrate asked for the champion and the one with teeth.”',
  'Brutus and me. for the opening of the games',
  'after he left, a guard tipped a crate of old arena gear into the sand and Titus picked through it for me',
  'a cracked leather shoulder plate. a greave with a dent the shape of someone’s bad day. a belt with too many holes. rags for my wrist',
  'no blade. “Swords you get in the tunnel,” Titus said. “Not before. Men do stupid things with swords the night before.”',
  FORM(3),
  'the arena is ten times bigger than the yard. the crowd will be ten thousand',
  'Titus handed me two things. a small bag of dried figs and a whetstone',
  '“Choose one,” he said. “One keeps you strong. One keeps you sharp.”'
 ],ask:[
  C('Take the figs.','d11_figs',{fx:{prov:2,health:1},tag:'Chose food over the whetstone'}),
  C('Take the whetstone.','d11_stone',{fx:{courage:1},set:{sharp:true},tag:'Chose the whetstone'})
 ]});
D('d11_figs',{say:['I’ll be the best fed corpse in the yard','…joking. I’m joking. mostly',GET('figs'),'there are eleven. I counted. I’m saving most of them. on the road, figs are better than coin','Titus says rest. so I’m going to lie in the sun like a lizard and try not to think about tomorrow'],act:{v:'resting before the games'},next:'d11n'});
D('d11_stone',{say:['I ran the stone along the blade. it sang. I stared at it till I couldn’t see anything else',GET('whetstone'),'Titus watched me and said, “A sharp blade is a short fight.” I hope he’s right','I’m going to sharpen until it’s dark. I’ll write tonight'],act:{v:'sharpening his blade'},next:'d11n'});
D('d11n',{stamp:'DAY 11 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['I can’t sleep','Felix is snoring. I envy him','tomorrow I find out what I am'],act:{v:'asleep, or trying to be'},next:'d12a'});

/* ---------- DAY 12: the first games ---------- */
D('d12a',{cp:true,stamp:'DAY 12 · MORNING · The Arena of Calder',say:[
  Y('The arena is loud. The walls shake with it.'),
  'Voice',
  'I’m in the tunnel',
  'a guard just shoved a sword and a shield into my hands. the sword is chipped. the shield has been patched with nails and someone else’s hope',
  F(function(s){return s.flags.weapon&&s.flags.weapon!=='sword'},'I didn’t train with these. the guard said the crowd wants sword and shield today and the crowd gets what it wants'),
  'somebody carried these out before me. I’m trying not to think about where he is now',
  FORM(4),
  'I can hear the crowd. it sounds like the sea if the sea wanted me dead',
  'they just called my number. 31. then the other one. Brutus',
  F(pell,'Felix is behind me with a bucket of water and a face like a ghost. he says he’ll cheer so loud the gods will think there are three of me'),
  'I’m going out. what do I do first?'
 ],ask:[
  C('Let him come to you.','d12_wait',{fx:{cunning:1},set:{style:'patient'},tag:'Fought patiently in the arena'}),
  C('Hit first and hard.','d12_hit',{fx:{courage:1},set:{style:'bold'},tag:'Struck first in the arena'}),
  C('Watch his left knee.','d12_knee',{fx:{cunning:1},set:{style:'knee'},tag:'Went for the knee in the arena'})
 ]});
D('d12_wait',{say:['he swung. I stepped. he swung. I stepped. the crowd started booing me','they stopped when he got winded. then they roared'],next:'d12_check'});
D('d12_hit',{say:['I hit him in the ribs before he’d finished raising his arm. the crowd gasped','I did not expect to be so good at this'],next:'d12_check'});
D('d12_knee',{say:['I went for the knee, just like Titus said. he went down so loud I felt it in my feet'],next:'d12_check'});
D('d12_check',{say:['he’s up. he’s angry now. this is where it turns'],ask:[
  C('Finish the fight smartly.',G(function(s){return skill(s)>=4},'d12_win','d12_lose'),{tag:'Went for the win in the arena',hint:'Courage and cunning decide this'}),
  C('Play to the crowd.',G(function(s){return skill(s)>=3},'d12_win','d12_lose'),{fx:{cunning:1},tag:'Played to the crowd',hint:'Takes less skill, but more nerve'}),
  C('Strike with your sharpened edge.',G(function(s){return skill(s)>=2},'d12_win','d12_lose'),{need:'whetstone',tag:'Fought with a sharpened edge',hint:'A sharp blade is a short fight'})
 ]});
D('d12_lose',{say:['he hit me once. I think I fell for a long time','I can see the sand. there’s a leaf stuck to it. a little brown leaf from somewhere outside','the crowd is shouting but it’s very far away','Voice. tell Felix I’m sorry about the bread'],death:{t:'Henry fell in the arena.'}});
D('d12_win',{say:['he’s on his back. I’m standing on his sword arm','my knife is at his throat. I can feel his pulse in my own hand','the crowd is shouting one word. I don’t speak their language well but I know that one. KILL','Cicero stands in his box with one ringed hand lifted. everybody is waiting for me','Brutus looks up. he doesn’t beg. that’s almost worse','what do I do'],ask:[
  C('Spare him.','d12_spare',{fx:{mercy:2},set:{borga:'spared'},tag:'Spared Brutus'}),
  C('Finish it.','d12_kill',{fx:{courage:1,mercy:-2},set:{borga:'dead'},tag:'Killed Brutus'}),
  C('Make the crowd choose.','d12_show',{fx:{cunning:2},set:{borga:'showman'},tag:'Let the crowd decide for Brutus'})
 ]});
D('d12_spare',{say:['I lowered the knife. the crowd screamed differently','I held out a hand. he took it','“You’re an idiot, little rat,” he said. “Thank you.”','Cicero is not pleased. but the people loved it, so he smiled with all his teeth','later he pulled Atticus’s amulet from around his neck and pressed it into my palm. “Yours. You earned it.”',GET('amulet')],next:'d12n'});
D('d12_kill',{say:['I did it quickly. like Titus taught me','it’s quiet in my head now, like someone threw a cloth over a lamp','the crowd threw flowers. I took the flowers. I don’t know why','he would have done the same. I keep telling myself that','Atticus’s amulet was still around his neck. I took it back. it was warm',GET('amulet')],next:'d12n'});
D('d12_show',{say:['I turned my back on him and raised my arms. let them scream for me','then I pointed at Brutus and made the sign for mercy. ten thousand people begged','Cicero had no choice. Brutus lives. I’m famous','I don’t know if I’m proud or sick','that night Brutus came to my cell and dropped Atticus’s amulet on my straw without a word',GET('amulet')],next:'d12n'});
D('d12n',{stamp:'DAY 12 · NIGHT · The House of Cicero',night:true,say:['we ate a real supper tonight. meat. I almost cried','Titus clapped me on the shoulder. he didn’t say anything. he didn’t have to'],act:{v:'asleep, finally'},next:'d13a',fxOnEnter:{prov:4}});

/* ---------- DAY 13: Alexander ---------- */
D('d13a',{cp:true,stamp:'DAY 13 · MORNING · The House of Cicero',say:[
  'soldiers in the courtyard. real ones. red cloaks',
  'a man on a black horse. Legate Alexander. he walked the line and picked forty of us. me too',
  F(pell,'he also picked Felix, because Felix talked so much he accidentally volunteered'),
  'Cicero is smiling and counting coins',
  'the city of Calder refuses to kneel to the Empire. Alexander needs bodies to break the gate',
  '“If you live,” he said, “you get the rudis. A wooden sword. Freedom.”',
  'a wooden sword. that’s all freedom is. I want one so badly my hands shake',
  'we march at noon. we get rations for the road. how many should I take?'
 ],ask:[
  C('Take four days of rations.','d13_four',{fx:{prov:4},tag:'Marched with four days of food'}),
  C('Take two and travel light.','d13_two',{fx:{prov:2,cunning:1},tag:'Travelled light'}),
  C('Give half to the weak.','d13_give',{fx:{prov:2,mercy:2},tag:'Shared rations with the weak'})
 ]});
D('d13_four',{say:['they gave me a heavy pack. it’s mostly hard bread','I am rich for the first time in my life','horns. dust. the column is moving. I’ll write when we stop'],act:{v:'marching with the column'},next:'d13n'});
D('d13_two',{say:['I left half behind. a pack is a lot to carry','a lighter step is a faster step. Atticus taught me that','the column is moving. I’ll write when we stop'],act:{v:'marching with the column'},next:'d13n'});
D('d13_give',{say:['the gladiators beside me were skin and bone. I split what I had','nobody said thank you. a few nodded. it felt better than a thank you','the column is moving. I’ll write when we stop'],act:{v:'marching with the column'},next:'d13n'});
D('d13n',{stamp:'DAY 13 · NIGHT · The Salt Plain',night:true,fxOnEnter:{prov:1},say:['we’ve camped on a salt plain. there’s no wood. there’s nothing but stars','Alexander walks the camp every night. he never sleeps. I don’t trust a man who doesn’t sleep'],act:{v:'asleep on the plain'},next:'d14a'});
})();
