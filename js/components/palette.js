/** Ctrl+K command palette: jump to any view */
const Palette = {
  items: [
    ["dashboard", "Dashboard"],
    ["academics", "Academics & Attendance"],
    ["studyHub", "Study Hub"],
    ["placement", "Placement & Careers"],
    ["events", "Events & Clubs"],
    ["notices", "Notice Board"],
    ["lostFound", "Lost & Found"],
    ["smartCampus", "Campus Intelligence"],
    ["aiAssistant", "Nova Campus AI"],
  ],
  init() {
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.open();
      }
    });
    const s = document.querySelector(".search-bar-container input");
    if (s) {
      s.addEventListener("focus", () => {
        s.blur();
        this.open();
      });
      s.placeholder = "Jump to… (Ctrl+K)";
    }
  },
  open() {
    Modal.open(`<h3 style="margin-bottom:10px">Jump to</h3><input id="palIn" class="form-input" placeholder="Type a page name…" autocomplete="off" style="width:100%">
            <div id="palList" style="margin-top:10px"></div>`);
    const input = document.getElementById("palIn");
    this.list("");
    input.focus();
    input.addEventListener("input", () => this.list(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const f = this.match(input.value)[0];
        if (f) this.go(f[0]);
      }
    });
  },
  match(q) {
    return this.items.filter((i) =>
      i[1].toLowerCase().includes(q.toLowerCase()),
    );
  },
  list(q) {
    document.getElementById("palList").innerHTML =
      this.match(q)
        .map(
          (i) =>
            `<div class="nav-item" style="cursor:pointer" onclick="Palette.go('${i[0]}')"><span>${i[1]}</span></div>`,
        )
        .join("") || "<p>No match</p>";
  },
  go(v) {
    Modal.close();
    CampusApp.switchView(v);
  },
};
