(function () {
  const esc = (s) =>
    String(s || "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const form = document.querySelector("[data-auth-form]");
  if (!form) return;
  const alertBox = document.getElementById("authAlert");
  const show = (msg) => {
    if (!alertBox) {
      window.alert(msg);
      return;
    }
    alertBox.textContent = msg;
    alertBox.classList.add("show");
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const email = String(f.get("email") || "")
      .trim()
      .toLowerCase();
    const password = String(f.get("password") || "");
    const mode = form.dataset.authForm;
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem("campusos_accounts") || "[]");
    } catch {}
    if (mode === "signup") {
      const name = String(f.get("name") || "").trim();
      const role = String(f.get("role") || "student");
      const course = String(f.get("course") || "CSE");
      if (password.length < 6)
        return show("Password should be at least 6 characters.");
      if (users.some((u) => u.email === email))
        return show("This email already has an account. Please sign in.");
      const user = {
        id: Date.now(),
        name,
        email,
        password,
        role,
        course,
        skills: [],
      };
      users.push(user);
      localStorage.setItem("campusos_accounts", JSON.stringify(users));
      localStorage.setItem(
        "campusos_user",
        JSON.stringify({ name, email, role, course, skills: [] }),
      );
      localStorage.setItem("campusos_session", "demo");
      location.href = "index.html";
    } else {
      const user = users.find(
        (u) => u.email === email && u.password === password,
      );
      if (!user)
        return show(
          "Email or password does not match. For demo, create an account first.",
        );
      localStorage.setItem(
        "campusos_user",
        JSON.stringify({
          name: user.name,
          email: user.email,
          role: user.role,
          course: user.course,
          skills: user.skills || [],
        }),
      );
      localStorage.setItem("campusos_session", "demo");
      location.href = "index.html";
    }
  });
})();
