/* skill_patch.js */
(function(){
  // Ensure game exists
  function safe(fn){ try{ fn(); }catch(e){ console.error('SkillPatch error',e); } }
  
  safe(()=>{
    const gp = window.chaiShopTycoon;
    if(!gp) return console.warn('SkillPatch: core not loaded');
    
    // Extend employees
    Object.values(gp.gameState.employees).forEach(emp=>{
      emp.xp = emp.xp||0;
      emp.skillPoints = emp.skillPoints||0;
      emp.skills = emp.skills||{speed1:false,speed2:false,quality1:false,quality2:false,multitask:false};
    });
    
    // XP helper
    gp.earnEmployeeXP = function(empId,amount){
      const e=gp.gameState.employees[empId];
      e.xp+=amount;
      const pts=Math.floor(e.xp/50);
      if(pts>e.skillPoints){ e.skillPoints=pts; gp.showMessage(e.name+' earned skill-point!','success'); }
      refreshEmployeeUI();
    };
    
    // Monkey-patch completeBrewing
    const origComplete=gp.completeBrewing.bind(gp);
    gp.completeBrewing = function(cook,customer){
      gp.earnEmployeeXP(cook.id,5);
      return origComplete(cook,customer);
    };
    
    // Inject modal HTML
    const html=`<div id="skill-modal" class="overlay" style="display:none"><div class="skill-box"><h3 id="skill-header">Skills</h3><p class="skill-points">Points: <span id="skill-points">0</span></p><div class="skill-grid"><button class="skill-node" data-skill="speed1" data-cost="1">🚀 Speed I</button><button class="skill-node" data-skill="speed2" data-cost="2">⚡ Speed II</button><button class="skill-node" data-skill="quality1" data-cost="1">⭐ Quality I</button><button class="skill-node" data-skill="quality2" data-cost="2">🌟 Quality II</button><button class="skill-node" data-skill="multitask" data-cost="3">👐 Multitask</button></div><button id="close-skill" class="btn btn-primary">Close</button></div></div>`;
    document.body.insertAdjacentHTML('beforeend',html);
    
    // Modal handlers
    function refreshSkill(emp){
      document.getElementById('skill-header').textContent=emp.name+' Skill Tree';
      document.getElementById('skill-points').textContent=emp.skillPoints;
      document.querySelectorAll('.skill-node').forEach(btn=>{
        const key=btn.dataset.skill, cost=+btn.dataset.cost;
        if(emp.skills[key]){ btn.className='skill-node unlocked'; btn.textContent='✅ '+btn.textContent.split(' ').slice(1).join(' '); btn.onclick=null; }
        else if(emp.skillPoints>=cost){ btn.className='skill-node'; btn.onclick=()=>{emp.skillPoints-=cost; emp.skills[key]=true; applyBuffs(emp); refreshSkill(emp);} }
        else { btn.className='skill-node locked'; btn.onclick=null; }
      });
    }
    
    function applyBuffs(emp){
      emp.efficiency=1+(emp.skills.speed1?0.1:0)+(emp.skills.speed2?0.2:0);
      emp.qualityBonus=(emp.skills.quality1?0.05:0)+(emp.skills.quality2?0.1:0);
      emp.canMultitask=!!emp.skills.multitask;
    }
    
    document.getElementById('close-skill').onclick=()=>document.getElementById('skill-modal').style.display='none';
    
    // Employee card click
    function onCardClick(e){
      const card=e.target.closest('.employee-card'); if(!card) return;
      const empId=card.dataset.emp;
      const emp=gp.gameState.employees[empId]; if(!emp) return;
      document.getElementById('skill-modal').style.display='flex';
      refreshSkill(emp);
    }
    document.addEventListener('click',onCardClick);
    
    // Inject CSS link
    const link=document.createElement('link'); link.rel='stylesheet'; link.href='skill_patch.css'; document.head.appendChild(link);
    
    // Update UI to add data-emp and XP bars
    function refreshEmployeeUI(){
      const list=document.getElementById('employee-list'); if(!list) return;
      list.querySelectorAll('.employee-card').forEach(node=>{
        const id=node.dataset.emp;
        const emp=gp.gameState.employees[id]; if(!emp) return;
        if(!node.querySelector('.xp-mini')){
          const bar=document.createElement('div'); bar.className='xp-mini'; bar.innerHTML='<div></div>'; node.appendChild(bar);
        }
        const fill=node.querySelector('.xp-mini div'); fill.style.width=(emp.xp%50)*2+'%';
      });
    }
    // patch existing updateEmployeeUI
    const origUpdateEmp=gp.updateEmployeeUI.bind(gp);
    gp.updateEmployeeUI=function(){ origUpdateEmp(); refreshEmployeeUI(); };
    
    console.log('✅ SkillPatch loaded');
  });
})();