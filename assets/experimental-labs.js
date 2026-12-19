// ---------- navigation ----------
document.querySelectorAll('nav button').forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll('nav button').forEach(x=>x.classList.remove('active'));
    document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById(b.dataset.tool).classList.add('active');
  };
});

// ---------- battery ----------
function calcBattery(){
  const cap=+document.getElementById('bat-cap').value||0;
  const draw=+document.getElementById('bat-draw').value||1;
  const eff=1-((+document.getElementById('bat-eff').value||0)/100);
  const hours=(cap*eff)/draw;
  let txt;
  if(hours<1){ txt=(hours*60).toFixed(0)+' minutes'; }
  else if(hours<48){ txt=hours.toFixed(1)+' hours'; }
  else{ txt=(hours/24).toFixed(1)+' days'; }
  document.getElementById('bat-result').innerHTML=
    'Your battery will last approximately <strong>'+txt+'</strong>'+
    ' <span style="font-size:.8rem;color:var(--muted)">(rated math: '+((cap/draw).toFixed(1))+' h — the difference is real-world losses)</span>';
}
['bat-cap','bat-draw','bat-eff'].forEach(id=>document.getElementById(id).addEventListener('input',calcBattery));
calcBattery();

// ---------- LED ----------
function calcLED(){
  const sup=+document.getElementById('led-sup').value||0;
  const vf=+document.getElementById('led-vf').value||0;
  const ma=+document.getElementById('led-ma').value||20;
  const n=+document.getElementById('led-n').value||1;
  const drop=vf*n;
  const vr=sup-drop;
  if(vr<=0){
    document.getElementById('led-result').innerHTML=
      '<strong style="color:var(--warn)">⚠ Not enough voltage!</strong> You need at least '+drop.toFixed(1)+'V for '+n+' LED(s) at '+vf+'V each, but supply is only '+sup+'V. '+
      'Fix: use fewer LEDs in series, raise the supply, or wire LEDs in parallel (each with its own resistor).';
    return;
  }
  const r=vr/(ma/1000);
  const p=vr*(ma/1000);
  const std=[10,12,15,18,22,27,33,39,47,56,68,82,100,120,150,180,220,270,330,390,470,560,680,820,1000,1200,1500,1800,2200,2700,3300,3900,4700,5600,6800,8200,10000];
  const next=std.find(v=>v>=r)||Math.ceil(r/1000)*1000;
  document.getElementById('led-result').innerHTML=
    'Use a <strong>'+next+' Ω</strong> resistor (calculated minimum: '+r.toFixed(0)+' Ω)'+
    ' <span style="font-size:.8rem;color:var(--muted)">· resistor dissipates '+p.toFixed(2)+'W → use '+(p>0.2?'a 0.5W or 1W resistor':'a standard ¼W resistor is fine')+'</span>';
}
['led-sup','led-vf','led-ma','led-n'].forEach(id=>document.getElementById(id).addEventListener('input',calcLED));
calcLED();

// ---------- electricity cost ----------
function calcCost(){
  const w=+document.getElementById('ec-w').value||0;
  const h=+document.getElementById('ec-h').value||0;
  const d=+document.getElementById('ec-d').value||30;
  const t=+document.getElementById('ec-t').value||0;
  const kwhMonth=(w/1000)*h*d;
  const cost=kwhMonth*t;
  const costDay=(w/1000)*h*t;
  document.getElementById('ec-result').innerHTML=
    'This appliance uses <strong>'+kwhMonth.toFixed(1)+' units/month</strong> = <strong>₹'+cost.toFixed(0)+'</strong> per month'+
    ' <span style="font-size:.8rem;color:var(--muted)">(₹'+costDay.toFixed(1)+'/day · '+(w*h/1000).toFixed(2)+' units/day)</span>';
}
['ec-w','ec-h','ec-d','ec-t'].forEach(id=>document.getElementById(id).addEventListener('input',calcCost));
calcCost();

// ---------- inverter backup ----------
function calcInverter(){
  const ah=+document.getElementById('inv-ah').value||0;
  const v=+document.getElementById('inv-v').value||12;
  const w=+document.getElementById('inv-w').value||1;
  const dod=+document.getElementById('inv-type').value||0.8;
  const eff=(+document.getElementById('inv-eff').value||85)/100;
  const hours=(ah*v*dod*eff)/w;
  let txt;
  if(hours<1){ txt=(hours*60).toFixed(0)+' minutes'; }
  else if(hours<10){ txt=hours.toFixed(1)+' hours'; }
  else{ txt=hours.toFixed(1)+' hours'; }
  const fans=(w/60).toFixed(0);
  document.getElementById('inv-result').innerHTML=
    'Your inverter will run a '+w+'W load for approximately <strong>'+txt+'</strong>'+
    ' <span style="font-size:.8rem;color:var(--muted)">· that\'s ~'+fans+' ceiling fan(s) worth of load</span>';
}
['inv-ah','inv-v','inv-w','inv-type','inv-eff'].forEach(id=>document.getElementById(id).addEventListener('input',calcInverter));
calcInverter();

