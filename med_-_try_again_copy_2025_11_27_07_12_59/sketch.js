// Project 2: Divination - "The Generative Clinical Analysis"
// Features: Auto-Detection + Grammar Injection (Mad Libs) + Clinical Theme

var currentScene;

// Images and Inputs
let fig;
let idEmo = "";
let superEmo = "";
let emoI, emoS;
let inpt;
let buttonN, buttonS1, buttonS2, buttonN1, buttonS, buttonPrint;
let radio;

// Analysis Variables
let patientID;
let reportText = "";

// --- EMBEDDED DATA (The "Mad Libs" Templates) ---
// These templates use %nn% (Noun), %vb% (Verb), %adj% (Adjective)
let freudData = {
  "id": [
    {
      "category": "fears",
      "statement": [
        "THE %nn% IS WATCHING ME.",
        "I NEED TO ESCAPE FROM THE %nn%.",
        "WHEN I %vb%, THE DARKNESS GROWS.",
        "DESTROY THE %nn% BEFORE IT DESTROYS ME."
      ]
    },
    {
      "category": "desires",
      "statement": [
        "I MUST POSSESS THE %nn% IMMEDIATELY.",
        "WHY CAN'T I %vb% WHENEVER I WANT?",
        "MY HUNGER FOR THE %nn% IS ENDLESS.",
        "GIVE ME THE %nn% NOW."
      ]
    },
    {
      "category": "violence",
      "statement": [
        "SMASH THE %nn% INTO DUST.",
        "LET ME %vb% THEM ALL!",
        "THE %nn% DESERVES TO SUFFER.",
        "VIOLENCE IS THE ONLY LANGUAGE THE %nn% UNDERSTANDS."
      ]
    },
    {
      "category": "food & drink",
      "statement": [
        "CONSUME THE %nn% WHOLE.",
        "I WANT TO %vb% AND FEAST FOREVER.",
        "THE %nn% LOOKS DELICIOUS. I WILL TAKE IT."
      ]
    },
    {
      "category": "politics",
      "statement": [
        "BURN THE %nn% DOWN.",
        "WE MUST %vb% THE SYSTEM.",
        "THE %nn% IS A LIE TOLD BY TYRANTS."
      ]
    }
  ],
  "superego": [
    {
      "category": "fears",
      "statement": [
        "YOUR FEAR OF THE %nn% IS CHILDISH.",
        "CONTROL YOUR URGE TO %vb%.",
        "SOCIETY DOES NOT TOLERATE COWARDICE TOWARD THE %nn%.",
        "SUPPRESS THIS ANXIETY IMMEDIATELY."
      ]
    },
    {
      "category": "desires",
      "statement": [
        "YOU CANNOT SIMPLY %vb% AS YOU PLEASE.",
        "OBSESSION WITH THE %nn% IS UNHEALTHY.",
        "CIVILIZED PEOPLE REPRESS THE NEED FOR THE %nn%.",
        "REDIRECT THIS DRIVE INTO WORK."
      ]
    },
    {
      "category": "violence",
      "statement": [
        "THOUGHTS OF THE %nn% MUST BE REPORTED.",
        "TO %vb% IS TO BREAK THE LAW.",
        "AGGRESSION TOWARD THE %nn% WILL BE PUNISHED.",
        "THE STATE HANDLES JUSTICE, NOT YOU."
      ]
    },
    {
      "category": "food & drink",
      "statement": [
        "EXCESSIVE USE OF THE %nn% IS WASTEFUL.",
        "YOU MUST %vb% IN MODERATION.",
        "GLUTTONY FOR THE %nn% IS A FAILURE OF WILL."
      ]
    },
    {
      "category": "politics",
      "statement": [
        "RESPECT THE %nn% AND THE HIERARCHY.",
        "TO %vb% AGAINST ORDER IS TREASON.",
        "YOUR THOUGHTS ON THE %nn% HAVE BEEN NOTED."
      ]
    }
  ]
};

// Clinical Codes
let idData = {
  "id": [
    { "name": "food", "statement": ["REF: HYPER-GLUTTONY-A", "REF: ORAL-FIXATION-B", "REF: METABOLIC-EXCESS-C"] },
    { "name": "desires", "statement": ["REF: CHRONIC-LUST-01", "REF: PATHOLOGICAL-GREED-02", "REF: IMPULSE-CONTROL-ERR"] },
    { "name": "fears", "statement": ["REF: ACUTE-HYSTERIA-X", "REF: PARANOID-DELUSION-Y", "REF: EGO-COLLAPSE-Z"] },
    { "name": "violence", "statement": ["REF: PRIMAL-RAGE-V1", "REF: ANTI-SOCIAL-V2", "REF: DESTRUCTIVE-URGE-V3"] },
    { "name": "politics", "statement": ["REF: SUBVERSIVE-THOUGHT-P1", "REF: ANARCHIC-TENDENCY-P2", "REF: HIERARCHY-REJECTION-P3"] }
  ]
};

