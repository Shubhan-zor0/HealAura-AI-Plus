"use strict";

const messages = document.querySelector("#messages");
const form = document.querySelector("#chat-form");
const input = document.querySelector("#question");
const sendButton = form.querySelector("button[type='submit']");
const topicBrowser = document.querySelector("#topic-browser");
const topicSearch = document.querySelector("#topic-search");
const topicResults = document.querySelector("#topic-results");
const topicEmpty = document.querySelector("#topic-empty");

// Each entry keeps the original library's overview, general-care notes and help-seeking guidance.
const library = [
  ["Common cold","Respiratory","cold runny nose sneezing blocked nose congestion","A common viral infection that can cause a runny nose, congestion, sneezing and cough.","Rest, drink fluids and consider saline nasal spray. Reduce close contact while unwell.","Seek medical advice for breathing difficulty, chest pain, dehydration or symptoms that are severe or worsening."],
  ["Influenza (flu)","Respiratory","flu influenza fever chills body aches cough","A viral respiratory illness that can cause fever, aches, tiredness and cough.","Rest, drink fluids and avoid close contact with others while ill.","Get prompt care for breathing difficulty, chest pain, confusion or dehydration. A clinician can assess whether antiviral treatment is appropriate."],
  ["Fever","General","fever temperature chills hot high temperature","A raised body temperature is often a sign of infection or inflammation.","Rest, drink fluids and avoid overheating. Monitor how you feel.","Urgent assessment is needed for confusion, seizure, stiff neck, breathing difficulty or a very unwell child."],
  ["Sore throat","Respiratory","sore throat swallowing tonsils throat pain","A sore throat can be caused by viruses, irritation, dryness or sometimes bacteria.","Drink fluids, rest your voice and try warm drinks if comfortable.","Seek urgent care for difficulty breathing or swallowing, drooling, or rapidly worsening symptoms."],
  ["Headache","Neurology","headache head pain tension","Headaches have many possible causes, including tension, dehydration, infection and migraine.","Rest somewhere quiet, drink water and note possible triggers.","Get urgent help for a sudden extremely severe headache, weakness, confusion, fainting or stiff neck."],
  ["Migraine","Neurology","migraine one sided headache light sensitivity nausea aura","Migraine can cause recurring head pain, nausea and sensitivity to light or sound.","Rest in a quiet dim room and keep track of possible triggers.","Seek urgent care for a new or unusual severe headache, weakness, speech difficulty or vision changes."],
  ["Dehydration","General","dehydration thirsty dark urine dry mouth weakness fluids","Dehydration happens when the body loses more fluid than it takes in. Hot weather, humidity and outdoor activity in the UAE can increase fluid loss.","Take small, regular sips of water. Oral rehydration solution may help replace fluid and salts.","Urgent care is needed for confusion, fainting, inability to drink or very little urine."],
  ["Asthma","Respiratory","asthma wheezing inhaler breathless chest tightness","Asthma can cause episodes of wheezing, coughing and breathing difficulty.","Follow the person's prescribed asthma action plan and avoid known triggers.","Call emergency services for severe breathing difficulty, blue/grey lips or if prescribed reliever treatment is not helping as directed."],
  ["Heat exhaustion","Climate","heat exhaustion hot dizzy sweating weakness summer","Heat exhaustion can happen when the body overheats. Dubai's hot weather and humidity can increase risk, especially during outdoor activity.","Move to a cool place, loosen extra clothing, cool the skin and sip water if fully alert.","Confusion, collapse, seizure or very high body temperature may indicate heat stroke: call emergency services immediately and begin cooling."],
  ["Heat stroke","Emergency","heatstroke heat stroke confusion collapse very hot","Heat stroke is a life-threatening overheating emergency.","Call emergency services immediately. Move to a cooler place and cool the person with cool water or wet cloths while waiting.","Emergency now. Do not delay for an online response."],
  ["Dust irritation and allergy","Allergy","dust sand allergy sneezing itchy eyes runny nose","Desert dust, sand and indoor dust can irritate the nose, eyes and airways and may trigger allergies or asthma.","Reduce dust exposure, keep windows closed during dusty conditions and rinse with clean water or saline as appropriate.","Seek urgent help for wheezing, chest tightness or trouble breathing."],
  ["Food allergy","Allergy","food allergy hives swelling itching reaction","Food allergies can cause symptoms ranging from itching or hives to a severe whole-body reaction.","Avoid the suspected trigger until assessed and tell a trusted adult or clinician about the reaction.","Tongue or throat swelling, breathing trouble, faintness or rapidly spreading symptoms can be anaphylaxis: use prescribed emergency medicine if available and call emergency services."],
  ["Anaphylaxis","Emergency","anaphylaxis severe allergy throat swelling tongue breathing","Anaphylaxis is a severe, rapidly developing allergic emergency.","Use the person's prescribed adrenaline auto-injector immediately if available; do not make them stand or walk.","Call emergency services immediately even if symptoms improve."],
  ["Stomach ache","Digestive","stomach ache abdominal pain belly cramps","Abdominal pain can have many causes, from indigestion to conditions needing urgent assessment.","Rest, sip fluids and note where the pain is and when it began. Avoid guessing the cause.","Urgent care for severe or worsening pain, a hard/swollen abdomen, fainting, blood in vomit or stool, or pregnancy-related pain."],
  ["Indigestion","Digestive","indigestion heartburn acidity bloating burping","Indigestion can cause upper-abdominal discomfort, bloating or heartburn.","Try smaller meals and avoid lying down immediately after eating.","Seek medical advice for persistent symptoms, difficulty swallowing, unexplained weight loss or chest pain."],
  ["Diarrhoea","Digestive","diarrhea diarrhoea loose stool watery motions","Diarrhoea causes frequent loose or watery stools and can lead to dehydration.","Drink fluids; oral rehydration solution can replace lost water and salts.","Seek care for blood in stool, severe pain, dehydration, high fever or symptoms that persist."],
  ["Constipation","Digestive","constipation hard stool difficult bowel movement","Constipation means bowel movements are less frequent or harder to pass than usual.","Drink enough fluids, eat fibre-containing foods and stay gently active if able.","Get medical advice for severe pain, vomiting, blood in stool or a sudden persistent change."],
  ["Nausea and vomiting","Digestive","nausea vomiting vomit sick queasy","Nausea and vomiting can occur with infections, food-related illness, migraine and other conditions.","Take small frequent sips of fluid; avoid large meals until settled.","Urgent help for blood or green vomit, severe pain, confusion or signs of dehydration."],
  ["Acid reflux","Digestive","acid reflux gerd heartburn sour taste","Acid reflux happens when stomach contents move back towards the food pipe.","Try smaller meals and avoid lying down soon after eating.","Seek care for difficulty swallowing, repeated vomiting, unexplained weight loss or chest pain."],
  ["Back pain","Musculoskeletal","back pain lower back spine strain","Back pain can follow muscle strain, posture or other causes.","Avoid movements that worsen pain; gentle everyday movement may be helpful if comfortable.","Urgent assessment for new leg weakness, numbness around the groin, or loss of bladder/bowel control."],
  ["Muscle strain","Musculoskeletal","muscle strain pulled muscle soreness sprain","A muscle strain is an injury to muscle fibres, often after unusual effort.","Rest from painful activity and use a wrapped cool pack for short periods if helpful.","Get assessed for severe pain, major swelling, inability to use the area or suspected serious injury."],
  ["Minor burn","First aid","burn scald hot water kitchen","A minor burn affects the skin after contact with heat or a hot liquid.","Cool the area under cool running water for 20 minutes. Remove nearby jewellery; do not apply ice, butter or creams.","Get urgent help for large, deep, chemical or electrical burns, or burns to the face, hands, genitals or major joints."],
  ["Minor cut","First aid","cut scrape wound bleeding","Small cuts can usually be managed with basic first aid.","Apply gentle pressure with clean material, rinse with clean running water and cover with a clean dressing.","Seek care if bleeding will not stop, the wound is deep, there is an embedded object or infection develops."],
  ["Nosebleed","First aid","nosebleed blood nose","Nosebleeds are common and often stop with simple first aid.","Sit leaning forward and pinch the soft part of the nose continuously for 10-15 minutes; breathe through the mouth.","Seek urgent help for heavy bleeding, faintness, injury or bleeding that does not stop after sustained pressure."],
  ["Sprain","Musculoskeletal","sprain ankle twist swelling ligament","A sprain is an injury to a ligament around a joint.","Protect the area, rest from painful activity, use a wrapped cold pack and elevate if comfortable.","Get assessed if unable to bear weight, there is deformity, numbness or severe pain."],
  ["Eye irritation","Eye health","eye irritation red itchy eyes dust","Eye irritation can result from dust, dryness, allergy or infection.","Avoid rubbing; rinse with clean water if dust has entered the eye.","Urgent assessment for eye pain, vision changes, chemical exposure or significant injury."],
  ["Pink eye","Eye health","conjunctivitis pink eye red eye discharge","Conjunctivitis causes redness and sometimes discharge or irritation.","Wash hands, avoid sharing towels and avoid touching the eyes.","Seek care for eye pain, light sensitivity, vision changes or symptoms in a newborn."],
  ["Earache","ENT","earache ear pain infection","Ear pain can be caused by infection, pressure or irritation.","Avoid putting objects or unprescribed drops into the ear.","Seek care for swelling behind the ear, discharge, hearing loss, high fever or severe pain."],
  ["Toothache","Dental","toothache tooth pain cavity gum","Tooth pain can be caused by decay, gum problems or dental infection.","Keep the area clean and arrange a dental assessment.","Facial/neck swelling, fever with swelling or trouble swallowing/breathing needs urgent care."],
  ["Sleep difficulties","Wellbeing","sleep insomnia cannot sleep tired","Sleep difficulties can be related to routine, stress, environment or health conditions.","Keep a regular sleep schedule, reduce late caffeine and make the room comfortable.","Speak with a healthcare professional if sleep problems persist or affect daily life."],
  ["Stress","Wellbeing","stress overwhelmed pressure anxious","Stress is the body's response to demands and can affect mood, sleep and concentration.","Try breaking tasks into smaller steps, taking a short pause and speaking with someone trusted.","Seek professional support if stress feels unmanageable or disrupts daily life."],
  ["Anxiety","Wellbeing","anxiety anxious worry panic nervous","Anxiety can involve persistent worry, tension or episodes of intense fear.","Try slow comfortable breathing, grounding and talking with a trusted person.","A professional can help if anxiety is persistent, intense or interfering with everyday activities."],
  ["Low mood","Wellbeing","sad low mood depression hopeless","Low mood can happen for many reasons; persistent symptoms deserve support.","Talk with someone you trust and keep manageable routines such as meals, rest and gentle activity.","If you may be in immediate danger or cannot stay safe, tell a trusted person now and contact local emergency support."],
  ["Menstrual cramps","Women's health","period cramps menstrual pain menstruation","Menstrual cramps are common and can cause lower-abdominal pain around a period.","A warm pack and rest may help. Track symptoms and discuss recurring severe pain with a clinician.","Seek care for sudden severe pain, fainting, fever or unusually heavy bleeding."],
  ["Sunburn","Skin","sunburn red skin sun exposure","Sunburn is skin inflammation after too much ultraviolet (UV) exposure. Strong sunlight can be a concern in the UAE throughout the year.","Move out of the sun, cool the skin with a cool shower or cloth and drink fluids.","Seek care for blistering over a large area, fever, confusion or signs of heat illness."],
  ["Eczema","Skin","eczema itchy dry rash dermatitis","Eczema causes dry, itchy and inflamed skin that can flare over time.","Use a fragrance-free moisturiser and avoid known irritants.","Seek care for painful, spreading, infected-looking skin or symptoms that do not improve."],
  ["Acne","Skin","acne pimples spots blackheads","Acne occurs when hair follicles become blocked and inflamed.","Use gentle skin care and avoid picking or harsh scrubbing.","A clinician can help with persistent, painful or scarring acne."],
  ["Urinary symptoms","Urinary","urine burning urination uti frequent pee","Burning or frequent urination can have several causes, including urinary infection.","Drink fluids and arrange medical advice rather than self-diagnosing.","Urgent assessment for fever with back/side pain, vomiting, pregnancy or inability to urinate."],
  ["Diabetes information","Chronic conditions","diabetes blood sugar glucose insulin","Diabetes affects how the body regulates blood glucose and needs an individual care plan.","Follow the care plan from your diabetes team and do not change medicines based on this assistant.","Confusion, unconsciousness or severe illness needs emergency help. Follow your clinician's emergency plan."],
  ["High blood pressure","Chronic conditions","hypertension high blood pressure bp","High blood pressure often has no symptoms and is measured with a validated device.","Use correct measurement technique and discuss readings with a healthcare professional.","Chest pain, severe breathlessness, weakness or sudden vision/speech changes need emergency assessment."],
  ["Chickenpox","Infections","chickenpox itchy spots blisters varicella","Chickenpox is a contagious viral infection that causes an itchy rash and fever.","Avoid contact with people at higher risk and ask a clinician about isolation and care.","Seek prompt medical advice for breathing difficulty, confusion, severe headache or a high-risk patient."],
  ["Measles","Infections","measles rash fever cough red eyes","Measles is a highly contagious viral infection that can cause fever, cough and rash.","Call a clinic before visiting so they can reduce exposure to others.","Seek urgent care for breathing difficulty, dehydration, confusion or severe illness."],
  ["COVID-19","Respiratory","covid coronavirus covid19 fever cough loss smell","COVID-19 is a viral infection that can cause respiratory and other symptoms.","Rest, drink fluids and follow current local public-health guidance.","Seek urgent care for breathing difficulty, persistent chest pain, confusion or bluish/grey lips."],
  ["Food poisoning","Digestive","food poisoning contaminated food vomiting diarrhoea","Foodborne illness can cause nausea, vomiting, diarrhoea and stomach cramps.","Take small frequent sips of fluid; oral rehydration solution may help.","Get medical advice for blood in stool, high fever, severe dehydration or symptoms in a vulnerable person."],
  ["Motion sickness","General","motion sickness travel car nausea dizzy","Motion sickness can cause nausea, dizziness and sweating during travel.","Look at a stable distant point, get fresh air and avoid reading while moving.","Seek care if symptoms occur outside travel, are severe or persist."],
  ["Dizziness","General","dizziness dizzy lightheaded vertigo balance","Dizziness can mean lightheadedness or a spinning sensation and has many possible causes.","Sit or lie somewhere safe and avoid driving until it passes.","Emergency help for fainting, chest pain, severe headache, weakness, speech difficulty or trouble walking."],
  ["Ear infection","ENT","ear infection otitis fever earache","An ear infection can cause pain, fever or temporary hearing changes.","Keep the ear dry and seek advice if symptoms are significant or persistent.","Urgent care for swelling behind the ear, severe headache, stiff neck or a very unwell child."],
  ["Allergic rhinitis","Allergy","hay fever allergic rhinitis pollen sneezing","Allergic rhinitis can cause sneezing, itchy eyes and a runny or blocked nose.","Reduce exposure to triggers and consider discussing options with a pharmacist or clinician.","Breathing difficulty or throat/tongue swelling is an emergency."],
  ["Iron deficiency information","Nutrition","iron deficiency anemia anaemia tired pale iron","Iron deficiency can contribute to tiredness and is confirmed with appropriate tests.","Eat a varied diet; do not start iron supplements without appropriate advice.","Seek assessment for severe weakness, breathlessness, fainting or ongoing blood loss."],
  ["Vitamin D information","Nutrition","vitamin d deficiency sunlight bones","Vitamin D supports bone and muscle health; deficiency requires appropriate assessment.","Discuss diet, safe sunlight habits and testing with a healthcare professional.","Do not take high-dose supplements without professional guidance."],
  ["Healthy hydration","Prevention","water hydration drink fluids thirsty","Hydration needs vary with activity, climate, age and health.","Drink regularly, especially during hot or humid weather, outdoor activity and travel. Follow any fluid limits prescribed by your clinician.","Confusion, fainting or inability to drink needs urgent assessment."],
  ["Heat rash","Climate","heat rash prickly heat sweat rash itchy bumps hot weather","Heat rash can occur when sweat is trapped in the skin, especially in hot and humid conditions.","Move to a cooler place, keep the skin cool and dry, and choose loose, breathable clothing.","Seek medical advice if the rash is painful, infected-looking, widespread or not improving."],
  ["Outdoor heat safety","Prevention","outdoor heat safety hot weather exercise work sun","Hot weather and humidity can make outdoor activity more demanding and increase the risk of heat illness.","Prefer cooler parts of the day, take regular breaks in shade or air conditioning, and drink fluids regularly. Follow workplace or event safety instructions.","Stop activity and seek help if you feel faint, confused, unusually weak or unwell. Confusion or collapse in the heat is an emergency."],
  ["Dust storm precautions","Climate","dust storm sandstorm dusty weather air quality","Wind-blown dust and sand can irritate the eyes and airways, especially for people with asthma or allergies.","Reduce time outdoors during dusty conditions, keep indoor spaces as dust-free as practical, and follow local public-health or weather advisories.","Get urgent help for severe breathing difficulty, chest tightness that is worsening or blue/grey lips."],
  ["Travel health basics","Prevention","travel health trip travel vaccines medicines insurance","Travel can affect sleep, hydration, meals and access to regular healthcare.","Carry essential prescribed medicines in their original packaging, keep emergency contact details available and check your health-insurance arrangements before travel.","Seek medical advice for severe or worsening symptoms. In an emergency in the UAE, call 998 for an ambulance."],
  ["Heart attack warning signs","Emergency","heart attack cardiac emergency chest pressure heart symptoms","A heart attack is a medical emergency. Warning signs can include chest pressure or pain, breathlessness, sweating, nausea or discomfort in the arm, back, neck or jaw.","If a heart attack is suspected, call UAE ambulance services at 998 immediately. Do not drive yourself; follow the emergency call handler's instructions.","Emergency now. Do not wait for symptoms to pass or rely on this program."],
  ["Stroke warning signs","Emergency","stroke FAST face drooping arm weakness speech sudden vision","A stroke is a medical emergency. Warning signs can include sudden facial drooping, weakness on one side, speech difficulty, vision changes or loss of balance.","Call UAE ambulance services at 998 immediately. Note when the symptoms started and follow the emergency call handler's instructions.","Emergency now, even if the symptoms improve. Do not wait for an online response."],
  ["Healthy eating","Nutrition","nutrition diet balanced food vegetables fruit","A balanced eating pattern includes a variety of foods and supports general health.","Aim for variety across vegetables, fruits, grains, protein foods and suitable fluids.","For individual dietary needs or medical conditions, ask a qualified clinician or dietitian."]
].map(([title, category, keys, overview, care, seek]) => ({ title, category, keys: keys.split(" "), overview, care, seek }));

