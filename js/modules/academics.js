/**
 * CampusOS - Smart Attendance & Bunk / Duty Leave Calculator Module
 */
const AcademicsModule = {
    render() {
        const subjects = CampusState.data.subjects;
        const overall = CampusState.getOverallAttendance();

        return `
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Academics & Attendance Hub</h1>
                    <p>Real-time lecture attendance monitoring with predictive 75% bunk calculation.</p>
                </div>
                <div class="flex-center gap-3">
                    <button class="btn btn-secondary" onclick="AcademicsModule.simulateAttendanceUpdate()">
                        <i class="fa-solid fa-rotate"></i> Mark Present Today
                    </button>
                    <button class="btn btn-primary" onclick="Toast.show('Official Semester Attendance Report (PDF) Downloaded!', 'success')">
                        <i class="fa-solid fa-file-pdf"></i> Download PDF
                    </button>
                </div>
            </div>

            <!-- Subject Cards Grid -->
            <div class="attendance-grid">
                ${subjects.map(sub => {
                    // Smart Calculation for 75% Rule:
                    // If percentage >= 75: how many classes can student skip while staying >= 75%?
                    // attended / (total + x) >= 0.75  =>  x <= (attended / 0.75) - total
                    // If percentage < 75: how many consecutive classes must student attend?
                    // (attended + y) / (total + y) >= 0.75 => y >= (0.75*total - attended) / 0.25
                    
                    const isSafe = sub.percentage >= 75;
                    let insightText = "";
                    let insightClass = "";

                    if (isSafe) {
                        const canSkip = Math.floor((sub.attended / 0.75) - sub.total);
                        insightClass = "pill-safe";
                        insightText = canSkip > 0 
                            ? `<i class="fa-solid fa-thumbs-up"></i> You can safely miss <strong>${canSkip}</strong> next ${canSkip === 1 ? 'class' : 'classes'} & remain &ge;75%`
                            : `<i class="fa-solid fa-triangle-exclamation"></i> On the edge! Do NOT miss the next class.`;
                    } else {
                        const mustAttend = Math.ceil((0.75 * sub.total - sub.attended) / 0.25);
                        insightClass = "pill-danger";
                        insightText = `<i class="fa-solid fa-circle-exclamation"></i> Critical: Attend next <strong>${mustAttend}</strong> consecutive classes to cross 75%!`;
                    }

                    return `
                        <div class="subject-card">
                            <div class="subject-top">
                                <div>
                                    <span class="subject-code">${sub.id} • ${sub.credits} Credits</span>
                                    <h4>${sub.name}</h4>
                                    <p style="font-size: 0.8rem; margin-top: 4px;"><i class="fa-solid fa-chalkboard-user"></i> ${sub.faculty}</p>
                                </div>
                                <div class="attendance-ring-wrap">
                                    <svg width="68" height="68">
                                        <circle cx="34" cy="34" r="28" stroke="var(--border-color)" stroke-width="6" fill="transparent" />
                                        <circle cx="34" cy="34" r="28" stroke="${isSafe ? 'var(--success)' : 'var(--danger)'}" stroke-width="6" fill="transparent"
                                            stroke-dasharray="175.9"
                                            stroke-dashoffset="${175.9 - (175.9 * sub.percentage) / 100}"
                                            stroke-linecap="round" />
                                    </svg>
                                    <span class="ring-text" style="color: ${isSafe ? 'var(--success)' : 'var(--danger)'};">${sub.percentage}%</span>
                                </div>
                            </div>

                            <div style="margin: 16px 0 8px; font-size: 0.85rem; color: var(--text-secondary); display: flex; justify-content: space-between;">
                                <span>Attended: <strong>${sub.attended}</strong> / ${sub.total} Classes</span>
                                <span>Status: <strong style="color: ${isSafe ? 'var(--success)' : 'var(--danger)'}">${isSafe ? 'Eligible for Exams' : 'Shortage Warning'}</strong></span>
                            </div>

                            <!-- Smart Bunk / Safe Insight Pill -->
                            <div class="bunk-calculator-pill ${insightClass}">
                                ${insightText}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    // Interactive Demo Helper to dynamically change state
    simulateAttendanceUpdate() {
        CampusState.data.subjects[0].attended += 1;
        CampusState.data.subjects[0].total += 1;
        CampusState.data.subjects[0].percentage = Number(((CampusState.data.subjects[0].attended / CampusState.data.subjects[0].total) * 100).toFixed(1));
        CampusState.save("subjects");
        Toast.show("Attendance marked for DBMS! Percentage updated.", "success");
        CampusApp.renderCurrentView();
    }
};