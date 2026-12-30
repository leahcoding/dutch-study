(function (root) {
const rows = [
['transport','Ways to travel','Met de auto can mean driving or travelling in someone else\'s car. Use te voet for walking.', ['I go by car.','I go by train.','I go by plane.','I go by metro.','I go by taxi.','I go by bus.','I go by bicycle.','I go on foot.','I drive.']],
['destinations','Where to go','Use naar huis for going home.',['I go to school.','I go to work.','I go to the shop.','I go to the station.','I go to the park.','I go home.']],
['travel','Holiday destinations','',['I go to China.','I go to Spain.','I go to Italy.','I go to France.','I go to Indonesia.','I go to the Netherlands.']],
['companions','Who to go with','',['I go with my partner.','I go with my family.','I go with my friends.','I go with my mother.','I go with my sister.']],
['frequency','How often','Één keer means once; twee keer means twice.',['I do that every day.','I do that every week.','I do that every month.','I do that once a week.','I do that twice a week.','I do that three times a week.']],
['duration','How long you have been doing it','',['I have been doing this for a week.','I have been doing this for a month.','I have been doing this for three months.','I have been doing this for a year.','I have been doing this for two years.']],
['dayparts','Times of day','',['I work in the morning.','I work in the afternoon.','I work in the evening.','I work during the day.','I work at night.']],
['weekdays','Days of the week','Use op before a day of the week.',['I work on Monday.','I work on Tuesday.','I work on Wednesday.','I work on Thursday.','I work on Friday.','I work on Saturday.','I work on Sunday.']],
['studyPlaces','Where to study','',['I study at home.','I study at school.','I study in the library.','I study in my room.','I study in the park.']],
['learning','What to learn','',['I am learning Dutch.','I am learning English.','I am learning to read.','I am learning to write.','I am learning to cook.','I am learning to draw.']],
['languages','Languages you speak','',['I speak Chinese.','I speak English.','I speak Dutch.','I speak French.','I speak German.']],
['schoolItems','Study supplies','',['I use a book.','I use a pen.','I use a pencil.','I use an exercise book.','I use a laptop.','I use headphones.']],
['classroom','Study activities','',['I read a book.','I write a sentence.','I listen to the teacher.','I speak Dutch.','I do homework.']],
['hobbies','Things you enjoy','',['I like reading.','I like cooking.','I like cycling.','I like swimming.','I like listening to music.','I like watching films.']],
['listening','What to listen to','Luisteren is often followed by naar.',['I listen to music.','I listen to pop music.','I listen to classical music.','I listen to the radio.','I listen to the news.']],
['opinions','Giving an opinion','',['I find that enjoyable.','I find that pleasant.','I find that easy.','I find that difficult.','I find that boring.']],
['reasons','Simple reasons','Choose a sentence that is relevant to the question.',['It is quiet.','It is nearby.','It is cheap.','That is healthy.','I have time then.','I like talking to people.']],
['feelings','Feelings and states','',['I am happy.','I am angry.','I am tired.','I am ill.','I am afraid.']],
['weather','Weather','',['It is warm.','It is cold.','It is sunny.','It is cloudy.','It is raining.','It is windy.']],
['seasons','The four seasons','',['I like spring.','I like summer.','I like autumn.','I like winter.']],
['homes','Where you live','',['I live in a house.','I live in a block of flats.','I live in an apartment.','I live in a city.','I live in a village.']],
['rooms','Places in the home','',['This is the kitchen.','This is the living room.','This is the bedroom.','This is the bathroom.','This is the toilet.','This is the garden.']],
['furniture','Furniture','',['I have a bed.','I have a table.','I have a chair.','I have a sofa.','I have a cupboard.']],
['colors','Colours','',['I like white.','I like blue.','I like green.','I like black.','I like red.']],
['cityPlaces','Places in a city','',['There is a shop.','There is a park.','There is a school.','There is a station.','There is a museum.','There is a cinema.']],
['family','Family members','',['This is my mother.','This is my father.','This is my brother.','This is my sister.','This is my partner.','This is my child.']],
['social','Things to do together','',['We eat together.','We drink coffee.','We talk together.','We cook together.','We walk together.','We play a game.']],
['pets','Pets','',['I have a cat.','I have a dog.','I have a fish.','I have a bird.','I have a rabbit.']],
['animalLikes','Animals you dislike','',['I do not like cats.','I do not like dogs.','I do not like mice.','I do not like spiders.']],
['food','What to eat','',['I eat bread.','I eat rice.','I eat pasta.','I eat salad.','I eat soup.','I eat vegetables.']],
['fruit','Fruit','',['I eat an apple.','I eat a banana.','I eat a pear.','I eat an orange.','I eat grapes.','I eat strawberries.']],
['drinks','What to drink','',['I drink water.','I drink tea.','I drink coffee.','I drink milk.','I drink juice.','I drink beer.']],
['mealtimes','What time to eat','',['I eat at eight.','I eat at twelve.','I eat at six.','I eat at seven.']],
['cooking','What to cook','',['I cook rice.','I cook soup.','I cook pasta.','I cook vegetables.','I cook potatoes.']],
['jobs','Jobs','These sentences about occupations do not use een.',['I am a teacher.','I am a shop assistant.','I am a hairdresser.','I am a cleaner.','I am a cook.','I am a vet.']],
['workPlaces','Where to work','',['I work in a shop.','I work at school.','I work in a restaurant.','I work in a hospital.','I work in an office.','I work at home.']],
['shopping','What to buy','',['I buy bread.','I buy fruit.','I buy clothes.','I buy books.','I buy shoes.','I buy flowers.']],
['shops','Where to buy things','',['I buy this in the supermarket.','I buy this in the shop.','I buy this at the market.','I buy this online.','I buy this at Albert Heijn.']],
['money','Prices','',['It costs five euros.','It costs ten euros.','It costs twenty euros.','It is expensive.','It is cheap.']],
['devices','Electronic devices','',['I use a phone.','I use a laptop.','I use a computer.','I use a tablet.','I use headphones.']],
['digital','Using a phone or computer','',['I read my emails.','I write an email.','I call my family.','I watch a film.','I buy something online.']],
['sports','Sports and exercise','',['I cycle.','I swim.','I run.','I do yoga.','I play football.','I go for a walk.']],
['pain','Where it hurts','',['My head hurts.','My hand hurts.','My knee hurts.','My back hurts.','My stomach hurts.','My tooth hurts.']],
['healthy','Staying healthy','',['I drink water.','I eat fruit.','I exercise.','I sleep well.','I go for a walk.']],
['cleaning','What to clean','Use schoonmaken like this: Ik maak ... schoon.',['I clean the floor.','I clean the toilet.','I clean the windows.','I clean the kitchen.','I clean the table.']],
['washing','Personal hygiene','',['I wash my hands.','I wash my hair.','I wash my face.','I clean my teeth.','I dry my hands.']],
['clothes','What to wear','',['I wear a coat.','I wear a jumper.','I wear trousers.','I wear a shirt.','I wear shoes.','I wear a dress.']],
['bags','Bags and containers','',['This is the bag.','This is the suitcase.','This is the backpack.','This is the small bag.','This is the box.']],
['documents','Documents and tickets','',['I have a diploma.','I have a driving licence.','I have a passport.','I have a ticket.','I have a ticket.']],
['celebrations','Celebrations','',['I celebrate my birthday.','I celebrate King\'s Day.','I celebrate Christmas.','I celebrate Sinterklaas.']],
['gifts','Gifts you like receiving','',['I like receiving flowers.','I like receiving books.','I like receiving chocolate.','I like receiving a card.','I like receiving a present.']],
['arts','Art and performance','',['I draw.','I paint.','I make music.','I dance.','I sing.']],
['future','Things you want to do','You can follow wil with an infinitive, such as leren or werken.',['I want to learn Dutch.','I want to go home.','I want to go on holiday.','I want to work.','I want to get to know people.']],
['problems','Things that are broken','',['The car is broken.','The computer is broken.','The phone is broken.','The cup is broken.','The bicycle is broken.']],
['help','Who can help','Use the infinitive bellen after kan.',['I can call my boss.','I can call the shop.','I can call the GP.','I can call the dentist.']],
['carWork','Car-related actions','',['I look at the tyres.','I check the oil.','I clean the car.','I call the garage.']],
['service','Helping and serving','',['I help people.','I give information.','I give food.','I give drinks.','I look at the tickets.']],
['routine','Daily activities','',['I get up.','I eat.','I go to work.','I come home.','I cook.','I sleep.']],
['netMoney','Checkout and payments','',['He scans the groceries.','I pay by card.','I pay with my debit card.','I pay in cash.','I receive a receipt.']],
['netHousework','Housework and rubbish','',['He cleans his room.','I throw away the rubbish bag.','She puts the laundry in the washing machine.','She hangs up the clothes.']],
['netWaiting','Waiting and buying tickets','Use wachten op when waiting for someone or something.',['She waits for the bus.','She waits for the train.','She waits for the doctor.','He buys a ticket at the machine.']],
['netMoving','Moving house and boxes','',['They are moving house.','He carries a box.','He lifts a box.','I have moved house.']],
['netWork','Job hunting and interviews','',['He looks for work.','He writes his CV.','He has a conversation or interview.','He shakes the man\'s hand.']],
['netLibrary','Choosing and borrowing books','',['She chooses a book.','She borrows a book.','She reads a book.','She returns the book.']],
['netHealth','Medicine and medical visits','',['I collect medicine from the pharmacy.','I go to the GP.','I am ill.','I take my medicine.']],
['simpleActions','Useful everyday actions','For cleaning, use maakt ... schoon; tidying things away is different. Use aandoen / uitdoen for clothes, lights or a TV, but not for opening or closing a door. Use afspreken with met. After gaat or moet, put the second verb in its infinitive form at the end: gaat expresses a plan; moet means must.', ['She parks her bicycle.','She parks the car.','He cleans his room.','She cleans her teeth.','She puts on her coat.','He turns on the light.','He takes off his shoes.','She turns off the TV.','He deletes old emails.','I throw away the rubbish bag.','She hangs up the clothes.','He pumps up his tyre.','She dries her hands.','I arrange to meet friends.','We go out together.','He gets up at seven.','He is going to clean his room.','She is going to put on her coat.','He must clean his room.']]
];
const groups = Object.fromEntries(rows.map(([id, title, note, items]) => [id, { title, note, items }]));
const health = {
 pronounNote: 'To say “she”, replace Hij with Zij and zijn with haar; zich stays the same. For example: Zij voelt zich niet lekker. Haar knie doet pijn.',
 groups: {
  unwell: { title: 'Feeling unwell and being ill', note: 'Use voel me with “I” and voelt zich with “he”. Griep means flu; use verkouden for a common cold. You can tell a doctor: Dokter, ik voel me niet goed.', rows: [
   ['Feeling unwell','I feel unwell.','He feels unwell.'],['Not feeling well','I do not feel well.','He does not feel well.'],['Being ill','I am ill.','He is ill.'],['A fever','I have a fever.','He has a fever.'],['Flu','I have flu.','He has flu.'],['A common cold','I have a cold.','He has a cold.']
  ]},
  pain: { title: 'Pain: change the body part', note: 'Use doet pijn for one body part and doen pijn for plural body parts. Mijn means “my”; zijn means “his”.', rows: [
   ['Knee','My knee hurts.','His knee hurts.'],['Head','My head hurts.','His head hurts.'],['Stomach','My stomach hurts.','His stomach hurts.'],['Throat','My throat hurts.','His throat hurts.'],['Back','My back hurts.','His back hurts.'],['Leg','My leg hurts.','His leg hurts.'],['Arm','My arm hurts.','His arm hurts.'],['Legs (plural)','My legs hurt.','His legs hurt.'],['Another way: back','I have pain in my back.','He has pain in his back.'],['Another way: knee','I have pain in my knee.','He has pain in his knee.']
  ]},
  injury: { title: 'Falls and injuries', note: 'Gevallen means having fallen; gewond describes being injured; zich bezeerd means having hurt oneself.', rows: [
   ['Having fallen','I have fallen.','He has fallen.'],['Being injured','I am injured.','He is injured.'],['Hurting oneself','I have hurt myself.','He has hurt himself.']
  ]},
  situations: { title: 'Calling in sick, seeing a doctor and describing pictures', note: 'After want, keep the subject before the verb. Choose sentences that match the picture. If there is no visible injury, you do not need to add gewond.', rows: [
   ['Calling in sick','I cannot work today because I feel unwell.','He cannot work today because he feels unwell.'],['Seeing the GP','I am going to the GP because I am ill.','He is going to the GP because he is ill.'],['A fall: three sentences','I have fallen. My knee hurts. I am injured.','Santos has fallen. His knee hurts. He is injured.']
  ]}
 }
};
const scenes = [
'A man stands in an apartment corridor holding a tied rubbish bag.',
'A woman stands at a pharmacy counter holding a small paper bag.',
'A woman stands in a small bakery with shelves full of bread behind her.',
'A man holds a notebook in the corridor of a language school.',
'A man scans vegetables and milk at a supermarket self-checkout.',
'In a quiet waiting room with chairs and a reception desk, Nora sits waiting with an appointment card.',
'Lisa looks at a recipe on her tablet. Vegetables and a frying pan are on the kitchen counter.',
'Rami wears an orange reflective vest and picks up litter in a park with a litter picker and a rubbish bag.',
'A person waits at a tram stop under an umbrella. It is raining.',
'Several smiling people celebrate in a room with drinks and cake.',
'Fruit and vegetables are displayed at an outdoor market stall. Customers choose goods and pay.',
'A teacher stands in front of a whiteboard. Adult students listen and write at their desks.',
'Two men carry heavy cardboard boxes into a van or a new home.',
'A woman stands by the road looking at her bicycle\'s flat rear tyre and holding a phone.',
'Picture 1: a noisy café where people chat and use laptops. Picture 2: a quiet library with books and computers on the tables.',
'Picture 1: a long, thick, warm coat on a hanger. Picture 2: a light waterproof jacket with a hood.',
'Picture 1: a pancake restaurant with plates and drinks. Picture 2: soup, rice and salad on a dining table at home.',
'Picture 1: someone walks along a leafy forest path. Picture 2: someone swims in an indoor pool.',
'Picture 1: a bowl of fresh fruit. Picture 2: chocolate cake and ice cream.',
'Picture 1: paying by card at a card reader. Picture 2: paying in cash with notes and coins.',
'Picture 1: buying a ticket at a machine. Picture 2: waiting on a platform with a small bag. Picture 3: sitting by a train window.',
'Picture 1: sorting light and dark dirty clothes. Picture 2: putting detergent in the washing machine. Picture 3: hanging clean clothes on a drying rack.',
'Picture 1: looking at job advertisements on a laptop. Picture 2: writing a CV at a desk. Picture 3: shaking an interviewer\'s hand.',
'Picture 1: writing a shopping list at home. Picture 2: buying vegetables at a market stall. Picture 3: cooking dinner with vegetables in the kitchen.',
'Picture 1: clothes and books cover a messy room\'s floor. Picture 2: Sam puts things in a cupboard and vacuums the floor. Picture 3: the room is tidy and Sam relaxes on the sofa with tea.',
'Picture 1: choosing a book at a library shelf. Picture 2: borrowing it at a machine or counter. Picture 3: reading on the sofa at home.',
'Picture 1: putting things in a cardboard box and attaching an address label. Picture 2: handing it to a worker at a parcel drop-off shop. Picture 3: leaving the shop with a receipt.'
];
const data = { groups, health, scenes: Object.fromEntries(scenes.map((scene, i) => [253 + i, scene])) };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
if (root) root.DutchEnglishExpressions = data;
})(typeof window !== 'undefined' ? window : null);
