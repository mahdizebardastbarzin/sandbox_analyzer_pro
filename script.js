(function(){
  const form = document.getElementById('uploadForm');
  const fileInput = document.getElementById('fileInput');
  const fname = document.getElementById('fname');
  const fsize = document.getElementById('fsize');
  const sha256 = document.getElementById('sha256');
  const ftype = document.getElementById('ftype');
  const entropy = document.getElementById('entropy');
  const suspcount = document.getElementById('suspcount');
  const timeline = document.getElementById('timeline');
  const stringsBox = document.getElementById('strings');
  const hasPE = document.getElementById('hasPE');
  const hasELF = document.getElementById('hasELF');
  const keywordsCount = document.getElementById('keywordsCount');
  const highEntropy = document.getElementById('highEntropy');
  const downloadJson = document.getElementById('downloadJson');
  const openReport = document.getElementById('openReport');
  const resetBtn = document.getElementById('resetBtn');
  let lastReport = null;

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const file = fileInput.files[0];
    if(!file) return alert('یک فایل انتخاب کن');
    fname.textContent = file.name;
    fsize.textContent = (file.size/1024).toFixed(2)+ ' KB';

    const fd = new FormData(); fd.append('file', file);
    timeline.innerHTML = '<div class="loading">در حال آنالیز... کمی صبور باش</div>';

    try{
      const res = await fetch('/upload',{method:'POST',body:fd});
      const data = await res.json();
      lastReport = data;

      sha256.textContent = data.sha256;
      ftype.textContent = data.f_type;
      entropy.textContent = data.entropy.toFixed(3);
      suspcount.textContent = data.suspicious_count;
      hasPE.textContent = data.signatures.has_pe ? '✅' : '—';
      hasELF.textContent = data.signatures.has_elf ? '✅' : '—';
      keywordsCount.textContent = data.keywords.length;
      highEntropy.textContent = data.high_entropy_sections.length;
      stringsBox.textContent = data.sample_strings.join('\n').slice(0,2000);

      timeline.innerHTML = '';
      data.timeline.forEach(ev=>{
        const d = document.createElement('div'); d.className='event';
        const left = document.createElement('div');
        left.innerHTML = `<div style="font-weight:700">${ev.title}</div><div style="font-size:12px;color:var(--muted)">${ev.note}</div>`;
        const right = document.createElement('div');
        right.innerHTML = `<div class="${ev.sev=='high'?'sev-high':ev.sev=='med'?'sev-med':'sev-low'}">${ev.sev.toUpperCase()}</div><div style="font-size:11px;color:var(--muted)">${new Date(ev.t*1000).toLocaleString()}</div>`;
        d.appendChild(left); d.appendChild(right); timeline.appendChild(d);
      });

      startVisual(data);
    }catch(err){ console.error(err); alert('خطا در ارتباط با سرور'); }
  });

  resetBtn.addEventListener('click', ()=>location.reload());

  downloadJson.addEventListener('click', ()=>{
    if(!lastReport) return alert('ابتدا آنالیز کن');
    const blob = new Blob([JSON.stringify(lastReport,null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = (lastReport.filename||'report') + '.json'; a.click(); URL.revokeObjectURL(url);
  });

  openReport.addEventListener('click', ()=>{
    if(!lastReport) return alert('ابتدا آنالیز کن');
    const w = window.open(); w.document.body.innerHTML = '<pre>'+JSON.stringify(lastReport,null,2)+'</pre>';
  });

  function startVisual(data){
    const canvas = document.getElementById('canvas');
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    const ctx = canvas.getContext('2d');
    ctx.scale(devicePixelRatio,devicePixelRatio);

    const nodes = [
      {x:80,y:200,label:'Client'},
      {x:280,y:90,label:'Gateway'},
      {x:480,y:200,label:'Server'}
    ];

    const packets = [];
    const risk = Math.min(1, (data.suspicious_count + data.keywords.length)/12);
    const totalPackets = 20 + Math.floor(40*risk);

    for(let i=0;i<totalPackets;i++){
      packets.push({
        t: Math.random(),
        from: Math.floor(Math.random()*2),
        to: Math.floor(Math.random()*2),
        spd: 0.002 + Math.random()*0.006,
        phase: Math.random(),
        riskOffset: Math.random()*0.33 + 0.33 // باعث می‌شود همیشه درصدی سبز و زرد و قرمز باشد
      });
    }

    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);

      const g = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
      g.addColorStop(0,'rgba(6,10,20,0.5)');
      g.addColorStop(1,'rgba(4,6,12,0.2)');
      ctx.fillStyle = g; ctx.fillRect(0,0,canvas.width,canvas.height);

      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.moveTo(nodes[0].x,nodes[0].y);
      ctx.lineTo(nodes[1].x,nodes[1].y);
      ctx.lineTo(nodes[2].x,nodes[2].y);
      ctx.stroke();

      nodes.forEach(n=>{
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,0.03)';
        ctx.roundRect(n.x-46,n.y-28,92,56,12);
        ctx.fill();
        ctx.fillStyle = '#6ae';
        ctx.font='700 13px Segoe UI';
        ctx.fillText(n.label,n.x-ctx.measureText(n.label).width/2,n.y+4);
      });

      packets.forEach(p=>{
        p.t += p.spd * (1 + risk*2);
        if(p.t>1){
          p.t=0;
          p.phase=Math.random();
          p.from = Math.floor(Math.random()*2);
          p.to = p.from?0:2;
        }

        const s = nodes[p.from];
        const e = nodes[p.to];
        const x = s.x + (e.x-s.x)*p.t + Math.sin((p.t+p.phase)*6)*6;
        const y = s.y + (e.y-s.y)*p.t + Math.cos((p.t+p.phase)*4)*4;

        // تعیین رنگ واقعی بر اساس شدت و offset
        const severity = Math.min(1, risk + p.riskOffset);
        let color;
        if(severity < 0.5) color = '#6fe3b7'; // سبز
        else if(severity < 0.8) color = '#ffd66b'; // زرد
        else color = '#ff4d4f'; // قرمز

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(x,y,6 + risk*6,0,Math.PI*2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();
  }

})();