// ---------- solar panel sizing ----------
function calcSolar(){
  const wh=+document.getElementById('so-wh').value||0;
  const sun=+document.getElementById('so-sun').value||4.5;
  const eff=(+document.getElementById('so-eff').value||75)/100;
  const panelW=+document.getElementById('so-panel').value||250;
  const need=wh/(sun*eff);
  const count=Math.ceil(need/panelW);
  const total=count*panelW;
  const area=(total*0.0065).toFixed(1);
  document.getElementById('so-result').innerHTML=
    'You need a solar array of about <strong>'+need.toFixed(0)+' W</strong> total capacity'+
    ' <span style="font-size:.8rem;color:var(--muted)">· needs ~'+area+' m² ('+(area*10.76).toFixed(0)+' sq ft) of roof space</span>';
  document.getElementById('so-panels-result').innerHTML=
    'With '+panelW+'W panels: buy <strong>'+count+' × '+panelW+'W panel'+(count>1?'s':'')+'</strong> ('+total+'W array)';
}
['so-wh','so-sun','so-eff','so-panel'].forEach(id=>document.getElementById(id).addEventListener('input',calcSolar));
calcSolar();

// ---------- checklist ----------
const LISTS={
  basic:{name:'Basic Electronics Project',items:[
    ['Breadboard (830 points)','https://www.amazon.in/s?k=breadboard+830+point&tag=experimenta08-21'],
    ['9V battery + battery clip / AA holder','https://www.amazon.in/s?k=9v+battery+clip+connector&tag=experimenta08-21'],
    ['LEDs (red, green, blue — 5mm pack)','https://www.amazon.in/s?k=5mm+led+pack+assorted&tag=experimenta08-21'],
    ['Resistor assortment (100Ω–10kΩ)','https://www.amazon.in/s?k=resistor+assortment+kit&tag=experimenta08-21'],
    ['Jumper wires (male-male)','https://www.amazon.in/s?k=jumper+wires+male+to+male&tag=experimenta08-21'],
    ['Push buttons + slide switches','https://www.amazon.in/s?k=push+button+switch+breadboard&tag=experimenta08-21'],
    ['Multimeter (basic digit one)','https://www.amazon.in/s?k=digital+multimeter+basic&tag=experimenta08-21']
  ]},
  arduino:{name:'Arduino Beginner Project',items:[
    ['Arduino Uno R3 (or clone)','https://www.amazon.in/s?k=arduino+uno+r3&tag=experimenta08-21'],
    ['USB A-to-B cable','https://www.amazon.in/s?k=usb+type+b+cable+arduino&tag=experimenta08-21'],
    ['Breadboard + jumper wire set','https://www.amazon.in/s?k=breadboard+jumper+wire+kit&tag=experimenta08-21'],
    ['Sensor pack (DHT11, LDR, ultrasonic HC-SR04, PIR)','https://www.amazon.in/s?k=arduino+sensor+kit+37+in+1&tag=experimenta08-21'],
    ['Servo motor SG90 + DC motor','https://www.amazon.in/s?k=sg90+servo+motor+arduino&tag=experimenta08-21'],
    ['16x2 LCD with I2C module','https://www.amazon.in/s?k=16x2+lcd+i2c+arduino&tag=experimenta08-21'],
    ['LED + resistor assortment','https://www.amazon.in/s?k=led+resistor+assortment+kit&tag=experimenta08-21']
  ]},
  esp:{name:'ESP32/ESP8266 IoT Project',items:[
    ['ESP32 dev board (WROOM-32)','https://www.amazon.in/s?k=esp32+devkit+wroom+32&tag=experimenta08-21'],
    ['Micro-USB data cable (not charge-only!)','https://www.amazon.in/s?k=micro+usb+data+cable&tag=experimenta08-21'],
    ['DHT11/DHT22 temperature-humidity sensor','https://www.amazon.in/s?k=dht22+temperature+sensor&tag=experimenta08-21'],
    ['Relay module (1 or 4 channel, 5V)','https://www.amazon.in/s?k=relay+module+5v+arduino&tag=experimenta08-21'],
    ['Breadboard + Dupont wires (f-m, f-f, m-m)','https://www.amazon.in/s?k=dupont+jumper+wire+kit&tag=experimenta08-21'],
    ['5V power adapter (2A)','https://www.amazon.in/s?k=5v+2a+power+adapter&tag=experimenta08-21'],
    ['JST connectors + heat-shrink sleeves','https://www.amazon.in/s?k=jst+connector+kit+heat+shrink&tag=experimenta08-21']
  ]},
  raspberry:{name:'Raspberry Pi Project',items:[
    ['Raspberry Pi 4/5 + official PSU','https://www.amazon.in/s?k=raspberry+pi+4+official+power+supply&tag=experimenta08-21'],
    ['microSD card 32GB+ (A2 class)','https://www.amazon.in/s?k=microsd+card+32gb+a2&tag=experimenta08-21'],
    ['Micro-HDMI cable','https://www.amazon.in/s?k=micro+hdmi+cable+raspberry+pi&tag=experimenta08-21'],
    ['Heatsink case (passive)','https://www.amazon.in/s?k=raspberry+pi+4+case+heatsink&tag=experimenta08-21'],
    ['USB keyboard + mouse','https://www.amazon.in/s?k=compact+usb+keyboard+mouse+combo&tag=experimenta08-21'],
    ['GPIO reference card / ribbon','https://www.amazon.in/s?k=raspberry+pi+gpio+reference+card&tag=experimenta08-21']
  ]},
  solder:{name:'Soldering & Permanent Build',items:[
    ['25–60W soldering iron with temp control','https://www.amazon.in/s?k=temperature+controlled+soldering+iron&tag=experimenta08-21'],
    ['60/40 solder wire (0.8mm) + flux','https://www.amazon.in/s?k=solder+wire+0.8mm+flux&tag=experimenta08-21'],
    ['Soldering stand + sponge / brass tip cleaner','https://www.amazon.in/s?k=soldering+iron+stand+sponge&tag=experimenta08-21'],
    ['Desoldering pump / wick','https://www.amazon.in/s?k=desoldering+pump+wick&tag=experimenta08-21'],
    ['Perfboard / PCB + headers','https://www.amazon.in/s?k=perfboard+prototype+pcb&tag=experimenta08-21'],
    ['Wire stripper + flush cutter','https://www.amazon.in/s?k=wire+stripper+cutter+tool&tag=experimenta08-21'],
    ['Helping-hands / PCB vise','https://www.amazon.in/s?k=helping+hand+soldering+clamp&tag=experimenta08-21'],
    ['Safety: fume extractor or fan + eye protection','https://www.amazon.in/s?k=solder+fume+extractor&tag=experimenta08-21']
  ]},
  'solar-hobby':{name:'Solar / Power Project',items:[
    ['Solar panel 100–250W (mono preferred)','https://www.amazon.in/s?k=100w+solar+panel+mono&tag=experimenta08-21'],
    ['MPPT charge controller (20–30A)','https://www.amazon.in/s?k=mppt+solar+charge+controller+20a&tag=experimenta08-21'],
    ['12V battery (100Ah+ for real loads)','https://www.amazon.in/s?k=12v+100ah+battery+solar&tag=experimenta08-21'],
    ['MC4 connectors + solar cable (4mm²)','https://www.amazon.in/s?k=mc4+connector+solar+cable&tag=experimenta08-21'],
    ['Inverter 12V→230V (pure sine wave, 500W+)','https://www.amazon.in/s?k=pure+sine+wave+inverter+500w&tag=experimenta08-21'],
    ['DC fuses + breakers (safety!)','https://www.amazon.in/s?k=dc+fuse+solar+breaker&tag=experimenta08-21'],
    ['Multimeter with DC current range','https://www.amazon.in/s?k=dc+clamp+multimeter&tag=experimenta08-21'],
    ['Panel mounting brackets / stand','https://www.amazon.in/s?k=solar+panel+mounting+bracket&tag=experimenta08-21']
  ]}
};
function genChecklist(){
  const k=document.getElementById('cl-type').value;
  const d=LISTS[k];
  let html='<h3 style="margin:14px 0 8px;color:var(--accent2)">✅ '+d.name+' — complete list</h3>';
  d.items.forEach((it,i)=>{
    html+='<div class="checklist-item"><input type="checkbox" id="cl'+i+'"><label for="cl'+i+'" style="flex:1">'+it[0]+'</label>'+
      '<a href="'+it[1]+'" target="_blank" rel="sponsored nofollow" style="color:var(--accent);font-size:.8rem;text-decoration:none">price →</a></div>';
  });
  html+='<p class="note">Print this (Ctrl+P) or tick items as you buy. Checkboxes reset on reload.</p>';
  document.getElementById('cl-out').innerHTML=html;
}
genChecklist();