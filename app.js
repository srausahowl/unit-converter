const units={
    length:{meter:1,kilometer:1000,centimeter:0.01,millimeter:0.001,mile:1609.34,yard:0.9144,foot:0.3048,inch:0.0254},
    weight:{kilogram:1,gram:0.001,milligram:0.000001,ton:1000,pound:0.453592,ounce:0.0283495},
    speed:{"m/s":1,"km/h":0.277778,mph:0.44704,knot:0.514444},
    data:{byte:1,kilobyte:1024,megabyte:1048576,gigabyte:1073741824,terabyte:1099511627776,bit:0.125}
};

let currentCat='length';

function populateUnits(){const from=document.getElementById('fromUnit'),to=document.getElementById('toUnit');from.innerHTML='';to.innerHTML='';
if(currentCat==='temp'){['Celsius','Fahrenheit','Kelvin'].forEach(u=>{from.innerHTML+=`<option>${u}</option>`;to.innerHTML+=`<option>${u}</option>`});to.value='Fahrenheit'}
else{const keys=Object.keys(units[currentCat]);keys.forEach(u=>{from.innerHTML+=`<option value="${u}">${u}</option>`;to.innerHTML+=`<option value="${u}">${u}</option>`});if(keys.length>1)to.value=keys[1]}
convert()}

function convert(){const val=parseFloat(document.getElementById('inputVal').value)||0;const from=document.getElementById('fromUnit').value,to=document.getElementById('toUnit').value;let result;
if(currentCat==='temp'){
    let celsius;if(from==='Celsius')celsius=val;else if(from==='Fahrenheit')celsius=(val-32)*5/9;else celsius=val-273.15;
    if(to==='Celsius')result=celsius;else if(to==='Fahrenheit')result=celsius*9/5+32;else result=celsius+273.15}
else{const base=val*units[currentCat][from];result=base/units[currentCat][to]}
document.getElementById('outputVal').value=Number.isInteger(result)?result:result.toFixed(6).replace(/\.?0+$/,'');
updateCommon()}

function updateCommon(){const el=document.getElementById('commonConversions');const from=document.getElementById('fromUnit').value;
if(currentCat==='temp'){const val=parseFloat(document.getElementById('inputVal').value)||0;
el.innerHTML=`<h3>Quick Reference</h3><div class="common-item"><span>0°C</span><span>32°F / 273.15K</span></div><div class="common-item"><span>100°C</span><span>212°F / 373.15K</span></div><div class="common-item"><span>-40°C</span><span>-40°F / 233.15K</span></div>`;return}
const keys=Object.keys(units[currentCat]).filter(u=>u!==from).slice(0,4);const val=parseFloat(document.getElementById('inputVal').value)||0;
el.innerHTML=`<h3>Common Conversions</h3>`+keys.map(u=>{const base=val*units[currentCat][from];const r=base/units[currentCat][u];const formatted=Number.isInteger(r)?r:r.toFixed(4).replace(/\.?0+$/,'');return`<div class="common-item"><span>${val} ${from}</span><span>${formatted} ${u}</span></div>`}).join('')}

document.querySelectorAll('.tab').forEach(t=>{t.addEventListener('click',()=>{document.querySelector('.tab.active').classList.remove('active');t.classList.add('active');currentCat=t.dataset.cat;populateUnits()})});
document.getElementById('inputVal').addEventListener('input',convert);
document.getElementById('fromUnit').addEventListener('change',convert);
document.getElementById('toUnit').addEventListener('change',convert);
document.getElementById('swapBtn').addEventListener('click',()=>{const f=document.getElementById('fromUnit'),t=document.getElementById('toUnit');const tmp=f.value;f.value=t.value;t.value=tmp;convert()});
populateUnits();