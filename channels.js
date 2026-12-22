var CHANNELS=(function(){
var yt='https://www.youtube.com/channel/UCt8wW6HNDLWf6Ct6tkWsVLg',fw='https://laurenschwartz.myportfolio.com/ethically-working-ai-into-my-creative-adventures',a='https://claude.ai/artifact/';
var list=[
{id:'product',tv:'PRODUCT',h:'Tools for creative teams',p:'Apps and agents I design and build for people making work with AI.',items:[
 ['Production Board','A production management app for an AI film studio. Every project moves through nine stages, from intake to launch, with approval gates, delivery checklists, logged hours and budget burn in one place.','Open the app',a+'7P6WfryxTjzsk9oiJthPPN'],
 ['AI Film News Monitor','A recurring agent that reads AI filmmaking news for me and writes it up as the AI Filmmaking Weekly briefing.','See how it works','https://laurenschwartz.myportfolio.com/autonomous-ai-film-news-monitor','p-monitor.webp','An AI-generated news anchor at a desk in front of a glowing red world map'],
 ['Ethical AI Creative Framework','The personal policies that decide which AI tools I use, what I disclose, and where I keep people in the loop.','Read the framework',fw,'p-ethics.webp','An AI-generated portrait of a uniformed officer, a pale alien face blurred behind her']]},
{id:'ai-videos',tv:'AI VIDEOS',h:'Shot, scripted, cut',p:'Report teasers, explainers and corporate video made on real deadlines.',items:[
 ['\u201cI Love What You Do To Me\u201d by The Soundlings \u2013 AI Visualizer test','','Watch on YouTube','https://www.youtube.com/watch?v=zMHpkX0h-JU'],
 ['Perfectly Human | AI-generated, Human-led','','Watch on YouTube','https://www.youtube.com/watch?v=2DuGEkIbk58'],
 ['Report Teaser: Women in D&A and AI','A 72-second teaser launching a research report on women in data, analytics and AI.','Watch on LinkedIn','https://www.linkedin.com/feed/update/urn:li:ugcPost:7252429197674000385/','p-teaser.webp','Close-up of a man in glasses wearing a headset, lit by blue screen light'],
 ['Substack Article to Explainer','A written Substack piece turned into a finished explainer on a quick turnaround. I scripted, designed the visuals and edited.','Watch on YouTube','https://www.youtube.com/watch?v=gXjck0nJ1BI','p-substack.webp','Collage of a hand stirring an espresso cup while tiny figures stand on the saucer']]},
{id:'writing',tv:'WRITING',h:'Briefs, essays, a weekly',p:'Tech accountability and AI filmmaking.',items:[
 ['The Inherent Bias in AI Applications','','Read','https://www.womeninsciencepdx.org/field-notes/the-inherent-bias-in-ai-applications'],
 ['Call for Transparent Reporting: Microsoft Investors to Vote on Human Rights Due Diligence','','Read','#pdf'],
 ['Ethically Working AI Into My Creative Adventures','The rules I follow when AI is part of how I make things.','Read',fw]]},
{id:'food-photos',tv:'FOOD PHOTOS',h:'Food photos',p:'',items:[
 ['@laurens_licks','','See it on Instagram','https://www.instagram.com/laurens_licks/']]}];
var el=document.getElementById('panel-ch'),body=document.getElementById('ch-body'),cur=-1;
function make(tag,text,parent){var n=document.createElement(tag);if(text)n.textContent=text;parent.appendChild(n);return n}
function reader(title){body.textContent='';el.scrollTop=0;
  var back=make('button','\u2190 Writing',body);back.className='back';back.onclick=function(){api.open(cur)};
  var h=make('h2',title,body);h.id='ch-h';
  MSLINKS.forEach(function(links,n){var pg=make('div','',body);pg.className='page';var m=make('img','',pg);m.src='ms-'+(n+1)+'.jpg';m.alt=title+', page '+(n+1)+' of '+MSLINKS.length;
    links.forEach(function(l){var a=make('a','',pg);a.href=l.u;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',l.u);a.style.cssText='left:'+l.x+'%;top:'+l.y+'%;width:'+l.w+'%;height:'+l.h+'%'})});
  back.focus()}
var api={isOpen:function(){return cur>=0},
open:function(i){i=(i+list.length)%list.length;cur=i;var c=list[i];body.textContent='';
  var about=c.id==='about';var h=make('h2',c.tv,body);h.id='ch-h';
  if(about)make('p',c.p,body).className='lead';
  var g=make('ul','',body);g.className='works';
  c.items.forEach(function(it){var li=make('li','',g),pdf=it[3]==='#pdf',d=make(pdf?'button':it[3]?'a':'div','',li);d.className='row';if(pdf){d.onclick=function(){reader(it[0])}}else if(it[3]){d.href=it[3];d.target='_blank';d.rel='noopener'}
    make('span',it[0],d);if(about&&!it[3])make('small',it[1],d);else if(it[3])make('small','\u2197',d)});
  el.hidden=false;el.scrollTop=0;document.getElementById('ch-close').focus();try{history.replaceState(null,'','#'+c.id)}catch(e){}},
close:function(){if(cur<0)return;cur=-1;el.hidden=true;ROOM.blur();try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}},
next:function(d){ROOM.focusChannel((cur+d+list.length)%list.length)},
indexOf:function(hash){for(var i=0;i<list.length;i++)if('#'+list[i].id===hash)return i;return -1}};
document.getElementById('ch-close').onclick=function(){api.close()};
document.getElementById('ch-prev').onclick=function(){api.next(-1)};
document.getElementById('ch-next').onclick=function(){api.next(1)};
return api;
})();
