/* Days 1-6: Thistledown, the Ash Road, the House of Cicero */
(function(){
var pell=function(s){return s.flags.pell==='ally'};

D('death_starve',{say:['…','I can’t feel my hands anymore','funny. I always thought being hungry would be loud. it’s very quiet','I’m sorry, Voice. there was nothing left to eat'],death:{t:'Henry starved.'}});
D('death_wounds',{say:['…','it hurts less now','that’s probably not a good sign. Atticus always said when it stops hurting, worry','I can hear you. keep talking'],death:{t:'Henry died of his wounds.'}});

/* ---------- DAY 1 ---------- */
D('d1a',{cp:true,stamp:'DAY 1 · MORNING · Thistledown',say:[
  Y('A message has found you. The wax is old, the writing hurried.'),
  'hello?',
  'is this working',
  'Atticus says if you scratch words into wax and say them out loud, something listens',
  'he also says goats can predict rain, so. I’m keeping my expectations low',
  'so. hello. my name is Henry',
  'I’m fifteen, I think. nobody wrote the day down. Atticus picked a day in spring and said “that’ll do”',
  'I live in Thistledown. it is mostly goats and mud. the mud is winning',
  'there are nineteen houses, one well, one temple the size of a cupboard, and a rooster called General who attacks anyone wearing red',
  'I was left at the well when I was a baby. an old man named Atticus found me. bad knees, worse jokes',
  'he says I was wrapped in a blanket and screaming so loud the goats left. he tells this story like it’s my greatest achievement',
  'we have two loaves put by for winter. he counts them every night like they might leave',
  'right now the sun is just coming over the hill and the whole valley smells like wet grass and smoke from someone’s bread oven',
  'it’s nice. I don’t say that out loud. Atticus would make it into a song',
  'anyway. if anyone is there…'
 ],ask:[C('Hello, Henry. I can hear you.','d1name')]});

D('d1name',{say:[
  'oh. it WORKS',
  'sorry. I dropped the tablet. then I dropped myself trying to catch it',
  'Atticus is laughing at me from the doorway. he has his hand on his chest like I’m going to kill him with comedy',
  'okay. okay. be normal, Henry',
  'I told you my whole life story and I don’t even know who I’m talking to',
  'Atticus says you should always get a name before you trust anyone. even a voice in the wax',
  'especially a voice in the wax, he says. then he winked, which he can’t really do. he just closes his whole face',
  'so. what do I call you?'
 ],input:{prompt:'Tell Henry your name',placeholder:'Your name',skip:'Just call me Voice'},next:'d1a2'});

D('d1a2',{say:[
  '{name}',
  '{name}. I like that. I scratched it into the corner of the tablet so I don’t forget',
  'I said it out loud three times. a goat looked at me. I think the goat approves',
  'Atticus says it sounds like someone who’s been places. he asked if you’re a ghost. I said probably not',
  'he asked if you’re a god. I said I’d ask, but it seemed rude',
  'okay {name}, you’re in this now. no backing out',
  'so. the barley has to come in before the rain, and Atticus’s back is bad. he says it isn’t. it makes a noise like a door when he bends',
  'but the traders are camped by the river and they pay in coin for fish',
  'and there’s the woods. the woods always have something, if you know where to look and don’t mind a bit of danger',
  'what should I do today?'
 ],ask:[
  C('Help Atticus bring in the barley.','d1_harvest',{fx:{prov:1},set:{day1:'harvest'},tag:'Brought in the harvest with Atticus'}),
  C('Fish the river for the traders.','d1_fish',{fx:{prov:2},set:{day1:'fish'},tag:'Fished the river alone',hint:'More food, but far from home'}),
  C('Forage in the woods.','d1_forage',{fx:{prov:1,cunning:1},set:{day1:'forage'},tag:'Foraged in the woods'})
 ]});
D('d1_harvest',{say:[
  'good. Atticus will be happy',
  'he hums when he’s happy. it sounds like a goat with a cold',
  'he gave me the good sickle. the one whose handle doesn’t give you splinters. this is a great honour in Thistledown',
  'the barley is gold and up to my chest. when the wind goes through it the whole field moves like it’s breathing',
  'there are crickets jumping out ahead of us like they’re trying to warn each other',
  'Atticus cuts slow and perfect. every stalk the same height. I cut fast and it looks like a sheep ate the field in a panic',
  'I’m going to cut the whole east field before he finishes the west one. he doesn’t know it’s a race yet',
  'he’s waving me over. I’ll write when the sun gets low'
 ],act:{v:'cutting barley with Atticus'},next:'d1e'});
D('d1_fish',{say:[
  'fine. the river it is',
  'Atticus says don’t go past the willows. so naturally I’m going past the willows',
  'the water is so clear I can see the stones on the bottom, and the fish just sort of hanging there being smug about it',
  'the traders have a boat with a striped sail. one of them has a parrot. a real one. it called me a word I won’t repeat',
  'I said it back. the trader laughed so hard he nearly fell in. the parrot did not laugh. the parrot is holding a grudge',
  'if I catch six fish I can buy Atticus a new knee. or a pie. honestly the pie is more realistic',
  'something just pulled the line. I have to put the tablet down. I’ll write when the sun gets low'
 ],act:{v:'fishing at the river'},next:'d1e'});
D('d1_forage',{say:[
  'berries and mushrooms. I’ll try not to eat the wrong one',
  'Atticus says one mushroom looks like a pie and kills you in a day. he never says WHICH one. I think he enjoys the suspense',
  'the woods are cool and green and full of noises that are definitely birds. probably birds',
  'I know a blackberry patch nobody else knows about. well. the bears know about it',
  'there are bear prints. old ones. probably old ones',
  'I’ve decided they’re old. I’m very good at deciding things',
  'I’m going in. if I don’t write back, tell Atticus the bear was enormous and I fought bravely. I’ll write when the sun gets low'
 ],act:{v:'foraging in the woods'},next:'d1e'});

D('d1e',{stamp:'DAY 1 · EVENING · Thistledown',say:[
  'Voice',
  'horses',
  'too many for Thistledown. Thistledown has one horse and she’s forty and mostly retired',
  F(function(s){return s.flags.day1==='fish'},'I can see the smoke from the river. it’s coming from our side of the hill. I dropped the fish. all of them'),
  F(function(s){return s.flags.day1==='forage'},'I came out of the trees with my shirt full of blackberries and the whole sky over the village is orange. not sunset orange. the other kind'),
  F(function(s){return s.flags.day1==='harvest'},'we were tying the last sheaf when the dogs started. every dog in the village, all at once'),
  F(function(s){return s.flags.day1!=='fish'},'Atticus has gone completely still. he is never still. he fidgets in his sleep'),
  'he pulled the old amulet out of a hole in the floor and put it in my hand. bronze, shaped like a tiny sword',GET('amulet'),
  'I’ve never seen it before. I didn’t know we had a hole in the floor. I have questions, but it is not the time for questions',
  'he says “slavers” like it tastes bad. three wagons, torches, men on horses',
  'my heart is going so hard I can feel it in my teeth',
  'he says go. he says NOW',
  'what do I do?'
 ],ask:[
  C('Run. Live.','d1_run',{fx:{cunning:1},set:{osric:'left'},tag:'Ran from the raid'}),
  C('Stand beside Atticus.','d1_stand',{fx:{courage:2,health:-2},set:{osric:'stood'},tag:'Stood beside Atticus',hint:'You will be hurt'}),
  C('Hide, then strike.','d1_amb',{fx:{cunning:1,courage:1,health:-1},set:{osric:'amb'},tag:'Set an ambush for the slavers'})
 ]});
D('d1_run',{say:[
  'I ran. out the back, through the barley, into the dry well',
  'it smells like a thousand years of frogs down there',
  'I could hear everything. hooves. shouting. somebody’s pot breaking',
  'Atticus’s voice, calm like he was selling cheese: “No boy here. Just an old man and a lot of goats.”',
  'it was a good lie. a beautiful lie. I was so proud of him',
  'then a goat bleated above me and a soldier looked down the well',
  'it was our goat. Bramble. I raised Bramble from a kid. Bramble has betrayed me',
  'I climbed out like an obedient fish. Atticus saw me and closed his eyes',
  'I think I ruined his lie',
  'they put iron on my wrists. it’s cold and heavier than it looks'
 ],next:'d1n'});
D('d1_stand',{say:[
  'I stood',
  'my legs were shaking so much I think the soldiers could hear my knees knocking',
  'Atticus put a hand on my shoulder. “Feet apart, boy. The sand takes the ones who plant them.” I don’t know what that means',
  'then he did something I will never forget. he dropped the first one with a hoe. an old man with a hoe. one swing',
  'he moved like someone else. like someone younger, from a story',
  'then four more came',
  'they beat him until he stopped getting up. he whispered, “Live.”',
  'I took a club in the ribs for my trouble. I’m bleeding a little but I can walk',
  'they put iron on my wrists'
 ],next:'d1n'});
D('d1_amb',{say:[
  'barley sacks. I stayed under them like a mouse',
  'a mouse with a mallet',
  'when the first soldier came into the barn alone I hit him behind the knee. he went down honking like a goose',
  'I have never been so surprised by anything I’ve done. I think he was more surprised. he looked personally offended',
  'I took his knife. then a club found my back',
  'I woke in a cart. Atticus wasn’t in it. they said he was too old to be worth the straw',
  'he was standing at the road as we left. he raised one hand. blessing or goodbye. maybe both',
  'I watched him get smaller until the dust took him'
 ],next:'d1n'});
D('d1n',{stamp:'DAY 1 · NIGHT · The Ash Road',night:true,say:[
  'they put eleven of us in a wagon. there is one bucket. I won’t describe the bucket',
  'okay, one detail. it sloshes',
  'the guard says this is the Ash Road because everything ends up at the end of it. he seemed pleased with that. I think he practises it',
  'the stars are out. they look exactly the same as last night. that feels rude of them',
  'I hid the amulet in my cheek. I have to sleep sitting up',
  'Atticus’s amulet is digging into my gum. I don’t care. it’s the only piece of home I have left',
  'if you’re still there, stay. please'
 ],act:{v:'asleep in the wagon'},next:'d2a'});

/* ---------- DAY 2 ---------- */
D('d2a',{cp:true,stamp:'DAY 2 · MORNING · The Ash Road',say:[
  'Voice? you there?',
  'oh thank the gods. I had a dream you were a goat',
  'the wagon smells like wet dog and fear. and onions. no one knows where the onions are coming from. it’s a mystery the whole wagon is working on',
  'my back hurts from sleeping against the bars. there’s a pattern of squares on my face now',
  'the road is flat and grey and goes on forever. every now and then there’s a dead tree, like the land is giving up one tree at a time',
  'next to me is a boy with a chipped tooth and a huge grin. Felix. he’s from somewhere with mountains and he will not stop talking',
  'in the last hour he told me about his three sisters, his uncle’s bad leg, a cheese that once made a whole village cry, and a bird he says can talk',
  'I asked what the bird says. he said “mostly lies, like me”',
  'Felix says we’re going to a ludus. a gladiator school. a place where they teach you to fight for crowds',
  'I asked what happens to the ones who don’t learn. he stopped talking for the first time all morning',
  'the guard just dropped one heel of bread through the bars. one. for the two of us',
  'Felix is looking at it. I’m looking at it. he’s pretending he isn’t. he’s bad at pretending. his stomach is narrating'
 ],ask:[
  C('Split it with Felix.','d2_share',{fx:{mercy:1,health:-0},set:{pell:'ally'},tag:'Shared bread with Felix',hint:'A friend may matter later'}),
  C('Eat it. Survive first.','d2_keep',{fx:{prov:1,mercy:-1},set:{pell:'rival'},tag:'Kept the bread for himself'}),
  C('Trade it to the guard for answers.','d2_trade',{fx:{cunning:2},set:{pell:'none'},tag:'Traded bread for information'})
 ]});
D('d2_share',{say:[
  'he stared at me like I’d handed him a goat. “You are an idiot,” he said, and ate his half in one bite',
  'then he gave me back a quarter. I no longer understand fractions',
  'he says in a ludus one friend is worth three swords. I said I’d rather have the swords. he said that’s because I’ve never had a friend like him',
  'he might be right. it’s very annoying',
  'later, when the guard wasn’t looking, he pressed something into my palm. a bent iron nail he’d worked loose from the wagon boards',GET('nail'),
  '“For locks,” he whispered. “Every chain has a lock. Every lock has a weak spot.”',
  'I asked how he knows. he said his uncle was a locksmith. then he said his uncle was a thief. then he said they’re the same job at different times of day',
  'now he’s teaching me a mountain song. it has eleven verses and every one is about a cow. the wagon’s rolling. I’ll write tonight'
 ],act:{v:'riding in the wagon'},next:'d2n'});
D('d2_keep',{say:[
  'it was delicious and I hate myself',
  'it was dry and old and tasted a bit like the wagon floor and it was the best thing I’ve ever eaten',
  'Felix pretended not to care. his stomach did not',
  'I tell myself that’s how it is now. you eat, you live',
  'Atticus would have given it away. Atticus once gave our dinner to a travelling juggler because “he looked sad, and he could juggle”',
  'the sun is cruel and the road is long. Felix won’t look at me',
  'a man at the back keeps coughing. nobody looks at him either',
  'I’m going to try to sleep sitting up. I’ll write tonight'
 ],act:{v:'riding in the wagon'},next:'d2n'});
D('d2_trade',{say:[
  'I held it up like a coin. the guard laughed. “Smart pup.”',
  'he leaned on the bars. he smelled like garlic and a horse that’s had a long week',
  'he said the school belongs to a man named Cicero who buys boys the way other men buy horses',
  'he said the first fight is everything. win it and you eat for a year. lose it and you don’t have to worry about eating',
  'he laughed at that one for a long time. I laughed too. it seemed like the right thing to do with a man holding a spear',
  'Felix is staring at me. I think he hates me and wants to be me, both',
  'while the guard laughed at his own joke I slid a bent nail out of the loose board by his boot. he never noticed',GET('nail'),
  'a nail is nothing. a nail is also a key, if you’re patient',
  'the wagon’s rolling again. I’ll write tonight'
 ],act:{v:'riding in the wagon'},next:'d2n'});
D('d2n',{stamp:'DAY 2 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:[
  'they stopped at a ford and let us drink from the river like cattle',
  'I put my whole face in. it was cold enough to hurt. I didn’t want to come up',
  'the guards eat roast hare. we get the smell',
  'the smell is very good. I would marry the smell',
  'a kind guard, or maybe a lazy one, threw the bones over the side. we fought the dogs for them. we won. I’m not proud. I’m a bit proud',
  'I keep my head down. I’m counting stars. Atticus taught me their names',
  'there’s one called the Shepherd and one called the Plough and one he calls Nobody’s, because he forgot the real name',
  'Felix says the stars in the mountains are so close you can hear them. I think Felix lies a lot. I like the lies'
 ],act:{v:'asleep in the wagon'},next:'d3a'});

/* ---------- DAY 3 ---------- */
D('d3a',{cp:true,stamp:'DAY 3 · MORNING · The Ash Road',say:[
  'Voice, the river is deep here and the guards are lazy with the chain',
  'we stopped for the horses. the guards are sitting on a log arguing about whose turn it is to do anything',
  'the river is wide and brown and full of reeds taller than a man. the other bank is woods. green, dark, very hide-able',
  'there’s a woman in our wagon, Lucia, with a fever. she hasn’t eaten in two days',
  'she keeps humming the same three notes. I don’t think she knows she’s doing it',
  'her hands are so thin. like bird feet',
  'I have a heel of crust hidden in my sleeve. it’s all I have',
  F(pell,'Felix is whispering that we could slip the chain at the ford and go for the reeds. he’s whispering it very loudly. Felix does not have an indoor voice'),
  F(function(s){return !pell(s)},'one of the guards keeps looking at the loose chain and then at me'),
  'my heart is doing the thing again. the teeth thing',
  'what do I do?'
 ],ask:[
  C('Slip the chain at the ford.',G(function(s){return s.stats.cunning>=1},'d3_slip','d3_shot'),{need:'nail',tag:'Tried to escape at the ford',hint:'Needs a steady hand'}),
  C('Give Lucia your crust.','d3_help',{fx:{prov:-1,mercy:2},set:{teasel:'helped'},tag:'Fed the sick woman'}),
  C('Keep quiet. Keep your food.','d3_quiet',{fx:{prov:0,cunning:1,mercy:-1},set:{teasel:'ignored'},tag:'Kept his head down'})
 ]});
D('d3_slip',{say:[
  'I worked the lock with the bent nail. my hands were so sweaty the nail kept slipping',
  'it came free with a click that sounded like thunder',
  'nobody turned. the guards were still arguing. one of them was winning, I think',
  'we slid into the reeds. cold water up to my chin. something slimy touched my leg and I made a noise I will never admit to',
  'a patrol horn. dogs. I swam like a dog myself. a terrified one',
  'I got out on the far bank with nothing but my skin and a lot of river in my ears',
  'I walked all day. found a field of turnips and ate three raw. they tasted like dirt and freedom',
  'I’m free and I’m terrified'
 ],act:{v:'walking through the wet woods'},next:'d3_free'});
D('d3_free',{say:[
  'I tried to find the road home',
  'I found a road. it was the wrong one',
  'in my defence, all roads look the same when you’re crying a bit',
  'a patrol found me at dusk, sitting in the ditch eating turnips',
  '“Little rat,” the sergeant said, almost kindly. “That’s the third one this month.”',
  'he gave me a sip from his canteen. then he chained me again. it was a confusing evening',
  'but I ate well for a day. I’m one turnip richer. two, actually. I hid one in my shirt'
 ],act:{v:'chained in the wagon'},next:'d3n_fix'});
D('d3n_fix',{stamp:'DAY 3 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:[
  'they gave me a lash for the trouble. only one',
  'the guard who did it apologised after. he said it was policy. I said I understood. we both looked at the ground',
  'I think they’re saving the rest for the ludus',
  'I keep thinking about the reeds. how quiet it was. I was free for one whole day',
  'nobody can take that day back. I’m keeping it'
 ],act:{v:'asleep in the wagon'},next:'d4a'});