const generalAnswers = {
  "photosynthesis":"Photosynthesis is how plants, algae and some bacteria use light to make sugars from water and carbon dioxide, usually releasing oxygen.",
  "gravity":"Gravity is the attraction between objects with mass. Earth's gravity pulls objects toward the planet and gives them weight.",
  "water":"Water is made of molecules containing two hydrogen atoms and one oxygen atom. Its chemical formula is H2O.",
  "chemical formula of water":"Water's chemical formula is H2O: each molecule contains two hydrogen atoms and one oxygen atom.",
  "largest planet":"Jupiter is the largest planet in our Solar System.", "smallest planet":"Mercury is the smallest planet in our Solar System.",
  "red planet":"Mars is called the Red Planet because iron-rich minerals in its surface dust give it a reddish appearance.",
  "closest star to earth":"The Sun is the closest star to Earth.", "largest ocean":"The Pacific Ocean is the largest ocean on Earth.",
  "tallest mountain":"Mount Everest is the highest mountain above sea level.",
  "boiling point of water":"At standard atmospheric pressure, pure water boils at 100°C (212°F). The boiling point changes with pressure and altitude.",
  "freezing point of water":"Pure water freezes at 0°C (32°F) at standard atmospheric pressure.",
  "capital of uae":"Abu Dhabi is the capital of the United Arab Emirates. Dubai is a major city, but it is not the capital.",
  "capital of france":"Paris is the capital of France.", "capital of japan":"Tokyo is the capital of Japan.", "capital of india":"New Delhi is the capital of India.",
  "capital of the united states":"Washington, D.C. is the capital of the United States.", "capital of uk":"London is the capital of the United Kingdom.",
  "capital of canada":"Ottawa is the capital of Canada.", "capital of australia":"Canberra is the capital of Australia.",
  "planets in the solar system":"There are eight recognized planets in our Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
  "continents":"A commonly taught model has seven continents: Africa, Antarctica, Asia, Europe, North America, South America and Australia.",
  "united nations":"The United Nations is an international organization founded in 1945 to provide a forum for cooperation on peace, security and other global issues.",
  "python":"Python is a general-purpose programming language known for readable syntax. It is used for automation, data analysis, web development and education.",
  "sun":"The Sun is the star at the centre of our Solar System. Its light and heat make life on Earth possible.",
  "moon":"The Moon is Earth's natural satellite. It orbits Earth and reflects sunlight.",
  "earth":"Earth is the third planet from the Sun and, as far as we know, the only world with life.",
  "largest country":"Russia is the world's largest country by total area.", "smallest country":"Vatican City is the world's smallest independent state by area.",
  "largest desert":"Antarctica is the largest desert because deserts are defined by very low precipitation. The Sahara is the largest hot desert.",
  "sahara":"The Sahara is the world's largest hot desert and spans much of North Africa.",
  "who invented the telephone":"Alexander Graham Bell is commonly credited with patenting and developing an early practical telephone in the 1870s, building on work by several inventors.",
  "when was the united nations founded":"The United Nations officially began on 24 October 1945, when its founding charter came into force.",
  "when did world war 2 end":"World War II ended in 1945. The war in Europe ended in May; Japan announced its surrender in August, and the formal surrender was signed in September.",
  "how many bones are in the adult human body":"A typical adult human skeleton has 206 bones, though natural variation and counting methods can affect the total.",
  "how many sides does a hexagon have":"A hexagon has six sides.", "how many days are in a leap year":"A leap year has 366 days, with an extra day added to February.",
  "ocean":"An ocean is a vast body of salt water. The commonly recognized oceans are the Pacific, Atlantic, Indian, Southern and Arctic.",
  "democracy":"Democracy is a form of government in which people have a role in choosing leaders or making decisions, commonly through elections.",
  "climate change":"Climate change refers to long-term shifts in temperatures and weather patterns. Recent global warming is primarily driven by human greenhouse-gas emissions.",
  "black hole":"A black hole is a region of space where gravity is so strong that nothing, including light, can escape from within its event horizon.",
  "atom":"An atom is the basic unit of a chemical element. It has a nucleus of protons and usually neutrons, surrounded by electrons.",
  "mammal":"A mammal is a vertebrate animal whose females produce milk for their young. Mammals have hair or fur at some stage of life.",
  "speed of light":"In a vacuum, light travels at about 299,792 kilometres per second (about 186,282 miles per second).",
  "pi":"Pi (π) is the ratio of a circle's circumference to its diameter. It is approximately 3.14159.",
  "weather":"I can't check live weather while offline. Please check a local forecast for current conditions.",
  "will it rain":"I can't check live weather while offline. Please check a local forecast for current conditions.",
  "how many planets":"There are eight recognized planets in our Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",
  "capital of united arab emirates":"Abu Dhabi is the capital of the United Arab Emirates.",
  "capital of england":"London is the capital of England.",
  "currency of uae":"The currency of the United Arab Emirates is the UAE dirham (AED).",
  "uae currency":"The currency of the United Arab Emirates is the UAE dirham (AED).",
  "who wrote hamlet":"Hamlet is a tragedy by William Shakespeare.",
  "how many days in a week":"There are seven days in a week.",
  "how many hours in a day":"A standard day has 24 hours.",
  "how many minutes in an hour":"There are 60 minutes in an hour.",
  "what is html":"HTML (HyperText Markup Language) is the standard markup language used to structure content on web pages.",
  "what is javascript":"JavaScript is a programming language commonly used to add interaction and dynamic behavior to websites.",
  "what is css":"CSS (Cascading Style Sheets) controls the presentation and layout of web pages."
};

