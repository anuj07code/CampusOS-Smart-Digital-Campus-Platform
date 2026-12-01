/**
 * CampusOS - Campus Intelligence (frontend demo module)
 * Uses sample data only; live campus integrations need a backend/API.
 */
const SmartCampusModule = {
    render() {
        return `
        <section class="smart-page">
            <div class="smart-hero">
                <div>
                    <span class="smart-kicker"><i class="fa-solid fa-satellite-dish"></i> CAMPUS INTELLIGENCE</span>
                    <h1>Campus Pulse</h1>
                    <p>Your campus, skills and student life — connected in one place.</p>
                </div>
                <button class="btn btn-secondary" id="pulseRefresh"><i class="fa-solid fa-rotate"></i> Refresh demo data</button>
            </div>

            <div class="smart-section-head">
                <div><h2>Live Campus Pulse</h2><p>Sample occupancy and transport status</p></div>
                <span class="smart-demo-tag">DEMO DATA</span>
            </div>
            <div class="smart-pulse-grid" id="pulseGrid">
                ${this.pulseCards()}
            </div>

            <div class="smart-two-col">
                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Skill Graph & Placement Gap</h2><p>Choose a career target to see your next skills</p></div>
                    </div>
                    <label class="smart-label" for="careerTarget">Career target</label>
                    <select class="form-select smart-select" id="careerTarget">
                        <option value="sde">Amazon / SDE</option>
                        <option value="frontend">Frontend Developer</option>
                        <option value="data">Data Analyst</option>
                    </select>
                    <div class="smart-match-line"><strong id="skillMatch">60%</strong><span>skills matched (sample)</span></div>
                    <div class="smart-progress"><span id="skillProgress" style="width:60%"></span></div>
                    <div id="skillGapList" class="smart-chip-list"></div>
                    <p class="smart-hint">Suggested next step: learn the missing skills, then add projects that demonstrate them.</p>
                </article>

                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Deadline Collision</h2><p>Weekly workload overview</p></div>
                        <span class="smart-status warning">High load</span>
                    </div>
                    <div class="smart-load-meter"><div style="width:82%"></div></div>
                    <div class="smart-load-caption"><strong>4 assignments + 1 test + 1 hackathon</strong><span>Example week</span></div>
                    <div class="smart-alert"><i class="fa-solid fa-triangle-exclamation"></i><span>Possible overload this week. Consider planning study blocks or requesting deadline coordination.</span></div>
                    <p class="smart-hint">Faculty view can later show an anonymous class-level workload heatmap.</p>
                </article>
            </div>

            <div class="smart-two-col">
                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Attendance What-if</h2><p>Estimate attendance before skipping or attending</p></div>
                    </div>
                    <div class="smart-input-row">
                        <label>Attended <input type="number" id="attendedInput" min="0" value="42"></label>
                        <label>Total classes <input type="number" id="totalInput" min="1" value="50"></label>
                    </div>
                    <div class="smart-input-row">
                        <label>Skip next <input type="number" id="skipInput" min="0" value="1"></label>
                        <label>Attend extra <input type="number" id="extraInput" min="0" value="0"></label>
                    </div>
                    <div class="smart-simulator-result" id="attendanceResult" aria-live="polite">After your plan: 80%</div>
                    <p class="smart-hint">Uses the values entered here; verify your official attendance portal before making decisions.</p>
                </article>

                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Exam Panic Mode</h2><p>Quick revision helper (offline demo)</p></div>
                    </div>
                    <label class="smart-label" for="examNotes">Paste topic names or short notes</label>
                    <textarea class="smart-textarea" id="examNotes" rows="4" placeholder="Example: SQL joins, normalization, indexing, transactions..."></textarea>
                    <button class="btn btn-primary smart-action" id="examGenerate"><i class="fa-solid fa-wand-magic-sparkles"></i> Make revision checklist</button>
                    <div class="smart-result" id="examResult">Your revision checklist will appear here.</div>
                </article>
            </div>

            <div class="smart-two-col">
                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Skill Passport</h2><p>One profile for projects, certificates and achievements</p></div>
                    </div>
                    <div class="smart-pass-preview">
                        <div class="smart-pass-avatar" id="smartPassportInitials">CS</div>
                        <div><strong id="smartPassportName">Campus Student</strong><span id="smartPassportCourse">Student • CampusOS</span><small>Projects · DSA · Hackathons · Certificates</small></div>
                    </div>
                    <button class="btn btn-secondary smart-action" id="passportGenerate"><i class="fa-solid fa-qrcode"></i> Preview shareable passport</button>
                    <div class="smart-result" id="passportResult">Demo preview only. Digital signatures and verification require a secure backend.</div>
                </article>

                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Study & Hackathon Match</h2><p>Find a teammate by your focus area</p></div>
                    </div>
                    <label class="smart-label" for="teamSkill">I need a teammate skilled in</label>
                    <select class="form-select smart-select" id="teamSkill">
                        <option>Frontend</option><option>Backend</option><option>AI / ML</option><option>UI / UX</option><option>Cloud / DevOps</option>
                    </select>
                    <div class="smart-result" id="teamResult">Suggested match: Riya — UI/UX + frontend, available evenings (sample).</div>
                    <button class="btn btn-secondary smart-action" id="teamMatch"><i class="fa-solid fa-people-group"></i> Find demo match</button>
                </article>
            </div>

            <div class="smart-two-col">
                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>Campus Lend / Borrow</h2><p>Share useful items within campus</p></div>
                    </div>
                    <div class="smart-borrow-list" id="borrowList">
                        ${this.borrowItems()}
                    </div>
                    <p class="smart-hint">Listings are examples. Add login, request approval and moderation before real use.</p>
                </article>
                <article class="smart-card">
                    <div class="smart-section-head compact">
                        <div><h2>More Campus Tools</h2><p>Planned feature shortcuts</p></div>
                    </div>
                    <div class="smart-tool-list">
                        <div><i class="fa-brands fa-whatsapp"></i><span><strong>Hinglish Campus Assistant</strong><small>WhatsApp / Telegram bridge</small></span><b>Planned</b></div>
                        <div><i class="fa-solid fa-people-arrows-left-right"></i><span><strong>Peer Time-Bank</strong><small>Teach a skill, earn learning credits</small></span><b>Planned</b></div>
                        <div><i class="fa-solid fa-user-graduate"></i><span><strong>Alumni Referral Graph</strong><small>Ask seniors and explore referrals</small></span><b>Planned</b></div>
                        <div><i class="fa-solid fa-wifi"></i><span><strong>Offline-first PWA</strong><small>Access saved notes and timetable offline</small></span><b>Planned</b></div>
                    </div>
                </article>
            </div>
            <p class="smart-disclaimer"><i class="fa-solid fa-circle-info"></i> Campus Intelligence is a frontend prototype. Crowd counts, skill matches and recommendations are sample/demo data, not live campus records.</p>
        </section>`;
    },

    pulseCards() {
        const samples = [
            [["Library", "68%", "Moderate", "fa-book-open", "green"], ["Canteen queue", "12 min", "Medium", "fa-utensils", "yellow"], ["Empty classrooms", "3 rooms", "Available", "fa-chalkboard", "blue"], ["Campus bus", "Gate 2", "Moving", "fa-bus", "purple"]],
            [["Library", "54%", "Quiet", "fa-book-open", "green"], ["Canteen queue", "7 min", "Low", "fa-utensils", "yellow"], ["Empty classrooms", "5 rooms", "Available", "fa-chalkboard", "blue"], ["Campus bus", "Library stop", "Arriving", "fa-bus", "purple"]],
            [["Library", "81%", "Busy", "fa-book-open", "green"], ["Canteen queue", "18 min", "High", "fa-utensils", "yellow"], ["Empty classrooms", "2 rooms", "Limited", "fa-chalkboard", "blue"], ["Campus bus", "Gate 1", "Moving", "fa-bus", "purple"]]
        ];
        const places = samples[Number(localStorage.getItem("campus_pulse_sample") || 0) % samples.length];
        return places.map(p => `<div class="smart-pulse-card">
            <div class="smart-pulse-icon ${p[4]}"><i class="fa-solid ${p[3]}"></i></div>
            <div><span>${p[0]}</span><strong>${p[1]}</strong><small>${p[2]}</small></div>
        </div>`).join("");
    },

    borrowItems() {
        const items = [["Scientific calculator", "Available · Engineering block", "fa-calculator"],
                       ["Lab coat", "Available · Chemistry lab", "fa-shirt"],
                       ["DBMS textbook", "Available · Library area", "fa-book"]];
        let requests = [];
        let profile = {};
        try { requests = JSON.parse(localStorage.getItem("campus_borrow_requests") || "[]"); } catch {}
        try { profile = JSON.parse(localStorage.getItem("campusos_user") || "{}"); } catch {}
        const by = profile.name || "Campus Student";
        return items.map((it, i) => {
            const requested = requests.some(r => r.itemIndex === i && r.by === by && r.status === "pending");
            return `<div class="smart-borrow-item"><div class="smart-borrow-icon"><i class="fa-solid ${it[2]}"></i></div><div><strong>${it[0]}</strong><small>${it[1]}</small></div><button class="btn btn-sm btn-secondary" data-borrow="${i}" ${requested ? "disabled" : ""}>${requested ? "Requested" : "Request"}</button></div>`;
        }).join("");
    },

    init() {
        let profile = {};
        try { profile = JSON.parse(localStorage.getItem("campusos_user") || "{}"); } catch {}
        const displayName = profile.name || (CampusState.data.user && CampusState.data.user.name) || "Campus Student";
        const displayCourse = profile.course || (CampusState.data.user && CampusState.data.user.course) || "Student";
        const nameEl = document.getElementById("smartPassportName");
        const courseEl = document.getElementById("smartPassportCourse");
        const initialsEl = document.getElementById("smartPassportInitials");
        if (nameEl) nameEl.textContent = displayName;
        if (courseEl) courseEl.textContent = `${profile.role || "Student"} • ${displayCourse}`;
        if (initialsEl) initialsEl.textContent = displayName.split(/\\s+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join("") || "CS";

        const target = document.getElementById("careerTarget");
        const renderSkills = () => {
            const plans = {
                sde: { pct: 60, gaps: ["System Design", "Advanced SQL", "Low-level design", "Interview practice"] },
                frontend: { pct: 72, gaps: ["Accessibility", "Testing", "Performance", "TypeScript"] },
                data: { pct: 48, gaps: ["Statistics", "Power BI", "SQL projects", "Data storytelling"] }
            };
            const plan = plans[target.value];
            document.getElementById("skillMatch").textContent = plan.pct + "%";
            document.getElementById("skillProgress").style.width = plan.pct + "%";
            document.getElementById("skillGapList").innerHTML = plan.gaps.map(g => `<span class="smart-chip">${g}</span>`).join("");
        };
        target.addEventListener("change", renderSkills);
        renderSkills();

        const updateAttendance = () => {
            const attended = Math.max(0, Number(document.getElementById("attendedInput").value) || 0);
            const total = Math.max(0, Number(document.getElementById("totalInput").value) || 0);
            const skip = Math.max(0, Number(document.getElementById("skipInput").value) || 0);
            const extra = Math.max(0, Number(document.getElementById("extraInput").value) || 0);
            const safeTotal = Math.max(total, attended);
            const safeAttended = Math.min(attended, safeTotal);
            const newTotal = safeTotal + skip + extra;
            const newAttended = safeAttended + extra;
            const pct = newTotal ? Math.min(100, newAttended / newTotal * 100) : 0;
            const el = document.getElementById("attendanceResult");
            el.textContent = `After your plan: ${pct.toFixed(1)}%`;
            el.className = "smart-simulator-result " + (pct >= 75 ? "safe" : "risk");
        };
        ["attendedInput","totalInput","skipInput","extraInput"].forEach(id =>
            document.getElementById(id).addEventListener("input", updateAttendance));
        updateAttendance();

        document.getElementById("pulseRefresh").addEventListener("click", () => {
            const next = (Number(localStorage.getItem("campus_pulse_sample") || 0) + 1) % 3;
            localStorage.setItem("campus_pulse_sample", String(next));
            document.getElementById("pulseGrid").innerHTML = this.pulseCards();
            Toast.show("Demo campus pulse refreshed with a new sample snapshot.", "info");
        });

        document.getElementById("examGenerate").addEventListener("click", () => {
            const raw = document.getElementById("examNotes").value.trim();
            const result = document.getElementById("examResult");
            if (!raw) { result.textContent = "Please paste a few topics or notes first."; return; }
            const topics = raw.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean).slice(0, 8);
            result.innerHTML = `<strong>Quick revision checklist</strong><ol>${topics.map(t => `<li>${this.escape(t)} — revise concept, formula/definition and one example.</li>`).join("")}</ol>`;
        });

        document.getElementById("passportGenerate").addEventListener("click", () => {
            const safeName = this.escape(displayName);
            const safeCourse = this.escape(displayCourse);
            document.getElementById("passportResult").innerHTML = `<strong>Campus Skill Passport · Demo</strong><br>Name: ${safeName}<br>Course: ${safeCourse}<br>Profile ID: CAMPUS-DEMO-${String((profile.email || "2048").length * 137).padStart(4,"0")}<br>Includes: 2 projects · 3 certificates · DSA progress<br><small>QR verification/signing is not connected in this prototype.</small>`;
            Toast.show("Demo passport preview created.", "success");
        });

        document.getElementById("teamMatch").addEventListener("click", () => {
            const skill = document.getElementById("teamSkill").value;
            const people = {
                "Frontend": "Riya — UI/UX + frontend, available evenings (sample).",
                "Backend": "Arjun — Java + REST APIs, available weekends (sample).",
                "AI / ML": "Mehak — Python + machine learning, available evenings (sample).",
                "UI / UX": "Riya — Figma + user research, available evenings (sample).",
                "Cloud / DevOps": "Kabir — Docker + cloud basics, available weekends (sample)."
            };
            document.getElementById("teamResult").textContent = "Suggested match: " + people[skill];
        });

        document.querySelectorAll("[data-borrow]").forEach(btn => btn.addEventListener("click", () => {
            const itemIndex = Number(btn.dataset.borrow);
            let requests = [];
            let profile = {};
            try { requests = JSON.parse(localStorage.getItem("campus_borrow_requests") || "[]"); } catch {}
            try { profile = JSON.parse(localStorage.getItem("campusos_user") || "{}"); } catch {}
            const by = profile.name || "Campus Student";
            if (requests.some(r => r.itemIndex === itemIndex && r.by === by && r.status === "pending")) return;
            requests.push({ id: Date.now(), itemIndex, by, status: "pending", createdAt: new Date().toISOString() });
            localStorage.setItem("campus_borrow_requests", JSON.stringify(requests));
            btn.textContent = "Requested";
            btn.disabled = true;
            Toast.show("Demo borrow request saved. Owner approval is not connected.", "info");
        }));
    },

    escape(text) {
        return text.replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    }
};