D('d3_shot',{say:[
  'the pin stuck. I pulled harder',
  'the chain rang. the whole wagon heard it. the guards stopped arguing',
  'an arrow found my shoulder before I felt anything at all',
  'I’m on the ground. the sky is very blue',
  'there’s a cloud that looks like a goat. that’s funny. that’s really funny',
  'Atticus would have called me a fool. I think he would have been right'
 ],death:{t:'Henry was shot while trying to escape.'}});
D('d3_help',{say:[
  'I put the crust in her hand and closed her fingers around it. she cried a little. she’s older than Atticus',
  'she ate it so slowly. tiny bites, like she was afraid it would run out. which it would. it was a very small crust',
  'a guard saw. he laughed. “You’re wasting it, boy.” but then he tossed me half an apple',
  'I think he was embarrassed. I think some people are kinder than they want to be',
  'Lucia pressed something into my hand, a little glass bead. “For luck,” she said',GET('bead'),
  'it’s green with a tiny crack. when you hold it up to the sun it makes a green spot on your hand, like a little piece of a field',
  'she says her sister gave it to her. her sister cooks for a rich man somewhere south. she says if I ever meet her, I’ll know her by her terrible temper',
  'Lucia is asleep on my shoulder now. I’m not going to move. my arm went numb an hour ago. I’ll write tonight'
 ],act:{v:'riding in the wagon'},next:'d3n'});