const emergencyPhrases = [
  "cant breathe", "can't breathe", "cannot breathe", "not breathing", "difficulty breathing", "trouble breathing", "shortness of breath", "severe breathing difficulty",
  "unconscious", "not waking", "not responding", "collapsed and not responding", "severe bleeding", "bleeding heavily", "face drooping", "slurred speech",
  "one sided weakness", "one-sided weakness", "throat swelling", "tongue swelling", "blue lips", "grey lips", "gray lips", "medical emergency", "urgent medical help",
  "chest pain", "heart attack", "stroke symptoms", "heat stroke", "heatstroke", "anaphylaxis", "seizure", "overdose", "poisoning", "poisoned", "swallowed poison", "ingested poison", "chemical poisoning", "poison exposure", "severe allergic reaction"
];
const deniedSymptoms = ["chest pain", "shortness of breath", "trouble breathing", "difficulty breathing", "back pain", "headache", "fever", "dizziness", "wheezing", "stomach ache", "sore throat", "asthma", "migraine", "allergy", "dehydration", "cough", "vomiting", "diarrhoea", "diarrhea", "rash"];
const fillerWords = new Set("about and are can could do does for give help i is it me my of please pls plz tell the to what when where which who why with you pain".split(" "));
const history = [];
let isTyping = false;
let typingTimer = null;

