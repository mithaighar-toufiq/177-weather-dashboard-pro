"use strict";
/* SkyBoard — #177 Weather Dashboard Pro (Advanced)
   All readings are FIXED SAMPLE DATA defined below. No weather API is
   called, nothing is live, and the UI labels it as sample data. */

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}

/* Deterministic pseudo-random generator so the sample data is stable
   between reloads (same seed = same sample forecast every time). */
function rng(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}

var COND_LABEL={sunny:"Sunny",partly:"Partly cloudy",cloudy:"Cloudy",rain:"Rain showers",thunder:"Thunderstorms",haze:"Haze",fog:"Fog"};

/* Inline SVG weather icons (no emoji, no image files). */
function icon(cond,size){
  var sun='<circle cx="24" cy="24" r="9" fill="#f5b942"/><g stroke="#f5b942" stroke-width="3" stroke-linecap="round"><line x1="24" y1="5" x2="24" y2="9"/><line x1="24" y1="39" x2="24" y2="43"/><line x1="5" y1="24" x2="9" y2="24"/><line x1="39" y1="24" x2="43" y2="24"/><line x1="11" y1="11" x2="14" y2="14"/><line x1="34" y1="34" x2="37" y2="37"/><line x1="37" y1="11" x2="34" y2="14"/><line x1="14" y1="34" x2="11" y2="37"/></g>';
  var cloud='<path d="M14 38a8 8 0 0 1 .6-15.96A10.5 10.5 0 0 1 35 25a7.5 7.5 0 0 1-1 13z" fill="#dbeaf5"/>';
  var body="";
  if(cond==="sunny")body=sun;
  else if(cond==="partly")body='<circle cx="17" cy="16" r="7" fill="#f5b942"/><g stroke="#f5b942" stroke-width="2.6" stroke-linecap="round"><line x1="17" y1="3" x2="17" y2="6"/><line x1="4" y1="16" x2="7" y2="16"/><line x1="8" y1="7" x2="10" y2="9"/></g>'+cloud;
  else if(cond==="cloudy")body='<path d="M12 30a7 7 0 0 1 .5-13.96A9.5 9.5 0 0 1 31 18a6.5 6.5 0 0 1-1 12z" fill="#9db8cc"/>'+cloud;
  else if(cond==="rain")body=cloud+'<g stroke="#5ec2e8" stroke-width="3" stroke-linecap="round"><line x1="17" y1="41" x2="15" y2="46"/><line x1="25" y1="41" x2="23" y2="46"/><line x1="33" y1="41" x2="31" y2="46"/></g>';
  else if(cond==="thunder")body=cloud+'<path d="M26 38l-6 8h5l-3 7 9-10h-5l4-5z" fill="#f5b942" transform="translate(-1,-4) scale(0.92)"/>';
  else if(cond==="haze")body='<circle cx="24" cy="18" r="7" fill="#e8cf9a"/><g stroke="#c9b183" stroke-width="3" stroke-linecap="round"><line x1="10" y1="32" x2="38" y2="32"/><line x1="13" y1="39" x2="35" y2="39"/><line x1="16" y1="46" x2="32" y2="46"/></g>';
  else if(cond==="fog")body=cloud+'<g stroke="#a9c6da" stroke-width="3" stroke-linecap="round"><line x1="12" y1="43" x2="36" y2="43"/><line x1="16" y1="48" x2="32" y2="48"/></g>';
  else body=cloud;
  return '<svg viewBox="0 0 48 52" width="'+(size||30)+'" height="'+(size||30)+'" aria-hidden="true">'+body+"</svg>";
}

