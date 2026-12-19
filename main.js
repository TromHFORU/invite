const T={
en:{eyebrow:"You are invited",msg:"Together with our families, we joyfully invite you to celebrate with us.",date:"Date",dateV:"Saturday, 12 June 2027",time:"Time",place:"Venue",rTitle:"Kindly Reply",rSub:"Please respond by 1 May 2027",qName:"Your name",q1:"1. Are you attending?",yes:"Yes",no:"No",q1b:"How many people (including you)?",q2:"2. Will there be a child?",q2b:"Which age group? (select all that apply)",infant:"Infant",toddler:"Toddler",child:"Child (5–12)",teen:"Teenager",q3:"3. Any food allergies?",q3b:"Please describe the allergy",send:"Send reply",needName:"Please enter your name.",needAtt:"Please tell us if you are attending.",needAge:"Please select the age group.",needAll:"Please describe the allergy.",thanks:"Thank you! Your reply has been received.",fail:"Could not save online. Please send your reply by email instead:",mail:"Send by email"},
de:{eyebrow:"Sie sind eingeladen",msg:"Gemeinsam mit unseren Familien laden wir Sie herzlich ein, mit uns zu feiern.",date:"Datum",dateV:"Samstag, 12. Juni 2027",time:"Uhrzeit",place:"Ort",rTitle:"Um Antwort wird gebeten",rSub:"Bitte antworten Sie bis zum 1. Mai 2027",qName:"Ihr Name",q1:"1. Nehmen Sie teil?",yes:"Ja",no:"Nein",q1b:"Wie viele Personen (einschließlich Ihnen)?",q2:"2. Kommt ein Kind mit?",q2b:"Welche Altersgruppe? (Mehrfachauswahl möglich)",infant:"Säugling",toddler:"Kleinkind",child:"Kind (5–12)",teen:"Teenager",q3:"3. Gibt es Nahrungsmittelallergien?",q3b:"Bitte beschreiben Sie die Allergie",send:"Antwort senden",needName:"Bitte geben Sie Ihren Namen ein.",needAtt:"Bitte teilen Sie uns mit, ob Sie teilnehmen.",needAge:"Bitte wählen Sie die Altersgruppe.",needAll:"Bitte beschreiben Sie die Allergie.",thanks:"Vielen Dank! Ihre Antwort ist eingegangen.",fail:"Online speichern nicht möglich. Bitte antworten Sie stattdessen per E-Mail:",mail:"Per E-Mail senden"}
};
const HOST_EMAIL="romanthapa074@gmail.com"; // TODO: replace with your email (used only as fallback)
const ACCESS_KEY="a953da46-db2b-47b3-9e85-d3008883c9d4"; // TODO: paste your Web3Forms access key
const FORM_ENDPOINT="https://api.web3forms.com/submit";
let L="en";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const val=n=>{const e=$(`input[name=${n}]:checked`);return e?e.value:null};
function render(){document.documentElement.lang=L;$$("[data-k]").forEach(e=>e.textContent=T[L][e.dataset.k]);
 $("#bEN").classList.toggle("on",L==="en");$("#bDE").classList.toggle("on",L==="de");}
$("#bEN").onclick=()=>{L="en";render()};$("#bDE").onclick=()=>{L="de";render()};
function toggles(){const a=val("att")==="yes";$("#cnt").classList.toggle("hidden",!a);$("#more").classList.toggle("hidden",!a);
 $("#ages").classList.toggle("hidden",val("kid")!=="yes");$("#allT").classList.toggle("hidden",val("all")!=="yes");}
$$("input[type=radio]").forEach(e=>e.addEventListener("change",toggles));
$("#send").onclick=async()=>{
 const t=T[L],note=$("#note");note.className="note err";
 const name=$("#name").value.trim(),att=val("att");
 if(!name){note.textContent=t.needName;return}
 if(!att){note.textContent=t.needAtt;return}
 const attending=att==="yes";
 const kid=attending&&val("kid")==="yes",ages=kid?$$("input[name=age]:checked").map(e=>e.value):[];
 if(kid&&!ages.length){note.textContent=t.needAge;return}
 const al=attending&&val("all")==="yes",alx=$("#allx").value.trim();
 if(al&&!alx){note.textContent=t.needAll;return}
 const rec={name,attending,guests:attending?Math.max(1,Math.min(20,+$("#n").value||1)):0,children:kid,childAges:ages,allergies:al?alx:"",lang:L,at:new Date().toISOString()};
 $("#send").disabled=true;
 try{
  const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify({access_key:ACCESS_KEY,subject:"New RSVP: "+rec.name,from_name:"Invitation RSVP",name:rec.name,attending:rec.attending?"Yes":"No",people:rec.guests,child:rec.children?"Yes":"No",
    child_ages:rec.childAges.join(", "),allergies:rec.allergies||"None",language:rec.lang})});
  const j=await r.json();
  if(!r.ok||!j.success)throw new Error("submit-failed");
  $("#formArea").innerHTML=`<p class="note ok" style="font-size:17px">✓ ${t.thanks}</p>`;
 }catch(e){
  const body=`Name: ${rec.name}\nAttending: ${rec.attending}\nPeople: ${rec.guests}\nChildren: ${rec.children} ${rec.childAges.join(", ")}\nAllergies: ${rec.allergies||"-"}`;
  note.innerHTML="";note.append(t.fail);
  const a=document.createElement("a");a.className="fb";a.textContent=t.mail;
  a.href="mailto:"+HOST_EMAIL+"?subject="+encodeURIComponent("RSVP "+rec.name)+"&body="+encodeURIComponent(body);
  note.append(a);$("#send").disabled=false;
 }
};
render();
