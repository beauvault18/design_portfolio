(() => {
  function followOldLink(){
    if (['#framework','#sides','#thinkers','#references','#assessment','#result'].includes(location.hash)) {
      location.replace('/grit-triangle'+location.hash);
    } else if(location.hash==='#about') location.replace('/grit-triangle#about');
  }
  followOldLink();
  window.addEventListener('hashchange',followOldLink);
  const wait=document.getElementById('waitlist');
  const done=document.getElementById('waitlist-done');
  const reader=document.getElementById('sample');
  wait.addEventListener('submit',e=>{
    if(!wait.elements.namedItem('form-name')){
      e.preventDefault();
      done.textContent='Signup is temporarily unavailable. Please try again later.';
      done.hidden=false;
      done.focus();
    }
  });
  if(new URLSearchParams(location.search).get('waitlisted')==='1'){
    wait.hidden=true;
    done.hidden=false;
    history.replaceState(null,'','/#book');
    done.focus();
    done.scrollIntoView({block:'center',behavior:'instant'});
  }
  document.querySelectorAll('a[href="#waitlist"]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();
    if(reader.open)reader.close();
    const el=wait.hidden?done:document.getElementById('release-email');
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'center'});
  }));
})();
