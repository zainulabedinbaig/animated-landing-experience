// Breakfast builds itself: each scroll segment drops one ingredient layer
// onto the stack, exploded upward so every layer stays visible, then the
// finished sandwich photograph lands as the final stage.
(function(){
  var story=document.getElementById('story');
  var layers=[].slice.call(document.querySelectorAll('.layer'));
  var finalPhoto=document.querySelector('.final-photo');
  var headline=document.getElementById('headline'),sub=document.getElementById('sub');
  var counter=document.getElementById('counter'),bg=document.getElementById('bgWord');
  var rail=document.getElementById('railFill'),hint=document.getElementById('hint');
  var stages=[
    {word:'TOAST',head:'It starts<br>with <i>toast.</i>',sub:'A sesame bagel, split and toasted until the edges catch. Keep scrolling — breakfast builds itself.'},
    {word:'WHIP',head:'Whipped<br><i>thick.</i>',sub:'Cream cheese beaten light, chives folded through, spread right to the edge. No bare corners.'},
    {word:'CURE',head:'Salmon,<br><i>folded.</i>',sub:'Smoked salmon laid in loose folds so every bite gets the silky part and the salty edge.'},
    {word:'CRUNCH',head:'Cold<br><i>crunch.</i>',sub:'Cucumber cut on the ridge, straight from the fridge. This is the layer you hear.'},
    {word:'BITE',head:'A little<br><i>bite.</i>',sub:'Pickled onion, capers and dill. Sharp enough to wake the salmon up.'},
    {word:'SEED',head:'The seeded<br><i>top.</i>',sub:'The top half comes down and gets pressed exactly once. Any more and the stack slides.'},
    {word:'STACK',head:'Breakfast,<br><i>stacked.</i>',sub:'Six layers, built by your scroll. The Morning Stack — £9.50, mornings only.'}
  ];
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function smooth(v){v=clamp(v);return v*v*(3-2*v)}
  function easeOut(v){return 1-Math.pow(1-clamp(v),3)}
  var target=0,current=0,stageShown=-1;
  function measure(){
    var r=story.getBoundingClientRect();
    var total=story.offsetHeight-window.innerHeight;
    target=total>0?clamp(-r.top/total):1;
  }
  function render(p){
    // 7 stages across progress; layer i drops during segment i (0 = base present at start)
    layers.forEach(function(el,i){
      var drop=i===0?1:easeOut((p-(i-1)/7)*7*1.15);
      var lift=(layers.length-1-i)*7.5; // exploded offset, base lowest
      var settle=smooth((p-5/7)*7); // layers compress together before final
      var y=(1-drop)*-130 - lift*(1-settle*0.82);
      var rot=(1-drop)*(i%2?14:-14)+i*9*drop;
      el.style.opacity=drop<=0?0:1;
      el.style.transform='translateY('+y+'%) rotate('+rot+'deg) scale('+(0.92+0.08*drop)+')';
      el.style.zIndex=10+i;
    });
    var fin=smooth((p-6/7)*7*1.2);
    finalPhoto.style.opacity=fin;
    finalPhoto.style.transform='translateY('+((1-fin)*7)+'%) scale('+(0.96+0.04*fin)+')';
    finalPhoto.style.zIndex=30;
    rail.style.height=(p*100)+'%';
    var idx=Math.min(6,Math.floor(p*7+0.15));
    if(idx!==stageShown){
      stageShown=idx;
      headline.innerHTML=stages[idx].head;
      sub.textContent=stages[idx].sub;
      bg.textContent=stages[idx].word;
      counter.textContent=('0'+(idx+1))+' / 07';
      hint.style.opacity=idx===0?1:0;
    }
  }
  if(reduced){render(1);return;}
  function loop(){
    measure();
    current+=(target-current)*0.085;
    if(Math.abs(target-current)<0.0004)current=target;
    render(current);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
