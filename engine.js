/* Untimed quiz state machine. A question can be answered once, then advanced explicitly. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.QuizEngine=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
class Game {
 constructor(topics){this.topics=topics;this.reset();}
 reset(){this.topic=null;this.index=0;this.score=0;this.answers=[];this.phase='menu';}
 start(topic){
   const questions=this.topics[topic];
   if(!Array.isArray(questions)||!questions.length)return false;
   this.topic=topic;this.index=0;this.score=0;this.answers=[];this.phase='question';return true;
 }
 get questions(){return this.topic?this.topics[this.topic]:[];}
 get current(){return this.questions[this.index]||null;}
 get total(){return this.questions.length;}
 answer(index){
   if(this.phase!=='question'||!Number.isInteger(index)||index<0||index>=this.current.answers.length)return null;
   const correct=index===this.current.correct;this.answers.push({index,correct});if(correct)this.score++;
   this.phase='answered';return{correct,selected:index,correctIndex:this.current.correct,description:this.current.description};
 }
 next(){
   if(this.phase!=='answered')return false;
   if(this.index+1>=this.total)this.phase='result';else{this.index++;this.phase='question';}
   return true;
 }
}
return{Game};
});
