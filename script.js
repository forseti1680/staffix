var eduMode = '';
var matches = {
  A1:{role:"General opportunities",salary:"Salary based on role"},
  A2:{role:"Data entry / Back office",salary:"8,000 – 12,000 EGP"},
  B1:{role:"Entry level customer service",salary:"12,000 – 15,000 EGP"},
  B2:{role:"Customer service specialist",salary:"15,000 – 20,000 EGP"},
  C1:{role:"Senior account / Team lead",salary:"20,000 – 28,000 EGP"},
  C2:{role:"Premium international account",salary:"28,000+ EGP"}
};

function setEdu(mode){
  eduMode = mode;
  document.getElementById('edu-grad').classList.toggle('hidden', mode !== 'grad');
  document.getElementById('edu-student').classList.toggle('hidden', mode !== 'student');
  document.getElementById('btn-grad').classList.toggle('active', mode === 'grad');
  document.getElementById('btn-student').classList.toggle('active', mode === 'student');
}

function toggleLang2(){
  var v = document.getElementById('lang2').value;
  document.getElementById('lang2level-wrap').classList.toggle('hidden', !v);
}

function updateMatch(){
  var v = document.getElementById('english').value;
  var m = matches[v];
  if(m){
    document.getElementById('matchValue').textContent = m.role;
    document.getElementById('matchSalary').textContent = m.salary;
  }
}

function submitForm(){
  var err = document.getElementById('err');
  err.style.display = 'none';

  var name    = document.getElementById('name').value.trim();
  var phone   = document.getElementById('phone').value.trim();
  var age     = document.getElementById('age').value.trim();
  var city    = document.getElementById('city').value;
  var exp     = document.getElementById('exp').value;
  var english = document.getElementById('english').value;
  var lang2   = document.getElementById('lang2').value;
  var lang2lv = document.getElementById('lang2level').value;
  var vocaroo = document.getElementById('vocaroo').value.trim();

  if(!name || !phone || !city || !english){
    err.textContent = "Please fill in name, phone, city, and English level.";
    err.style.display = 'block'; return;
  }
  if(!/^01[0-9]{9}$/.test(phone)){
    err.textContent = "Please enter a valid Egyptian phone number (01XXXXXXXXX).";
    err.style.display = 'block'; return;
  }
  if(!vocaroo || !vocaroo.includes('')){
    err.textContent = "Please record your voice intro on Vocaroo and paste the link.";
    err.style.display = 'block'; return;
  }

  var match = matches[english] || {role:"General opportunities",salary:""};

  var eduInfo = "";
  if(eduMode === 'grad'){
    var f  = document.getElementById('faculty').value.trim();
    var y  = document.getElementById('gradYear').value.trim();
    var g  = document.getElementById('gpa').value;
    eduInfo = "Education: Graduate" +
      (f ? "\nFaculty: " + f : "") +
      (y ? "\nGraduation year: " + y : "") +
      (g ? "\nGPA: " + g : "");
  } else if(eduMode === 'student'){
    var f2 = document.getElementById('faculty2').value.trim();
    var ye = document.getElementById('gradYearExp').value.trim();
    var sy = document.getElementById('studyYear').value;
    eduInfo = "Education: Still studying" +
      (f2 ? "\nFaculty: " + f2 : "") +
      (sy ? "\nCurrent year: " + sy : "") +
      (ye ? "\nExpected graduation: " + ye : "");
  }

  var langInfo = "English: " + english;
  if(lang2) langInfo += "\nSecond language: " + lang2 + (lang2lv ? " — " + lang2lv : "");

  var msg =
    "Hi Staffix, I just applied through your form.\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    (age ? "Age: " + age + "\n" : "") +
    "City: " + city + "\n" +
    (exp ? "Experience: " + exp + "\n" : "") +
    "\n" + langInfo + "\n" +
    (eduInfo ? "\n" + eduInfo + "\n" : "") +
    "\nBest match: " + match.role + "\n" +
    (match.salary ? "Expected salary: " + match.salary + "\n" : "") +
    "\nVoice intro: " + vocaroo + "\n" +
    "\nI am ready to start ASAP.";

  var btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = "Opening WhatsApp...";
  window.open("https://wa.me/201151552008?text=" + encodeURIComponent(msg), "_blank");
  setTimeout(function(){ location.reload(); }, 3000);
}