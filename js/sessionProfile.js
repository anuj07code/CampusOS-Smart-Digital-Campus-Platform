// Show the local demo account name in the existing dashboard profile areas.
(function(){
  let user;try{user=JSON.parse(localStorage.getItem('campusos_user')||'null')}catch{}
  if(!user)return;
  const name=document.getElementById('sidebarUserName');if(name)name.textContent=user.name||'Campus Student';
  const roll=document.getElementById('sidebarUserRoll');if(roll)roll.textContent=(user.course||'Student')+' • CampusOS';
  const logout=document.createElement('a');logout.href='#';logout.className='btn btn-outline';logout.textContent='Logout';logout.style.margin='8px 12px';logout.onclick=e=>{e.preventDefault();localStorage.removeItem('campusos_session');location.href='login.html';};
  const sidebar=document.getElementById('sidebar');if(sidebar)sidebar.appendChild(logout);
})();