D('d3_quiet',{say:[
  'I looked at my feet. Lucia looked at me',
  'I’m not proud of it. I’m just hungry',
  'she didn’t say anything. that was worse',
  'I watched the river go by and counted fish I couldn’t catch',
  'eleven. there were eleven. one of them jumped right out of the water like it was showing off',
  'I ate the crust when it got dark. it tasted like nothing',
  'I’ll write tonight. I need to stop thinking for a while'
 ],act:{v:'riding in the wagon'},next:'d3n'});
D('d3n',{stamp:'DAY 3 · NIGHT · The Ash Road',night:true,fxOnEnter:{prov:1},say:[
  'the wagon rocks and rocks',
  'someone at the back is snoring like a saw going through a log',
  'Lucia is breathing. I listen to it so I don’t hear my stomach',
  'my stomach has a lot to say. most of it is rude',
  'I think her fever broke a little. or maybe I just want it to have'
 ],act:{v:'asleep in the wagon'},next:'d4a'});

/* ---------- DAY 4 ---------- */
D('d4a',{cp:true,stamp:'DAY 4 · MORNING · The House of Cicero',say:[
  'we’re here',
  'we came over a hill and there was a town, a real one, with red roofs and smoke and a smell of bread so strong I nearly cried',
  'and then we drove straight past all of it to a big wall on the edge of town',
  'the walls look like a row of teeth. there’s a sand yard in the middle with a drain in the centre of it. I’m not going to ask what the drain is for',
  'men are training in the yard. wooden swords clacking. someone shouting numbers. someone else being sick into a bucket very professionally',
  'a man with rings on every finger walked down the line and looked in our mouths like we were horses. that’s Cicero',
  'he smells like flowers. too many flowers. like a garden that’s trying to hide something',
  '“You were free. Now you are an investment. Fight well and I will be kind. Fight badly and I will be efficient.”',
  'they shaved our heads and gave me a number. 31',
  'not Henry. 31',
  'I keep touching my head. it’s so cold. I feel like a boiled egg',
  'a guard kicked me. I looked up. what do I do?'
 ],ask:[
  C('Bow your head. Stay small.','d4_bow',{fx:{cunning:1},tag:'Kept his head down in the ludus'}),
  C('Look Cicero in the eye.','d4_eye',{fx:{courage:2,health:-1},tag:'Stared Cicero down',hint:'It will cost you'}),
  C('Ask about food.','d4_food',{fx:{prov:1,heart:0},tag:'Asked for food on day one'})
 ]});
