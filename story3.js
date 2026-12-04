/* Days 14-22: the march, the siege of Calder, the fall, the temple */
(function(){
var pell=function(s){return s.flags.pell==='ally'};
var spared=function(s){return s.flags.borga==='spared'};

/* ---------- DAY 14 ---------- */
D('d14a',{cp:true,stamp:'DAY 14 · MORNING · The Salt Plain',say:[
  'Voice, we’ve been walking since before dawn. my feet are two blisters wearing boots',
  'a farm at the edge of the plain. smoke from the chimney. a woman at the door with a child on her hip',
  'the sergeant says take what we need. everything. the Legate’s orders',
  F(spared,'Brutus, marching beside me, says nothing. he looks at the child and then at his own boots'),
  'what do I do?'
 ],ask:[
  C('Take grain, leave the rest.','d14_take',{fx:{prov:3,mercy:-1},tag:'Took grain from a farm'}),
  C('Pay her with the figs.','d14_pay',{need:'figs',fx:{prov:1,mercy:2},tag:'Traded fairly with a farmer'}),
  C('Refuse the order.',G(function(s){return s.stats.courage>=3},'d14_refuse','d14_flogged'),{tag:'Refused the Legate’s order',hint:'The sergeant won’t like it'})
 ]});
D('d14_take',{say:['I took a sack of barley and left the rest. the woman watched me with eyes like stones','the sergeant took the rest and the chickens and the child’s shoes','I didn’t know shoes could weigh so much','the column is moving. I’ll write tonight, if I can think of anything to say'],act:{v:'marching across the plain'},next:'d14n'});
D('d14_pay',{say:['I gave her my figs for two loaves. she wept. the sergeant spat but didn’t stop me',LOSE('figs'),'Atticus would have laughed so hard he’d have lost his dentures','the column is moving. I’ll write tonight'],act:{v:'marching across the plain'},next:'d14n'});
D('d14_refuse',{say:['I stood in the doorway. the sergeant drew his sword','Brutus came and stood next to me. then, to my surprise, Felix. then three others','the sergeant counted us and counted his men and spat. “Alexander will hear of this.”','he didn’t make us take it. we left the farm alone','I’ll write tonight'],act:{v:'marching, quietly proud'},next:'d14n'});
D('d14_flogged',{say:['the sergeant hit me across the back with the flat of his sword. then again','I’m not going to describe the rest. I can’t stand straight','I have to keep marching. I’ll write tonight'],act:{v:'marching in pain'},next:'d14n_hurt'});
D('d14n_hurt',{stamp:'DAY 14 · NIGHT · The Salt Plain',night:true,say:['I can’t lie on my back'],act:{v:'sleeping on his side'},next:'d15a',fxOnEnter:{health:-2,prov:1}});
D('d14n',{stamp:'DAY 14 · NIGHT · The Salt Plain',night:true,say:['the stars are very clear tonight','I found Atticus’s constellation. the old man with the crooked back. I said hello'],act:{v:'asleep in the camp'},next:'d15a'});

/* ---------- DAY 15 ---------- */
D('d15a',{cp:true,stamp:'DAY 15 · MORNING · The Hill Road',say:[
  'the road climbs now. forests. rain',
  'a rope bridge over a gorge. the legion goes first. we’re last, because we’re expendable',
  'the bridge is old. several planks are missing',
  'what do I do?'
 ],ask:[
  C('Cross carefully, one plank at a time.','d15_safe',{fx:{cunning:1},tag:'Crossed the gorge carefully'}),
  C('Run for it.',G(function(s){return s.stats.courage>=3},'d15_run','d15_fall'),{tag:'Ran across the rope bridge',hint:'A fall could be fatal'}),
  C('Ford the river below.','d15_ford',{fx:{health:-1,prov:1},tag:'Forded the river'})
 ]});
D('d15_safe',{say:['I held the rope with both hands and counted the planks. forty-one','one broke under the man behind me. I didn’t look down','on the far side a dead engineer’s pack had snagged on the ropes. inside was a short iron pry bar',GET('prybar'),'Brutus says it’s useful for doors. and heads. the column is moving on. I’ll write tonight'],act:{v:'crossing the gorge'},next:'d15n'});
D('d15_run',{say:['I ran. I didn’t look down. the whole bridge swung like a drunk','I made it. the man behind me did not. I’m trying not to think about that','we’re making camp on the far side. I’ll write tonight'],act:{v:'catching his breath'},next:'d15n'});
D('d15_fall',{say:['the plank snapped under my left foot','I grabbed. I missed. the rope was in my hands and then it wasn’t','the gorge is deeper than it looks'],death:{t:'Henry fell from the rope bridge.'}});
D('d15_ford',{say:['the river was cold enough to hurt my teeth. I fished a trout out with my bare hands, which made me feel briefly like a king','I’m going to live. I’m also going to sneeze','I’ll write tonight'],act:{v:'drying out by the river'},next:'d15n'});
D('d15n',{stamp:'DAY 15 · NIGHT · The Hill Road',night:true,say:['Alexander stood at the head of the column tonight and told us about Calder','a white city on a plain. a king, a queen, a daughter. three hundred years of walls','“We take it in four days,” he said. “Or we starve trying.”'],act:{v:'asleep under the trees'},next:'d16a'});

/* ---------- DAY 16 ---------- */
D('d16a',{cp:true,stamp:'DAY 16 · MORNING · Outside Calder',say:[
  'there it is. the walls are as tall as thirty men. white as a tooth',
  'an iron gate, a river that runs under the wall, and ten thousand people who don’t want us here',
  'the Legion has dug in. we’re camped in front of the gate, in range of their archers',
  'rations are short. the Legate wants a sortie tonight to burn their grain wagons',
  'I could volunteer. or not'
 ],ask:[
  C('Volunteer for the sortie.','d16_vol',{fx:{courage:2,cunning:1,health:-1},set:{sortie:true},tag:'Volunteered for the sortie'}),
  C('Stay in camp. Save your strength.','d16_stay',{fx:{prov:0},tag:'Stayed in camp'}),
  C('Scout the river gate alone.',G(function(s){return s.stats.cunning>=3},'d16_scout','d16_seen'),{tag:'Scouted the water gate',hint:'Needs sharp eyes'})
 ]});
D('d16_vol',{say:['we crept through the dark to the wagons. oil on the straw, a torch in my fist','it burned beautifully. I’ve never seen anything burn so bright. it made a sound like a thousand birds','three of us didn’t come back. I’m one of the ones who did','on the way back I tripped over an iron pry bar the engineers left in the mud. I kept it',GET('prybar'),'I need to sleep. I’ll write tonight'],act:{v:'burning grain wagons'},next:'d16n'});
D('d16_stay',{say:['I lay in my blanket and listened to the camp','sometimes cowardice is just good sense with bad timing','I’m going to sleep while I can'],act:{v:'resting in the camp'},next:'d16n'});
D('d16_scout',{say:['I slid down to the river in the dark. the water gate is a grill of iron bars, rusted at the bottom','two guards. bored. one’s asleep. I could loosen three bars with the right tool','I scratched the whole thing onto a strip of bark. bars, guards, rust',GET('sketch'),'now I just need something to pry those bars with. I’ll write tonight'],act:{v:'sketching the water gate'},set:{scouted:true},next:'d16n'});
D('d16_seen',{say:['a shout. an arrow. I dropped into the reeds and held my breath for an hour','I got back to camp with an arrow in my arm and nothing to show for it'],act:{v:'binding his arm'},next:'d16n_hurt'});
D('d16n_hurt',{stamp:'DAY 16 · NIGHT · Outside Calder',night:true,say:['the surgeon pulled it out with pliers','I held a stick in my teeth and thought about goats'],act:{v:'asleep, dizzy'},next:'d17a',fxOnEnter:{health:-3,prov:1}});
D('d16n',{stamp:'DAY 16 · NIGHT · Outside Calder',night:true,say:['the camp smells like smoke and wet wool','Alexander watched the fires from the hill all night'],act:{v:'asleep in the camp'},next:'d17a'});

/* ---------- DAY 17 ---------- */
D('d17a',{cp:true,stamp:'DAY 17 · MORNING · Outside Calder',say:[
  'the Legate called all forty of us to his tent',
  'a map on a table. a lantern. his hand on the gate',
  '“The gate falls tomorrow. Whoever is first through gets the rudis and a bag of gold.”',
  'then he looked at me. “You. The one they’re calling the Calder Boy. What would you do?”',
  'I have never been asked what I’d do. I stood there with my mouth open'
 ],ask:[
  C('Break the main gate.','d17_gate',{fx:{courage:2},set:{plan:'gate'},tag:'Proposed breaking the main gate'}),
  C('Swim the water gate.','d17_water',{fx:{cunning:2},set:{plan:'water'},tag:'Proposed the water gate'}),
  C('Say nothing. Follow orders.','d17_follow',{fx:{prov:1},tag:'Followed orders'})
 ]});
D('d17_gate',{say:['Alexander smiled. “Bold,” he said, and slid a gold ring off his finger and dropped it in my hand. “Bring it back to me through that gate.”',GET('ring'),'I don’t know if that’s good or bad','everyone is sharpening something. I’ll write tonight'],act:{v:'sharpening weapons'},next:'d17n'});
D('d17_water',{say:['“Hm,” said Alexander. “A river rat. Clever.” he marked something on the map','I think I just wrote my own orders','an engineer pushed a short iron pry bar into my hands. “For the bars,” he said. “Don’t drop it in the river.”',GET('prybar'),'I’ll write tonight'],act:{v:'sharpening weapons'},next:'d17n'});
D('d17_follow',{say:['“Fine,” said Alexander. he looked disappointed and relieved at the same time','I’ll go where I’m told','I’ll write tonight'],act:{v:'sharpening weapons'},next:'d17n'});
D('d17n',{stamp:'DAY 17 · NIGHT · Outside Calder',night:true,say:['Brutus sat with me by the fire. he didn’t say much','he handed me a strip of dried meat. “Eat. Tomorrow you’ll want it.”'],act:{v:'asleep before the assault'},next:'d18a'});

/* ---------- DAY 18: the assault ---------- */
D('d18a',{cp:true,stamp:'DAY 18 · MORNING · The Gate of Calder',say:[
  Y('The horns sound before the sun is up.'),
  'Voice',
  'this is it',
  'the gate is huge. the walls are smoking. men are screaming on both sides',
  F(pell,'Felix grabbed my sleeve and said “don’t die, you owe me a quarter of a heel of bread”'),
  'I need to decide now. what do I do?'
 ],ask:[
  C('Go through the main gate.','d18_gate',{fx:{courage:1},tag:'Fought at the main gate'}),
  C('Slip through the water gate.',G(function(s){return HAS('sketch')(s)||s.stats.cunning>=4},'d18_water','d18_drown'),{need:'prybar',tag:'Went in by the water gate',hint:'Safer if you sketched the gate'}),
  C('Guard the wounded.','d18_rear',{fx:{mercy:2},tag:'Stayed behind with the wounded'})
 ]});
D('d18_gate',{say:['we hit the gate with the ram at dawn. a sound like the biggest door in the world slamming shut forever','half of us didn’t come out of the first rush. oil. arrows. stones',F(pell,'Felix pulled me out of the way of a falling rock'),'the gate gave way at noon. I was the first through. don’t ask me how','the gate captain’s sword was lying in the rubble. a real gladius. it’s heavy in a way wooden swords never are',GET('gladius'),'they’re calling me the Boy at the Gate. I don’t like how many names I have now'],next:'d18_end'});
D('d18_water',{say:['the river was so cold my bones rang','six of us. knives in our teeth like idiots in a story','two guards. quick and quiet. Titus would have wept','one of them had a gladius. a real one. it’s mine now',GET('gladius'),'we opened the water gate from inside, then the main gate, one lever at a time','by the time the Legion rushed in, nobody knew how the walls had fallen. only the six of us. I prefer it that way'],next:'d18_end'});
D('d18_drown',{say:['the river was colder than I’d planned','the grate was rusted tight. my hands went numb','I held my breath. I counted. I lost count','there’s light above me. it looks like a coin'],death:{t:'Henry drowned at the water gate.'}});
D('d18_rear',{say:['I stayed. I carried a man with an arrow in his chest for three hours','the Legion broke the gate without us. when we walked in, the city was already burning',F(pell,'Felix carried the other end of the stretcher and complained the whole way'),'I stopped counting the dead because the numbers got too big'],next:'d18_end'});
D('d18_end',{say:['the city is falling','I need to be somewhere quiet. I need to stop shaking'],act:{v:'sitting among the smoke'},next:'d18n'});
D('d18n',{stamp:'DAY 18 · NIGHT · Calder',night:true,say:['I found a shut cellar. it smells of apples. I ate three, I’m sorry','tomorrow I find out what the Legion does with a conquered city'],act:{v:'asleep in an apple cellar'},next:'d19a'});

/* ---------- DAY 19 ---------- */
D('d19a',{cp:true,stamp:'DAY 19 · MORNING · Calder',say:[
  'the Legion is looting. every house. every temple. Alexander is letting them',
  'I walked the streets this morning. there are bodies in doorways. a baker’s oven still warm and nobody to bake',
  'a girl, six or seven, sitting in the ashes of a bakery, holding a loaf the size of her head',
  'a legionary is walking toward her with a grin',
  'what do I do?'
 ],ask:[
  C('Step between them.',G(function(s){return s.stats.courage>=4},'d19_step','d19_beaten'),{tag:'Stood between a soldier and a child',hint:'It may cost you'}),
  C('Show him the Legate’s ring.','d19_ring',{need:'ring',fx:{mercy:1},tag:'Used the Legate’s ring to save a child'}),
  C('Distract him. Draw him away.','d19_distract',{fx:{cunning:1,mercy:1},tag:'Drew a soldier away from a child'}),
  C('Look away. Keep walking.','d19_away',{fx:{cunning:1,mercy:-2,heart:-1},tag:'Walked past the child'})
 ]});
D('d19_step',{say:['I stood in front of her. the legionary laughed. “Move, slave.”','I didn’t. I thought about Atticus with a hoe in his hands','he looked at my face for a long moment. whatever he saw there, he didn’t like. he walked away','the girl gave me half her loaf. I ate it. I don’t think I’ve ever eaten bread that tasted so good','I’m walking her to the cellars where the other children are hiding. I’ll write tonight'],fxOnEnter:null,act:{v:'walking the burning streets'},next:'d19n'});
D('d19_ring',{say:['I held up the Legate’s gold ring so it caught the light','the legionary went pale. “Sir,” he said. to ME. and walked away very fast','the girl gave me half her loaf. I don’t think I’ve ever eaten bread that tasted so good','I’m walking her to the cellars where the other children are hiding. I’ll write tonight'],act:{v:'walking the burning streets'},next:'d19n'});
D('d19_beaten',{say:['I stepped in front of her. the legionary hit me with a gauntlet. I went down','he hit me twice more and then lost interest','the girl is gone. I don’t know if she got away. I don’t know'],act:{v:'lying in the street'},next:'d19n_hurt'});
D('d19n_hurt',{stamp:'DAY 19 · NIGHT · Calder',night:true,say:['my ribs. every breath is a knife'],act:{v:'asleep in a stairwell'},next:'d20a',fxOnEnter:{health:-3,prov:1}});
D('d19_distract',{say:['“Sir,” I said. “The temple has gold, sir.” his head turned like a dog’s','he left so fast he dropped his red cloak and helmet. the girl ran. I hope she keeps running','I picked up the cloak. you never know',GET('cloak'),'I felt sick and glad at the same time'],act:{v:'wandering the streets'},next:'d19n'});
D('d19_away',{say:['I kept walking. I didn’t look back','I’m sorry, Voice. I’ll never tell Atticus'],act:{v:'wandering the streets'},next:'d19n'});
D('d19n',{stamp:'DAY 19 · NIGHT · Calder',night:true,say:['the Legion celebrates in the great square','you can hear it from anywhere in the city'],act:{v:'asleep in a stable'},next:'d20a'});

/* ---------- DAY 20 ---------- */
D('d20a',{cp:true,stamp:'DAY 20 · MORNING · Calder',say:[
  'Alexander has put out a proclamation. every citizen must report to the square',
  'the king is dead. his daughter is missing. Princess Aurora',
  'he’s offering a reward for her. fifty gold pieces and a rudis',
  'fifty gold. a rudis. everything I’ve ever wanted in two lines',
  'I don’t know where she is. nobody does',
  'I need to find food first. I’ve only got what’s in my pack'
 ],ask:[
  C('Forage in the ruined market.','d20_market',{fx:{prov:2,health:-1},tag:'Scavenged the ruined market'}),
  C('Work for the Legion’s cooks.','d20_cooks',{fx:{prov:2,cunning:1},tag:'Worked for the Legion cooks'}),
  C('Search the temples for Aurora.','d20_search',{fx:{prov:0,heart:1},tag:'Searched the temples for the princess'})
 ]});
D('d20_market',{say:['half the market is ash. I dug through the rest like a rat','a barrel of salted fish, a sack of oats. I carried it to a cellar','under a collapsed stall there was a dead legionary. his gladius was still in its sheath. I said sorry and took it',GET('gladius'),'I’ll write tonight'],act:{v:'scavenging the market'},next:'d20n'});
D('d20_cooks',{say:['the Legion cooks are quick and ruthless. I peeled a mountain of turnips and ate the ones nobody counted','a spare red cloak and helmet were hanging off a cart. nobody was watching. now somebody is wearing them. me',GET('cloak'),'I’ll write tonight'],act:{v:'working for the Legion cooks'},next:'d20n'});
D('d20_search',{say:['I checked a dozen temples. most were empty. one had a dead priest','the last was on a hill. the Temple of the Dawn. the door was ajar. golden light on the floor','I’ll go in tomorrow. I’m too tired to be brave tonight'],act:{v:'resting outside the temple'},next:'d20n'});
D('d20n',{stamp:'DAY 20 · NIGHT · Calder',night:true,say:['it’s raining. real rain. the ashes are turning to mud','I’m going to the Temple of the Dawn tomorrow. I don’t know why. I just feel it'],act:{v:'asleep in a doorway'},next:'d21a'});

/* ---------- DAY 21 ---------- */
D('d21a',{cp:true,stamp:'DAY 21 · MORNING · The Temple of the Dawn',say:[
  'Voice',
  'I found a temple with the door half open. gold everywhere. sunlight on the floor',
  'and then a knife touched my throat',
  'I didn’t hear her. I’ve been a gladiator for a year and I did not hear her',
  'she’s maybe my age. maybe older. black hair braided with gold wire, a torn white dress, a knife held perfectly steady',
  A('“One step,” she said, “and I will find out how much you bleed.”'),
  'it’s the princess. Aurora',
  A('“Gladiator. You smell of iron and fear.”'),
  'I think I’m about to die in a very beautiful room'
 ],ask:[
  C('Give her only your name.','d21_name',{fx:{heart:1,mercy:1},tag:'Told Aurora his name'}),
  C('Disarm her gently.',G(function(s){return s.stats.courage>=3},'d21_disarm','d21_stab'),{tag:'Disarmed Aurora',hint:'It might go wrong'}),
  C('Offer to get her out, for a price.','d21_lie',{fx:{cunning:2,heart:-1},tag:'Offered Aurora a price'})
 ]});
D('d21_name',{say:['“Henry,” I said. “I was a boy in a village of goats.”','the knife didn’t move. then the corner of her mouth did',A('“Goats,” she said. “That is the stupidest thing a man has ever said to me with a blade at his throat.”'),'and she lowered the knife one inch'],next:'d21_end'});
D('d21_disarm',{say:['I turned my wrist and took the knife. her eyes went wide, then flat, then something I didn’t expect. she was impressed','I turned the hilt toward her and gave it back',A('“Why?” she asked.'),'“because you’ll need it,” I said. which was a very cool thing to say and I want you to know I have no idea where it came from'],next:'d21_end'});
D('d21_stab',{say:['I twisted. my hand slipped on the hilt','her knife went into my side. just a little. just enough',A('“I did warn you,” she said. but she didn’t look pleased about it'),'blood on the marble. I’m not sure if I’m laughing or crying'],next:'d21_end_hurt'});
D('d21_end_hurt',{say:[A('She tore a strip from her dress and pressed it against the wound. “Hold that.”'),'I held it. she was very close. she smelled like candle wax and rain'],next:'d21_end',fxOnEnter:{health:-3}});
D('d21_lie',{say:['“I can get you out of Calder,” I said. “I’ll tell you my price later.”','she smiled. not a nice smile. a king’s daughter smile',A('“Everyone has a price,” she said. “Yours sounds cheap.”'),'she’s right. I don’t know why I said it. I don’t want anything from her. I want her not to die'],next:'d21_end'});
D('d21_end',{say:['she lowered the knife the rest of the way. soldiers are searching every street',A('“There’s a place below the altar,” she said. “Big enough for two.”'),'we’re going in'],act:{v:'hiding under the altar'},next:'d21n'});
D('d21n',{stamp:'DAY 21 · NIGHT · Beneath the Altar',night:true,say:['it’s a stone room full of candles and old offerings. it smells like honey and dust','Aurora is sitting against the wall. she hasn’t cried once. I think that’s why I’m scared for her'],act:{v:'asleep beneath the altar'},next:'d22a'});

/* ---------- DAY 22 ---------- */
D('d22a',{cp:true,stamp:'DAY 22 · MORNING · Beneath the Altar',say:[
  'Aurora woke before me',
  'she’s been sorting the offerings. there are sacks of grain, dried figs, wine, oil. enough for weeks if we’re careful',
  A('“The priests hid it,” she said. “It was supposed to be for the poor.”'),
  'I’ve got provisions again. real ones. I almost cried',
  'she asked about the tablet. I told her. I told her about you',
  A('“Then say hello to your god for me,” she said. she wasn’t laughing'),
  'I told her about Atticus. about the goats',
  'she told me her father hid grain inside the walls so the poor wouldn’t starve. Alexander killed him in his own throne room'
 ],ask:[
  C('Split the supplies evenly.','d22_split',{fx:{prov:5,mercy:1},tag:'Shared the temple’s supplies fairly'}),
  C('Take a bigger share. You’re wounded.','d22_take',{fx:{prov:7,mercy:-1,heart:-1},tag:'Took the larger share of supplies'}),
  C('Leave her the grain. Take just a little.','d22_give',{fx:{prov:3,heart:2},tag:'Gave Aurora the larger share'})
 ]});
D('d22_split',{say:['we split everything on a flat stone. she measured with her hand. I measured with my eyes. we agreed on the second try','I’ll write tonight'],act:{v:'sorting supplies'},next:'d22n'});
D('d22_take',{say:['I took more. she watched me do it','she didn’t say anything. she looked at me like she was adding something to a list','I’ll write tonight'],act:{v:'sorting supplies'},next:'d22n'});
D('d22_give',{say:['“Foolish,” she said, but she took the grain and tucked a fig into my hand without looking at me','I’ll write tonight'],act:{v:'sorting supplies'},next:'d22n'});
D('d22n',{stamp:'DAY 22 · NIGHT · Beneath the Altar',night:true,say:['we’ve been in here all day','she’s asleep against the wall. I’m listening to her breathe so I don’t hear the boots upstairs'],act:{v:'asleep beneath the altar'},next:'d23a'});
})();
