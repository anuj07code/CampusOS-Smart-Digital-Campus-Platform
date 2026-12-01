/** CampusOS - UI enhancements: count-up numbers, ripple, quick tasks, confetti, notifications, back-to-top */
const Enhance = {
  init() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".btn");
      if (!b) return;
      const r = b.getBoundingClientRect(),
        d = Math.max(r.width, r.height),
        s = document.createElement("span");
      s.className = "ripple";
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      b.appendChild(s);
      setTimeout(() => s.remove(), 600);
    });
    const top = document.createElement("button");
    top.id = "toTop";
    top.setAttribute("aria-label", "Back to top");
    top.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    top.onclick = () =>
      document
        .querySelector(".content-area")
        .scrollTo({ top: 0, behavior: "smooth" }) ||
      window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.appendChild(top);
    const toggle = () =>
      top.classList.toggle(
        "show",
        window.scrollY > 300 ||
          document.querySelector(".content-area")?.scrollTop > 300,
      );
    window.addEventListener("scroll", toggle, true);
    this.notifications();
  },
  // call after every view render
  apply() {
    document.querySelectorAll(".stat-details h2").forEach((h) => {
      const m = h.textContent.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const end = parseFloat(m[1]),
        dec = m[1].includes(".") ? m[1].split(".")[1].length : 0,
        t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 700);
        h.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) + m[2];
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    if (CampusState.currentView === "dashboard") this.tasks();
  },
  // ---------- quick tasks (saved in localStorage) ----------
  list() {
    try {
      return (
        JSON.parse(localStorage.getItem("campus_todos")) || [
          { t: "Finish DBMS Lab Assignment 4", d: false },
          { t: "Update resume for Google drive", d: false },
        ]
      );
    } catch {
      return [];
    }
  },
  tasks() {
    const area = document.getElementById("contentArea");
    if (!area || document.getElementById("todoCard")) return;
    const c = document.createElement("div");
    c.className = "card";
    c.id = "todoCard";
    c.style.marginTop = "20px";
    area.appendChild(c);
    this.drawTasks();
  },
  drawTasks() {
    const c = document.getElementById("todoCard");
    if (!c) return;
    const l = this.list(),
      done = l.filter((x) => x.d).length;
    c.innerHTML = `<div class="flex-between"><h3>My quick tasks</h3><span class="badge badge-info">${done}/${l.length} done</span></div>
            ${
              l
                .map(
                  (
                    x,
                    i,
                  ) => `<label class="todo-row ${x.d ? "done" : ""}"><input type="checkbox" ${x.d ? "checked" : ""} onchange="Enhance.flip(${i})"><span>${x.t.replace(/</g, "&lt;")}</span>
            <button type="button" aria-label="Delete task" onclick="event.preventDefault();Enhance.del(${i})"><i class="fa-solid fa-trash"></i></button></label>`,
                )
                .join("") || "<p>No tasks. Add one below.</p>"
            }
            <form class="todo-add" onsubmit="Enhance.add(event)"><input class="form-input" id="todoIn" placeholder="Add a task and press Enter" maxlength="80"><button class="btn btn-primary btn-sm">Add</button></form>`;
  },
  save(l) {
    localStorage.setItem("campus_todos", JSON.stringify(l));
    this.drawTasks();
  },
  add(e) {
    e.preventDefault();
    const v = document.getElementById("todoIn").value.trim();
    if (!v) return;
    const l = this.list();
    l.push({ t: v, d: false });
    this.save(l);
  },
  flip(i) {
    const l = this.list();
    l[i].d = !l[i].d;
    this.save(l);
    if (l[i].d) {
      Toast.show("Task done. Nice!", "success");
      if (l.every((x) => x.d)) this.confetti();
    }
  },
  del(i) {
    const l = this.list();
    l.splice(i, 1);
    this.save(l);
  },
  confetti() {
    const cols = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement("i");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = cols[i % 5];
      p.style.animationDelay = Math.random() * 0.4 + "s";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2200);
    }
  },
  // ---------- notifications: click to mark read ----------
  notifications() {
    const list = document.getElementById("notifList"),
      dot = document.querySelector(".notif-indicator");
    if (!list) return;
    const sync = () => {
      if (dot) dot.style.display = list.querySelector(".unread") ? "" : "none";
    };
    list.addEventListener("click", (e) => {
      const it = e.target.closest(".notif-item");
      if (it) {
        it.classList.remove("unread");
        sync();
      }
    });
    const foot = document.querySelector(".notif-footer");
    if (foot)
      foot.addEventListener("click", (e) => {
        e.stopPropagation();
        list
          .querySelectorAll(".unread")
          .forEach((x) => x.classList.remove("unread"));
        sync();
        Toast.show("All notifications marked as read", "info");
      });
  },
};