D('d4_bow',{say:[
  'I looked at the floor. a pair of boots stopped, then moved on',
  'they were very nice boots. better than anything in Thistledown. I hated them',
  'sometimes the best thing a mouse can do is be a very small mouse',
  'a scarred old man on the scrubbing crew showed me how to fold a rag so your knuckles don’t split',
  'he doesn’t talk. he nods at the stains like he knows them personally',
  'I asked his name. he pointed at a stain. I don’t know if that’s his name or if he wanted me to scrub it',
  'they’ve put me on the crew. blood out of sand. I’ll write when I’ve found out how much blood there is'
 ],act:{v:'scrubbing the barracks floor'},next:'d4n'});
D('d4_eye',{say:[
  'I looked at him. he looked at me. his ringed hand moved',
  'the guard hit me across the face. I stayed up',
  'there was a ringing in my ears like a temple bell. but I stayed up',
  'Cicero smiled. “That one has teeth. Put him on the stone line.”',
  'my jaw is swelling and I feel strangely alive',
  'the stone line is exactly what it sounds like. you carry stone to one end of the yard. then back. there is no reason. the reason is the stone',
  'Felix is on it too. he says he looked Cicero in the eye as well. he did not. he sneezed',
  'the overseer is shouting. I’ll write tonight'
 ],act:{v:'hauling stone in the yard'},next:'d4n'});
