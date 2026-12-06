/* Days 14-22: the march, the siege of Calder, the fall, the temple */
(function(){
var pell=function(s){return s.flags.pell==='ally'};
var spared=function(s){return s.flags.borga==='spared'};

/* ---------- DAY 14 ---------- */
D('d14a',{cp:true,stamp:'DAY 14 · MORNING · The Salt Plain',say:[
  'Voice, we’ve been walking since before dawn. my feet are two blisters wearing boots',
  'the boots are not mine. they belonged to someone with smaller feet and stronger opinions',
  'the plain goes on and on, white and flat, until the sky just sort of gives up and becomes the ground',
  'the legionaries march in perfect step. we gladiators march like a bag of cats',
  F(pell,'Felix has been describing food for an hour. he just did ten minutes on a single pie. a man behind us begged him to stop. Felix went on to the gravy'),
  'then, at the edge of the plain, a farm. a little stone house. smoke from the chimney. a goat tied to the fence',
  'a goat, Voice. I nearly cried. it looked exactly like Bramble. it looked at me exactly like Bramble too, like I owed it money',
  'a woman at the door with a child on her hip',
  'the sergeant says take what we need. everything. the Legate’s orders',
  F(spared,'Brutus, marching beside me, says nothing. he looks at the child and then at his own boots'),
  'what do I do?'
 ],ask:[
  C('Take grain, leave the rest.','d14_take',{fx:{prov:3,mercy:-1},tag:'Took grain from a farm'}),
  C('Pay her with the figs.','d14_pay',{need:'figs',fx:{prov:1,mercy:2},tag:'Traded fairly with a farmer'}),
  C('Refuse the order.',G(function(s){return s.stats.courage>=3},'d14_refuse','d14_flogged'),{tag:'Refused the Legate’s order',hint:'The sergeant won’t like it'})
 ]});
D('d14_take',{say:[
  'I took a sack of barley and left the rest. the woman watched me with eyes like stones',
  'the sergeant took the rest and the chickens and the child’s shoes',
  'the goat headbutted a legionary into the water trough on the way out. I didn’t help him up. that’s the only good thing I did today',
  'I didn’t know shoes could weigh so much',
  'the column is moving. I’ll write tonight, if I can think of anything to say'
 ],act:{v:'marching across the plain'},next:'d14n'});
D('d14_pay',{say:[
  'I gave her my figs for two loaves. she held them like they were jewels',
  LOSE('figs'),
  'she wept. the child grabbed a fig and stuffed the whole thing in her mouth and looked at me like I was a god',
  'the sergeant spat but didn’t stop me. I think he was hungry too and didn’t want to admit it',
  'Atticus would have laughed so hard he’d have lost his teeth. he only has nine. he guards them carefully',
  'the column is moving. I’ll write tonight'
 ],act:{v:'marching across the plain'},next:'d14n'});
D('d14_refuse',{say:[
  'I stood in the doorway. the sergeant drew his sword',
  'my knees were saying run. my heart was saying stay. my stomach was saying “is anyone going to eat that bread”',
  'Brutus came and stood next to me. then, to my surprise, Felix. then three others',
  'the sergeant counted us and counted his men and spat. “Alexander will hear of this.”',
  'he didn’t make us take it. we left the farm alone',
  'the woman gave me one egg. just one. she put it in my hand and closed my fingers around it, like Lucia did with the bead',
  'it’s the most valuable thing I own. I’m scared to eat it. I’m scared to break it. I’m just carrying it around like a fool',
  'I’ll write tonight'
 ],act:{v:'marching, quietly proud'},next:'d14n'});
D('d14_flogged',{say:[
  'the sergeant hit me across the back with the flat of his sword. then again',
  'I’m not going to describe the rest. I can’t stand straight',
  'the child watched the whole thing from the doorway. I tried to smile at her. I don’t think it looked like a smile',
  'I have to keep marching. I’ll write tonight'
 ],act:{v:'marching in pain'},next:'d14n_hurt'});
D('d14n_hurt',{stamp:'DAY 14 · NIGHT · The Salt Plain',night:true,say:[
  'I can’t lie on my back',
  'I’m lying on my side like a dog. a sad, salty dog',
  'someone left a strip of wet cloth by my head while I was dozing. I don’t know who. it helped'
 ],act:{v:'sleeping on his side'},next:'d15a',fxOnEnter:{health:-2,prov:1}});
D('d14n',{stamp:'DAY 14 · NIGHT · The Salt Plain',night:true,say:[
  'the stars are very clear tonight. there’s nothing out here to get in their way',
  'I found Atticus’s constellation. the old man with the crooked back. I said hello',
  'I told him about the farm. I told him about my feet. I complained for a while. he didn’t mind. he’s a very good listener for a bunch of stars'
 ],act:{v:'asleep in the camp'},next:'d15a'});

/* ---------- DAY 15 ---------- */
D('d15a',{cp:true,stamp:'DAY 15 · MORNING · The Hill Road',say:[
  'the road climbs now. forests. rain',
  'it’s been raining since midnight. not a nice rain. a sideways, personal rain that finds you wherever you are',
  'everything smells of pine and wet wool and men who haven’t washed since the salt plain',
  'my cloak weighs about as much as Felix now',
  'a rope bridge over a gorge. the legion goes first. we’re last, because we’re expendable',
  'nobody says “expendable” to our faces. they say “the rear”. it means the same thing, but with a nicer hat',
  'the bridge is old. several planks are missing. the ropes are green with moss',
  'I looked down. there’s a river at the bottom so far away it looks like a piece of string',
  'I am not going to look down again',
  'what do I do?'
 ],ask:[
  C('Cross carefully, one plank at a time.','d15_safe',{fx:{cunning:1},tag:'Crossed the gorge carefully'}),
  C('Run for it.',G(function(s){return s.stats.courage>=3},'d15_run','d15_fall'),{tag:'Ran across the rope bridge',hint:'A fall could be fatal'}),
  C('Ford the river below.','d15_ford',{fx:{health:-1,prov:1},tag:'Forded the river'})
 ]});
D('d15_safe',{say:[
  'I held the rope with both hands and counted the planks. forty-one',
  'I talked to each one. “hello plank. please be a good plank.” most of them were good planks',
  'one broke under the man behind me. I didn’t look down',
  'he caught the rope. he’s alright. he called the plank a word the parrot in Thistledown would have been proud of',
  'on the far side a dead engineer’s pack had snagged on the ropes. inside was a short iron pry bar',
  GET('prybar'),
  'Brutus says it’s useful for doors. and heads. the column is moving on. I’ll write tonight'
 ],act:{v:'crossing the gorge'},next:'d15n'});
D('d15_run',{say:[
  'I ran. I didn’t look down. the whole bridge swung like a drunk',
  'I think I screamed. I’m told I screamed. Felix does an impression of it now. it’s very high',
  'I made it. the man behind me did not. I’m trying not to think about that',
  'we’re making camp on the far side. I’ll write tonight'
 ],act:{v:'catching his breath'},next:'d15n'});
D('d15_fall',{say:[
  'the plank snapped under my left foot',
  'I grabbed. I missed. the rope was in my hands and then it wasn’t',
  'it’s very quiet, falling. the rain is falling with me. we’re keeping each other company',
  'the gorge is deeper than it looks'
 ],death:{t:'Henry fell from the rope bridge.'}});
D('d15_ford',{say:[
  'I climbed down the side of the gorge on my backside. it’s the safest way. it’s not the most dignified way',
  'the river was cold enough to hurt my teeth. my teeth are still upset about it',
  'I fished a trout out with my bare hands, which made me feel briefly like a king',
  'a king who was soaking wet, shaking, and holding a fish that was very angry about the whole thing',
  'I’m going to live. I’m also going to sneeze',
  'I’ll write tonight'
 ],act:{v:'drying out by the river'},next:'d15n'});
D('d15n',{stamp:'DAY 15 · NIGHT · The Hill Road',night:true,say:[
  'the rain stopped. the trees are dripping. every few minutes one dumps a whole bucket down the back of your neck',
  'Alexander stood at the head of the column tonight and told us about Calder',
  'a white city on a plain. a king, a queen, a daughter. three hundred years of walls',
  '“We take it in four days,” he said. “Or we starve trying.”',
  'he said it the way Atticus says “pass the salt”. I don’t like how easy it was for him'
 ],act:{v:'asleep under the trees'},next:'d16a'});

/* ---------- DAY 16 ---------- */
D('d16a',{cp:true,stamp:'DAY 16 · MORNING · Outside Calder',say:[
  'there it is',
  'we came out of the trees and there it was, sitting on the plain like someone set down a crown and forgot it',
  'the walls are as tall as thirty men. white as a tooth. the sun hits them and they almost hurt to look at',
  'there are flags on every tower. blue, with a gold sun. they’re snapping in the wind like they’re angry at us',
  'an iron gate, a river that runs under the wall, and ten thousand people who don’t want us here',
  'I don’t blame them. I wouldn’t want us here. I don’t want us here',
  'the Legion has dug in. we’re camped in front of the gate, in range of their archers',
  'an arrow landed a foot from my breakfast this morning. I moved my breakfast',
  'rations are short. the Legate wants a sortie tonight to burn their grain wagons',
  'I could volunteer. or not'
 ],ask:[
  C('Volunteer for the sortie.','d16_vol',{fx:{courage:2,cunning:1,health:-1},set:{sortie:true},tag:'Volunteered for the sortie'}),
  C('Stay in camp. Save your strength.','d16_stay',{fx:{prov:0},tag:'Stayed in camp'}),
  C('Scout the river gate alone.',G(function(s){return s.stats.cunning>=3},'d16_scout','d16_seen'),{tag:'Scouted the water gate',hint:'Needs sharp eyes'})
 ]});
D('d16_vol',{say:[
  'we crept through the dark to the wagons. oil on the straw, a torch in my fist',
  'my heart was so loud I was sure the guards could hear it. I kept wanting to tell it to shush',
  'it burned beautifully. I’ve never seen anything burn so bright. it made a sound like a thousand birds',
  'for a second the whole wall was lit up gold and I could see faces on it, looking down. just people. surprised people',
  'three of us didn’t come back. I’m one of the ones who did',
  'on the way back I tripped over an iron pry bar the engineers left in the mud. I kept it',
  GET('prybar'),
  'I need to sleep. I’ll write tonight'
 ],act:{v:'burning grain wagons'},next:'d16n'});
D('d16_stay',{say:[
  'I lay in my blanket and listened to the camp',
  'someone’s cooking something that might be a rabbit. someone else is singing about a girl called Flavia who broke his heart. he is not a good singer. I understand why Flavia left',
  'sometimes cowardice is just good sense with bad timing',
  'I’m going to sleep while I can'
 ],act:{v:'resting in the camp'},next:'d16n'});
D('d16_scout',{say:[
  'I slid down to the river in the dark. on my stomach, through the reeds, like an eel with a plan',
  'the water gate is a grill of iron bars, rusted at the bottom. the river goes right through it into the city',
  'two guards. bored. one’s asleep. the other is picking his nose with real dedication',
  'I could loosen three bars with the right tool',
  'I scratched the whole thing onto a strip of bark. bars, guards, rust. I even drew the nose-picker. for accuracy',
  GET('sketch'),
  'now I just need something to pry those bars with. I’ll write tonight'
 ],act:{v:'sketching the water gate'},set:{scouted:true},next:'d16n'});
D('d16_seen',{say:[
  'I stepped on a stick. the loudest stick in the world. a stick that had been waiting its whole life for this moment',
  'a shout. an arrow. I dropped into the reeds and held my breath for an hour',
  'a frog sat on my head the whole time. I let it. we were in this together',
  'I got back to camp with an arrow in my arm and nothing to show for it'
 ],act:{v:'binding his arm'},next:'d16n_hurt'});
D('d16n_hurt',{stamp:'DAY 16 · NIGHT · Outside Calder',night:true,say:[
  'the surgeon pulled it out with pliers',
  'he also had a cold. he sneezed in the middle of it. I will never forgive him',
  'I held a stick in my teeth and thought about goats'
 ],act:{v:'asleep, dizzy'},next:'d17a',fxOnEnter:{health:-3,prov:1}});
D('d16n',{stamp:'DAY 16 · NIGHT · Outside Calder',night:true,say:[
  'the camp smells like smoke and wet wool',
  'the city is lit up with torches all along the walls. it looks like a necklace. it’s beautiful. it’s full of people who would like me to go away',
  'Alexander watched the fires from the hill all night'
 ],act:{v:'asleep in the camp'},next:'d17a'});

/* ---------- DAY 17 ---------- */
D('d17a',{cp:true,stamp:'DAY 17 · MORNING · Outside Calder',say:[
  'the Legate called all forty of us to his tent',
  'it’s the nicest tent I’ve ever seen. it has a carpet. a carpet, Voice, on the GROUND. outside',
  'there was a bowl of grapes on a table. nobody touched them. I thought about them the whole time',
  'a map on a table. a lantern. his hand on the gate',
  '“The gate falls tomorrow. Whoever is first through gets the rudis and a bag of gold.”',
  'then he looked at me. “You. The one they’re calling the Calder Boy. What would you do?”',
  'I didn’t know they were calling me that. I didn’t know they were calling me anything',
  'I have never been asked what I’d do. I stood there with my mouth open. a fly nearly went in'
 ],ask:[
  C('Break the main gate.','d17_gate',{fx:{courage:2},set:{plan:'gate'},tag:'Proposed breaking the main gate'}),
  C('Swim the water gate.','d17_water',{fx:{cunning:2},set:{plan:'water'},tag:'Proposed the water gate'}),
  C('Say nothing. Follow orders.','d17_follow',{fx:{prov:1},tag:'Followed orders'})
 ]});
D('d17_gate',{say:[
  'Alexander smiled. “Bold,” he said',
  'he slid a gold ring off his finger and dropped it in my hand. heavy. warm. a little eagle on it, wings open',
  '“Bring it back to me through that gate.”',
  GET('ring'),
  'I don’t know if that’s good or bad. I put it on my thumb. it’s the only finger it fits. I look ridiculous',
  'everyone is sharpening something. I’ll write tonight'
 ],act:{v:'sharpening weapons'},next:'d17n'});
D('d17_water',{say:[
  '“Hm,” said Alexander. “A river rat. Clever.” he marked something on the map',
  'I think I just wrote my own orders. I need to learn to stop talking',
  'an engineer pushed a short iron pry bar into my hands. “For the bars,” he said. “Don’t drop it in the river.”',
  GET('prybar'),
  'he said it like he has seen a lot of people drop a lot of things in a lot of rivers',
  'I’ll write tonight'
 ],act:{v:'sharpening weapons'},next:'d17n'});
D('d17_follow',{say:[
  '“Fine,” said Alexander. he looked disappointed and relieved at the same time',
  'I’ll go where I’m told',
  'on the way out I took one grape. one. nobody saw. it was the best grape of my life',
  'I’ll write tonight'
 ],act:{v:'sharpening weapons'},next:'d17n'});
D('d17n',{stamp:'DAY 17 · NIGHT · Outside Calder',night:true,say:[
  'Brutus sat with me by the fire. he didn’t say much',
  'he threw sticks into the flames one at a time, very carefully, like each stick was a decision',
  'he handed me a strip of dried meat. “Eat. Tomorrow you’ll want it.”',
  'then, without looking at me, “Stay behind me at the gate, little rat. I’m bigger. Arrows like big things.”',
  'I think that’s the nicest thing anyone’s said to me since Thistledown'
 ],act:{v:'asleep before the assault'},next:'d18a'});

/* ---------- DAY 18: the assault ---------- */
D('d18a',{cp:true,stamp:'DAY 18 · MORNING · The Gate of Calder',say:[
  Y('The horns sound before the sun is up.'),
  'Voice',
  'this is it',
  'the whole world is noise. drums, horns, men shouting, the ram creaking on its wheels like a giant clearing his throat',
  'the gate is huge. the walls are smoking. men are screaming on both sides',
  'there’s a smell like a forge and a butcher’s shop at the same time. I’m going to remember that smell forever',
  F(pell,'Felix grabbed my sleeve and said “don’t die, you owe me a quarter of a heel of bread”'),
  'my mouth is dry. my hands are wet. my body has no idea what it’s doing',
  'I need to decide now. what do I do?'
 ],ask:[
  C('Go through the main gate.','d18_gate',{fx:{courage:1},tag:'Fought at the main gate'}),
  C('Slip through the water gate.',G(function(s){return HAS('sketch')(s)||s.stats.cunning>=4},'d18_water','d18_drown'),{need:'prybar',tag:'Went in by the water gate',hint:'Safer if you sketched the gate'}),
  C('Guard the wounded.','d18_rear',{fx:{mercy:2},tag:'Stayed behind with the wounded'})
 ]});
D('d18_gate',{say:[
  'we hit the gate with the ram at dawn. a sound like the biggest door in the world slamming shut forever',
  'half of us didn’t come out of the first rush. oil. arrows. stones',
  F(spared,'Brutus held a shield over both of us. arrows hit it like hail on a roof. he was humming. HUMMING'),
  F(pell,'Felix pulled me out of the way of a falling rock'),
  'the gate gave way at noon. I was the first through. don’t ask me how. I think I tripped forward at the right moment',
  'the gate captain’s sword was lying in the rubble. a real gladius. it’s heavy in a way wooden swords never are',
  GET('gladius'),
  'they’re calling me the Boy at the Gate. I don’t like how many names I have now'
 ],next:'d18_end'});
D('d18_water',{say:[
  'the river was so cold my bones rang',
  'six of us. knives in our teeth like idiots in a story. it’s much harder than it looks. I bit my tongue twice',
  F(HAS('sketch'),'I knew exactly which bars were rotten. I’d drawn them. one, two, three. the pry bar went in and they groaned and gave'),F(function(s){return !HAS('sketch')(s)},'I found the rusted bars by feel, in the dark, underwater. one, two, three. the pry bar went in and they groaned and gave'),
  'two guards. quick and quiet. Titus would have wept',
  'one of them had a gladius. a real one. it’s mine now',
  GET('gladius'),
  'we opened the water gate from inside, then the main gate, one lever at a time',
  'by the time the Legion rushed in, nobody knew how the walls had fallen. only the six of us. I prefer it that way'
 ],next:'d18_end'});
D('d18_drown',{say:[
  'the river was colder than I’d planned',
  'the grate was rusted tight. my hands went numb',
  'I didn’t know which bars were weak. I tried them all. none of them were',
  'I held my breath. I counted. I lost count',
  'there’s light above me. it looks like a coin'
 ],death:{t:'Henry drowned at the water gate.'}});
D('d18_rear',{say:[
  'I stayed. I carried a man with an arrow in his chest for three hours',
  'he told me about his daughter the whole time. she’s nine. she likes horses and hates turnips. he made me promise to remember her name. it’s Cornelia. I’m remembering',
  'the Legion broke the gate without us. when we walked in, the city was already burning',
  F(pell,'Felix carried the other end of the stretcher and complained the whole way. it helped. it really helped'),
  'I stopped counting the dead because the numbers got too big'
 ],next:'d18_end'});
D('d18_end',{say:[
  'the city is falling',
  'there’s smoke everywhere. the white walls aren’t white any more',
  'I need to be somewhere quiet. I need to stop shaking'
 ],act:{v:'sitting among the smoke'},next:'d18n'});
D('d18n',{stamp:'DAY 18 · NIGHT · Calder',night:true,say:[
  'I found a shut cellar. it smells of apples. I ate three, I’m sorry',
  'I left a coin on the barrel. I don’t have a coin. I left a button. I hope they like buttons',
  'I keep hearing the ram. even in here. thud. thud. like the city’s heart',
  'tomorrow I find out what the Legion does with a conquered city'
 ],act:{v:'asleep in an apple cellar'},next:'d19a'});

/* ---------- DAY 19 ---------- */
D('d19a',{cp:true,stamp:'DAY 19 · MORNING · Calder',say:[
  'the Legion is looting. every house. every temple. Alexander is letting them',
  'I walked the streets this morning. the city is so beautiful it makes it worse. painted walls. fountains shaped like fish. a mosaic of a dolphin with a very smug face',
  'there are bodies in doorways. a baker’s oven still warm and nobody to bake',
  'legionaries are carrying out tables, chairs, a harp. one of them is wearing a lady’s hat with feathers on it. he thinks it’s funny. it isn’t',
  'a girl, six or seven, sitting in the ashes of a bakery, holding a loaf the size of her head',
  'she has flour on her nose. she isn’t crying. she’s just holding the loaf very tight',
  'a legionary is walking toward her with a grin',
  'what do I do?'
 ],ask:[
  C('Step between them.',G(function(s){return s.stats.courage>=4},'d19_step','d19_beaten'),{tag:'Stood between a soldier and a child',hint:'It may cost you'}),
  C('Show him the Legate’s ring.','d19_ring',{need:'ring',fx:{mercy:1},tag:'Used the Legate’s ring to save a child'}),
  C('Distract him. Draw him away.','d19_distract',{fx:{cunning:1,mercy:1},tag:'Drew a soldier away from a child'}),
  C('Look away. Keep walking.','d19_away',{fx:{cunning:1,mercy:-2,heart:-1},tag:'Walked past the child'})
 ]});
D('d19_step',{say:[
  'I stood in front of her. the legionary laughed. “Move, slave.”',
  'I didn’t. I thought about Atticus with a hoe in his hands',
  'I made my face into a wall. I don’t know if it worked. I was mostly thinking “please don’t hit me, please don’t hit me”',
  'he looked at my face for a long moment. whatever he saw there, he didn’t like. he walked away',
  'the girl gave me half her loaf. I ate it. I don’t think I’ve ever eaten bread that tasted so good',
  'her name is Livia. she told me very seriously that she is “nearly seven and a half” and that the half is important',
  'I’m walking her to the cellars where the other children are hiding. I’ll write tonight'
 ],fxOnEnter:null,act:{v:'walking the burning streets'},next:'d19n'});
D('d19_ring',{say:[
  'I held up the Legate’s gold ring so it caught the light',
  'the legionary went pale. “Sir,” he said. to ME. and walked away very fast',
  'I have never been called sir. I nearly looked behind me to see who he meant',
  'the girl gave me half her loaf. I don’t think I’ve ever eaten bread that tasted so good',
  'her name is Livia. she asked if I was a king. I said no, I’m a goat boy with a borrowed ring. she said that was “even better”',
  'I’m walking her to the cellars where the other children are hiding. I’ll write tonight'
 ],act:{v:'walking the burning streets'},next:'d19n'});
D('d19_beaten',{say:[
  'I stepped in front of her. the legionary hit me with a gauntlet. I went down',
  'the street came up very fast. I had a close look at the cobbles. they were nice cobbles',
  'he hit me twice more and then lost interest',
  'the girl is gone. I don’t know if she got away. I don’t know'
 ],act:{v:'lying in the street'},next:'d19n_hurt'});
D('d19n_hurt',{stamp:'DAY 19 · NIGHT · Calder',night:true,say:[
  'my ribs. every breath is a knife',
  'I’m breathing in tiny sips, like a bird. I keep thinking about the girl. I hope she ran. I hope she’s fast'
 ],act:{v:'asleep in a stairwell'},next:'d20a',fxOnEnter:{health:-3,prov:1}});
D('d19_distract',{say:[
  '“Sir,” I said. “The temple has gold, sir.” his head turned like a dog’s',
  'I pointed up the hill. I made my eyes very big and honest. Atticus says I have honest eyes. he says it’s my most dangerous feature',
  'he left so fast he dropped his red cloak and helmet. the girl ran. I hope she keeps running',
  'I picked up the cloak. you never know',
  GET('cloak'),
  'I felt sick and glad at the same time'
 ],act:{v:'wandering the streets'},next:'d19n'});
D('d19_away',{say:[
  'I kept walking. I didn’t look back',
  'I heard her start to cry. I walked faster',
  'I’m sorry, Voice. I’ll never tell Atticus'
 ],act:{v:'wandering the streets'},next:'d19n'});
D('d19n',{stamp:'DAY 19 · NIGHT · Calder',night:true,say:[
  'the Legion celebrates in the great square',
  'you can hear it from anywhere in the city. drums, singing, things breaking',
  'I’m in a stable with a horse who keeps trying to eat my hair. I’m letting him. we’ve both had a long day'
 ],act:{v:'asleep in a stable'},next:'d20a'});

/* ---------- DAY 20 ---------- */
D('d20a',{cp:true,stamp:'DAY 20 · MORNING · Calder',say:[
  'Alexander has put out a proclamation. every citizen must report to the square',
  'a herald read it on every corner. he had a voice like a goose being stepped on. he was very proud of it',
  'the king is dead. his daughter is missing. Princess Aurora',
  'he’s offering a reward for her. fifty gold pieces and a rudis',
  'fifty gold. a rudis. everything I’ve ever wanted in two lines',
  'I could buy Thistledown with fifty gold. I could buy every goat in the world. I could buy Atticus a new knee AND a pie',
  'I don’t know where she is. nobody does. the posters have a drawing of her. it’s a bad drawing. she looks like a sad potato in a crown',
  'I need to find food first. I’ve only got what’s in my pack'
 ],ask:[
  C('Forage in the ruined market.','d20_market',{fx:{prov:2,health:-1},tag:'Scavenged the ruined market'}),
  C('Work for the Legion’s cooks.','d20_cooks',{fx:{prov:2,cunning:1},tag:'Worked for the Legion cooks'}),
  C('Search the temples for Aurora.','d20_search',{fx:{prov:0,heart:1},tag:'Searched the temples for the princess'})
 ]});
D('d20_market',{say:[
  'half the market is ash. I dug through the rest like a rat',
  'there are oranges rolling around in the gutter. ORANGES. I’ve only ever seen one before, and Atticus made me share it with a goat',
  'a barrel of salted fish, a sack of oats. I carried it to a cellar',
  'under a collapsed stall there was a dead legionary. his gladius was still in its sheath. I said sorry and took it',
  GET('gladius'),
  'I’ll write tonight'
 ],act:{v:'scavenging the market'},next:'d20n'});
D('d20_cooks',{say:[
  'the Legion cooks are quick and ruthless. I peeled a mountain of turnips and ate the ones nobody counted',
  'the head cook has one eye and a voice like a cart going over stones. she called me “Twig”. I’ve had worse names. I currently have about six',
  'a spare red cloak and helmet were hanging off a cart. nobody was watching. now somebody is wearing them. me',
  GET('cloak'),
  'the helmet smells like feet. somebody else’s feet. I’m trying to think of it as character',
  'I’ll write tonight'
 ],act:{v:'working for the Legion cooks'},next:'d20n'});
D('d20_search',{say:[
  'I checked a dozen temples. most were empty. one had a dead priest. one had a very alive cat who was not happy to see me',
  'the last was on a hill. the Temple of the Dawn. the door was ajar. golden light on the floor',
  'something about it made the hair on my arms stand up. not scared. something else',
  'I’ll go in tomorrow. I’m too tired to be brave tonight'
 ],act:{v:'resting outside the temple'},next:'d20n'});
D('d20n',{stamp:'DAY 20 · NIGHT · Calder',night:true,say:[
  'it’s raining. real rain. the ashes are turning to mud',
  'the whole city smells like a wet fireplace. but the rain is clean. I stood in it for a while with my face up',
  'I’m going to the Temple of the Dawn tomorrow. I don’t know why. I just feel it'
 ],act:{v:'asleep in a doorway'},next:'d21a'});

/* ---------- DAY 21 ---------- */
D('d21a',{cp:true,stamp:'DAY 21 · MORNING · The Temple of the Dawn',say:[
  'Voice',
  'I found a temple with the door half open. gold everywhere. sunlight on the floor',
  'the ceiling is painted with a sunrise. the walls are covered in little gold suns. it’s like standing inside a morning',
  'it smells like candles and old flowers and something like oranges',
  'and then a knife touched my throat',
  'I didn’t hear her. I’ve been training my ears for three weeks and I did not hear her',
  'she’s maybe my age. maybe older. black hair braided with gold wire, a torn white dress, a knife held perfectly steady',
  'there’s soot on her face and a scratch on her cheek and she looks like she could kill a lion. she looks like she has',
  A('“One step,” she said, “and I will find out how much you bleed.”'),
  'it’s the princess. Aurora',
  'the poster was very, very wrong. she does not look like a potato',
  A('“Gladiator. You smell of iron and fear.”'),
  'that’s fair. that’s very fair',
  'I think I’m about to die in a very beautiful room'
 ],ask:[
  C('Give her only your name.','d21_name',{fx:{heart:1,mercy:1},tag:'Told Aurora his name'}),
  C('Disarm her gently.',G(function(s){return s.stats.courage>=3},'d21_disarm','d21_stab'),{tag:'Disarmed Aurora',hint:'It might go wrong'}),
  C('Offer to get her out, for a price.','d21_lie',{fx:{cunning:2,heart:-1},tag:'Offered Aurora a price'})
 ]});
D('d21_name',{say:[
  '“Henry,” I said. “I was a boy in a village of goats.”',
  'I don’t know why I said the goats. my mouth just kept going',
  'the knife didn’t move. then the corner of her mouth did',
  A('“Goats,” she said. “That is the stupidest thing a man has ever said to me with a blade at his throat.”'),
  'I said I had a lot more where that came from',
  'and she lowered the knife one inch'
 ],next:'d21_end'});
D('d21_disarm',{say:[
  'I turned my wrist and took the knife. Titus’s move. the one he made me practise a hundred times on a sack of turnips',
  'her eyes went wide, then flat, then something I didn’t expect. she was impressed',
  'I turned the hilt toward her and gave it back',
  A('“Why?” she asked.'),
  '“because you’ll need it,” I said. which was a very cool thing to say and I want you to know I have no idea where it came from',
  'then I tripped over a candlestick. which undid most of it'
 ],next:'d21_end'});
D('d21_stab',{say:[
  'I twisted. my hand slipped on the hilt',
  'her knife went into my side. just a little. just enough',
  A('“I did warn you,” she said. but she didn’t look pleased about it'),
  'blood on the marble. I’m not sure if I’m laughing or crying',
  'I think I said “ow” very politely. Atticus raised me well'
 ],next:'d21_end_hurt'});
D('d21_end_hurt',{say:[
  A('She tore a strip from her dress and pressed it against the wound. “Hold that.”'),
  'I held it. she was very close. she smelled like candle wax and rain',
  'I forgot I was bleeding for a second. that’s probably not good. I don’t mind'
 ],next:'d21_end',fxOnEnter:{health:-3}});
D('d21_lie',{say:[
  '“I can get you out of Calder,” I said. “I’ll tell you my price later.”',
  'I tried to say it like a mysterious rogue. it came out like a boy selling a lame donkey',
  'she smiled. not a nice smile. a king’s daughter smile',
  A('“Everyone has a price,” she said. “Yours sounds cheap.”'),
  'she’s right. I don’t know why I said it. I don’t want anything from her. I want her not to die'
 ],next:'d21_end'});
D('d21_end',{say:[
  'boots outside. a lot of boots. someone shouting orders',
  'she lowered the knife the rest of the way. soldiers are searching every street',
  A('“There’s a place below the altar,” she said. “Big enough for two.”'),
  'she said “two” like she was already regretting it',
  'we’re going in'
 ],act:{v:'hiding under the altar'},next:'d21n'});
D('d21n',{stamp:'DAY 21 · NIGHT · Beneath the Altar',night:true,say:[
  'it’s a stone room full of candles and old offerings. it smells like honey and dust',
  'it’s small. very small. our knees keep touching. we both keep pretending they aren’t',
  'Aurora is sitting against the wall. she hasn’t cried once. I think that’s why I’m scared for her',
  'I offered her my cloak. she said no. an hour later she took it without a word. I pretended to be asleep'
 ],act:{v:'asleep beneath the altar'},next:'d22a'});

/* ---------- DAY 22 ---------- */
D('d22a',{cp:true,stamp:'DAY 22 · MORNING · Beneath the Altar',say:[
  'Aurora woke before me',
  'I woke up and she was staring at me. she said I snore. I said I don’t. she did an impression. it was hurtful and accurate',
  'she’s been sorting the offerings. there are sacks of grain, dried figs, wine, oil. enough for weeks if we’re careful',
  A('“The priests hid it,” she said. “It was supposed to be for the poor.”'),
  'I’ve got provisions again. real ones. I almost cried',
  'she asked about the tablet. I told her. I told her about you',
  A('“Then say hello to your god for me,” she said. she wasn’t laughing'),
  'so. hello from Aurora. she’s looking at the tablet very suspiciously',
  'I told her about Atticus. about the goats. about General the rooster',
  'she laughed at General. a real laugh. then she stopped like she’d done something wrong',
  'she told me her father hid grain inside the walls so the poor wouldn’t starve. Alexander killed him in his own throne room',
  'she said it very flat. like reading it off a list. her hands were shaking the whole time'
 ],ask:[
  C('Split the supplies evenly.','d22_split',{fx:{prov:5,mercy:1},tag:'Shared the temple’s supplies fairly'}),
  C('Take a bigger share. You’re wounded.','d22_take',{fx:{prov:7,mercy:-1,heart:-1},tag:'Took the larger share of supplies'}),
  C('Leave her the grain. Take just a little.','d22_give',{fx:{prov:3,heart:2},tag:'Gave Aurora the larger share'})
 ]});
D('d22_split',{say:[
  'we split everything on a flat stone. she measured with her hand. I measured with my eyes. we agreed on the second try',
  'we argued for ten minutes over the last fig. we cut it in half. she said my half was bigger. it was not. it was the same fig',
  'I’ll write tonight'
 ],act:{v:'sorting supplies'},next:'d22n'});
D('d22_take',{say:[
  'I took more. she watched me do it',
  'she didn’t say anything. she looked at me like she was adding something to a list',
  'I think it’s a long list. I think I’m on the wrong side of it',
  'I’ll write tonight'
 ],act:{v:'sorting supplies'},next:'d22n'});
D('d22_give',{say:[
  '“Foolish,” she said, but she took the grain and tucked a fig into my hand without looking at me',
  'her fingers were cold. she held on for half a second longer than you need to hand someone a fig',
  'I’ve been thinking about that half second all day',
  'I’ll write tonight'
 ],act:{v:'sorting supplies'},next:'d22n'});
D('d22n',{stamp:'DAY 22 · NIGHT · Beneath the Altar',night:true,say:[
  'we’ve been in here all day',
  'we played a game with pebbles. she made up the rules. she won every time. I think the rules changed when I was winning',
  'she’s asleep against the wall. I’m listening to her breathe so I don’t hear the boots upstairs'
 ],act:{v:'asleep beneath the altar'},next:'d23a'});
})();
