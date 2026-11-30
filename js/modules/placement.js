/**
 * CampusOS - Placement Hub & ATS Resume Simulator Module
 */
const PlacementModule = {
    render() {
        const jobs = CampusState.data.placementDrives;

        return `
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Placement & Career Hub</h1>
                    <p>Track on-campus recruitment drives, eligibility criteria, and match your resume.</p>
                </div>
            </div>

            <div class="placement-layout">
                <!-- Left: Open Drives List -->
                <div>
                    <h3 style="margin-bottom: 16px; font-size: 1.2rem;">Active Campus Recruitment Drives</h3>
                    
                    ${jobs.map(job => `
                        <div class="job-card">
                            <div class="job-header">
                                <div class="company-brand">
                                    <div class="company-logo">
                                        <img src="${job.logo}" alt="${job.company}" style="width: 30px; height: 30px; object-fit: contain;">
                                    </div>
                                    <div class="company-details">
                                        <h4>${job.role}</h4>
                                        <p style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary);">${job.company} • ${job.location}</p>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <span class="package-badge">${job.ctc}</span>
                                    <p style="font-size: 0.75rem; color: var(--danger); font-weight: 600;"><i class="fa-solid fa-clock"></i> Closes: ${job.deadline}</p>
                                </div>
                            </div>

                            <div class="job-criteria-list">
                                <span class="criteria-chip"><i class="fa-solid fa-graduation-cap"></i> Min CGPA: <strong>${job.minCgpa}</strong></span>
                                ${job.skillsRequired.map(s => `<span class="criteria-chip">${s}</span>`).join('')}
                            </div>

                            <div class="flex-between" style="border-top: 1px solid var(--border-subtle); padding-top: 14px;">
                                <span style="font-size: 0.82rem; color: var(--text-muted);">
                                    Status: <strong style="color: ${job.applied ? 'var(--success)' : 'var(--warning)'};">${job.applied ? 'Application Submitted' : 'Not Applied'}</strong>
                                </span>
                                <div>
                                    ${job.applied 
                                        ? `<button class="btn btn-sm btn-secondary" disabled><i class="fa-solid fa-check"></i> Applied</button>`
                                        : `<button class="btn btn-sm btn-primary" onclick="PlacementModule.applyJob('${job.id}')"><i class="fa-solid fa-paper-plane"></i> 1-Click Apply</button>`
                                    }
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Right: Interactive ATS Resume Score Simulator -->
                <div>
                    <div class="ats-box">
                        <div class="card-header" style="margin-bottom: 10px;">
                            <h3><i class="fa-solid fa-file-shield" style="color: var(--primary);"></i> ATS Resume Matcher</h3>
                            <span class="badge badge-accent">Beta</span>
                        </div>
                        <p style="font-size: 0.82rem;">Select your core technical proficiencies to calculate placement readiness for Dream companies.</p>

                        <div class="ats-score-display">
                            <div class="ats-score-circle">
                                <h2 id="atsScoreValue">84%</h2>
                                <span>MATCH SCORE</span>
                            </div>
                            <p style="font-size: 0.82rem; font-weight: 600; color: var(--success); margin-top: 10px;">
                                <i class="fa-solid fa-circle-check"></i> Eligible for Google & Microsoft
                            </p>
                        </div>

                        <!-- Skill Tags Simulator -->
                        <div style="margin-top: 16px;">
                            <label style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); display: block; margin-bottom: 8px;">VERIFIED STUDENT SKILLS</label>
                            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                                <span class="badge badge-accent">Data Structures</span>
                                <span class="badge badge-accent">Algorithms</span>
                                <span class="badge badge-accent">C++</span>
                                <span class="badge badge-accent">React.js</span>
                                <span class="badge badge-accent">SQL</span>
                                <span class="badge badge-accent">System Design</span>
                            </div>
                        </div>

                        <button class="btn btn-secondary" style="width: 100%; margin-top: 20px;" onclick="Toast.show('AI Resume Scan completed: No formatting issues found!', 'info')">
                            <i class="fa-solid fa-microchip"></i> Run Deep AI Resume Scan
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    applyJob(jobId) {
        const job = CampusState.data.placementDrives.find(j => j.id === jobId);
        if (job) {
            job.applied = true;
            CampusState.save("placementDrives");
            Toast.show(`Successfully applied to ${job.company} for ${job.role}!`, "success");
            CampusApp.renderCurrentView();
        }
    }
};