D('d4_food',{say:[
  '“Food?” said Cicero. he looked at the guards. they laughed',
  'I didn’t laugh. my stomach didn’t either. my stomach has no sense of humour now',
  '“Fed boys are slow boys. But a dead boy is waste.” he threw me a crust',
  'I caught it. with my face, mostly. but I caught it',
  'Felix laughed so hard he cried. I’m beginning to like his laugh. it sounds like a donkey falling down stairs',
  'Cicero kept looking at me a long moment after. like he was writing me into a ledger',
  'they sent me to scrub the barracks with the rest. I’ll write tonight'
 ],act:{v:'scrubbing the barracks floor'},next:'d4n'});
D('d4n',{stamp:'DAY 4 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:[
  'the cells are stone, six to a room',
  'the bed is straw. the straw has residents',
  'I named the biggest beetle Cicero. he also wears too much shine and walks like he owns the place',
  'somewhere above us someone is playing a flute badly. the same five notes, over and over. I think it’s a punishment for someone. maybe us',
  'Felix says there will be training tomorrow. I want to know what happens to the ones who are bad at it',
  'I scratched a line in the wall by my bed. day four. I’m going to keep count',
  'there are a lot of other lines on that wall, Voice. from other people. some of them stop at three'
 ],act:{v:'asleep in the cell'},next:'d5a'});

