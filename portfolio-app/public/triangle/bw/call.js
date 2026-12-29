(() => {
  const form = document.getElementById('intake');
  const steps = [...document.querySelectorAll('[data-stage]')];
  const labels = [...document.querySelectorAll('.progress span')];
  const send = document.getElementById('send');
  const edit = document.getElementById('edit');
  const error = document.getElementById('error');
  let stage = 0, pending = false;
  function show(next, focus = true) {
    stage = next;
    steps.forEach((item, i) => {item.hidden = i !== next;});
    labels.forEach((item, i) => {
      if (i === next) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
      item.classList.toggle('past',i < next);
    });
    form.hidden = next === 2;
    if (focus) {
      steps[next].querySelector('h2').focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    }
  }
  function check(i) {
    for (const field of steps[i].querySelectorAll('input,textarea,select')) {
      field.setCustomValidity('');
      if (field.required && field.type !== 'checkbox' && !field.value.trim()) field.setCustomValidity('Please complete this field.');
      else if (field.name === 'phone' && (!/^\+?[\d ().-]+$/.test(field.value.trim()) || !/^\d{7,15}$/.test(field.value.replace(/\D/g,'')))) field.setCustomValidity('Enter a phone number with 7 to 15 digits, including a country code if needed.');
      else if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) field.setCustomValidity('Enter your full email address.');
      if (!field.checkValidity()) {
        if(stage !== i) show(i);
        field.reportValidity();
        return false;
      }
    }
    return true;
  }
  form.noValidate = true;
  form.addEventListener('input', (event) => { event.target.setCustomValidity(''); error.hidden=true; });
  document.getElementById('next').onclick=()=>{if(check(0))show(1);};
  edit.onclick=()=>{if(!pending)show(0);};
  form.addEventListener('submit', (event)=>{
    if(pending) return event.preventDefault();
    if(!check(0)) {event.preventDefault(); return;}
    if(stage===0) {event.preventDefault();show(1);return;}
    if(!check(1)) {event.preventDefault();return;}
    if(!form.elements.namedItem('form-name')){
      event.preventDefault();
      error.textContent='The form is not available right now. Message @beau.whitman on Instagram to arrange your call.';
      error.hidden=false;
      return;
    }
    pending=true;
    send.disabled=edit.disabled=true;
    send.textContent='Sending…';
  });
  window.addEventListener('pageshow',()=>{
    pending=false;
    send.disabled=edit.disabled=false;
    send.textContent='Send answers & continue';
  });
  show(0,false);
})();
