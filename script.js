AOS.init({once:true});

    // contador simples (anima números nas estatísticas)
    function animateCounters(){
      document.querySelectorAll('.value').forEach(el=>{
        const target = +el.dataset.target;
        let start = 0;
        const step = Math.ceil(target/60);
        const fmt = () => {
          if(start < target){
            start += step;
            el.textContent = (target>=1000) ? '+' + start : (target===95? start + '%' : start + (target===10? '+' : ''));
            requestAnimationFrame(fmt);
          } else {
            // final
            el.textContent = (target>=1000) ? '+'+target : (target===95? target+'%' : target+(target===10? '+' : ''));
          }
        };
        fmt();
      });
    }

    // inicia contadores quando a seção fica visível
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{ if(e.isIntersecting) { animateCounters(); obs.disconnect(); } });
    },{threshold:0.4});
    obs.observe(document.querySelector('.stats'));

    // seleção de plano (abre modal e prepara link do WhatsApp)
    document.querySelectorAll('[data-plan]').forEach(btn=>{
      btn.addEventListener('click',e=>{
        const plan = btn.dataset.plan;
        document.getElementById('planChosen').textContent = 'Você escolheu: ' + plan;
        const modal = new bootstrap.Modal(document.getElementById('planModal'));
        document.getElementById('confirmLink').href = 'https://wa.me/5549984036990?text=' + encodeURIComponent('Quero%20o%20plano%20'+plan);
        modal.show();
      });
    });

    // rolagem suave para links internos (âncoras)
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click',function(e){
        const target = document.querySelector(this.getAttribute('href'));
        if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
      });
    });