/* ---------- DAY 5 ---------- */
D('d5a',{cp:true,stamp:'DAY 5 · MORNING · The Sand Yard',say:[
  'a bell and a bucket of cold water. that’s how mornings start here',
  'not a bell OR a bucket. both. at the same time. I have never been so awake',
  'the sand in the yard is still cold from the night. it gets in everything. I found sand in my ear. I don’t know how. I was asleep',
  'the trainer is called Titus. he looks like a statue someone left out in the rain',
  'grey beard, no hair on top, one ear that’s more of a suggestion. arms like the wagon wheels',
  'he stopped in front of me. “Stance.” I stood. he kicked my front foot out from under me. I got up. he did it again',
  'the third time I landed on my face and a bit of sand went up my nose and into my soul',
  'on the fourth time I stayed up. he said, “Feet apart. The sand takes the ones who plant them.”',
  'Voice. that is EXACTLY what Atticus said',
  'I asked how he knew it. “I trained a man who said it every day. stubborn old goat. he left the sand fifteen years ago.”',
  'I think Titus was talking about Atticus. MY Atticus. who can’t open a jar without a ten-minute rest',
  'I don’t know what to do with that',
  'weapons. every man picks one and the arena picks the rest'
 ],ask:[
  C('Sword and shield.','d5_sword',{fx:{courage:1},set:{weapon:'sword'},tag:'Chose sword and shield'}),
  C('Net and trident.','d5_net',{fx:{cunning:1},set:{weapon:'net'},tag:'Chose net and trident'}),
  C('Twin knives.','d5_knife',{fx:{courage:1,cunning:1,health:-1},set:{weapon:'knives'},tag:'Chose twin knives',hint:'Fast, but dangerous to learn'})
 ]});
