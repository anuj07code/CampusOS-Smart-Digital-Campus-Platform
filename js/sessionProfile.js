// Show the local demo account name in the existing dashboard profile areas.
(function () {
  let user;
  try {
    user = JSON.parse(localStorage.getItem("campusos_user") || "null");
  } catch {}
  if (!user) return;
  // Keep the central app state in sync with the signed-in demo profile.
  if (typeof CampusState !== "undefined" && CampusState.data && CampusState.data.user) {
    CampusState.data.user = {
      ...CampusState.data.user,
      name: user.name || CampusState.data.user.name,
      email: user.email || CampusState.data.user.email,
      role: user.role || CampusState.data.user.role,
      course: user.course || CampusState.data.user.course,
      skills: Array.isArray(user.skills) ? user.skills : (CampusState.data.user.skills || [])
    };
  }
  const name = document.getElementById("sidebarUserName");
  if (name) name.textContent = user.name || "Campus Student";
  const roll = document.getElementById("sidebarUserRoll");
  if (roll) roll.textContent = (user.course || "Student") + " • CampusOS";
  const profileLink = document.getElementById("profileDropdownBtn");
  if (profileLink) {
    profileLink.href = "#";
    profileLink.title = "Signed in as " + (user.name || "Campus Student");
    profileLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Log out of this CampusOS demo account?")) {
        localStorage.removeItem("campusos_session");
        localStorage.removeItem("campusos_user");
        location.href = "login.html";
      }
    });
  }
  const logout = document.createElement("a");
  logout.href = "#";
  logout.className = "btn btn-outline";
  logout.textContent = "Logout";
  logout.style.margin = "8px 12px";
  logout.onclick = (e) => {
    e.preventDefault();
    localStorage.removeItem("campusos_session");
    location.href = "login.html";
  };
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.appendChild(logout);
})();