/* Sample dataset: 12 Indian cities. temp/feels in Celsius. */
var CITIES=[
 {id:"tadipatri",name:"Tadipatri",state:"Andhra Pradesh",temp:34,feels:37,cond:"sunny",hum:38,wind:14,windDir:"NE",pressure:1008,vis:10,aqi:92,uv:9,sunrise:"06:12",sunset:"18:04",min:24,max:36,seed:101,alert:null},
 {id:"anantapur",name:"Anantapur",state:"Andhra Pradesh",temp:33,feels:35,cond:"partly",hum:41,wind:17,windDir:"E",pressure:1009,vis:9,aqi:104,uv:8,sunrise:"06:14",sunset:"18:06",min:23,max:35,seed:102,alert:null},
 {id:"bengaluru",name:"Bengaluru",state:"Karnataka",temp:27,feels:28,cond:"partly",hum:62,wind:19,windDir:"E",pressure:1012,vis:8,aqi:88,uv:7,sunrise:"06:18",sunset:"18:12",min:20,max:29,seed:103,alert:null},
 {id:"hyderabad",name:"Hyderabad",state:"Telangana",temp:32,feels:34,cond:"sunny",hum:36,wind:12,windDir:"SE",pressure:1007,vis:10,aqi:121,uv:9,sunrise:"06:20",sunset:"18:05",min:22,max:34,seed:104,alert:{title:"Heat advisory (sample)",text:"Sample alert: afternoon temperatures may cross 36 degrees. This is demo text, not an official warning."}},
 {id:"chennai",name:"Chennai",state:"Tamil Nadu",temp:33,feels:39,cond:"haze",hum:71,wind:21,windDir:"SE",pressure:1006,vis:6,aqi:96,uv:8,sunrise:"06:05",sunset:"17:58",min:27,max:34,seed:105,alert:null},
 {id:"mumbai",name:"Mumbai",state:"Maharashtra",temp:31,feels:36,cond:"rain",hum:82,wind:26,windDir:"W",pressure:1002,vis:4,aqi:74,uv:4,sunrise:"06:42",sunset:"18:22",min:27,max:32,seed:106,alert:{title:"Heavy rain watch (sample)",text:"Sample alert: heavy showers expected in this demo scenario. This is demo text, not an official warning."}},
 {id:"delhi",name:"Delhi",state:"Delhi",temp:29,feels:30,cond:"haze",hum:48,wind:9,windDir:"NW",pressure:1010,vis:3,aqi:286,uv:6,sunrise:"06:38",sunset:"17:52",min:19,max:31,seed:107,alert:{title:"Air quality alert (sample)",text:"Sample alert: AQI in the very poor band in this demo data. This is demo text, not an official warning."}},
 {id:"kolkata",name:"Kolkata",state:"West Bengal",temp:32,feels:38,cond:"thunder",hum:78,wind:18,windDir:"S",pressure:1001,vis:5,aqi:132,uv:5,sunrise:"05:58",sunset:"17:44",min:26,max:33,seed:108,alert:{title:"Thunderstorm watch (sample)",text:"Sample alert: thunderstorms in this demo scenario. This is demo text, not an official warning."}},
 {id:"pune",name:"Pune",state:"Maharashtra",temp:30,feels:31,cond:"sunny",hum:44,wind:15,windDir:"W",pressure:1011,vis:9,aqi:81,uv:8,sunrise:"06:40",sunset:"18:18",min:20,max:32,seed:109,alert:null},
 {id:"jaipur",name:"Jaipur",state:"Rajasthan",temp:35,feels:36,cond:"sunny",hum:28,wind:13,windDir:"NW",pressure:1008,vis:10,aqi:158,uv:10,sunrise:"06:36",sunset:"17:58",min:22,max:37,seed:110,alert:{title:"Heat advisory (sample)",text:"Sample alert: dry heat in this demo scenario. This is demo text, not an official warning."}},
 {id:"kochi",name:"Kochi",state:"Kerala",temp:30,feels:35,cond:"rain",hum:85,wind:16,windDir:"SW",pressure:1005,vis:6,aqi:52,uv:5,sunrise:"06:24",sunset:"18:14",min:25,max:31,seed:111,alert:null},
 {id:"lucknow",name:"Lucknow",state:"Uttar Pradesh",temp:28,feels:29,cond:"fog",hum:74,wind:6,windDir:"N",pressure:1013,vis:2,aqi:198,uv:4,sunrise:"06:30",sunset:"17:46",min:17,max:30,seed:112,alert:null}
];

var DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var CONDS=["sunny","partly","cloudy","rain","thunder","haze","fog"];

/* Build a deterministic 24-hour sample series from min/max: coolest near
   05:00, warmest near 15:00, small seeded variation per hour. */
function hourlyFor(city){
  var r=rng(city.seed*7+1),out=[];
  for(var h=0;h<24;h++){
    var phase=Math.sin((h-9)/24*2*Math.PI); /* peak around 15:00 */
    var t=city.min+(city.max-city.min)*(0.5+0.5*phase)+(r()-0.5)*1.6;
    var cond=city.cond;
    if(h<6||h>19){ if(cond==="sunny")cond="partly"; }
    out.push({hour:h,temp:Math.round(t*10)/10,cond:cond,rain:(cond==="rain"||cond==="thunder")?Math.round(40+r()*55):Math.round(r()*15)});
  }
  return out;
}
function forecastFor(city){
  var r=rng(city.seed*13+5),out=[],today=new Date();
  for(var d=0;d<7;d++){
    var date=new Date(today.getFullYear(),today.getMonth(),today.getDate()+d);
    var drift=Math.round((r()-0.5)*4);
    var cond=d===0?city.cond:CONDS[Math.floor(r()*CONDS.length)];
    out.push({
      day:d===0?"Today":DAYS[date.getDay()].slice(0,3),
      date:date.getDate()+"/"+(date.getMonth()+1),
      cond:cond,
      max:city.max+drift,
      min:city.min+Math.round((r()-0.5)*3),
      rain:(cond==="rain"||cond==="thunder")?Math.round(45+r()*50):Math.round(r()*20)
    });
  }
  return out;
}

function aqiBand(aqi){
  if(aqi<=50)return{label:"Good",color:"#6fd598"};
  if(aqi<=100)return{label:"Satisfactory",color:"#b8d96f"};
  if(aqi<=200)return{label:"Moderate",color:"#f5b942"};
  if(aqi<=300)return{label:"Poor",color:"#ef9a5b"};
  if(aqi<=400)return{label:"Very poor",color:"#ef7d6b"};
  return{label:"Severe",color:"#d65b6b"};
}
function uvBand(uv){
  if(uv<=2)return"Low"; if(uv<=5)return"Moderate"; if(uv<=7)return"High";
  if(uv<=10)return"Very high"; return"Extreme";
}

/* ---------- state + persistence ---------- */
var LS_KEY="skyboard177.v1";
var state={unit:"C",selected:"tadipatri",favourites:[],cmpA:"tadipatri",cmpB:"bengaluru"};
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(state));}catch(e){}}
function load(){
  try{
    var raw=localStorage.getItem(LS_KEY); if(!raw)return;
    var s=JSON.parse(raw);
    if(s.unit==="C"||s.unit==="F")state.unit=s.unit;
    if(byId(s.selected))state.selected=s.selected;
    if(Array.isArray(s.favourites))state.favourites=s.favourites.filter(function(id){return !!byId(id);});
    if(byId(s.cmpA))state.cmpA=s.cmpA;
    if(byId(s.cmpB))state.cmpB=s.cmpB;
  }catch(e){}
}
function byId(id){for(var i=0;i<CITIES.length;i++)if(CITIES[i].id===id)return CITIES[i];return null;}

function conv(c){return state.unit==="C"?c:c*9/5+32;}
function fmtTemp(c){return Math.round(conv(c))+"°"+state.unit;}
function fmtTemp1(c){return (Math.round(conv(c)*10)/10)+"°"+state.unit;}

