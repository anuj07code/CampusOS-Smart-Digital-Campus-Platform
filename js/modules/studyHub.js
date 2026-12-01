/** CampusOS - Study Hub: attendance what-if, workload radar, focus timer + XP, skill gap, QR passport */
const StudyHub = {
    tab: "planner", left: 1500, running: false, timer: null, role: "Backend developer",
    deadlines: [
        ["DBMS assignment 4", "2026-12-02", 3], ["OS lab record", "2026-12-03", 2], ["CN mid-term", "2026-12-04", 5],
        ["ML mini project demo", "2026-12-05", 4], ["DAA quiz", "2026-12-06", 2], ["CodeStorm hackathon", "2026-12-07", 3],
        ["ML assignment 2", "2026-12-12", 2], ["DBMS viva", "2026-12-19", 3]
    ],
    roles: {
        "Backend developer": { SQL: 80, "Node.js": 70, "System design": 60, DSA: 70, "REST APIs": 70 },
        "ML engineer": { Python: 80, "ML basics": 80, Math: 70, DSA: 60, SQL: 50 },
        "SDE (product company)": { DSA: 90, "System design": 60, OOP: 80, SQL: 60, "CS core": 60 }
    },
    mine: { SQL: 65, "Node.js": 40, "System design": 20, DSA: 55, "REST APIs": 50, Python: 75, "ML basics": 70, Math: 55, OOP: 60, "CS core": 45 },
    get xp() { return +localStorage.getItem("campus_xp") || 0; },

    render() {
        const tabs = [["planner", "Planner"], ["focus", "Focus + XP"], ["skills", "Skill gap"], ["passport", "Skill passport"]];
        return `<div style="margin-bottom:20px"><h1 style="font-size:1.85rem;font-weight:800">Study Hub</h1>
            <p>Plan attendance, spot overloaded weeks, focus, and prove your skills.</p></div>
            <div class="tab-group" style="margin-bottom:20px">${tabs.map(([k, l]) =>
                `<button class="tab-btn ${this.tab === k ? "active" : ""}" onclick="StudyHub.setTab('${k}')">${l}</button>`).join("")}</div>
            ${this[this.tab]()}`;
    },
    paint() {
        document.getElementById("contentArea").innerHTML = this.render();
        this.after();
    },
    after() {
        if (this.tab === "passport") this.drawQR();
        if (this.tab === "planner") CampusState.data.subjects.forEach((_, i) => this.whatIf(i, 0));
    },
    setTab(t) { this.tab = t; this.paint(); },

    // ---------- Planner ----------
    planner() {
        const subs = CampusState.data.subjects;
        const week = d => { const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); return x.toISOString().slice(0, 10); };
        const w = {}; this.deadlines.forEach(([t, d, n]) => (w[week(d)] = w[week(d)] || []).push([t, d, n]));
        return `<div class="card" style="margin-bottom:20px"><h3>Attendance what-if (20 classes left)</h3>
            ${subs.map((s, i) => `<div style="margin:14px 0"><div class="flex-between"><strong>${s.name}</strong>
                <span id="wi-out-${i}"></span></div>
                <input type="range" min="0" max="20" value="0" style="width:100%" oninput="StudyHub.whatIf(${i},this.value)">
                <small id="wi-txt-${i}" style="color:var(--text-muted)"></small></div>`).join("")}</div>
            <div class="card"><h3>Workload radar</h3><p style="margin-bottom:10px">A week with load 14+ is overloaded.</p>
            ${Object.keys(w).sort().map(k => { const load = w[k].reduce((a, x) => a + x[2], 0);
                const c = load >= 14 ? "var(--danger)" : load >= 8 ? "var(--info)" : "var(--success)";
                return `<div style="margin:12px 0"><div class="flex-between"><strong>Week of ${k}</strong><span class="badge ${load >= 14 ? "badge-danger" : "badge-info"}">load ${load}</span></div>
                <div style="height:8px;border-radius:9px;background:var(--border-color);margin:6px 0"><div style="height:8px;border-radius:9px;background:${c};width:${Math.min(100, load / 16 * 100)}%"></div></div>
                <small style="color:var(--text-muted)">${w[k].map(x => x[0]).join(" · ")}</small>
                ${load >= 14 ? `<div style="color:var(--danger);font-size:.85rem">Overloaded: start the heaviest task first.</div>` : ""}</div>`; }).join("")}</div>`;
    },
    whatIf(i, skip) {
        const s = CampusState.data.subjects[i], rem = 20, a = s.attended + (rem - skip), t = s.total + rem, p = a / t * 100;
        const out = document.getElementById("wi-out-" + i), txt = document.getElementById("wi-txt-" + i);
        if (!out) return;
        out.innerHTML = `<span class="badge ${p >= 80 ? "badge-success" : p >= 75 ? "badge-warning" : "badge-danger"}">${p.toFixed(1)}%</span>`;
        txt.textContent = `Skip ${skip} of ${rem} → semester end ${p.toFixed(1)}% (${p >= 75 ? "above" : "below"} the 75% limit)`;
    },

    // ---------- Focus ----------
    focus() {
        const xp = this.xp, lvl = Math.floor(xp / 100) + 1;
        return `<div class="card" style="text-align:center"><h3>Focus timer</h3>
            <div id="fx-time" style="font-size:4rem;font-weight:800;font-family:var(--font-mono);margin:14px 0">${this.fmt()}</div>
            <div class="flex-center gap-3" style="justify-content:center">
            <button class="btn btn-primary" onclick="StudyHub.toggle()" id="fx-btn">${this.running ? "Pause" : "Start"}</button>
            <button class="btn btn-secondary" onclick="StudyHub.reset()">Reset</button></div>
            <p style="margin-top:14px">Finish 25 minutes to earn 25 XP.</p>
            <div style="margin-top:12px"><strong>Level ${lvl}</strong> · <span id="fx-xp">${xp}</span> XP
            <div style="height:8px;border-radius:9px;background:var(--border-color);margin-top:6px"><div id="fx-bar" style="height:8px;border-radius:9px;background:var(--primary);width:${xp % 100}%"></div></div></div></div>`;
    },
    fmt() { return String(Math.floor(this.left / 60)).padStart(2, "0") + ":" + String(this.left % 60).padStart(2, "0"); },
    toggle() {
        if (this.running) { clearInterval(this.timer); this.running = false; }
        else { this.running = true; this.timer = setInterval(() => this.tick(), 1000); }
        const b = document.getElementById("fx-btn"); if (b) b.textContent = this.running ? "Pause" : "Start";
    },
    tick() {
        this.left--;
        const el = document.getElementById("fx-time"); if (el) el.textContent = this.fmt();
        if (this.left <= 0) {
            clearInterval(this.timer); this.running = false; this.left = 1500;
            localStorage.setItem("campus_xp", this.xp + 25); Toast.show("Session done! +25 XP", "success");
            if (document.getElementById("fx-time")) this.paint();
        }
    },
    reset() { clearInterval(this.timer); this.running = false; this.left = 1500; this.paint(); },

    // ---------- Skill gap ----------
    skills() {
        const req = this.roles[this.role], rows = Object.entries(req).map(([k, n]) => ({ k, n, h: this.mine[k] || 0 })).sort((a, b) => (b.n - b.h) - (a.n - a.h));
        const cov = Math.round(rows.reduce((s, r) => s + Math.min(r.h, r.n), 0) / rows.reduce((s, r) => s + r.n, 0) * 100);
        return `<div class="card"><div class="flex-between" style="flex-wrap:wrap;gap:10px"><h3>Placement gap analyzer</h3>
            <select class="form-select" onchange="StudyHub.role=this.value;StudyHub.paint()">${Object.keys(this.roles).map(r => `<option ${r === this.role ? "selected" : ""}>${r}</option>`).join("")}</select></div>
            <p style="font-size:2rem;font-weight:800;margin:10px 0">${cov}% ready</p>
            ${rows.map(r => `<div style="margin:12px 0"><div class="flex-between"><strong>${r.k}</strong><small>${r.h} / ${r.n}</small></div>
            <div style="height:8px;border-radius:9px;background:var(--border-color);margin-top:4px"><div style="height:8px;border-radius:9px;background:${r.h >= r.n ? "var(--success)" : "var(--warning)"};width:${Math.min(100, r.h / r.n * 100)}%"></div></div>
            ${r.h < r.n ? `<small style="color:var(--text-muted)">Gap ${r.n - r.h}: practise this before the drive.</small>` : ""}</div>`).join("")}</div>`;
    },

    // ---------- Passport ----------
    creds: ["Smart India Hackathon – Finalist (2025)", "Machine Learning Specialization (2026)", "CodeStorm Winner (2026)"],
    passport() {
        return `<div class="card" style="text-align:center"><h3>Skill passport</h3>
            <p>${CampusState.data.user.name} · ${this.creds.length} credentials · ${this.xp} XP</p>
            <ul style="list-style:none;margin:12px 0">${this.creds.map(c => `<li style="padding:4px 0">${c}</li>`).join("")}</ul>
            <div id="pp-qr" style="display:inline-block;background:#fff;padding:10px;border-radius:12px"></div>
            <p style="margin-top:10px;font-family:var(--font-mono);font-size:.8rem" id="pp-hash"></p>
            <small style="color:var(--text-muted)">Demo checksum only. Real verification needs a server-side signature.</small></div>`;
    },
    async drawQR() {
        const u = CampusState.data.user, data = JSON.stringify({ n: u.name, c: this.creds, xp: this.xp });
        let hex = "n/a";
        try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data)); hex = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 16); } catch (e) {}
        const box = document.getElementById("pp-qr"); if (!box) return;
        box.innerHTML = ""; if (window.QRCode) new QRCode(box, { text: data + "|" + hex, width: 150, height: 150 });
        document.getElementById("pp-hash").textContent = "checksum " + hex;
    }
};