function preload(){
  // Load only the image. Data is embedded above!
  fig = loadImage('figure.png'); 
}

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER);
  drawScene0();
}

function draw() {
  // Empty draw loop needed for p5 events
}

// --- SCENE 0: INTRO ---
var drawScene0 = function() {
  currentScene = 0;
  background(0); 
  
  if (fig) {
     fig.resize(300, 300);
     image(fig, width/2-150, height/2-170);
  } else {
     fill(255); ellipse(width/2, height/2, 100, 100);
  }
  
  textSize(15);
  fill(255); 
  textFont('Helvetica');
  text(`This is you.`, width/2, height - 50);
  
  buttonN = createButton('Begin Intake');
  buttonN.position(width/2 - 40, height - 40);
  buttonN.mousePressed(drawScene0Id);
};

// --- SCENE 0.3: ID ---
var drawScene0Id = function() {
  currentScene = 0.3;
  if(buttonN) buttonN.remove();
  
  background(0);
  textSize(35); fill(255);
  text("ID", width/2, 70);
  
  textSize(18); textLeading(24);
  text(`Your id is the animal.
It is your raw instinct.
It wants what it wants,
regardless of consequences.`, width/2, 110);
  
  textSize(12);
  text("Select Emoji for ID:", width/2, height-90);
  
  idEmo = createInput("👹");
  idEmo.position(width/2 - 60, height-70);
  idEmo.size(120);
  idEmo.style('text-align', 'center');
  
  buttonS1 = createButton('Confirm');
  buttonS1.position(width/2 - 30, height-40);
  buttonS1.mousePressed(drawScene0Super);
};

// --- SCENE 0.6: SUPEREGO ---
var drawScene0Super = function() {
  currentScene = 0.6;
  if(buttonS1) buttonS1.remove();
  if(idEmo) { emoI = idEmo.value(); idEmo.remove(); }
  
  background(255); // Flash of White
  textSize(35); fill(0);
  text("SUPEREGO", width/2, 70);
  
  textSize(18); textLeading(24);
  text(`The Superego is the Doctor.
It judges. It categorizes.
It corrects your behavior
to fit the rules of society.`, width/2, 110);
  
  textSize(12);
  text("Select Emoji for Superego:", width/2, height-90);
  
  superEmo = createInput("👨‍⚕️");
  superEmo.position(width/2 - 60, height-70);
  superEmo.size(120);
  superEmo.style('text-align', 'center');
  
  buttonS2 = createButton('Confirm');
  buttonS2.position(width/2 - 30, height-40);
  buttonS2.mousePressed(drawScene0Comb);
};

// --- SCENE 0.9: TENSION ---
var drawScene0Comb = function() {
  currentScene = 0.9;
  if(buttonS2) buttonS2.remove();
  if(superEmo) { emoS = superEmo.value(); superEmo.remove(); }
  
  background(0); 
  textSize(15); fill(255);
  text(`Patient Intake Process...
Analyzing psyche...
Extracting keywords...`, width/2, 100);
  
  textSize(60);
  text(emoI, width/2-50, height/2+60);
  text(emoS, width/2+50, height/2+60);
  
  buttonN1 = createButton('Proceed to Exam');
  buttonN1.position(width/2 - 50, height - 70);
  buttonN1.mousePressed(drawScene1);
};

// --- SCENE 1: INPUT ---
var drawScene1 = function() {
  currentScene = 1;
  if(buttonN1) buttonN1.remove();
  
  background(0);
  textSize(15); fill(255);
  text(`State your complaint.
(Try to use full sentences)`, width/2, 80);
  
  inpt = createInput("");
  inpt.position(width/2 - 100, 120);
  inpt.size(200);
  
  text("Category of Deviation:", width/2, 180);
  
  radio = createRadio();
  radio.option("fears");
  radio.option("desires");
  radio.option("violence");
  radio.option("politics");
  radio.option("food & drink");
  radio.selected("fears");
  radio.position(width/2 - 40, 200);
  radio.style('color', 'white');
  radio.style('display', 'flex');
  radio.style('flex-direction', 'column'); 
  
  buttonS = createButton('Generate Diagnosis');
  buttonS.position(width/2 - 60, 320);
  buttonS.mousePressed(runAnalysis);
};