/* ---------- rendering ---------- */
function renderCityList(){
  var q=$("search").value.trim().toLowerCase();
  var favOnly=$("favOnly").checked;
  var sort=$("sortSel").value;
  var list=CITIES.filter(function(c){
    if(favOnly&&state.favourites.indexOf(c.id)<0)return false;
    if(!q)return true;
    return c.name.toLowerCase().indexOf(q)>=0||c.state.toLowerCase().indexOf(q)>=0;
  });
  list.sort(function(a,b){
    if(sort==="hot")return b.temp-a.temp;
    if(sort==="cold")return a.temp-b.temp;
    if(sort==="aqi")return b.aqi-a.aqi;
    return a.name<b.name?-1:1;
  });
  $("cityList").innerHTML=list.map(function(c){
    var fav=state.favourites.indexOf(c.id)>=0;
    return '<button type="button" class="city-card'+(c.id===state.selected?" sel":"")+'" data-city="'+esc(c.id)+'">'
      +'<span class="ic">'+icon(c.cond,30)+'</span>'
      +'<span class="grow"><span class="nm">'+esc(c.name)+'</span>'+(fav?' <span class="fav-dot">Fav</span>':"")
      +'<br><span class="st">'+esc(c.state)+" · "+esc(COND_LABEL[c.cond])+" · AQI "+c.aqi+'</span></span>'
      +'<span class="tp">'+fmtTemp(c.temp)+'</span></button>';
  }).join("");
  $("cityEmpty").hidden=list.length>0;
  var cards=$("cityList").querySelectorAll("[data-city]");
  for(var i=0;i<cards.length;i++)cards[i].addEventListener("click",function(){selectCity(this.getAttribute("data-city"));});
}

