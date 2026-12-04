/* Days 23-30: hiding, the Triumph, and the five endings */
(function(){
var pell=function(s){return s.flags.pell==='ally'};
var spared=function(s){return s.flags.borga==='spared'};
var closeAnwen=function(s){return s.stats.heart>=4};

/* ---------- DAY 23 ---------- */
D('d23a',{cp:true,stamp:'DAY 23 · MORNING · Beneath the Altar',say:[
  'boots above us. dozens of them. Alexander’s men are searching the temple',
  A('“Quiet,” Aurora whispered. “They do this every morning.”'),
  'we sat in the dark for hours. a trickle of dust fell on my head every time someone walked over us',
  'then a voice, close to the altar. “Nothing here, Legate.”',
  'then Alexander’s voice. “Burn it.”',
  'smoke is coming under the door. what do we do?'
 ],ask:[
  C('Stay hidden. Breathe through wet cloth.',G(function(s){return s.stats.health>=6},'d23_stay','d23_choke'),{fx:{prov:-1},tag:'Stayed hidden in the smoke',hint:'Health decides'}),
  C('Break out through the tunnel.',G(function(s){return s.stats.cunning>=3},'d23_tunnel','d23_trapped'),{tag:'Broke out through the tunnel',hint:'Needs cunning'}),
  C('Surrender to Alexander.','d23_surrender',{fx:{heart:-2,mercy:-1},tag:'Considered surrendering'})
 ]});
D('d23_stay',{say:['I soaked my shirt in the wine and tied it round both our faces','the smoke came and went. my eyes streamed. Aurora counted my pulse out loud','it burned out before it burned in. we lived','the door above us is a cinder and a hole, but the room underneath held'],act:{v:'waiting out the smoke'},next:'d23n'});
D('d23_choke',{say:['I held the wet shirt over both our faces. the smoke thickened','I couldn’t breathe. Aurora was crying. she hasn’t cried once','I think I held on for a long time. I can’t remember when I stopped'],death:{t:'Henry died in the smoke beneath the altar.'}});
D('d23_tunnel',{say:['Aurora showed me the tunnel behind the altar, three feet wide, low as a coffin','we crawled for what felt like hours, her knife in front, my hands on her heels','she scratched every turn onto a strip of linen as we went. “My father’s passages,” she said. “Half the city is hollow.” then she gave it to me',GET('tunnelmap'),'we came out in a dry well on the edge of the city. we’re alive. the temple is burning behind us'],act:{v:'crawling through the tunnel'},next:'d23n_out'});
D('d23n_out',{stamp:'DAY 23 · NIGHT · The Dry Well',night:true,fxOnEnter:{prov:1},say:['we’re in a well on the edge of the city. it’s dry. it’s raining','Aurora is shivering. I gave her my cloak. she gave it back. I gave it again. she took it'],act:{v:'asleep in the well'},next:'d24a'});
D('d23_trapped',{say:['the tunnel was blocked. we dug at the rubble with our hands','smoke curled in','I held Aurora’s hand until it wasn’t shaking anymore'],death:{t:'Henry and Aurora were caught in the tunnel.'}});
D('d23_surrender',{say:['I stood up. my voice shook. “I’ll come out.”',A('“Don’t,” Aurora said. “Henry. Don’t.”'),'I opened the hatch. the light was blinding','Alexander was waiting with a smile and a sword. “Thirty-one,” he said. “I knew you’d be sensible.”','I don’t know why I did that'],death:{t:'Henry surrendered to Alexander.'}});
D('d23n',{stamp:'DAY 23 · NIGHT · Beneath the Altar',night:true,fxOnEnter:{prov:1},say:['the smoke’s gone. the room is black and warm and quiet','Aurora put her hand over mine for a moment. neither of us said anything'],act:{v:'asleep beneath the altar'},next:'d24a'});

/* ---------- DAY 24 ---------- */
D('d24a',{cp:true,stamp:'DAY 24 · MORNING · Calder',say:[
  'rain all night. the city smells of wet ash',
  'Aurora cleaned the wound on my side with wine and her own thread. she didn’t flinch. I did',
  A('“You are very bad at lying,” she said. “Even to yourself.”'),
  'she told me about her father. how he taught her to read maps before she could read letters. how he hid grain in the walls',
  A('“I am the last of Calder,” she said. “If I run, there is no Calder.”'),
  'I think she’s going to try something dangerous. what do I tell her?'
 ],ask:[
  C('Fight. Calder deserves a queen.','d24_fight',{fx:{courage:2,heart:1},set:{anwenplan:'fight'},tag:'Urged Aurora to fight for Calder'}),
  C('Run. Live to fight later.','d24_run',{fx:{cunning:1,heart:1},set:{anwenplan:'run'},tag:'Urged Aurora to run and live'}),
  C('Rally the survivors.','d24_rally',{fx:{mercy:2,heart:1},set:{anwenplan:'rally'},tag:'Urged Aurora to rally the survivors'})
 ]});
D('d24_fight',{say:[A('“A queen,” she said, trying it on. “I do not think I am one.”'),'“you don’t have to be,” I said. “you only have to stand up first.”','she’s cleaning my wound again. I’ll write tonight'],act:{v:'binding his wound'},next:'d24n'});
D('d24_run',{say:[A('“Run,” she said. she tasted the word like something sour. “My father would hate it.”'),'“your father is dead,” I said. “you aren’t.” I regretted it right away. she didn’t say anything for a long time','she’s cleaning my wound again. I’ll write tonight'],act:{v:'binding his wound'},next:'d24n'});
D('d24_rally',{say:[A('“There are people in the cellars,” she said slowly. “Bakers. Priests. Children.”'),'“they need someone,” I said. “they need you.”','she’s cleaning my wound again. I’ll write tonight'],act:{v:'binding his wound'},next:'d24n'});
D('d24n',{stamp:'DAY 24 · NIGHT · Calder',night:true,say:['we ate cold barley and dried figs and watched the rain through the cracked door','I told her about Atticus’s joke about the goat. she laughed. it startled both of us'],act:{v:'asleep, side by side'},next:'d25a'});

/* ---------- DAY 25 ---------- */
D('d25a',{cp:true,stamp:'DAY 25 · MORNING · Calder',say:[
  'we’re out of grain',
  'Aurora is thin. I’m thinner. the supplies went faster than we planned',
  A('“There is a granary,” she said. “My father’s. Hidden under the old watchtower. The Legion has not found it.”'),
  'it’s across the city. through the Legion’s patrols',
  'it’s either that or starve',
  'what do I do?'
 ],ask:[
  C('Go to the granary at night.',G(function(s){return s.stats.cunning>=3},'d25_night','d25_patrol'),{tag:'Crept to the granary at night',hint:'Patrols are thick'}),
  C('Go in disguise as a legionary.',G(function(s){return s.stats.courage>=3},'d25_disguise','d25_patrol'),{need:'cloak',tag:'Went to the granary as a legionary',hint:'Takes nerve'}),
  C('Wait. Ration what you have.','d25_wait',{fx:{prov:-1,health:-1},tag:'Waited and rationed'})
 ]});
D('d25_night',{say:['I slipped through three streets and a drain','the granary was exactly where she said. a sack on each shoulder, a third in my teeth. I felt like a goat','I came back before dawn with enough for two weeks'],act:{v:'carrying grain through the dark'},fxOnEnter:{prov:5},next:'d25n'});
D('d25_disguise',{say:['I put on the red cloak and the helmet. the helmet still smells like feet','a patrol nodded to me. I nodded back. I was so scared my teeth hurt','I came back with a handcart and a stiff neck and enough grain for two weeks'],act:{v:'hauling grain'},fxOnEnter:{prov:5},next:'d25n'});
D('d25_patrol',{say:['a patrol turned the corner. I froze. they didn’t','a spear, a shout. I ran. I dropped the sacks','I came back with an arrow in my calf and nothing else'],act:{v:'hiding with a wounded leg'},next:'d25n_hurt'});
D('d25n_hurt',{stamp:'DAY 25 · NIGHT · Calder',night:true,say:['Aurora cut the arrow out with her knife. I bit down on a belt','she didn’t say anything about the grain. she just held my hand'],act:{v:'asleep, feverish'},next:'d26a',fxOnEnter:{health:-3,prov:1}});
D('d25_wait',{say:['we ate a little less. then a little less than that','Aurora kept the biggest piece for me. I kept it for her. we ended up splitting it again'],act:{v:'resting in the dark'},next:'d25n'});
D('d25n',{stamp:'DAY 25 · NIGHT · Calder',night:true,say:['we ate and talked','she told me about the rooftop garden she used to climb over the walls to see. I told her about the well in Thistledown'],act:{v:'asleep beside Aurora'},next:'d26a'});

/* ---------- DAY 26 ---------- */
D('d26a',{cp:true,stamp:'DAY 26 · MORNING · Calder',say:[
  'a messenger came to the temple ruins this morning. a boy. thin as a rake',
  'Felix? no. it wasn’t Felix. but it could have been',
  F(pell,'Felix found us, actually. he’d been looking for three days. he says everyone in the Legion is talking about the Calder Boy who’s hiding the princess'),
  'Alexander has announced the Triumph for four days from now. every citizen must attend. the princess will be paraded in chains',
  'he’s offering a pardon to anyone who gives her up',
  'we have four days'
 ],ask:[
  C('Plan an ambush at the Triumph.','d26_ambush',{fx:{cunning:1,courage:1},set:{finale:'ambush'},tag:'Planned an ambush for the Triumph'}),
  C('Plan to leave the city.','d26_leave',{fx:{cunning:2},set:{finale:'leave'},tag:'Planned to leave Calder'}),
  C('Plan to rally the gladiators.',G(function(s){return s.stats.mercy>=3},'d26_rally','d26_nobody'),{fx:{mercy:1},set:{finale:'rally'},tag:'Planned to rally the gladiators',hint:'They need to trust you'})
 ]});
D('d26_ambush',{say:['we drew a map in the dust of the square. every guard post, every stair, every gate','Aurora knows the city like her own palm. I know how men fight. we’re one whole plan between us','I’ll write tonight'],act:{v:'drawing maps in the dust'},next:'d26n'});
D('d26_leave',{say:['the water gate is rusted tight. the main gate is closed. the old tunnel behind the temple is blocked','Aurora says there’s a goat track over the hills. every route has a risk','she drew every route on a strip of linen, the old passages too, and pressed it into my hands. “If we run, we run my father’s way.”',GET('tunnelmap'),'I’ll write tonight'],act:{v:'scouting escape routes'},next:'d26n'});
D('d26_rally',{say:['forty of us came to Calder. the survivors are scattered through the camps','I spent the day moving between the barracks, whispering. some listened. some didn’t','an old gladiator gave me an iron token stamped with a broken chain. “Show this in the square,” he said. “We’ll know.”',GET('token'),'I’ll write tonight'],act:{v:'whispering through the camps'},next:'d26n'});
D('d26_nobody',{say:['I went to three barracks. nobody answered','half of them looked at me like I was a ghost, the other half like I was bait','I don’t think they trust me. maybe I haven’t earned it','I’ll write tonight'],act:{v:'walking back through the dark'},next:'d26n'});
D('d26n',{stamp:'DAY 26 · NIGHT · Calder',night:true,say:['we’re running low again','Aurora is awake. I think she’s afraid. I am, too'],act:{v:'asleep in the ruins'},next:'d27a'});

/* ---------- DAY 27 ---------- */
D('d27a',{cp:true,stamp:'DAY 27 · MORNING · Calder',say:[
  'Voice, I need to tell you something',
  'I’m sixteen. I was a goat boy. I was a gladiator. now I’m in a ruined temple with a princess',
  'and I think I’m in love with her',
  'is that allowed?',
  'she’s watching me write this. she’s smiling a little',
  'what do I say?'
 ],ask:[
  C('Tell her how you feel.','d27_tell',{fx:{heart:2},set:{romance:true},tag:'Told Aurora how he felt'}),
  C('Give her Atticus’s amulet.','d27_amulet',{need:'amulet',fx:{heart:2,mercy:1},set:{romance:true,amulet:true},tag:'Gave Aurora the amulet'}),
  C('Stay quiet. There’s work to do.','d27_quiet',{fx:{cunning:1,heart:-1},tag:'Kept his feelings to himself'})
 ]});
D('d27_tell',{say:['I told her. I didn’t say it well. “you’re the first person who has looked at me like I was more than a number.”',A('“My name is Aurora,” she said. “Not Princess. Not Highness.”'),'I said it. she said mine back. like a tiny spell','she took my hand. I almost died. I wasn’t worried about dying but it was a close thing'],act:{v:'sitting very still'},next:'d27n'});
D('d27_amulet',{say:['I took off Atticus’s amulet and held it out. “From the old man who raised me. it’s all I have.”',LOSE('amulet'),A('“A little sword,” she said, turning it over. “Everyone in Calder gives gold. You gave me the one thing you own.”'),'she put it around her neck. it looks better on her. Atticus would have approved. he was always a sucker for people who smiled at goats'],act:{v:'sitting very still'},next:'d27n'});
D('d27_quiet',{say:['I said we should check the supplies. she smiled and said, “You are the worst romantic I have ever met, and also exactly the most useful.”','I spent the day counting grain'],act:{v:'counting supplies'},next:'d27n'});
D('d27n',{stamp:'DAY 27 · NIGHT · Calder',night:true,say:['the stars are bright over the broken roof','she’s asleep against my shoulder. I’m not going to move'],act:{v:'asleep beside Aurora'},next:'d28a'});

/* ---------- DAY 28 ---------- */
D('d28a',{cp:true,stamp:'DAY 28 · MORNING · Calder',say:[
  'Aurora is thinking about the Triumph. she has a pattern when she thinks. she traces lines on her palm',
  A('“Alexander will hold it in the great square,” she said. “At noon. In front of the old throne.”'),
  A('“I do not want to hide any more,” she said. “I do not want to be rescued.”'),
  'she looked at me. “I want to be a queen.”',
  'I don’t know what to say. I’m a goat boy. I know about goats'
 ],ask:[
  C('Stand beside her in the square.','d28_stand',{fx:{courage:2,heart:1},tag:'Promised to stand beside Aurora'}),
  C('Lead the attack on the guards.','d28_attack',{fx:{courage:2,cunning:1,health:-1},tag:'Promised to lead the attack'}),
  C('Find the gladiators. Make them an army.',G(function(s){return s.stats.mercy>=3},'d28_army','d28_few'),{fx:{mercy:1},tag:'Tried to raise an army of gladiators',hint:'Needs earned trust'})
 ]});
D('d28_stand',{say:['“Beside,” she said. “Not behind. Not in front.”','I said beside. we shook on it, like merchants','I’ll write tonight'],act:{v:'preparing'},next:'d28n'});
D('d28_attack',{say:['I drew the plan in the dust. three squads, two gates, one signal','Aurora watched me and said nothing. when I looked up she was smiling',F(pell,'then Felix turned up with a sack of weapons he swears he found. there was a real gladius in it. he gave it to me'),GET('gladius',pell),'I’ll write tonight'],act:{v:'preparing'},next:'d28n'});
D('d28_army',{say:['I went from barracks to barracks. some listened','Brutus was waiting at the third. he said, “Little rat. I wondered when you’d come.”',F(spared,'“I owe you a debt,” he said. “I always pay.”'),'he pressed an iron token stamped with a broken chain into my hand. “Show it in the square, and we come.”',GET('token'),'we have twenty. maybe thirty. I’ll write tonight'],act:{v:'preparing'},next:'d28n',fxOnEnter:{mercy:1}});
D('d28_few',{say:['I tried. three barracks. four men','it isn’t an army. it’s a very brave dinner party','I’ll write tonight'],act:{v:'preparing'},next:'d28n'});
D('d28n',{stamp:'DAY 28 · NIGHT · Calder',night:true,say:['we ate everything we had. there was no point in saving it','tomorrow and the day after. that’s all we have left'],act:{v:'asleep beside Aurora'},next:'d29a'});

/* ---------- DAY 29 ---------- */
D('d29a',{cp:true,stamp:'DAY 29 · MORNING · The Eve of the Triumph',say:[
  'tomorrow',
  'Aurora is checking her knife, again and again, like a prayer',
  'I’ve laid out what I have: a blade, a cloak, forty hard-won lessons from Titus, one stolen helmet',
  'and a voice. you. I’ve talked to you every day for a month',
  'the whole thing feels like a dream. the well. the road. the sand. the temple',
  'what should I do with the last day?'
 ],ask:[
  C('Train. Sharpen. Be ready to fight.','d29_train',{fx:{courage:2,prov:-1},tag:'Spent the last day training'}),
  C('Scout the square one last time.','d29_scout',{fx:{cunning:2,health:-1},tag:'Scouted the square before the Triumph'}),
  C('Rest. Eat. Save your strength.','d29_rest',{fx:{health:3,prov:-1},tag:'Rested on the eve of the Triumph'})
 ]});
D('d29_train',{say:['I drilled until my hands bled. Titus’s voice in my ears. “Feet apart.”','I’ll write tonight'],act:{v:'training in the ruins'},next:'d29n'});
D('d29_scout',{say:['I walked the square with my hood up. I counted guards. I counted doors. I counted the steps to the throne','I’ll write tonight'],act:{v:'scouting the square'},next:'d29n'});
D('d29_rest',{say:['I slept in the afternoon like a cat. when I woke Aurora had made soup. it was terrible. I had three bowls','I’ll write tonight'],act:{v:'resting'},next:'d29n'});
D('d29n',{stamp:'DAY 29 · NIGHT · The Eve of the Triumph',night:true,say:['the bells are tuning. I can hear them from the ruins','Aurora kissed me on the cheek. then she looked away fast'],act:{v:'asleep, finally'},next:'d30a'});

/* ---------- DAY 30: the final choice ---------- */
D('d30a',{cp:true,stamp:'DAY 30 · MORNING · The Great Square of Calder',say:[
  Y('Every bell in the city is ringing.'),
  'the Triumph is starting',
  'we’re in the crowd. thousands of faces. Aurora has her hood up. her hand is in mine',
  'Alexander is on a platform in front of the old throne. red cloak, a sword that costs more than my village, a face that has never had to ask twice',
  F(function(s){return s.flags.amulet},'Atticus’s amulet is on a cord around Aurora’s neck. she’s holding it like a lucky stone'),
  'then Alexander sees us. he smiles. “Thirty-one,” he says. “The Calder Boy.”',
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
D('d30_duelwin',{say:['I stepped forward. “I challenge you. On the sand, by the old laws.”','a commander who refuses a gladiator in front of his own men looks afraid. he knew it. his jaw did a thing','the square. a ring of soldiers, ten thousand people on the roofs. Alexander drew his sword','I won’t describe the fight. you were in every step of it. Titus’s feet. Atticus’s patience. Brutus’s lesson about pride','he went down with his sword in the dust and my blade at his chin. for the first time in his life he didn’t know what to say','the Legion looked at their commander, then at me. one dropped his shield. then another','that night the Legion’s armourers dressed me in gold. Alexander’s own parade armour, a crest like a fire, a shield with the sun on it. it fit like it had been waiting for someone else and settled for me',FORM(5),'Aurora was crowned on the temple steps with a ring of gold wire, in front of both armies','then she asked me to stand beside her. not behind. beside','Atticus would have laughed. then he’d have cried first'],end:{title:'THE CHAMPION OF CALDER',blurb:'You faced the commander on the sand and beat him in front of his own army. The city kept its crown, and the boy from the goat village stood at the queen’s side.'}});
D('d30_duellose',{say:['I stepped forward. “I challenge you.”','Alexander smiled. he drew his sword. I drew mine. I thought I was ready','he was faster than Brutus. he was better than Titus. he’d done this for thirty years','I got one cut in. just one. on his cheek. I hope it scars','then the floor came up very fast'],next:'d30_fall'});
D('d30_flee_ok',{say:['we ran','the tunnels were narrower than the map. there were rats. Aurora named one','we came out under the wall into the river, and the river carried us a long way from everyone','Alexander stood in the square with the Triumph ruined and no princess to march','we’re on a hill now. Aurora is laughing. I had never heard her laugh like this and it’s the best sound in the world',F(pell,'Felix found us at the river. he says he followed the smell of heroism. it was mostly the river'),F(spared,'Brutus waited at a ford with two horses and a terrible grin. “Debt paid,” he said'),'we’re going north. mountains. somewhere with no walls','I left the shackles and the old armour on a step by the tunnel mouth. Aurora gave me her travelling cloak. the sun is going down over the hills and it’s the first sunset in thirty days that I’ve watched without a wall in it',FORM(6),'I’m free, Voice. no number. no wooden sword','thank you for answering. I’ll keep carving, if you’ll keep listening'],end:{title:'THE LONG ROAD NORTH',blurb:'You chose the quiet door and walked through it together. No crown and no chains, only a road, a river and a name that is your own.'}});
D('d30_flee_fail',{say:['we ran','the tunnel was narrower than I remembered. I took the wrong turn. a dead end','Alexander was waiting at the end of the passage like he’d read my mind','Aurora pushed me behind her. the princess pushed the gladiator behind her','I have a blade at my chest and I’m laughing and I don’t know why','“Brave,” said Alexander. “And wasteful.”'],next:'d30_fall'});
D('d30_revolt',{say:['I didn’t lift my sword. I turned to the gladiators standing behind Alexander. forty of us. forty numbers','“Brothers,” I said. I had only ever said that word out loud to one person','“They told us the gate was the price of our freedom. They lied. The price of our freedom is each other.”','nobody moved. then someone stepped out of the line',F(spared,'it was Brutus. he walked to Alexander’s feet and dropped his sword. “Not for you,” he said'),F(function(s){return !spared(s)},'it was a gladiator I’d never spoken to. he dropped his sword and said nothing. he looked terrified and proud'),'then one by one. forty swords hit the stone','the Legion’s own soldiers didn’t know whose side to take. many looked like they’d been waiting for permission to stop','Alexander ran. a man in a red cloak, running through a square with nobody chasing him','nobody had to die. the gladiators opened the granaries. remember Aurora’s father’s grain? there was a wall of it','Aurora stood in the square and said, “Calder is a free city. Anyone who wishes to stay may be a citizen. Anyone who wishes to go may take bread.”','Titus found a set of gold parade armour in Alexander’s abandoned tent and made me put it on. “People need to see what a free man looks like,” he said. I look like a statue. a statue that can’t stop grinning',FORM(5),'they’re calling me Marshal of the Gate. we’re building a school there. a place that teaches children how to hold a sword and how to put it down','Titus will be the trainer. he cried. he said it was smoke'],end:{title:'THE FREE CITY',blurb:'You never raised your sword. You raised the people who had been made to carry them, and a city that was meant to fall became one that chose to open its gates.'}});
D('d30_sold',{say:['I gave her to him. I didn’t look at her. I looked at the floor','she didn’t cry. she said one word. “Henry.” that’s all','the rudis was the lightest thing I ever held. a stick','they gave me a purse, a horse, a house in a town I’ve never heard of','I’m free. completely. nobody to command me. no number','but every night at dusk I put the tablet on the table and the wax stays blank. I wanted to say something to you, Voice. I couldn’t think what','the Triumph was held at noon. I heard the crowd from the hills','maybe one day I’ll ask the tablet for a second chance. I don’t think it works that way'],end:{title:'A STICK OF WOOD',blurb:'You took the freedom you were offered. It cost exactly one person, and you will carry the price of it every quiet evening that follows.'}});
D('d30_fall',{say:[A('Voice. This is Aurora. Henry cannot hold the stylus.'),A('He fell in the passage. He was not afraid. He said he heard you every day, and that it was enough.'),A('Alexander did not take me. My father’s grain fed the city through the winter, and the city remembered who I was.'),A('In the Temple of the Dawn there is a new statue. A boy with a wooden sword, and a goat at his feet.'),A('I wear the little bronze sword every day. Thank you for answering him.')],end:{title:'SAND REMEMBERS',blurb:'You fell short, but not for nothing. The princess lived, the city remembered, and a boy who began as a number is now a statue with a goat at his feet.'}});
})();
