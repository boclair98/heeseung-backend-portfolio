(() => {
  const dialog=document.getElementById('project-dialog');
  const body=document.getElementById('modal-body');
  const scrollBox=document.getElementById('modal-scroll');
  const closeButton=dialog.querySelector('.modal-close');
  let opener=null, pushed=false, project=null;
  const alias={saldobook:'saldo'};
  function projectFromHash(){
    const raw=location.hash.match(/^#project-([a-z0-9-]+)$/)?.[1];
    return raw ? (alias[raw] || raw) : null;
  }
  function openProject(id,trigger=null,navigate=false){
    const template=document.getElementById('detail-'+id); if(!template)return;
    opener=trigger||document.querySelector(`[data-project="${id}"]`);
    project=id;
    body.replaceChildren(template.content.cloneNode(true));
    if(!dialog.open)dialog.showModal();
    document.body.classList.add('modal-open');
    scrollBox.scrollTop=0;
    closeButton.focus({preventScroll:true});
    if(navigate){history.pushState({portfolioProject:id},'',`#project-${id}`);pushed=true;}
  }
  function closeProject(navigate=true){
    const fallback=project==='desalination'?'#awards':'#projects';
    if(dialog.open)dialog.close();
    if(navigate){
      if(pushed){pushed=false;history.back();}
      else if(projectFromHash())history.replaceState(null,'',fallback);
    }
  }
  document.querySelectorAll('[data-project]').forEach(card=>card.addEventListener('click',()=>openProject(card.dataset.project,card,true)));
  closeButton.addEventListener('click',()=>closeProject());
  dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
  dialog.addEventListener('click',event=>{if(event.target===dialog)closeProject();});
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');body.replaceChildren();opener?.focus({preventScroll:true});project=null;});
  body.addEventListener('click',event=>{
    const jump=event.target.closest('[data-jump]');
    if(jump){body.querySelector('#'+jump.dataset.jump)?.scrollIntoView({behavior:'auto',block:'start'});return;}
    if(event.target.closest('[data-close-project]'))closeProject();
  });
  const syncHash=()=>{const id=projectFromHash();if(id){if(id!==project)openProject(id);}else{pushed=false;closeProject(false);}};
  window.addEventListener('popstate',syncHash);
  window.addEventListener('hashchange',syncHash);
  syncHash();
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    const value=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    document.querySelectorAll('[data-tech]').forEach(item=>{item.hidden=value!=='All'&&item.dataset.tech!==value});
  }));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}}},{rootMargin:'-35% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
})();
