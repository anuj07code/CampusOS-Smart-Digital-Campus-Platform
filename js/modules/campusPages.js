(function(){
  const id=document.body.dataset.campusPage;
  if(!id||!window.CampusNetwork)return;
  const app=document.getElementById('campusPageRoot');
  const renderers={connect:CampusNetwork.renderConnect,skills:CampusNetwork.renderSkills,notes:CampusNetwork.renderNotes,messages:CampusNetwork.renderMessages,alumni:CampusNetwork.renderAlumni,quests:CampusNetwork.renderQuests};
  if(renderers[id]){app.innerHTML=renderers[id]();CampusNetwork.bind();}
})();
