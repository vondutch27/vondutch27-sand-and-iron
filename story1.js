/* Days 1-6: Thistledown, the Ash Road, the House of Cicero */
(function(){
var pell=function(s){return s.flags.pell==='ally'};

D('death_starve',{say:['…','I can’t feel my hands anymore','I’m sorry, Voice. there was nothing left to eat'],death:{t:'Henry starved.'}});
D('death_wounds',{say:['…','it hurts less now','I can hear you. keep talking'],death:{t:'Henry died of his wounds.'}});

/* ---------- DAY 1 ---------- */
D('d1a',{cp:true,stamp:'DAY 1 · MORNING · Thistledown',say:[
  Y('A message has found you. The wax is old, the writing hurried.'),
  'hello?',
  'is this working',
  'Atticus says if you scratch words into wax and say them out loud, something listens',
  'so. hello. my name is Henry',
  'I’m fifteen, I think. nobody wrote the day down',
  'I live in Thistledown. it is mostly goats and mud',
  'I was left at the well when I was a baby. an old man named Atticus found me. bad knees, worse jokes',
  'we have two loaves put by for winter. he counts them every night like they might leave',
  'anyway. if anyone is there…'
 ],ask:[C('Hello, Henry. I can hear you.','d1name')]});

D('d1name',{say:[
  'oh. it WORKS',
  'sorry. I dropped the tablet. Atticus is laughing at me from the doorway',
  'okay. okay. I told you my whole life story and I don’t even know who I’m talking to',
  'Atticus says you should always get a name before you trust anyone. even a voice in the wax',
  'so. what do I call you?'
 ],input:{prompt:'Tell Henry your name',placeholder:'Your name',skip:'Just call me Voice'},next:'d1a2'});

D('d1a2',{say:[
  '{name}',
  '{name}. I like that. I scratched it into the corner of the tablet so I don’t forget',
  'Atticus says it sounds like someone who’s been places. he asked if you’re a ghost. I said probably not',
  'okay {name}, you’re in this now. no backing out',
  'so. the barley has to come in before the rain, and Atticus’s back is bad',
  'but the traders are camped by the river and they pay in coin for fish',
  'what should I do today?'
 ],ask:[
  C('Help Atticus bring in the barley.','d1_harvest',{fx:{prov:1},set:{day1:'harvest'},tag:'Brought in the harvest with Atticus'}),
  C('Fish the river for the traders.','d1_fish',{fx:{prov:2},set:{day1:'fish'},tag:'Fished the river alone',hint:'More food, but far from home'}),
  C('Forage in the woods.','d1_forage',{fx:{prov:1,cunning:1},set:{day1:'forage'},tag:'Foraged in the woods'})
 ]});
D('d1_harvest',{say:['good. Atticus will be happy','he hums when he’s happy. it sounds like a goat with a cold','he gave me the good sickle. the one whose handle doesn’t give you splinters. this is a great honour in Thistledown','I’m going to cut the whole east field before he finishes the west one. he doesn’t know it’s a race yet','he’s waving me over. I’ll write when the sun gets low'],act:{v:'cutting barley with Atticus'},next:'d1e'});
D('d1_fish',{say:['fine. the river it is','Atticus says don’t go past the willows. so naturally I’m going past the willows','the traders have a boat with a striped sail. one of them has a parrot. a real one. it called me a word I won’t repeat','if I catch six fish I can buy Atticus a new knee. or a pie','something just pulled the line. I have to put the tablet down. I’ll write when the sun gets low'],act:{v:'fishing at the river'},next:'d1e'});
D('d1_forage',{say:['berries and mushrooms. I’ll try not to eat the wrong one','Atticus says one mushroom looks like a pie and kills you in a day','I know a blackberry patch nobody else knows about. well. the bears know about it','there are bear prints. old ones. probably old ones','I’m going in. I’ll write when the sun gets low'],act:{v:'foraging in the woods'},next:'d1e'});

D('d1e',{stamp:'DAY 1 · EVENING · Thistledown',say:[
  'Voice',
  'horses',
  'too many for Thistledown',
  F(function(s){return s.flags.day1==='fish'},'I can see the smoke from the river. it’s coming from our side of the hill'),
  F(function(s){return s.flags.day1!=='fish'},'Atticus has gone completely still. he is never still'),
  'he pulled the old amulet out of a hole in the floor and put it in my hand. bronze, shaped like a tiny sword',GET('amulet'),
  'he says “slavers” like it tastes bad. three wagons, torches, men on horses',
  'he says go. he says NOW',
  'what do I do?'
 ],ask:[
  C('Run. Live.','d1_run',{fx:{cunning:1},set:{osric:'left'},tag:'Ran from the raid'}),
  C('Stand beside Atticus.','d1_stand',{fx:{courage:2,health:-2},set:{osric:'stood'},tag:'Stood beside Atticus',hint:'You will be hurt'}),
  C('Hide, then strike.','d1_amb',{fx:{cunning:1,courage:1,health:-1},set:{osric:'amb'},tag:'Set an ambush for the slavers'})
 ]});
D('d1_run',{say:['I ran. out the back, through the barley, into the dry well','I could hear everything','Atticus’s voice, calm like he was selling cheese: “No boy here. Just an old man and a lot of goats.”','then a goat bleated above me and a soldier looked down the well','I climbed out like an obedient fish. Atticus saw me and closed his eyes','I think I ruined his lie','they put iron on my wrists'],next:'d1n'});
D('d1_stand',{say:['I stood','Atticus put a hand on my shoulder. “Feet apart, boy. The sand takes the ones who plant them.” I don’t know what that means','he dropped the first one with a hoe. an old man. then four more came','they beat him until he stopped getting up. he whispered, “Live.”','I took a club in the ribs for my trouble. I’m bleeding a little but I can walk','they put iron on my wrists'],next:'d1n'});
D('d1_amb',{say:['barley sacks. I stayed under them like a mouse','when the first soldier came into the barn alone I hit him behind the knee with a mallet. he went down honking like a goose','I took his knife. then a club found my back','I woke in a cart. Atticus wasn’t in it. they said he was too old to be worth the straw','he was standing at the road as we left. he raised one hand. blessing or goodbye. maybe both'],next:'d1n'});
D('d1n',{stamp:'DAY 1 · NIGHT · The Ash Road',night:true,say:[
  'they put eleven of us in a wagon. there is one bucket. I won’t describe the bucket',
  'the guard says this is the Ash Road because everything ends up at the end of it',
  'I hid the amulet in my cheek. I have to sleep sitting up','Atticus’s amulet is digging into my gum. I don’t care. it’s the only piece of home I have left','if you’re still there, stay. please'],act:{v:'asleep in the wagon'},next:'d2a'});

/* ---------- DAY 2 ---------- */
D('d2a',{cp:true,stamp:'DAY 2 · MORNING · The Ash Road',say:[
  'Voice? you there?',
  'good. the wagon smells like wet dog and fear',
  'next to me is a boy with a chipped tooth and a huge grin. Felix. he’s from somewhere with mountains and he will not stop talking',
  'Felix says we’re going to a ludus. a gladiator school. a place where they teach you to fight for crowds',
  'the guard just dropped one heel of bread through the bars. one. for the two of us',
  'Felix is looking at it. I’m looking at it. he’s pretending he isn’t'
 ],ask:[
  C('Split it with Felix.','d2_share',{fx:{mercy:1,health:-0},set:{pell:'ally'},tag:'Shared bread with Felix',hint:'A friend may matter later'}),
  C('Eat it. Survive first.','d2_keep',{fx:{prov:1,mercy:-1},set:{pell:'rival'},tag:'Kept the bread for himself'}),
  C('Trade it to the guard for answers.','d2_trade',{fx:{cunning:2},set:{pell:'none'},tag:'Traded bread for information'})
 ]});
D('d2_share',{say:['he stared at me like I’d handed him a goat. “You are an idiot,” he said, and ate his half in one bite','then he gave me back a quarter. I no longer understand fractions','he says in a ludus one friend is worth three swords','later, when the guard wasn’t looking, he pressed something into my palm. a bent iron nail he’d worked loose from the wagon boards',GET('nail'),'“For locks,” he whispered. “Every chain has a lock. Every lock has a weak spot.”','now he’s teaching me a mountain song. it has eleven verses and every one is about a cow. the wagon’s rolling. I’ll write tonight'],act:{v:'riding in the wagon'},next:'d2n'});
D('d2_keep',{say:['it was delicious and I hate myself','Felix pretended not to care. his stomach did not','I tell myself that’s how it is now. you eat, you live','the sun is cruel and the road is long. Felix won’t look at me','a man at the back keeps coughing. nobody looks at him either','I’m going to try to sleep sitting up. I’ll write tonight'],act:{v:'riding in the wagon'},next:'d2n'});
D('d2_trade',{say:['I held it up like a coin. the guard laughed. “Smart pup.”','he said the school belongs to a man named Cicero who buys boys the way other men buy horses','he said the first fight is everything. win it and you eat for a year','Felix is staring at me. I think he hates me and wants to be me, both','while he laughed at his own joke I slid a bent nail out of the loose board by his boot. he never noticed',GET('nail'),'a nail is nothing. a nail is also a key, if you’re patient','the wagon’s rolling again. I’ll write tonight'],act:{v:'riding in the wagon'},next:'d2n'});
D('d2n',{stamp:'DAY 2 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:['they stopped at a ford and let us drink from the river like cattle','the guards eat roast hare. we get the smell','I keep my head down. I’m counting stars. Atticus taught me their names','Felix says the stars in the mountains are so close you can hear them. I think Felix lies a lot. I like the lies'],act:{v:'asleep in the wagon'},next:'d3a'});

/* ---------- DAY 3 ---------- */
D('d3a',{cp:true,stamp:'DAY 3 · MORNING · The Ash Road',say:[
  'Voice, the river is deep here and the guards are lazy with the chain',
  'there’s a woman in our wagon, Lucia, with a fever. she hasn’t eaten in two days',
  'I have a heel of crust hidden in my sleeve. it’s all I have',
  F(pell,'Felix is whispering that we could slip the chain at the ford and go for the reeds'),
  F(function(s){return !pell(s)},'one of the guards keeps looking at the loose chain and then at me'),
  'what do I do?'
 ],ask:[
  C('Slip the chain at the ford.',G(function(s){return s.stats.cunning>=1},'d3_slip','d3_shot'),{need:'nail',tag:'Tried to escape at the ford',hint:'Needs a steady hand'}),
  C('Give Lucia your crust.','d3_help',{fx:{prov:-1,mercy:2},set:{teasel:'helped'},tag:'Fed the sick woman'}),
  C('Keep quiet. Keep your food.','d3_quiet',{fx:{prov:0,cunning:1,mercy:-1},set:{teasel:'ignored'},tag:'Kept his head down'})
 ]});
D('d3_slip',{say:['I worked the lock with the bent nail. it came free with a click that sounded like a gunshot','nobody turned','we slid into the reeds. cold water up to my chin','a patrol horn. dogs. I got out on the far bank with nothing but my skin','I walked all day. found a field of turnips and ate three raw. I’m free and I’m terrified'],act:{v:'walking through the wet woods'},next:'d3_free'});
D('d3_free',{say:['I tried to find the road home','I found a road. it was the wrong one. a patrol found me at dusk, sitting in the ditch eating turnips','“Little rat,” the sergeant said, almost kindly. “That’s the third one this month.”','they chained me again. but I ate well for a day. I’m 1 turnip richer'],act:{v:'chained in the wagon'},next:'d3n_fix'});
D('d3n_fix',{stamp:'DAY 3 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:['they gave me a lash for the trouble. only one','I think they’re saving the rest for the ludus'],act:{v:'asleep in the wagon'},next:'d4a'});
D('d3_shot',{say:['the pin stuck. I pulled harder','the chain rang. the whole wagon heard it','an arrow found my shoulder before I felt anything at all','I’m on the ground. the sky is very blue','Atticus would have called me a fool. I think he would have been right'],death:{t:'Henry was shot while trying to escape.'}});
D('d3_help',{say:['I put the crust in her hand and closed her fingers around it. she cried a little. she’s older than Atticus','a guard saw. he laughed. “You’re wasting it, boy.” but he tossed me half an apple','Lucia pressed something into my hand, a little glass bead. “For luck,” she said',GET('bead'),'it’s green with a tiny crack. she says her sister gave it to her. her sister cooks for a rich man somewhere south','Lucia is asleep on my shoulder now. I’m not going to move. I’ll write tonight'],act:{v:'riding in the wagon'},next:'d3n'});
D('d3_quiet',{say:['I looked at my feet. Lucia looked at me','I’m not proud of it. I’m just hungry','she didn’t say anything. that was worse','I watched the river go by and counted fish I couldn’t catch','I’ll write tonight. I need to stop thinking for a while'],act:{v:'riding in the wagon'},next:'d3n'});
D('d3n',{stamp:'DAY 3 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:['the wagon rocks and rocks','Lucia is breathing. I listen to it so I don’t hear my stomach','I think her fever broke a little. or maybe I just want it to have'],act:{v:'asleep in the wagon'},next:'d4a'});

/* ---------- DAY 4 ---------- */
D('d4a',{cp:true,stamp:'DAY 4 · MORNING · The House of Cicero',say:[
  'we’re here',
  'the walls look like a row of teeth. there’s a sand yard in the middle with a drain in the centre of it. I’m not going to ask what the drain is for',
  'a man with rings on every finger walked down the line and looked in our mouths like we were horses. that’s Cicero',
  '“You were free. Now you are an investment. Fight well and I will be kind. Fight badly and I will be efficient.”',
  'they shaved our heads and gave me a number. 31',
  'not Henry. 31',
  'a guard kicked me. I looked up. what do I do?'
 ],ask:[
  C('Bow your head. Stay small.','d4_bow',{fx:{cunning:1},tag:'Kept his head down in the ludus'}),
  C('Look Cicero in the eye.','d4_eye',{fx:{courage:2,health:-1},tag:'Stared Cicero down',hint:'It will cost you'}),
  C('Ask about food.','d4_food',{fx:{prov:1,heart:0},tag:'Asked for food on day one'})
 ]});
D('d4_bow',{say:['I looked at the floor. a pair of boots stopped, then moved on','sometimes the best thing a mouse can do is be a very small mouse','a scarred old man on the scrubbing crew showed me how to fold a rag so your knuckles don’t split. he doesn’t talk. he nods at the stains like he knows them personally','they’ve put me on the crew. blood out of sand. I’ll write when I’ve found out how much blood there is'],act:{v:'scrubbing the barracks floor'},next:'d4n'});
D('d4_eye',{say:['I looked at him. he looked at me. his ringed hand moved','the guard hit me across the face. I stayed up','Cicero smiled. “That one has teeth. Put him on the stone line.”','my jaw is swelling and I feel strangely alive','the stone line is exactly what it sounds like. you carry stone to one end of the yard. then back','Felix is on it too. he says he looked Cicero in the eye as well. he did not. he sneezed','the overseer is shouting. I’ll write tonight'],act:{v:'hauling stone in the yard'},next:'d4n'});
D('d4_food',{say:['“Food?” said Cicero. he looked at the guards. they laughed','“Fed boys are slow boys. But a dead boy is waste.” he threw me a crust','Felix laughed so hard he cried. I’m beginning to like his laugh','Cicero kept looking at me a long moment after. like he was writing me into a ledger','they sent me to scrub the barracks with the rest. I’ll write tonight'],act:{v:'scrubbing the barracks floor'},next:'d4n'});
D('d4n',{stamp:'DAY 4 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['the cells are stone, six to a room','the bed is straw. the straw has residents','Felix says there will be training tomorrow. I want to know what happens to the ones who are bad at it','I scratched a line in the wall by my bed. day four. I’m going to keep count'],act:{v:'asleep in the cell'},next:'d5a'});

/* ---------- DAY 5 ---------- */
D('d5a',{cp:true,stamp:'DAY 5 · MORNING · The Sand Yard',say:[
  'a bell and a bucket of cold water. that’s how mornings start here',
  'the trainer is called Titus. he looks like a statue someone left out in the rain',
  'he stopped in front of me. “Stance.” I stood. he kicked my front foot out from under me. I got up. he did it again',
  'on the fourth time I stayed up. he said, “Feet apart. The sand takes the ones who plant them.”',
  'Voice. that is EXACTLY what Atticus said',
  'I asked how he knew it. “I trained a man who said it every day. stubborn old goat. he left the sand fifteen years ago.”',
  'I think Titus was talking about Atticus. I don’t know what to do with that',
  'weapons. every man picks one and the arena picks the rest'
 ],ask:[
  C('Sword and shield.','d5_sword',{fx:{courage:1},set:{weapon:'sword'},tag:'Chose sword and shield'}),
  C('Net and trident.','d5_net',{fx:{cunning:1},set:{weapon:'net'},tag:'Chose net and trident'}),
  C('Twin knives.','d5_knife',{fx:{courage:1,cunning:1,health:-1},set:{weapon:'knives'},tag:'Chose twin knives',hint:'Fast, but dangerous to learn'})
 ]});
D('d5_sword',{say:['the shield weighs as much as a small goat. I like it. nothing can reach me behind it except everything',GET('sword'),'Titus says a shield is not a wall, it’s a door. you decide when it opens','my arm is shaking already and we haven’t started. he’s calling us into lines. I’ll write tonight'],act:{v:'drilling with a wooden sword'},next:'d5n'});
D('d5_net',{say:['the net is heavier than it looks and the trident is lighter than it should be. Titus says that’s the whole trick',GET('net'),'throw the net at their feet, not their face. faces duck. feet don’t','I tangled myself twice. Felix laughed so hard he got tangled too. Titus is shouting. I’ll write tonight'],act:{v:'drilling with a net and trident'},next:'d5n'});
D('d5_knife',{say:['the knives fit my hands like they were made for them. Titus said that’s a bad sign. he said it kindly',GET('knives'),'he says knife fighters live fast and die faster, unless they learn patience','I cut my own thumb in the first hour. he’s calling us into lines. I’ll write tonight'],act:{v:'drilling with the knives'},next:'d5n'});
D('d5n',{stamp:'DAY 5 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['everything hurts. even the parts I didn’t know I had','Titus gave us a ladle of gruel each. I counted the lumps','Felix fell asleep mid-sentence. it’s the quietest he’s been'],act:{v:'asleep in the cell'},next:'d6a'});

/* ---------- DAY 6 ---------- */
D('d6a',{cp:true,stamp:'DAY 6 · MORNING · The Sand Yard',say:[
  'the champion of the ludus found me at dawn',
  'his name’s Brutus. everyone calls him the Bull. the neck, the nose ring, the knuckles',
  'he reached into my cheek and pulled out Atticus’s amulet. held it up to the sun. “Bronze sword. Cute. A gift from your mother?”',LOSE('amulet'),
  'he says I can have it back when I can take it from him. he’s a head taller than me',
  F(pell,'Felix stepped out from behind a barrel and then right back behind it. this is progress'),
  'what do I do?'
 ],ask:[
  C('Take it back. Now.','d6_defy',{fx:{courage:2,health:-3},set:{borga:'enemy'},tag:'Defied Brutus',hint:'He is much stronger'}),
  C('Let it go. Wait.','d6_bow',{fx:{cunning:1},set:{borga:'rival'},tag:'Let Brutus keep the amulet'}),
  C('Offer him a deal.','d6_deal',{fx:{cunning:1,courage:1,prov:-1},set:{borga:'deal'},tag:'Struck a deal with Brutus',hint:'Costs a share of your food'})
 ]});
D('d6_defy',{say:['I grabbed his wrist. I don’t know why. my arm just did it','he threw me into the water trough. then he held my head under it','Titus appeared in the doorway and everything stopped. “Save it for the sand.”','Brutus hung the amulet around his own neck. I’ve never wanted anything so much in my life','Titus says the infirmary is for people who can still learn. I’m lying here until the bleeding stops'],act:{v:'recovering in the infirmary'},next:'d6n'});
D('d6_bow',{say:['I let him. it felt like swallowing a stone','he laughed and tossed it from hand to hand. I watched his feet. he favours his left knee. Atticus taught me to watch the feet','nobody noticed me watching. that’s the point of watching','Titus has me drilling footwork now. left, right, left. I’ll write tonight'],act:{v:'drilling in the yard'},next:'d6n'});
D('d6_deal',{say:['“You’re strong,” I said. “I look scared. Then you give it back after the games.”','he looked at me a long time. then laughed so loud the whole yard turned','“Little rat. Fine. I’ll see you on the sand.” he shook my hand. it felt like being picked up and put down','I gave him half my supper to seal it. he ate it in two bites','Titus is calling us to drill. I’ll write tonight'],act:{v:'drilling in the yard'},next:'d6n'});
D('d6n',{stamp:'DAY 6 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:['Titus says the first games are in three weeks','he says in three weeks half of us won’t be here','I’m going to learn everything I can'],act:{v:'asleep in the cell'},next:'d7a'});
})();