function drawHourly(city){
  var cv=$("hourlyChart"); if(!cv)return;
  var ctx=cv.getContext&&cv.getContext("2d"); if(!ctx)return;
  var data=hourlyFor(city);
  var W=cv.width,H=cv.height,padL=44,padR=14,padT=18,padB=30;
  ctx.clearRect(0,0,W,H);
  var temps=data.map(function(d){return conv(d.temp);});
  var lo=Math.min.apply(null,temps),hi=Math.max.apply(null,temps);
  if(hi-lo<4){hi+=2;lo-=2;}
  function X(i){return padL+(W-padL-padR)*i/(data.length-1);}
  function Y(t){return padT+(H-padT-padB)*(1-(t-lo)/(hi-lo));}
  ctx.strokeStyle="#2a5a80";ctx.fillStyle="#a9c6da";ctx.font="12px system-ui";ctx.lineWidth=1;
  for(var g=0;g<=4;g++){
    var t=lo+(hi-lo)*g/4,y=Y(t);
    ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(W-padR,y);ctx.stroke();
    ctx.fillText(Math.round(t)+"°",8,y+4);
  }
  for(var h=0;h<24;h+=3)ctx.fillText((h<10?"0":"")+h+":00",X(h)-14,H-8);
  /* area fill */
  ctx.beginPath();
  data.forEach(function(d,i){var x=X(i),y=Y(conv(d.temp));if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
  ctx.lineTo(X(23),H-padB);ctx.lineTo(X(0),H-padB);ctx.closePath();
  ctx.fillStyle="rgba(94,194,232,0.18)";ctx.fill();
  /* line + points */
  ctx.beginPath();
  data.forEach(function(d,i){var x=X(i),y=Y(conv(d.temp));if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
  ctx.strokeStyle="#f5b942";ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle="#f5b942";
  data.forEach(function(d,i){if(i%3===0){ctx.beginPath();ctx.arc(X(i),Y(conv(d.temp)),3.5,0,7);ctx.fill();}});
  /* max/min labels */
  var iMax=temps.indexOf(Math.max.apply(null,temps)),iMin=temps.indexOf(Math.min.apply(null,temps));
  ctx.fillStyle="#eef6fc";ctx.font="bold 13px system-ui";
  ctx.fillText(fmtTemp(data[iMax].temp),X(iMax)-14,Y(temps[iMax])-10);
  ctx.fillText(fmtTemp(data[iMin].temp),X(iMin)-14,Y(temps[iMin])+18);
}

function renderDetail(city){
  var aqi=aqiBand(city.aqi);
  var cards=[
    {k:"Humidity",v:city.hum+"%",n:city.hum>=75?"Very humid":city.hum>=55?"Humid":city.hum>=35?"Comfortable":"Dry",meter:city.hum},
    {k:"Wind",v:city.wind+" km/h",n:"From "+city.windDir+(city.wind>=25?" · strong":city.wind>=15?" · moderate":" · light"),meter:Math.min(100,city.wind*2.5)},
    {k:"Air quality (AQI)",v:String(city.aqi),n:aqi.label+" band (sample)",meter:Math.min(100,city.aqi/4),color:aqi.color},
    {k:"UV index",v:String(city.uv),n:uvBand(city.uv)+(city.uv>=8?" · use sun protection":""),meter:city.uv*9},
    {k:"Sunrise",v:city.sunrise,n:"Sample time (IST)"},
    {k:"Sunset",v:city.sunset,n:"Sample time (IST)"},
    {k:"Pressure",v:city.pressure+" hPa",n:city.pressure<1005?"Low · unsettled":city.pressure>1012?"High · settled":"Normal"},
    {k:"Visibility",v:city.vis+" km",n:city.vis>=8?"Clear":city.vis>=5?"Moderate":"Poor"}
  ];
  $("detailGrid").innerHTML=cards.map(function(c){
    return '<div class="detail"><div class="k">'+esc(c.k)+'</div><div class="v">'+esc(c.v)+'</div><div class="n">'+esc(c.n)+"</div>"
      +(c.meter!=null?'<div class="meter"><i style="width:'+Math.round(c.meter)+'%;'+(c.color?"background:"+c.color:"")+'"></i></div>':"")
      +"</div>";
  }).join("");
}

function renderMain(){
  var city=byId(state.selected)||CITIES[0];
  $("heroCity").textContent=city.name;
  $("heroMeta").textContent=city.state+" · Sample data, not a live reading";
  $("heroCond").textContent=COND_LABEL[city.cond];
  $("heroIcon").innerHTML=icon(city.cond,76);
  $("heroTemp").textContent=fmtTemp(city.temp);
  $("heroFeels").textContent="Feels like "+fmtTemp(city.feels);
  $("heroRange").textContent="Today (sample): low "+fmtTemp(city.min)+" · high "+fmtTemp(city.max);
  var fav=state.favourites.indexOf(city.id)>=0;
  var btn=$("btnFav");
  btn.textContent=fav?"Remove from favourites":"Add to favourites";
  btn.className="btn"+(fav?" ghost":"");
  $("alertBox").innerHTML=city.alert
    ?'<div class="alert"><b>'+esc(city.alert.title)+"</b>"+esc(city.alert.text)+"</div>"
    :'<p class="muted" style="margin-top:14px">No sample alert for this city.</p>';
  drawHourly(city);
  $("hourlyStrip").innerHTML=hourlyFor(city).map(function(d){
    return '<div class="hour">'+(d.hour<10?"0":"")+d.hour+":00"+icon(d.cond,22)+"<b>"+fmtTemp(d.temp)+"</b><br>Rain "+d.rain+"%</div>";
  }).join("");
  renderDetail(city);
  $("forecast").innerHTML=forecastFor(city).map(function(d){
    return '<div class="day"><div class="dn">'+esc(d.day)+'</div><div class="muted">'+esc(d.date)+"</div>"
      +icon(d.cond,38)+'<div class="dc">'+esc(COND_LABEL[d.cond])+'</div>'
      +'<div class="dt">'+fmtTemp(d.max)+" <span>"+fmtTemp(d.min)+'</span></div>'
      +'<div class="dr">Rain chance '+d.rain+"%</div></div>";
  }).join("");
}

function renderCompare(){
  var a=byId(state.cmpA),b=byId(state.cmpB);
  if(!a||!b)return;
  function row(label,va,vb){return "<tr><td>"+esc(label)+"</td><td>"+esc(va)+"</td><td>"+esc(vb)+"</td></tr>";}
  $("compareOut").innerHTML='<table class="cmp"><thead><tr><th></th><th>'+esc(a.name)+"</th><th>"+esc(b.name)+"</th></tr></thead><tbody>"
    +row("Temperature",fmtTemp(a.temp),fmtTemp(b.temp))
    +row("Feels like",fmtTemp(a.feels),fmtTemp(b.feels))
    +row("Condition",COND_LABEL[a.cond],COND_LABEL[b.cond])
    +row("Humidity",a.hum+"%",b.hum+"%")
    +row("Wind",a.wind+" km/h "+a.windDir,b.wind+" km/h "+b.windDir)
    +row("AQI",a.aqi+" ("+aqiBand(a.aqi).label+")",b.aqi+" ("+aqiBand(b.aqi).label+")")
    +row("UV index",String(a.uv),String(b.uv))
    +row("High / Low",fmtTemp(a.max)+" / "+fmtTemp(a.min),fmtTemp(b.max)+" / "+fmtTemp(b.min))
    +"</tbody></table>"
    +'<p class="muted">Difference: '+esc(a.name)+" is "+Math.abs(Math.round(conv(a.temp)-conv(b.temp)))+"°"+state.unit
    +(a.temp===b.temp?" — same sample temperature as ":" "+(a.temp>b.temp?"warmer":"cooler")+" than ")+esc(b.name)+".</p>";
}

function renderAll(){
  $("unitC").className=state.unit==="C"?"on":"";
  $("unitF").className=state.unit==="F"?"on":"";
  renderCityList();renderMain();renderCompare();
}
function selectCity(id){if(!byId(id))return;state.selected=id;save();renderCityList();renderMain();}
function setUnit(u){if(u!=="C"&&u!=="F")return;state.unit=u;save();renderAll();}
function toggleFav(id){
  var i=state.favourites.indexOf(id);
  if(i>=0)state.favourites.splice(i,1);else if(byId(id))state.favourites.push(id);
  save();renderCityList();renderMain();
}

function fillCompareSelects(){
  var opts=CITIES.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.name)+", "+esc(c.state)+"</option>";}).join("");
  $("cmpA").innerHTML=opts;$("cmpB").innerHTML=opts;
  $("cmpA").value=state.cmpA;$("cmpB").value=state.cmpB;
}

function init(){
  load();fillCompareSelects();renderAll();
  $("search").addEventListener("input",renderCityList);
  $("favOnly").addEventListener("change",renderCityList);
  $("sortSel").addEventListener("change",renderCityList);
  $("unitC").addEventListener("click",function(){setUnit("C");});
  $("unitF").addEventListener("click",function(){setUnit("F");});
  $("btnFav").addEventListener("click",function(){toggleFav(state.selected);});
  $("cmpA").addEventListener("change",function(){state.cmpA=this.value;save();renderCompare();});
  $("cmpB").addEventListener("change",function(){state.cmpB=this.value;save();renderCompare();});
}
document.addEventListener("DOMContentLoaded",init);

/* Small API surface used by the automated double-check. */
window.WeatherApp={CITIES:CITIES,state:state,conv:conv,fmtTemp:fmtTemp,hourlyFor:hourlyFor,
  forecastFor:forecastFor,aqiBand:aqiBand,uvBand:uvBand,selectCity:selectCity,setUnit:setUnit,
  toggleFav:toggleFav,byId:byId,esc:esc,icon:icon,LS_KEY:LS_KEY};
