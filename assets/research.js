/* Keyword filter for the Research page: one tag at a time; select it again to clear. */
(function(){
  var chips=document.querySelectorAll('.chip'),entries=document.querySelectorAll('[data-entry]'),fstatus=document.getElementById('fstatus'),active=null;
  function apply(label){
    var n=0;
    entries.forEach(function(e){var ok=!active||(' '+e.getAttribute('data-tags')+' ').indexOf(' '+active+' ')>=0;e.hidden=!ok;if(ok){n++;}});
    document.querySelectorAll('.view .block').forEach(function(b){
      b.hidden=active?(b.hasAttribute('data-untagged')||!b.querySelector('[data-entry]:not([hidden])')):false;
    });
    chips.forEach(function(c){c.setAttribute('aria-pressed',String(c.getAttribute('data-tag')===active));});
    fstatus.textContent=active?(n+(n===1?' item':' items')+' tagged \u201c'+label+'\u201d. Select the tag again to show everything.'):'';
  }
  chips.forEach(function(c){c.addEventListener('click',function(){
    var t=c.getAttribute('data-tag');active=(active===t)?null:t;apply(c.textContent);
  });});
})();
