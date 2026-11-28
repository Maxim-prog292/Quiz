(() => {
'use strict';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
const game=new QuizEngine.Game(QuizData.topics),result=$('result-dialog');
let records={};try{const saved=JSON.parse(localStorage.getItem('paperQuizBest')||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))records=saved;}catch(_){}
const category=()=>QuizData.categories.find(c=>c.id===game.topic);
function icon(symbol){const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 200 200');svg.setAttribute('aria-hidden','true');const use=document.createElementNS(ns,'use');use.setAttribute('href','#'+symbol);use.setAttribute('width','200');use.setAttribute('height','200');svg.append(use);return svg;}
function renderTopics(){
 const fragment=document.createDocumentFragment();
 for(const c of QuizData.categories){const button=document.createElement('button');button.type='button';button.className='topic-card paper-panel';button.dataset.topic=c.id;button.append(icon(c.art));const copy=document.createElement('span'),title=document.createElement('b'),sub=document.createElement('small');title.textContent=c.title;sub.textContent=Number.isInteger(records[c.id])?'Рекорд: '+records[c.id]+' из 5':'5 вопросов';copy.append(title,sub);button.append(copy);fragment.append(button);}
 $('topics').replaceChildren(fragment);
}
function setPhase(){document.body.dataset.phase=game.phase;}
function progress(){
 const fragment=document.createDocumentFragment();
 for(let i=0;i<game.total;i++){const li=document.createElement('li'),answer=game.answers[i];li.textContent=answer?answer.correct?'✓':'×':String(i+1);li.setAttribute('aria-label','Вопрос '+(i+1)+(answer?answer.correct?': верно':': неверно':''));if(answer)li.className=answer.correct?'correct':'wrong';if(i===game.index)li.setAttribute('aria-current','step');fragment.append(li);}
 $('progress').replaceChildren(fragment);
}
function menu(){
 if(result.open)result.close();game.reset();setPhase();$('welcome').hidden=false;$('quiz').hidden=true;$('all-games').hidden=false;$('topics-back').hidden=true;$('hud').hidden=true;renderTopics();$('topics').querySelector('button').focus({preventScroll:true});
}
function start(topic){
 if(!game.start(topic))return;if(result.open)result.close();$('welcome').hidden=true;$('quiz').hidden=false;$('all-games').hidden=true;$('topics-back').hidden=false;$('hud').hidden=false;showQuestion();
}
function showQuestion(){
 setPhase();const q=game.current,c=category();$('topic-title').textContent=c.title;$('question-text').textContent=q.question;$('feedback').hidden=true;$('quiz-actions').hidden=true;$('answer-description').textContent='';$('feedback-title').textContent='';
 const photo=$('question-photo');photo.onload=null;photo.onerror=null;photo.hidden=true;photo.removeAttribute('src');$('topic-art').hidden=false;$('topic-art-use').setAttribute('href','#'+c.art);$('photo-caption').textContent=c.title;
 const fragment=document.createDocumentFragment();q.answers.forEach((text,i)=>{const button=document.createElement('button');button.type='button';button.className='answer-btn';button.dataset.answer=i;const letter=document.createElement('span');letter.className='answer-letter';letter.setAttribute('aria-hidden','true');letter.textContent=['А','Б','В','Г'][i];const label=document.createElement('span');label.textContent=text;button.append(letter,label);fragment.append(button);});$('answers').replaceChildren(fragment);progress();$('quiz').scrollTop=0;$('question-text').focus({preventScroll:true});$('announcer').textContent='Вопрос '+(game.index+1)+' из '+game.total+'. '+q.question;
}
function answer(index){
 const response=game.answer(index);if(!response)return;setPhase();const q=game.current;
 const buttons=[...$('answers').querySelectorAll('button')];buttons.forEach((b,i)=>{b.disabled=true;if(i===response.correctIndex){b.classList.add('correct');b.querySelector('.answer-letter').textContent='✓';b.setAttribute('aria-label',q.answers[i]+'. Правильный ответ.');}else if(i===response.selected){b.classList.add('wrong');b.querySelector('.answer-letter').textContent='×';b.setAttribute('aria-label',q.answers[i]+'. Неверный ответ.');}else b.classList.add('unselected');});
 $('feedback').classList.toggle('mistake',!response.correct);$('feedback-title').textContent=response.correct?'Верно!':'Правильный ответ: '+q.answers[q.correct];$('answer-description').textContent=response.description;$('feedback').hidden=false;$('next-button').textContent=game.index+1===game.total?'Результат':'Следующий вопрос';$('quiz-actions').hidden=false;progress();
 const photo=$('question-photo');photo.alt='Иллюстрация к вопросу «'+q.question+'»';photo.onload=()=>{$('topic-art').hidden=true;};photo.onerror=()=>{photo.hidden=true;$('topic-art').hidden=false;};photo.hidden=false;photo.src=q.image;
 $('announcer').textContent=(response.correct?'Верно. ':'Неверно. Правильный ответ: '+q.answers[q.correct]+'. ')+response.description;
 // Reading time is unlimited. Move focus to the next explicit action, without scrolling away from the explanation.
 $('next-button').focus({preventScroll:true});
}
function finish(){
 setPhase();const c=category();records[game.topic]=Math.max(Number(records[game.topic])||0,game.score);try{localStorage.setItem('paperQuizBest',JSON.stringify(records));}catch(_){}
 $('result-topic').textContent=c.title;$('final-score').textContent=game.score;$('result-best').textContent='Лучший результат: '+records[game.topic]+' из '+game.total;
 $('result-marks').replaceChildren(...game.answers.map((a,i)=>{const node=document.createElement('span');node.textContent=a.correct?'✓':'×';if(!a.correct)node.className='wrong';node.setAttribute('role','img');node.setAttribute('aria-label','Вопрос '+(i+1)+(a.correct?': верно':': неверно'));return node;}));result.showModal();$('announcer').textContent='Викторина завершена. Результат: '+game.score+' из '+game.total;
}
$('topics').addEventListener('click',e=>{const button=e.target.closest('[data-topic]');if(button)start(button.dataset.topic);});
$('answers').addEventListener('click',e=>{const button=e.target.closest('[data-answer]');if(button&&!button.disabled)answer(Number(button.dataset.answer));});
$('next-button').addEventListener('click',()=>{if(!game.next())return;if(game.phase==='result')finish();else showQuestion();});
$('topics-back').addEventListener('click',menu);$('choose-topic').addEventListener('click',menu);$('retry-button').addEventListener('click',()=>start(game.topic));
result.addEventListener('cancel',e=>e.preventDefault());
renderTopics();
})();
