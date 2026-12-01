(function(){
  const id=document.body.dataset.campusPage;
  if(!id || typeof CampusNetwork === "undefined") return;
  const app=document.getElementById('campusPageRoot');
  if (!app) return;
  const renderers={connect:CampusNetwork.renderConnect,skills:CampusNetwork.renderSkills,notes:CampusNetwork.renderNotes,messages:CampusNetwork.renderMessages,alumni:CampusNetwork.renderAlumni,quests:CampusNetwork.renderQuests};
  if(renderers[id]){app.innerHTML=renderers[id]();CampusNetwork.bind();}
})();