D('d5_sword',{say:[
  'the shield weighs as much as a small goat. I like it. nothing can reach me behind it except everything',
  GET('sword'),
  'the sword is wood for now. Titus says we get iron when we stop trying to kill ourselves with wood',
  'Titus says a shield is not a wall, it’s a door. you decide when it opens',
  'I opened mine at the wrong time and got a wooden sword in the stomach. lesson learned. lesson very much learned',
  'my arm is shaking already and we haven’t started. he’s calling us into lines. I’ll write tonight'
 ],act:{v:'drilling with a wooden sword'},next:'d5n'});
D('d5_net',{say:[
  'the net is heavier than it looks and the trident is lighter than it should be. Titus says that’s the whole trick',
  GET('net'),
  'throw the net at their feet, not their face. faces duck. feet don’t',
  'I tangled myself twice. Felix laughed so hard he got tangled too',
  'we rolled around in the sand like two fish in a market. a crowd gathered. someone threw a coin',
  'Titus is shouting. I’ll write tonight'
 ],act:{v:'drilling with a net and trident'},next:'d5n'});
D('d5_knife',{say:[
  'the knives fit my hands like they were made for them. Titus said that’s a bad sign. he said it kindly',
  GET('knives'),
  'he says knife fighters live fast and die faster, unless they learn patience',
  'I said I’m very patient. then I asked when we start. twice',
  'I cut my own thumb in the first hour. it’s fine. it’s mostly fine. I can still count to nine and a half',
  'he’s calling us into lines. I’ll write tonight'
 ],act:{v:'drilling with the knives'},next:'d5n'});
D('d5n',{stamp:'DAY 5 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:[
  'everything hurts. even the parts I didn’t know I had',
  'there’s a muscle on the side of my back that I’ve never met before today. we are not friends',
  'Titus gave us a ladle of gruel each. I counted the lumps. nine. one of them moved. I ate it anyway. I’ve stopped asking questions about lumps',
  'Felix fell asleep mid-sentence. it’s the quietest he’s been',
  'he was telling me about the time his uncle wrestled a bear. he got as far as “and then the bear—” and started snoring',
  'I’ll never know what the bear did. it’s going to haunt me'
 ],act:{v:'asleep in the cell'},next:'d6a'});