// --- LOGIC: AUTO-DETECT + GRAMMAR INJECTION ---
function runAnalysis() {
    let cat = radio.value(); // Start with what user clicked
    let symptom = inpt.value().toLowerCase(); 
    
    // 1. AUTO-DETECT CATEGORY
    // This overrides the radio button if it finds a keyword!
    let keywords = {
      "violence": ["kill", "hit", "hurt", "smash", "break", "punch", "destroy", "hate", "fight", "blood"],
      "food & drink": ["eat", "drink", "hungry", "thirsty", "starve", "food", "dinner", "lunch", "snack"],
      "desires": ["want", "love", "lust", "kiss", "need", "money", "rich", "sex", "touch", "gold"],
      "politics": ["vote", "law", "government", "rule", "president", "king", "system", "tax", "rich", "poor"],
      "fears": ["scared", "afraid", "fear", "dark", "die", "death", "ghost", "alone", "fail", "spider"]
    };

    for (let key in keywords) {
      let wordsList = keywords[key];
      for (let i = 0; i < wordsList.length; i++) {
         if (symptom.includes(wordsList[i])) {
             cat = key; 
             break;
         }
      }
    }

    patientID = int(random(100, 999));
    
    // 2. EXTRACT WORDS (Using RiTa)
    let userNouns = [];
    let userVerbs = [];
    let userAdjs = [];

    if (typeof RiTa !== 'undefined') {
        let cleanText = symptom.replace(/[^a-z\s]/g, ""); 
        let tokens = RiTa.tokenize(cleanText);
        let tags = RiTa.pos(cleanText); 

        for (let i = 0; i < tokens.length; i++) {
            if (tags[i].includes("nn")) userNouns.push(tokens[i]); // Noun
            if (tags[i].includes("vb")) userVerbs.push(tokens[i]); // Verb
            if (tags[i].includes("jj")) userAdjs.push(tokens[i]); // Adjective
        }
    }
    
    // Fallbacks
    if (userNouns.length === 0) userNouns.push("OBJECT"); 
    if (userVerbs.length === 0) userVerbs.push("ACT");
    if (userAdjs.length === 0) userAdjs.push("BAD");

    // 3. FILL TEMPLATES
    let idStatement = "Latent impulse undetected."; 
    let superStatement = "Conformity required."; 
    
    if (freudData) {
        // ID: Get template + Fill it
        let idCatData = freudData.id.find(item => item.category === cat);
        if (idCatData) {
            let template = random(idCatData.statement);
            idStatement = constructSentence(template, userNouns, userVerbs, userAdjs);
        }
        
        // Superego: Get template + Fill it
        let superCatData = freudData.superego.find(item => item.category === cat);
        if (superCatData) {
             let template = random(superCatData.statement);
             superStatement = constructSentence(template, userNouns, userVerbs, userAdjs);
        }
    }
    
    // 4. Clinical Code
    let clinicalCode = "GEN-000";
    if (idData) {
        let searchName = (cat === "food & drink") ? "food" : cat;
        let codeData = idData.id.find(item => item.name === searchName);
        if (codeData) clinicalCode = random(codeData.statement);
    }

    // 5. Build Report
    reportText = 
      "SUBJECT: Patient #" + patientID + "\n" +
      "DETECTED DRIVE: " + cat.toUpperCase() + "\n" + // Shows detection!
      "REF CODE: " + clinicalCode + "\n" +
      "-------------------------------\n" +
      "SYMPTOM:\n" + symptom.toUpperCase() + "\n\n" +
      "ROOT DRIVE (The Id):\n" + idStatement + "\n\n" +
      "PRESCRIPTION (The Superego):\n" + superStatement;

    drawScene2();
}

// --- HELPER: SENTENCE CONSTRUCTOR ---
function constructSentence(template, nouns, verbs, adjs) {
    let result = template;
    
    // Replace %nn% with a random Noun from user input
    while (result.includes("%nn%")) {
        let w = random(nouns);
        result = result.replace("%nn%", w.toUpperCase());
    }
    
    // Replace %vb% with a random Verb from user input
    while (result.includes("%vb%")) {
        let w = random(verbs);
        result = result.replace("%vb%", w.toUpperCase());
    }
    
    // Replace %adj% with a random Adjective from user input
    while (result.includes("%adj%")) {
        let w = random(adjs);
        result = result.replace("%adj%", w.toUpperCase());
    }
    
    return result;
}

// --- SCENE 2: THE REPORT ---
var drawScene2 = function() {
  currentScene = 2;
  
  if(inpt) inpt.remove();
  if(radio) radio.remove();
  if(buttonS) buttonS.remove();
  
  background(0); 
  
  fill(0); stroke(255);
  rect(10, 10, width-20, height-60); 
  noStroke();
  
  textFont('Courier New');
  textAlign(LEFT);
  textSize(12);
  textLeading(16); 
  fill(255);
  text(reportText, 30, 30, width-60, height-100);
  
  textSize(25); fill(255, 0, 0); textAlign(CENTER);
  push();
  translate(width/2, height-90);
  rotate(radians(-10));
  text("DIAGNOSED", 0, 0);
  pop();
  
  textSize(40);
  text(emoS, width - 40, 40); 
  text(emoI, 40, height - 80);
  
  buttonPrint = createButton('🖨️ Print Report');
  buttonPrint.position(width/2 - 50, height - 40);
  buttonPrint.mousePressed(saveReport);
};

function saveReport() {
  save('clinical_report_' + patientID + '.png');
}