function normalize(text) {
  return text.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function words(text) { return normalize(text).split(/\s+/).filter(Boolean); }

const spellingDictionary = (() => {
  const dictionary = new Set("hello hey sup please kindly whats up hi howdy hola bonjour ciao marhaba ahlan salam salaam namaste nihao annyeong ohayo ohayou konbanwa konichiwa thanks thank goodbye bye what are does who where when why explain define tell about information meaning capital largest smallest planet ocean mountain country desert water gravity photosynthesis migraine dehydration asthma fever headache allergy heat exhaustion heat stroke emergency contacts doctor clinic hospital insurance coverage arithmetic calculation weather rain javascript html css python general question".split(" "));
  const sources = [
    ...library.flatMap(topic => [topic.title, topic.category, topic.keys.join(" ")]),
    ...Object.keys(generalAnswers)
  ];
  for (const source of sources) for (const word of words(source)) dictionary.add(word);
  return [...dictionary];
})();

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    let rowMinimum = i;
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMinimum = Math.min(rowMinimum, current[j]);
    }
    if (rowMinimum > 2) return 3;
    previous = current;
  }
  return previous[b.length];
}
function correctSpelling(text) {
  return words(text).map(word => {
    if (word === "pls" || word === "plz") return "please";
    if (word.length < 4 || word.includes("'") || spellingDictionary.includes(word)) return word;
    const limit = word.length >= 7 ? 2 : 1;
    let best = word, bestDistance = limit + 1, tied = false;
    for (const candidate of spellingDictionary) {
      if (candidate.length < 4 || Math.abs(candidate.length - word.length) > limit) continue;
      const distance = editDistance(word, candidate);
      if (distance < bestDistance) { best = candidate; bestDistance = distance; tied = false; }
      else if (distance === bestDistance) tied = true;
    }
    return bestDistance <= limit && !tied ? best : word;
  }).join(" ");
}
function hasPhrase(text, phrases) { return phrases.some(phrase => text.includes(phrase)); }
function educational(text) { return /\b(what is|what are|explain|define|tell me about|information about|meaning of)\b/.test(text); }
function currentContext(text) { return /\b(i have|i'm having|im having|my (dad|mum|mom|father|mother|friend|brother|sister|child|son|daughter)|someone (has|is)|is having|right now|happening now|started just now)\b/.test(text); }
function isNegated(text, phrase) {
  return ["no ", "not ", "not having ", "do not have ", "don't have ", "does not have ", "doesn't have ", "without ", "denies ", "no signs of "].some(prefix => text.includes(prefix + phrase));
}
function urgent(text) {
  if (educational(text) && !currentContext(text)) return false;
  return emergencyPhrases.some(sign => text.includes(sign) && !isNegated(text, sign));
}
function wellbeing(text) { return /suicid|kill myself|hurt myself|self harm|self-harm|end my life|i might harm myself/.test(text); }
function topicSearchText(text) {
  for (const symptom of deniedSymptoms) {
    if (isNegated(text, symptom)) text = text.split(symptom).join(" ");
  }
  return text;
}
function topicScore(topic, query) {
  const q = words(query);
  const name = words(topic.title);
  const keys = new Set(words(topic.keys.join(" ")));
  const category = new Set(words(topic.category));
  const fullName = normalize(topic.title);
  let score = fullName && query.includes(fullName) ? 8 : 0;
  const counted = new Set();
  for (const word of q) {
    if (word.length < 3 || fillerWords.has(word) || counted.has(word)) continue;
    counted.add(word);
    if (word === name[0]) score += 7;
    else if (name.includes(word)) score += 5;
    else if (keys.has(word)) score += 3;
    else if (category.has(word)) score += 1;
  }
  return score;
}
function bestTopic(query) {
  let best = null, score = 0;
  for (const topic of library) {
    const current = topicScore(topic, query);
    if (current > score) { best = topic; score = current; }
  }
  return score >= 3 ? best : null;
}
function mathAnswer(raw) {
  let expression = raw.toLowerCase()
    .replace(/[×x]/g, "*")
    .replace(/[÷]/g, "/")
    .replace(/[−–]/g, "-");
  const match = expression.match(/[0-9.()\s+\-*/%^]+/g);
  if (!match) return null;
  const candidate = match
    .map(part => part.trim())
    .filter(part => /[+\-*/%^]/.test(part))
    .sort((a, b) => b.length - a.length)[0];
  if (!candidate) return null;

  const tokens = candidate.match(/\d+(?:\.\d*)?|\.\d+|[()+\-*/%^]/g);
  if (!tokens || tokens.join("") !== candidate.replace(/\s+/g, "")) return null;
  let position = 0;
  const peek = () => tokens[position];
  const take = () => tokens[position++];
  const primary = () => {
    if (peek() === "+" || peek() === "-") {
      const sign = take();
      const value = primary();
      return sign === "-" ? -value : value;
    }
    if (peek() === "(") {
      take();
      const value = sum();
      if (take() !== ")") throw new Error("Missing closing parenthesis");
      return value;
    }
    const token = take();
    if (!token || !/^\d+(?:\.\d*)?$|^\.\d+$/.test(token)) throw new Error("Expected a number");
    return Number(token);
  };
  const power = () => {
    const base = primary();
    if (peek() === "^") {
      take();
      return Math.pow(base, power());
    }
    return base;
  };
  const product = () => {
    let value = power();
    while (["*", "/", "%"].includes(peek())) {
      const operator = take();
      const right = power();
      if ((operator === "/" || operator === "%") && right === 0) throw new Error("Cannot divide by zero");
      if (operator === "*") value *= right;
      else if (operator === "/") value /= right;
      else value %= right;
    }
    return value;
  };
  const sum = () => {
    let value = product();
    while (peek() === "+" || peek() === "-") {
      const operator = take();
      const right = product();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  };

  try {
    const result = sum();
    if (position !== tokens.length || !Number.isFinite(result)) return null;
    const formatted = new Intl.NumberFormat(undefined, { maximumSignificantDigits: 12 }).format(result);
    return `${candidate} = ${formatted}`;
  } catch (_) {
    return null;
  }
}

function generalAnswer(raw) {
  let query = correctSpelling(raw);
  query = query.replace(/^(please |kindly )+/, "");
  const prefixes = ["what is ", "what are ", "what does ", "who is ", "who was ", "who invented ", "where is ", "where was ", "when was ", "when did ", "why is ", "how does ", "how do ", "how many ", "tell me about ", "explain ", "define "];
  for (const prefix of prefixes) if (query.startsWith(prefix)) { query = query.slice(prefix.length); break; }
  query = query.replace(/^(a |an |the )+/, "");
  return generalAnswers[query] || null;
}
function topicReply(topic) {
  return `${topic.title} [${topic.category}]\nOverview: ${topic.overview}\nGeneral information: ${topic.care}\nWhen to seek help: ${topic.seek}\n\nThis is general information only, not a diagnosis or treatment plan. For personal symptoms or concerns, contact a qualified healthcare professional.`;
}
function showTopicList() {
  return `HEALTH INFORMATION LIBRARY (${library.length} TOPICS)\n\n${library.map((topic, index) => `${index + 1}. ${topic.title} — ${topic.category}`).join("\n")}`;
}
function answerFor(rawQuestion) {
  const question = correctSpelling(normalize(rawQuestion));
  const tokens = words(question);

  if (["dubai", "contacts", "emergency", "emergency contacts", "dubai emergency contacts", "uae emergency contacts"].includes(question)) {
    return "DUBAI / UAE HEALTH AND EMERGENCY CONTACTS\nAmbulance (medical emergency): 998\nPolice: 999\nCivil Defence / Fire: 997\nDubai Health Authority (DHA): 800 342 (800 DHA)\nDHA call centre: listed as 24/7 by DHA.\n\nDHA is a routine information/contact channel, not an emergency service. For an immediate medical emergency, call 998. If you are under 18, tell a parent, guardian or trusted adult.";
  }
  if (question === "help") return "HOW TO USE HEALAURA\nAsk a health question such as “What is migraine?”, “Tell me about dehydration”, “Dust allergy”, “Heat exhaustion” or “Healthy hydration”.\n\nCommands: topics | dubai | emergency | help | history | clear | bye\nUse short, clear keywords for better topic matching.";
  if (question === "topics" || question === "list topics") return showTopicList();
  if (urgent(question)) return "URGENT MEDICAL SAFETY MESSAGE\nThis could be a medical emergency. Call UAE ambulance services at 998 now. Ask someone nearby to help. Do not wait for this chat.";
  if (wellbeing(question)) return "You deserve support right now. Please tell a parent, guardian, trusted adult or someone nearby, and stay with them. If you may be in immediate danger, call UAE ambulance services at 998 or go to an emergency department with support.";

  const calculation = mathAnswer(rawQuestion);
  if (calculation) return calculation;

  if (tokens.includes("konichiwa") || tokens.includes("konnichiwa")) {
    return "Konnichiwa! I can help with general health information. What would you like to know?";
  }
  if (["hello", "hi", "hey", "sup", "wassup", "howdy", "hola", "bonjour", "ciao", "guten", "shalom", "aloha", "marhaba", "ahlan", "salam", "salaam", "namaste", "nihao", "annyeong", "ohayo", "ohayou", "konbanwa", "konichiwa", "konnichiwa"].some(word => tokens.includes(word)) || hasPhrase(question, ["good morning", "good afternoon", "good evening", "assalamu alaikum", "as salamu alaykum", "ni hao", "how are you", "what's up", "what up"])) {
    return "Ahlan! I can help with general health information. What would you like to understand?";
  }
  if (tokens.includes("thanks") || tokens.includes("thank")) return "You're welcome. Stay well!";
  if (hasPhrase(question, ["your name", "who are you"])) return "I'm HealAura Dubai, an offline health-information assistant.";
  const general = generalAnswer(question);
  if (general) return general;

  if (tokens.includes("insurance") || tokens.includes("coverage")) return "Health-insurance benefits and clinic networks differ by policy. Check your insurer's member card or contact the insurer before a routine appointment. Do not delay emergency care while checking insurance details.";
  if (["doctor", "clinic", "hospital"].includes(question) || hasPhrase(question, ["find a doctor", "find doctor", "need a doctor", "book a doctor", "clinic near me", "hospital near me", "contact dha", "dha contact number"])) {
    return "For routine healthcare in Dubai, contact a licensed healthcare provider. DHA general enquiries: 800 342 (800 DHA). For emergencies, call 998.";
  }

  const topic = bestTopic(topicSearchText(question));
  if (topic) return topicReply(topic);
  return "I’m not quite sure which topic you mean. I work offline, so I can answer common general-knowledge questions and arithmetic, but I may not know every question. Try a clear question such as “What is gravity?”, “Capital of Japan”, or “12 * (3 + 2)”. For health information, try “migraine”, “dust allergy” or “heat exhaustion”.\nType “topics” to browse the health library, or “dubai” for UAE contacts.\nFor personal symptoms, a qualified healthcare professional can give advice specific to you.";
}

function renderTopicChoices(filter = "") {
  const query = normalize(filter);
  const matches = library.filter(topic =>
    !query || `${topic.title} ${topic.category} ${topic.keys.join(" ")}`.toLowerCase().includes(query)
  );
  topicResults.replaceChildren();
  for (const topic of matches) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-choice";
    button.setAttribute("role", "listitem");
    const title = document.createElement("strong");
    title.textContent = topic.title;
    const category = document.createElement("span");
    category.textContent = topic.category;
    button.append(title, category);
    button.addEventListener("click", () => {
      topicBrowser.hidden = true;
      submitQuestion(`Tell me about ${topic.title}`);
    });
    topicResults.append(button);
  }
  topicEmpty.hidden = matches.length !== 0;
}

function addMessage(text, kind, animate = false) {
  const article = document.createElement("article");
  article.className = `message ${kind}-message`;
  const label = document.createElement("div");
  label.className = `message-label${kind === "assistant" ? " shimmer" : ""}`;
  label.textContent = kind === "assistant" ? "HEALAURA" : "YOU";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  article.append(label, bubble);
  messages.append(article);

  if (!animate) {
    bubble.textContent = text;
    messages.scrollTop = messages.scrollHeight;
    return Promise.resolve();
  }
  return new Promise(resolve => {
    let index = 0;
    const chunkSize = Math.max(3, Math.ceil(text.length / 70));
    const step = () => {
      index = Math.min(index + chunkSize, text.length);
      bubble.textContent = text.slice(0, index);
      messages.scrollTop = messages.scrollHeight;
      if (index < text.length) typingTimer = window.setTimeout(step, 12);
      else resolve();
    };
    step();
  });
}
async function submitQuestion(raw) {
  const question = raw.trim();
  if (!question || isTyping) return;
  isTyping = true;
  addMessage(question, "user");
  history.push(question);
  if (history.length > 8) history.shift();
  input.value = "";
  sendButton.disabled = true;
  input.disabled = true;
  await new Promise(resolve => window.setTimeout(resolve, 120));
  const command = normalize(question);
  let reply;
  if (command === "history") reply = history.length ? `RECENT QUESTIONS\n${history.map((item, index) => `${index + 1}. ${item}`).join("\n")}` : "There are no recent questions yet.";
  else if (command === "clear") {
    history.length = 0;
    messages.replaceChildren();
    reply = "Session history cleared. Marhaba! What would you like to know?";
  } else if (command === "bye" || command === "goodbye") reply = "Ma'a salama! Take care, and seek professional care for personal health concerns.";
  else reply = answerFor(question);
  await addMessage(reply, "assistant", true);
  sendButton.disabled = false;
  input.disabled = false;
  input.focus();
  isTyping = false;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  submitQuestion(input.value);
});
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => submitQuestion(button.dataset.prompt));
});
document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.command === "topics") {
      topicBrowser.hidden = !topicBrowser.hidden;
      if (!topicBrowser.hidden) {
        topicSearch.value = "";
        renderTopicChoices();

        const clock = document.querySelector("#clock");
        const menuButton = document.querySelector("#menu-button");
        const closeMenu = document.querySelector("#close-menu");
        const sideMenu = document.querySelector("#side-menu");
        const menuBackdrop = document.querySelector("#menu-backdrop");
        const toolPanel = document.querySelector("#tool-panel");
        const toolContent = document.querySelector("#tool-content");
        const toast = document.querySelector("#toast");
        const clearInput = document.querySelector("#clear-input");
        let toastTimer;

        document.querySelector("#topic-count").textContent = `${library.length}+ topics`;

        function showToast(text) {
          toast.textContent = text;
          toast.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
        }

        function setMenu(open) {
          sideMenu.classList.toggle("open", open);
          sideMenu.setAttribute("aria-hidden", String(!open));
          menuButton.setAttribute("aria-expanded", String(open));
          menuBackdrop.hidden = !open;
        }
        menuButton.addEventListener("click", () => setMenu(!sideMenu.classList.contains("open")));
        closeMenu.addEventListener("click", () => setMenu(false));
        menuBackdrop.addEventListener("click", () => setMenu(false));

        function openLibrary() {
          topicBrowser.hidden = false;
          topicSearch.value = "";
          renderTopicChoices();
          topicSearch.focus();
          topicBrowser.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        function openTool(title, html) {
          toolContent.innerHTML = `<h2>${title}</h2>${html}`;
          toolPanel.hidden = false;
          closeMenu && setMenu(false);
        }
        document.querySelector("#close-tool").addEventListener("click", () => {
          toolPanel.hidden = true;
        });

        function openUnits() {
          openTool("Medical unit converter", `
            <p>For commonly used reference conversions only. Follow the prescribed unit and your clinician's instructions.</p>
            <div class="tool-fields">
              <input id="unit-value" type="number" inputmode="decimal" value="37" aria-label="Value">
              <select id="unit-kind" aria-label="Conversion type">
                <option value="temp">°C → °F</option>
                <option value="weight">kg → lb</option>
                <option value="length">cm → in</option>
              </select>
            </div>
            <div id="unit-result" class="tool-result">98.6 °F</div>
          `);
          const value = document.querySelector("#unit-value");
          const kind = document.querySelector("#unit-kind");
          const result = document.querySelector("#unit-result");
          function convert() {
            const n = Number(value.value);
            let text = "Enter a number";
            if (Number.isFinite(n)) {
              if (kind.value === "temp") text = `${((n * 9 / 5) + 32).toFixed(1)} °F`;
              if (kind.value === "weight") text = `${(n * 2.2046226218).toFixed(1)} lb`;
              if (kind.value === "length") text = `${(n / 2.54).toFixed(1)} in`;
            }
            result.textContent = text;
          }
          value.addEventListener("input", convert);
          kind.addEventListener("change", convert);
        }

        function openCheckIn() {
          openTool("Two-minute symptom check-in", `
            <p>This does not diagnose you. It helps organise information before speaking with a clinician.</p>
            <div class="tool-fields">
              <select id="check-system" aria-label="Affected area">
                <option>General / whole body</option><option>Head or neck</option><option>Chest or breathing</option>
                <option>Stomach or digestion</option><option>Skin</option><option>Muscles or joints</option>
              </select>
              <select id="check-severity" aria-label="Severity">
                <option>Mild</option><option>Moderate</option><option>Severe or worsening</option>
              </select>
              <select id="check-duration" aria-label="Duration">
                <option>Just started</option><option>Today</option><option>Several days</option><option>More than a week</option>
              </select>
              <select id="check-emergency" aria-label="Emergency sign">
                <option>No emergency signs</option><option>Breathing difficulty</option><option>Seizure or collapse</option>
                <option>Chest pain</option><option>Throat or tongue swelling</option><option>Severe bleeding</option>
              </select>
            </div>
            <button id="check-submit" class="send-button" type="button" style="width:auto;margin-top:12px;padding:0 14px">Review safely</button>
            <div id="check-result" class="tool-result">Complete the four fields.</div>
          `);
          document.querySelector("#check-submit").addEventListener("click", () => {
            const emergency = document.querySelector("#check-emergency").value;
            const severity = document.querySelector("#check-severity").value;
            const area = document.querySelector("#check-system").value;
            const duration = document.querySelector("#check-duration").value;
            const result = document.querySelector("#check-result");
            if (emergency !== "No emergency signs") {
              result.textContent = "This may be an emergency: call UAE ambulance services at 998 now. Do not wait for an online answer.";
              result.style.border = "1px solid #ff6b7a";
            } else if (severity === "Severe or worsening") {
              result.textContent = `Because symptoms are severe or worsening (${area}, ${duration}), seek prompt medical assessment.`;
            } else {
              result.textContent = `Note: ${severity.toLowerCase()} ${area.toLowerCase()} symptoms for ${duration.toLowerCase()}. Rest, monitor changes and contact a healthcare professional if they persist or worry you.`;
            }
          });
        }

        function openMedicine() {
          openTool("Medicine Centre", `
            <p>General medicine safety information—not dosing or prescription advice.</p>
            <div class="tool-fields">
              <button class="topic-choice" type="button" data-medicine="pain">Pain relievers</button>
              <button class="topic-choice" type="button" data-medicine="allergy">Antihistamines</button>
              <button class="topic-choice" type="button" data-medicine="storage">Medicine storage</button>
              <button class="topic-choice" type="button" data-medicine="children">Children's medicines</button>
            </div>
            <div id="medicine-result" class="tool-result">Choose a topic.</div>
          `);
          const facts = {
            pain: "Read the label and use only as directed. Avoid duplicate medicines containing the same ingredient, and ask a pharmacist or clinician if you have liver, kidney or stomach conditions.",
            allergy: "Some allergy medicines cause drowsiness. Do not drive or operate machinery when affected. Severe breathing or swelling symptoms require emergency care.",
            storage: "Store medicines exactly as the label directs, away from heat and moisture, in child-resistant original packaging. Never use a product past its expiry date.",
            children: "Use only a product specifically labelled for the child's age or weight, and ask a pharmacist or paediatric clinician before giving medicine. Seek urgent help for severe illness or a suspected overdose."
          };
          document.querySelectorAll("[data-medicine]").forEach(button => {
            button.addEventListener("click", () => {
              document.querySelector("#medicine-result").textContent = facts[button.dataset.medicine];
            });
          });
        }

        document.querySelectorAll("[data-action]").forEach(button => {
          button.addEventListener("click", () => {
            const action = button.dataset.action;
            if (action === "library") openLibrary();
            if (action === "units") openUnits();
            if (action === "check") openCheckIn();
            if (action === "shortcuts") openTool("Keyboard shortcuts", "<p><strong>/</strong> — focus the health question box<br><strong>Esc</strong> — close menus and panels<br><strong>Enter</strong> — send a question</p>");
            if (action === "medicine") openMedicine();
          });
        });

        input.addEventListener("input", () => {
          clearInput.hidden = input.value.length === 0;
          const corrected = correctSpelling(normalize(input.value));
          if (corrected !== normalize(input.value) && input.value.trim().length > 4) {
            clearTimeout(input.dataset.tipTimer);
          }
        });
        clearInput.addEventListener("click", () => { input.value = ""; clearInput.hidden = true; input.focus(); });

        form.addEventListener("submit", () => {
          messages.classList.add("active");
          const corrected = correctSpelling(normalize(input.value));
          if (corrected !== normalize(input.value)) showToast(`Adaptive match: “${input.value.trim()}”`);
        });

        document.querySelector("#theme-button").addEventListener("click", () => {
          document.body.classList.toggle("light-preview");
          showToast(document.body.classList.contains("light-preview") ? "Light preview enabled" : "Dark mode enabled");
        });

        document.querySelector("#attachment-button").addEventListener("click", () => openTool("Quick tools", `
          <p>Choose a tool for focused help.</p>
          <div class="tool-fields">
            <button class="topic-choice" type="button" id="quick-units">Unit converter</button>
            <button class="topic-choice" type="button" id="quick-check">Symptom check-in</button>
          </div>
        `));
        document.addEventListener("click", event => {
          if (event.target.id === "quick-units") openUnits();
          if (event.target.id === "quick-check") openCheckIn();
        });

        document.querySelector("#voice-button").addEventListener("click", () => {
          const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (!SpeechRecognition) {
            showToast("Voice input is not supported by this browser");
            return;
          }
          const recognition = new SpeechRecognition();
          recognition.lang = "en-US";
          recognition.interimResults = false;
          recognition.onresult = event => {
            input.value = event.results[0][0].transcript;
            clearInput.hidden = false;
            input.focus();
          };
          recognition.onerror = () => showToast("Voice input could not start");
          recognition.start();
        });

        document.addEventListener("keydown", event => {
          if (event.key === "/" && document.activeElement !== input) {
            event.preventDefault();
            input.focus();
          }
          if (event.key === "Escape") {
            setMenu(false);
            topicBrowser.hidden = true;
            toolPanel.hidden = true;
          }
        });

        function updateClock() {
          const now = new Date();
          clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
        }
        updateClock();
        window.setInterval(updateClock, 30000);
        topicSearch.focus();
      }
      return;
    }
    submitQuestion(button.dataset.command);
  });
});
topicSearch.addEventListener("input", () => renderTopicChoices(topicSearch.value));
document.querySelector("#close-topics").addEventListener("click", () => {
  topicBrowser.hidden = true;
});
renderTopicChoices();