/* ---------- DAY 6 ---------- */
D('d6a',{cp:true,stamp:'DAY 6 · MORNING · The Sand Yard',say:[
  'the champion of the ludus found me at dawn',
  'I was washing at the trough. I looked up and the sun went away. it was behind him',
  'his name’s Brutus. everyone calls him the Bull. the neck, the nose ring, the knuckles',
  'his arms are bigger than my legs. his legs are bigger than Felix',
  'he reached into my cheek and pulled out Atticus’s amulet. just reached in. like my face was a cupboard',
  'he held it up to the sun. “Bronze sword. Cute. A gift from your mother?”',LOSE('amulet'),
  'everyone in the yard laughed. it was the loudest I’ve heard anyone laugh here. I want to remember who laughed',
  'he says I can have it back when I can take it from him. he’s a head taller than me. two heads, if you count the nose ring',
  F(pell,'Felix stepped out from behind a barrel and then right back behind it. this is progress'),
  'my face is hot. my hands are shaking. I don’t know if it’s fear or something else',
  'what do I do?'
 ],ask:[
  C('Take it back. Now.','d6_defy',{fx:{courage:2,health:-3},set:{borga:'enemy'},tag:'Defied Brutus',hint:'He is much stronger'}),
  C('Let it go. Wait.','d6_bow',{fx:{cunning:1},set:{borga:'rival'},tag:'Let Brutus keep the amulet'}),
  C('Offer him a deal.','d6_deal',{fx:{cunning:1,courage:1,prov:-1},set:{borga:'deal'},tag:'Struck a deal with Brutus',hint:'Costs a share of your food'})
 ]});
D('d6_defy',{say:[
  'I grabbed his wrist. I don’t know why. my arm just did it. my arm and I need to have a talk',
  'he looked at my hand on his wrist like it was a fly that had landed there',
  'then he threw me into the water trough. then he held my head under it',
  'the water was green. I saw a tadpole. we made eye contact',
  'Titus appeared in the doorway and everything stopped. “Save it for the sand.”',
  'Brutus hung the amulet around his own neck. it looks tiny on him. like a toy. I’ve never wanted anything so much in my life',
  'Titus says the infirmary is for people who can still learn. I’m lying here until the bleeding stops',
  'the infirmary is one bed and a man who mostly hands you a rag and walks away. I’m in good hands. one hand'
 ],act:{v:'recovering in the infirmary'},next:'d6n'});
D('d6_bow',{say:[
  'I let him. it felt like swallowing a stone',
  'a big stone. with corners',
  'he laughed and tossed it from hand to hand. I watched his feet',
  'he favours his left knee. when he turns, he turns right, always, to save it. Atticus taught me to watch the feet',
  'nobody noticed me watching. that’s the point of watching',
  'Titus saw. Titus sees everything. he didn’t say anything, but he nodded at me, very small',
  'he has me drilling footwork now. left, right, left. I’ll write tonight'
 ],act:{v:'drilling in the yard'},next:'d6n'});
D('d6_deal',{say:[
  '“You’re strong,” I said. “I look scared. Then you give it back after the games.”',
  'my voice cracked on “games”. it went up like a bird. I kept going. you have to keep going',
  'he looked at me a long time. then laughed so loud the whole yard turned',
  '“Little rat. Fine. I’ll see you on the sand.” he shook my hand. it felt like being picked up and put down',
  'I think a few of my fingers are still in his hand somewhere',
  'I gave him half my supper to seal it. he ate it in two bites. then looked at the other half. I ate that very fast',
  'Titus is calling us to drill. I’ll write tonight'
 ],act:{v:'drilling in the yard'},next:'d6n'});
D('d6n',{stamp:'DAY 6 · NIGHT · The House of Cicero',night:true,fxOnEnter:{prov:1},say:[
  'Titus says the first games are in three weeks',
  'he says in three weeks half of us won’t be here',
  'he said it like he was talking about the weather. then he looked at me and said, quieter, “Don’t be the half.”',
  'I’m going to learn everything I can',
  'I’m going to watch every fight, every foot, every mistake. I’m going to be a sponge, Voice. a sponge with a wooden sword',
  'goodnight. thank you for staying'
 ],act:{v:'asleep in the cell'},next:'d7a'});
})();
