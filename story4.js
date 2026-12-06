/* Days 23-30: hiding, the Triumph, and the five endings */
(function(){
var pell=function(s){return s.flags.pell==='ally'};
var spared=function(s){return s.flags.borga==='spared'};
var closeAnwen=function(s){return s.stats.heart>=4};

/* ---------- DAY 23 ---------- */
D('d23a',{cp:true,stamp:'DAY 23 · MORNING · Beneath the Altar',say:[
  'boots above us. dozens of them. Alexander’s men are searching the temple',
  'I woke up to the sound. it’s a horrible way to wake up. worse than the bucket of water. at least the bucket of water doesn’t want to kill you',
  A('“Quiet,” Aurora whispered. “They do this every morning.”'),
  'we sat in the dark for hours. a trickle of dust fell on my head every time someone walked over us',
  'my nose started itching. the worst itch of my life. I have never wanted to sneeze so badly. Aurora saw my face and put her hand over my nose and mouth. very firmly',
  'I didn’t sneeze. I think I’ll be proud of that until I die',
  'then a voice, close to the altar. “Nothing here, Legate.”',
  'then Alexander’s voice. calm. bored, almost. “Burn it.”',
  'smoke is coming under the door. thin and grey and curling, like it’s looking for us',
  'what do we do?'
 ],ask:[
  C('Stay hidden. Breathe through wet cloth.',G(function(s){return s.stats.health>=6},'d23_stay','d23_choke'),{fx:{prov:-1},tag:'Stayed hidden in the smoke',hint:'Health decides'}),
  C('Break out through the tunnel.',G(function(s){return s.stats.cunning>=3},'d23_tunnel','d23_trapped'),{tag:'Broke out through the tunnel',hint:'Needs cunning'}),
  C('Surrender to Alexander.','d23_surrender',{fx:{heart:-2,mercy:-1},tag:'Considered surrendering'})
 ]});
D('d23_stay',{say:[
  'I soaked my shirt in the wine and tied it round both our faces',
  'we smelled like a tavern floor. Aurora said if we died, she wanted it known that it was my idea',
  'the smoke came and went. my eyes streamed. Aurora counted my pulse out loud, very quietly, so I’d have something to listen to',
  'it burned out before it burned in. we lived',
  'the door above us is a cinder and a hole, but the room underneath held',
  'Aurora looked at me through the smoke with her face all black and her eyes all red and said, “Your shirt is ruined.” and we both laughed until we coughed'
 ],act:{v:'waiting out the smoke'},next:'d23n'});
D('d23_choke',{say:[
  'I held the wet shirt over both our faces. the smoke thickened',
  'I couldn’t breathe. Aurora was crying. she hasn’t cried once',
  'I told her about General the rooster to make her laugh. I don’t think she heard',
  'I think I held on for a long time. I can’t remember when I stopped'
 ],death:{t:'Henry died in the smoke beneath the altar.'}});
D('d23_tunnel',{say:[
  'Aurora showed me the tunnel behind the altar, three feet wide, low as a coffin',
  'I went in after her. I don’t like small spaces. I didn’t know that until today. now I know it very well',
  'we crawled for what felt like hours, her knife in front, my hands on her heels',
  'I put my hand in something wet once. I didn’t ask. she didn’t tell. it’s better that way',
  'she scratched every turn onto a strip of linen as we went. “My father’s passages,” she said. “Half the city is hollow.” then she gave it to me',
  GET('tunnelmap'),
  'we came out in a dry well on the edge of the city. we’re alive. the temple is burning behind us',
  'I’m in a well again, Voice. my life keeps putting me in wells. I think the gods find it funny'
 ],act:{v:'crawling through the tunnel'},next:'d23n_out'});
D('d23n_out',{stamp:'DAY 23 · NIGHT · The Dry Well',night:true,fxOnEnter:{prov:1},say:[
  'we’re in a well on the edge of the city. it’s dry. it’s raining. both of those things are true and I don’t understand it either',
  'Aurora is shivering. I gave her my cloak. she gave it back. I gave it again. she took it',
  'she said “you are very stubborn.” I said I was raised by a man who argued with goats and sometimes won'
 ],act:{v:'asleep in the well'},next:'d24a'});
D('d23_trapped',{say:[
  'the tunnel was blocked. we dug at the rubble with our hands',
  'my fingernails are gone. I didn’t notice. I just kept digging',
  'smoke curled in',
  'I held Aurora’s hand until it wasn’t shaking anymore'
 ],death:{t:'Henry and Aurora were caught in the tunnel.'}});
D('d23_surrender',{say:[
  'I stood up. my voice shook. “I’ll come out.”',
  A('“Don’t,” Aurora said. “Henry. Don’t.”'),
  'I opened the hatch. the light was blinding',
  'Alexander was waiting with a smile and a sword. “Thirty-one,” he said. “I knew you’d be sensible.”',
  'I don’t know why I did that'
 ],death:{t:'Henry surrendered to Alexander.'}});
D('d23n',{stamp:'DAY 23 · NIGHT · Beneath the Altar',night:true,fxOnEnter:{prov:1},say:[
  'the smoke’s gone. the room is black and warm and quiet',
  'everything smells like a campfire. my hair. my hands. my soul',
  'Aurora put her hand over mine for a moment. neither of us said anything'
 ],act:{v:'asleep beneath the altar'},next:'d24a'});

/* ---------- DAY 24 ---------- */
D('d24a',{cp:true,stamp:'DAY 24 · MORNING · Calder',say:[
  'rain all night. the city smells of wet ash',
  'we found an old stable with half a roof. the half that’s there is mostly over the horse trough, so I’m sleeping in a horse trough. I’ve had worse beds. the straw in the ludus had residents',
  'Aurora cleaned the wound on my side with wine and her own thread. she didn’t flinch. I did',
  'I made a noise like the parrot in Thistledown. she pretended not to hear it. that’s how I know she likes me a bit',
  A('“You are very bad at lying,” she said, when I said it didn’t hurt. “Even to yourself.”'),
  'she told me about her father. how he taught her to read maps before she could read letters. how he hid grain in the walls',
  'how he used to sing badly on purpose to make her laugh. how he could never remember the names of his own generals and called them all “Marcus”',
  'she smiled when she said that. then the smile went away. I didn’t know what to do so I gave her a fig',
  A('“I am the last of Calder,” she said. “If I run, there is no Calder.”'),
  'I think she’s going to try something dangerous. what do I tell her?'
 ],ask:[
  C('Fight. Calder deserves a queen.','d24_fight',{fx:{courage:2,heart:1},set:{anwenplan:'fight'},tag:'Urged Aurora to fight for Calder'}),
  C('Run. Live to fight later.','d24_run',{fx:{cunning:1,heart:1},set:{anwenplan:'run'},tag:'Urged Aurora to run and live'}),
  C('Rally the survivors.','d24_rally',{fx:{mercy:2,heart:1},set:{anwenplan:'rally'},tag:'Urged Aurora to rally the survivors'})
 ]});
D('d24_fight',{say:[
  A('“A queen,” she said, trying it on. “I do not think I am one.”'),
  '“you don’t have to be,” I said. “you only have to stand up first.”',
  'she looked at me for a long time. then she said, “Did your goat man teach you that?” I said no, I think I made it up. she said “hm” in a way that sounded impressed',
  'she’s cleaning my wound again. I’ll write tonight'
 ],act:{v:'binding his wound'},next:'d24n'});
D('d24_run',{say:[
  A('“Run,” she said. she tasted the word like something sour. “My father would hate it.”'),
  '“your father is dead,” I said. “you aren’t.”',
  'I regretted it right away. she didn’t say anything for a long time',
  'then she said, quietly, “No. I am not.” and it sounded like she was deciding something',
  'she’s cleaning my wound again. a bit harder than before. I’ll write tonight'
 ],act:{v:'binding his wound'},next:'d24n'});
D('d24_rally',{say:[
  A('“There are people in the cellars,” she said slowly. “Bakers. Priests. Children.”'),
  '“they need someone,” I said. “they need you.”',
  'she said, “They need bread.” I said, “they need someone who knows where the bread is.” she almost smiled',
  'she’s cleaning my wound again. I’ll write tonight'
 ],act:{v:'binding his wound'},next:'d24n'});
D('d24n',{stamp:'DAY 24 · NIGHT · Calder',night:true,say:[
  'we ate cold barley and dried figs and watched the rain through the cracked door',
  'I told her Atticus’s joke about the goat who wanted to be a priest. it’s a terrible joke. the ending is just the goat eating the temple',
  'she laughed. it startled both of us',
  'then she laughed again because I looked so surprised. I’m going to tell that joke every day now'
 ],act:{v:'asleep, side by side'},next:'d25a'});

/* ---------- DAY 25 ---------- */
D('d25a',{cp:true,stamp:'DAY 25 · MORNING · Calder',say:[
  'we’re out of grain',
  'Aurora is thin. I’m thinner. the supplies went faster than we planned',
  'my stomach woke me up this morning. it was growling so loud Aurora thought there was a dog. she reached for her knife',
  'we looked at the empty sack together for a while, like it might change its mind',
  A('“There is a granary,” she said. “My father’s. Hidden under the old watchtower. The Legion has not found it.”'),
  'it’s across the city. through the Legion’s patrols. past the square, where they’ve put up a platform for the Triumph',
  'it’s either that or starve',
  'what do I do?'
 ],ask:[
  C('Go to the granary at night.',G(function(s){return s.stats.cunning>=3},'d25_night','d25_patrol'),{tag:'Crept to the granary at night',hint:'Patrols are thick'}),
  C('Go in disguise as a legionary.',G(function(s){return s.stats.courage>=3},'d25_disguise','d25_patrol'),{need:'cloak',tag:'Went to the granary as a legionary',hint:'Takes nerve'}),
  C('Wait. Ration what you have.','d25_wait',{fx:{prov:-1,health:-1},tag:'Waited and rationed'})
 ]});
D('d25_night',{say:[
  'I slipped through three streets and a drain',
  'the drain. I won’t talk about the drain. some things should stay in the drain',
  'the granary was exactly where she said. a door hidden behind ivy. inside, sacks to the ceiling. it smelled like summer',
  'a sack on each shoulder, a third in my teeth. I felt like a goat. a very successful goat',
  'I came back before dawn with enough for two weeks. Aurora was waiting by the door with her knife. she’d been awake all night',
  'she didn’t say anything. she just took a sack off my shoulder and leaned her head on my arm for one second'
 ],act:{v:'carrying grain through the dark'},fxOnEnter:{prov:5},next:'d25n'});
D('d25_disguise',{say:[
  'I put on the red cloak and the helmet. the helmet still smells like feet',
  'Aurora looked at me in it and said, “You look like a very nervous tomato.” she wasn’t wrong',
  'a patrol nodded to me. I nodded back. I was so scared my teeth hurt',
  'one of them asked which cohort I was with. I said “the fourth.” he said “there is no fourth.” I said “not any more.” he looked sad and patted my shoulder. I have no idea what I meant',
  'I came back with a handcart and a stiff neck and enough grain for two weeks'
 ],act:{v:'hauling grain'},fxOnEnter:{prov:5},next:'d25n'});
D('d25_patrol',{say:[
  'a patrol turned the corner. I froze. they didn’t',
  'a spear, a shout. I ran. I dropped the sacks',
  'I came back with an arrow in my calf and nothing else'
 ],act:{v:'hiding with a wounded leg'},next:'d25n_hurt'});
D('d25n_hurt',{stamp:'DAY 25 · NIGHT · Calder',night:true,say:[
  'Aurora cut the arrow out with her knife. I bit down on a belt',
  'I said every word the parrot taught me. some twice',
  'she didn’t say anything about the grain. she just held my hand'
 ],act:{v:'asleep, feverish'},next:'d26a',fxOnEnter:{health:-3,prov:1}});
D('d25_wait',{say:[
  'we ate a little less. then a little less than that',
  'I told Aurora stories about food to pass the time. Felix taught me how. she made me stop after the pie',
  'Aurora kept the biggest piece for me. I kept it for her. we ended up splitting it again'
 ],act:{v:'resting in the dark'},next:'d25n'});
D('d25n',{stamp:'DAY 25 · NIGHT · Calder',night:true,say:[
  'we ate and talked',
  'she told me about the rooftop garden she used to climb over the walls to see. lemon trees, on a roof. I didn’t believe her. she drew it for me in the dust',
  'I told her about the well in Thistledown, and the night I counted every star I could see. I got to four hundred and eleven and fell asleep',
  'she said she’d like to see a sky like that. I said I’d like to show her. then we both went very quiet'
 ],act:{v:'asleep beside Aurora'},next:'d26a'});

/* ---------- DAY 26 ---------- */
D('d26a',{cp:true,stamp:'DAY 26 · MORNING · Calder',say:[
  'a messenger came to the temple ruins this morning. a boy. thin as a rake',
  F(pell,'it was Felix. FELIX. he’d been looking for three days. he hugged me so hard my wound opened. he didn’t care. neither did I'),
  F(pell,'he says everyone in the Legion is talking about the Calder Boy who’s hiding the princess. he says my name is getting famous. he says he’s telling everyone he taught me everything'),
  F(function(s){return !pell(s)},'for a second I thought it was Felix. it wasn’t. but it could have been. he had the same grin. he wanted a coin for his news. I gave him a fig'),
  'Alexander has announced the Triumph for four days from now. every citizen must attend. the princess will be paraded in chains',
  'Aurora heard that. her jaw went tight. she didn’t say anything. she didn’t have to',
  'he’s offering a pardon to anyone who gives her up',
  'we have four days'
 ],ask:[
  C('Plan an ambush at the Triumph.','d26_ambush',{fx:{cunning:1,courage:1},set:{finale:'ambush'},tag:'Planned an ambush for the Triumph'}),
  C('Plan to leave the city.','d26_leave',{fx:{cunning:2},set:{finale:'leave'},tag:'Planned to leave Calder'}),
  C('Plan to rally the gladiators.',G(function(s){return s.stats.mercy>=3},'d26_rally','d26_nobody'),{fx:{mercy:1},set:{finale:'rally'},tag:'Planned to rally the gladiators',hint:'They need to trust you'})
 ]});
D('d26_ambush',{say:[
  'we drew a map in the dust of the square. every guard post, every stair, every gate',
  'I used pebbles for guards. Aurora used figs for the important ones. I ate one by accident. it was a captain. we had to start again',
  'Aurora knows the city like her own palm. I know how men fight. we’re one whole plan between us',
  'I’ll write tonight'
 ],act:{v:'drawing maps in the dust'},next:'d26n'});
D('d26_leave',{say:[
  'the water gate is rusted tight. the main gate is closed. the old tunnel behind the temple is blocked',
  'Aurora says there’s a goat track over the hills. I said I’m an expert in goats. she said that was the first useful thing I’d said all day',
  'every route has a risk',
  'she drew every route on a strip of linen, the old passages too, and pressed it into my hands. “If we run, we run my father’s way.”',
  GET('tunnelmap'),
  'I’ll write tonight'
 ],act:{v:'scouting escape routes'},next:'d26n'});
D('d26_rally',{say:[
  'forty of us came to Calder. the survivors are scattered through the camps',
  'I spent the day moving between the barracks, whispering. some listened. some didn’t',
  'some of them knew me. “the Boy at the Gate.” “the one who spared Brutus.” “the one who fell in the trough.” I’d rather be known for the first two',
  'an old gladiator gave me an iron token stamped with a broken chain. “Show this in the square,” he said. “We’ll know.”',
  GET('token'),
  'I’ll write tonight'
 ],act:{v:'whispering through the camps'},next:'d26n'});
D('d26_nobody',{say:[
  'I went to three barracks. nobody answered',
  'half of them looked at me like I was a ghost, the other half like I was bait',
  'one of them threw a sandal at me. I kept it. it’s a good sandal',
  'I don’t think they trust me. maybe I haven’t earned it',
  'I’ll write tonight'
 ],act:{v:'walking back through the dark'},next:'d26n'});
D('d26n',{stamp:'DAY 26 · NIGHT · Calder',night:true,say:[
  'we’re running low again',
  'Aurora is awake. I can tell because she’s too still. people who are asleep fidget. Atticus taught me that, when I used to pretend to sleep to get out of chores',
  'I think she’s afraid. I am, too'
 ],act:{v:'asleep in the ruins'},next:'d27a'});

/* ---------- DAY 27 ---------- */
D('d27a',{cp:true,stamp:'DAY 27 · MORNING · Calder',say:[
  'Voice, I need to tell you something',
  'I’m fifteen. maybe sixteen now. I was a goat boy. I was a gladiator. now I’m in a ruined temple with a princess',
  'this morning she was braiding her hair with the gold wire, and she had a bit of straw stuck in it, and she was humming her father’s bad song on purpose',
  'and I forgot how to breathe for a second',
  'I think I’m in love with her',
  'is that allowed? is there a rule? Atticus never covered this. he covered goats, barley, mushrooms and which stars are which',
  'she’s watching me write this. she’s smiling a little. she can’t read the tablet. I hope she can’t read the tablet',
  'what do I say?'
 ],ask:[
  C('Tell her how you feel.','d27_tell',{fx:{heart:2},set:{romance:true},tag:'Told Aurora how he felt'}),
  C('Give her Atticus’s amulet.','d27_amulet',{need:'amulet',fx:{heart:2,mercy:1},set:{romance:true,amulet:true},tag:'Gave Aurora the amulet'}),
  C('Stay quiet. There’s work to do.','d27_quiet',{fx:{cunning:1,heart:-1},tag:'Kept his feelings to himself'})
 ]});
D('d27_tell',{say:[
  'I told her. I didn’t say it well. I started three times. the second time I talked about barley by accident',
  'then I said, “you’re the first person who has looked at me like I was more than a number.”',
  A('“My name is Aurora,” she said. “Not Princess. Not Highness.”'),
  'I said it. she said mine back. like a tiny spell',
  'she took my hand. I almost died. I wasn’t worried about dying but it was a close thing'
 ],act:{v:'sitting very still'},next:'d27n'});
D('d27_amulet',{say:[
  'I took off Atticus’s amulet and held it out. “From the old man who raised me. it’s all I have.”',
  LOSE('amulet'),
  'my hand was shaking. the little sword was swinging on its string like it was nervous too',
  A('“A little sword,” she said, turning it over. “Everyone in Calder gives gold. You gave me the one thing you own.”'),
  'she put it around her neck. it looks better on her. Atticus would have approved. he was always a sucker for people who smiled at goats'
 ],act:{v:'sitting very still'},next:'d27n'});
D('d27_quiet',{say:[
  'I said we should check the supplies',
  'she smiled and said, “You are the worst romantic I have ever met, and also exactly the most useful.”',
  'I spent the day counting grain. I counted it three times. it was the same every time. I kept losing count when she walked past'
 ],act:{v:'counting supplies'},next:'d27n'});
D('d27n',{stamp:'DAY 27 · NIGHT · Calder',night:true,say:[
  'the stars are bright over the broken roof',
  'I showed her the Shepherd and the Plough and Nobody’s. she said Nobody’s is her favourite. I didn’t tell her Atticus just forgot the name',
  'she’s asleep against my shoulder. I’m not going to move'
 ],act:{v:'asleep beside Aurora'},next:'d28a'});

/* ---------- DAY 28 ---------- */
D('d28a',{cp:true,stamp:'DAY 28 · MORNING · Calder',say:[
  'Aurora is thinking about the Triumph. she has a pattern when she thinks. she traces lines on her palm',
  'she’s been doing it since sunrise. her palm must be a map of the whole world by now',
  A('“Alexander will hold it in the great square,” she said. “At noon. In front of the old throne.”'),
  A('“I do not want to hide any more,” she said. “I do not want to be rescued.”'),
  'she looked at me. “I want to be a queen.”',
  'she said it like she was surprised to hear it. then she said it again, more slowly, like she was trying it on',
  'I don’t know what to say. I’m a goat boy. I know about goats'
 ],ask:[
  C('Stand beside her in the square.','d28_stand',{fx:{courage:2,heart:1},tag:'Promised to stand beside Aurora'}),
  C('Lead the attack on the guards.','d28_attack',{fx:{courage:2,cunning:1,health:-1},tag:'Promised to lead the attack'}),
  C('Find the gladiators. Make them an army.',G(function(s){return s.stats.mercy>=3},'d28_army','d28_few'),{fx:{mercy:1},tag:'Tried to raise an army of gladiators',hint:'Needs earned trust'})
 ]});
D('d28_stand',{say:[
  '“Beside,” she said. “Not behind. Not in front.”',
  'I said beside. we shook on it, like merchants',
  'then she didn’t let go of my hand for a while, which is not how merchants do it',
  'I’ll write tonight'
 ],act:{v:'preparing'},next:'d28n'});
D('d28_attack',{say:[
  'I drew the plan in the dust. three squads, two gates, one signal',
  'the signal is a whistle. I can’t whistle. I practised all afternoon. I sound like a kettle with a cold',
  'Aurora watched me and said nothing. when I looked up she was smiling',
  F(pell,'then Felix turned up with a sack of weapons he swears he found. there was a real gladius in it. he gave it to me'),
  GET('gladius',pell),
  'I’ll write tonight'
 ],act:{v:'preparing'},next:'d28n'});
D('d28_army',{say:[
  'I went from barracks to barracks. some listened',
  'I told them about the farm on the salt plain. the girl with the loaf. the princess who had to hide under an altar in her own city. I don’t make good speeches. I just told them what happened',
  'Brutus was waiting at the third. he said, “Little rat. I wondered when you’d come.”',
  F(spared,'“I owe you a debt,” he said. “I always pay.”'),
  'he pressed an iron token stamped with a broken chain into my hand. “Show it in the square, and we come.”',
  GET('token'),
  'we have twenty. maybe thirty. I’ll write tonight'
 ],act:{v:'preparing'},next:'d28n',fxOnEnter:{mercy:1}});
D('d28_few',{say:[
  'I tried. three barracks. four men',
  'one of them is very old. one of them is very young. one of them is very drunk. the fourth is a cook',
  'it isn’t an army. it’s a very brave dinner party',
  'I’ll write tonight'
 ],act:{v:'preparing'},next:'d28n'});
D('d28n',{stamp:'DAY 28 · NIGHT · Calder',night:true,say:[
  'we ate everything we had. there was no point in saving it',
  'it was a feast. barley, three figs, half an onion and the last of the wine. Aurora made a toast. “To goats.” I nearly cried',
  'tomorrow and the day after. that’s all we have left'
 ],act:{v:'asleep beside Aurora'},next:'d29a'});

/* ---------- DAY 29 ---------- */
D('d29a',{cp:true,stamp:'DAY 29 · MORNING · The Eve of the Triumph',say:[
  'tomorrow',
  'the whole city is busy. they’re hanging red banners from every window. the Legion is sweeping the streets. there’s a man painting gold on the throne in the square, very carefully, with a tiny brush',
  'it’s all for Alexander. it makes me want to throw up',
  'Aurora is checking her knife, again and again, like a prayer',
  'I’ve laid out what I have: a blade, a cloak, forty hard-won lessons from Titus, one stolen helmet',
  'and a voice. you. I’ve talked to you every day for a month',
  'you’ve been there for all of it. the well. the road. the sand. the temple',
  'the whole thing feels like a dream. sometimes I think I’ll wake up in Thistledown with General attacking my red blanket',
  'what should I do with the last day?'
 ],ask:[
  C('Train. Sharpen. Be ready to fight.','d29_train',{fx:{courage:2,prov:-1},tag:'Spent the last day training'}),
  C('Scout the square one last time.','d29_scout',{fx:{cunning:2,health:-1},tag:'Scouted the square before the Triumph'}),
  C('Rest. Eat. Save your strength.','d29_rest',{fx:{health:3,prov:-1},tag:'Rested on the eve of the Triumph'})
 ]});
D('d29_train',{say:[
  'I drilled until my hands bled. Titus’s voice in my ears. “Feet apart.”',
  'Atticus’s voice too. “The sand takes the ones who plant them.” I finally understand what it means. you have to keep moving. in a fight and in everything',
  'Aurora trained with me. she’s better with a knife than I am. she enjoyed telling me that',
  'I’ll write tonight'
 ],act:{v:'training in the ruins'},next:'d29n'});
D('d29_scout',{say:[
  'I walked the square with my hood up. I counted guards. I counted doors. I counted the steps to the throne. thirty-one. of course it’s thirty-one',
  'a man selling roasted nuts tried to sell me roasted nuts. I bought some. it seemed suspicious not to. they were excellent',
  'I’ll write tonight'
 ],act:{v:'scouting the square'},next:'d29n'});
D('d29_rest',{say:[
  'I slept in the afternoon like a cat. a cat on a horse trough',
  'when I woke Aurora had made soup. it was terrible. I had three bowls',
  'she watched me eat it with her chin on her hands. she said a princess has never made soup before. I said I could tell. she threw a spoon at me',
  'I’ll write tonight'
 ],act:{v:'resting'},next:'d29n'});
D('d29n',{stamp:'DAY 29 · NIGHT · The Eve of the Triumph',night:true,say:[
  'the bells are tuning. I can hear them from the ruins. bong. bong. bonnng. one of them is badly out of tune. it sounds like a cow',
  'Aurora kissed me on the cheek. then she looked away fast',
  'I’m not going to sleep at all tonight. I don’t care',
  'whatever happens tomorrow, Voice. thank you'
 ],act:{v:'asleep, finally'},next:'d30a'});

/* ---------- DAY 30: the final choice ---------- */
D('d30a',{cp:true,stamp:'DAY 30 · MORNING · The Great Square of Calder',say:[
  Y('Every bell in the city is ringing.'),
  'the Triumph is starting',
  'we’re in the crowd. thousands of faces. Aurora has her hood up. her hand is in mine',
  'the square is packed so tight I can feel the man behind me breathing on my neck. he had onions for breakfast. of course he did',
  'red banners everywhere. soldiers on every roof. the sun is very bright and very hot and the sky is a perfect blue, like it doesn’t know what kind of day it is',
  'Alexander is on a platform in front of the old throne. red cloak, a sword that costs more than my village, a face that has never had to ask twice',
  F(function(s){return s.flags.amulet},'Atticus’s amulet is on a cord around Aurora’s neck. she’s holding it like a lucky stone'),
  'then Alexander sees us. he smiles. “Thirty-one,” he says. “The Calder Boy.”',
  'the crowd goes quiet. all of it. ten thousand people, silent. I can hear a pigeon',
  '“You’ve done the Empire a great service. Give me the girl and the rudis is yours. Today. Before the sun is high.”',
  'or keep her and be a number again',
  'everyone is looking at me, Voice. the soldiers. Aurora. the old gods on the walls',
  'this is the last choice I’ll make as a boy. what do I do?'
 ],ask:[
  C('Challenge Alexander to single combat.',G(function(s){return s.stats.courage>=6&&s.stats.health>=5},'d30_duelwin','d30_duellose'),{need:'gladius',tag:'Challenged Alexander',hint:'Courage and health decide this'}),
  C('Run. Take her through the tunnels.',G(function(s){return s.stats.cunning>=5},'d30_flee_ok','d30_flee_fail'),{need:'tunnelmap',tag:'Ran with Aurora',hint:'Cunning decides this'}),
  C('Hold up the broken-chain token.','d30_revolt',{need:'token',tag:'Rallied the gladiators'}),
  C('Hand her over for freedom.','d30_sold',{fx:{cunning:1,mercy:-2,heart:-3},tag:'Sold Aurora for the rudis'})
 ]});
D('d30_duelwin',{say:[
  'I stepped forward. “I challenge you. On the sand, by the old laws.”',
  'my voice didn’t crack. for the first time in my whole life, at the most important moment, my voice did not crack',
  'a commander who refuses a gladiator in front of his own men looks afraid. he knew it. his jaw did a thing',
  'the square. a ring of soldiers, ten thousand people on the roofs. Alexander drew his sword',
  'I won’t describe the fight. you were in every step of it. Titus’s feet. Atticus’s patience. Brutus’s lesson about pride',
  'okay, one detail. at one point he slipped on a flower someone threw. I didn’t plan that. I’m taking credit anyway',
  'he went down with his sword in the dust and my blade at his chin. for the first time in his life he didn’t know what to say',
  'the Legion looked at their commander, then at me. one dropped his shield. then another',
  'that night the Legion’s armourers dressed me in gold. Alexander’s own parade armour, a crest like a fire, a shield with the sun on it. it fit like it had been waiting for someone else and settled for me',
  FORM(5),
  'Felix says I look like a very expensive teapot. he cried while he said it',
  'Aurora was crowned on the temple steps with a ring of gold wire, in front of both armies',
  'then she asked me to stand beside her. not behind. beside',
  'Atticus would have laughed. then he’d have cried first'
 ],end:{title:'THE CHAMPION OF CALDER',blurb:'You faced the commander on the sand and beat him in front of his own army. The city kept its crown, and the boy from the goat village stood at the queen’s side.'}});
D('d30_duellose',{say:[
  'I stepped forward. “I challenge you.”',
  'Alexander smiled. he drew his sword. I drew mine. I thought I was ready',
  'he was faster than Brutus. he was better than Titus. he’d done this for thirty years',
  'I got one cut in. just one. on his cheek. I hope it scars. I hope every time he looks in a mirror he thinks of a goat boy',
  'then the floor came up very fast'
 ],next:'d30_fall'});
D('d30_flee_ok',{say:[
  'we ran',
  'Aurora threw her cloak over the nearest guard’s head and I pulled her through the crowd, and the crowd, Voice, the crowd LET us. they closed up behind us like water',
  'the tunnels were narrower than the map. there were rats. Aurora named one. she named it Alexander',
  'we came out under the wall into the river, and the river carried us a long way from everyone',
  'Alexander stood in the square with the Triumph ruined and no princess to march',
  'we’re on a hill now. Aurora is laughing. I had never heard her laugh like this and it’s the best sound in the world',
  F(pell,'Felix found us at the river. he says he followed the smell of heroism. it was mostly the river'),
  F(spared,'Brutus waited at a ford with two horses and a terrible grin. “Debt paid,” he said'),
  'we’re going north. mountains. somewhere with no walls',
  'I left the shackles and the old armour on a step by the tunnel mouth. Aurora gave me her travelling cloak. the sun is going down over the hills and it’s the first sunset in thirty days that I’ve watched without a wall in it',
  FORM(6),
  'I’m free, Voice. no number. no wooden sword',
  'we’re going to stop in Thistledown on the way. I want Atticus to meet her. I want General to attack her red cloak. I want to count the loaves',
  'thank you for answering. I’ll keep carving, if you’ll keep listening'
 ],end:{title:'THE LONG ROAD NORTH',blurb:'You chose the quiet door and walked through it together. No crown and no chains, only a road, a river and a name that is your own.'}});
D('d30_flee_fail',{say:[
  'we ran',
  'the tunnel was narrower than I remembered. I took the wrong turn. a dead end',
  'Alexander was waiting at the end of the passage like he’d read my mind',
  'Aurora pushed me behind her. the princess pushed the gladiator behind her',
  'I have a blade at my chest and I’m laughing and I don’t know why',
  '“Brave,” said Alexander. “And wasteful.”'
 ],next:'d30_fall'});
D('d30_revolt',{say:[
  'I didn’t lift my sword. I held up the iron token so the sun caught the broken chain',
  'I turned to the gladiators standing behind Alexander. forty of us. forty numbers',
  '“Brothers,” I said. I had only ever said that word out loud to one person',
  '“They told us the gate was the price of our freedom. They lied. The price of our freedom is each other.”',
  'nobody moved. the pigeon moved. that was it',
  'then someone stepped out of the line',
  F(spared,'it was Brutus. he walked to Alexander’s feet and dropped his sword. “Not for you,” he said'),
  F(function(s){return !spared(s)},'it was a gladiator I’d never spoken to. he dropped his sword and said nothing. he looked terrified and proud'),
  'then one by one. forty swords hit the stone. it sounded like bells. better than bells',
  'the Legion’s own soldiers didn’t know whose side to take. many looked like they’d been waiting for permission to stop',
  'Alexander ran. a man in a red cloak, running through a square with nobody chasing him',
  'nobody had to die. the gladiators opened the granaries. remember Aurora’s father’s grain? there was a wall of it',
  'Aurora stood in the square and said, “Calder is a free city. Anyone who wishes to stay may be a citizen. Anyone who wishes to go may take bread.”',
  'Titus found a set of gold parade armour in Alexander’s abandoned tent and made me put it on. “People need to see what a free man looks like,” he said. I look like a statue. a statue that can’t stop grinning',
  FORM(5),
  'they’re calling me Marshal of the Gate. we’re building a school there. a place that teaches children how to hold a sword and how to put it down',
  'Titus will be the trainer. he cried. he said it was smoke. there was no smoke'
 ],end:{title:'THE FREE CITY',blurb:'You never raised your sword. You raised the people who had been made to carry them, and a city that was meant to fall became one that chose to open its gates.'}});
D('d30_sold',{say:[
  'I gave her to him. I didn’t look at her. I looked at the floor',
  'she didn’t cry. she said one word. “Henry.” that’s all',
  'the rudis was the lightest thing I ever held. a stick',
  'they gave me a purse, a horse, a house in a town I’ve never heard of',
  'I’m free. completely. nobody to command me. no number',
  'the house has a garden. I planted barley. it came up crooked',
  'but every night at dusk I put the tablet on the table and the wax stays blank. I wanted to say something to you, Voice. I couldn’t think what',
  'the Triumph was held at noon. I heard the crowd from the hills',
  'maybe one day I’ll ask the tablet for a second chance. I don’t think it works that way'
 ],end:{title:'A STICK OF WOOD',blurb:'You took the freedom you were offered. It cost exactly one person, and you will carry the price of it every quiet evening that follows.'}});
D('d30_fall',{say:[
  A('Voice. This is Aurora. Henry cannot hold the stylus.'),
  A('He fell in the passage. He was not afraid. He said he heard you every day, and that it was enough.'),
  A('He made me promise to tell you the goat joke. I will not. It is a terrible joke. But I am smiling, and he would want you to know that.'),
  A('Alexander did not take me. My father’s grain fed the city through the winter, and the city remembered who I was.'),
  A('In the Temple of the Dawn there is a new statue. A boy with a wooden sword, and a goat at his feet.'),
  {if:function(s){return s.flags.amulet},w:'anwen',t:'I wear the little bronze sword every day.'},
  A('Thank you for answering him.')
 ],end:{title:'SAND REMEMBERS',blurb:'You fell short, but not for nothing. The princess lived, the city remembered, and a boy who began as a number is now a statue with a goat at his feet.'}});
})();
