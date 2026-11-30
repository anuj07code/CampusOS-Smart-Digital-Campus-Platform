/**
 * CampusOS - Central Overview Dashboard Module
 */
const DashboardModule = {
    render() {
        const overallAtt = CampusState.getOverallAttendance();
        const live = CampusMockData.liveLecture;
        const pendingJobs = CampusState.data.placementDrives.filter(j => !j.applied).length;
        const upcomingEvents = CampusState.data.events.length;

        return `
            <!-- Welcome Header -->
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Welcome back, ${CampusState.data.user.name} 👋</h1>
                    <p>Computer Science & Engineering • 6th Semester • CGPA: <strong>${CampusState.data.user.cgpa}</strong></p>
                </div>
                <div>
                    <button class="btn btn-primary" onclick="CampusApp.switchView('academics')">
                        <i class="fa-solid fa-graduation-cap"></i> Check Attendance
                    </button>
                </div>
            </div>

            <!-- Metric Stats Grid -->
            <div class="stats-grid">
                <div class="stat-card stat-primary">
                    <div class="stat-icon" style="background: var(--primary-light); color: var(--primary);">
                        <i class="fa-solid fa-chart-line-up"></i>
                    </div>
                    <div class="stat-details">
                        <h2>${overallAtt}%</h2>
                        <p>Overall Attendance</p>
                        <div class="stat-subtext" style="color: ${overallAtt >= 75 ? 'var(--success)' : 'var(--danger)'}">
                            <i class="fa-solid ${overallAtt >= 75 ? 'fa-circle-check' : 'fa-triangle-exclamation'}"></i>
                            ${overallAtt >= 75 ? 'Above 75% Safe Threshold' : 'Action Required (<75%)'}
                        </div>
                    </div>
                </div>

                <div class="stat-card stat-success">
                    <div class="stat-icon" style="background: var(--success-light); color: var(--success);">
                        <i class="fa-solid fa-award"></i>
                    </div>
                    <div class="stat-details">
                        <h2>${CampusState.data.user.cgpa}</h2>
                        <p>Cumulative CGPA</p>
                        <div class="stat-subtext" style="color: var(--success)">
                            <i class="fa-solid fa-arrow-trend-up"></i> Top 8% of Batch
                        </div>
                    </div>
                </div>

                <div class="stat-card stat-warning">
                    <div class="stat-icon" style="background: var(--warning-light); color: var(--warning);">
                        <i class="fa-solid fa-briefcase"></i>
                    </div>
                    <div class="stat-details">
                        <h2>${pendingJobs} Drives</h2>
                        <p>Active Placement Openings</p>
                        <div class="stat-subtext" style="color: var(--warning)">
                            <i class="fa-solid fa-clock"></i> Google Drive Closes Tonight
                        </div>
                    </div>
                </div>

                <div class="stat-card stat-secondary">
                    <div class="stat-icon" style="background: var(--secondary-light); color: var(--secondary);">
                        <i class="fa-solid fa-calendar-days"></i>
                    </div>
                    <div class="stat-details">
                        <h2>${upcomingEvents} Events</h2>
                        <p>Campus Fests & Hackathons</p>
                        <div class="stat-subtext" style="color: var(--secondary)">
                            <i class="fa-solid fa-ticket"></i> Passes Available
                        </div>
                    </div>
                </div>
            </div>

            <!-- "HAPPENING RIGHT NOW" LIVE LECTURE WIDGET -->
            <div class="live-lecture-card">
                <div>
                    <div class="lecture-badge-group">
                        <span class="badge" style="background: rgba(16, 185, 129, 0.2); color: var(--success);">
                            <span class="live-pulse"></span> HAPPENING RIGHT NOW
                        </span>
                        <span class="badge badge-accent">${live.code}</span>
                    </div>
                    <div class="lecture-info">
                        <h3>${live.subject}</h3>
                    </div>
                    <div class="lecture-meta">
                        <span><i class="fa-solid fa-chalkboard-user"></i> ${live.faculty}</span>
                        <span><i class="fa-solid fa-location-dot"></i> ${live.room}</span>
                        <span><i class="fa-solid fa-clock"></i> ${live.timing}</span>
                    </div>
                </div>
                <div style="text-align: right;">
                    <span class="badge badge-warning" style="font-size: 0.8rem; padding: 6px 12px; margin-bottom: 8px;">
                        <i class="fa-solid fa-forward"></i> Next: ${live.nextLecture}
                    </span>
                    <br>
                    <button class="btn btn-sm btn-secondary" style="margin-top: 6px;" onclick="Toast.show('Lecture notes downloaded for CS-302!', 'success')">
                        <i class="fa-solid fa-download"></i> Get Today's Notes
                    </button>
                </div>
            </div>

            <!-- Quick Action 2-Column Section -->
            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px; margin-top: 10px;">
                <!-- Urgent Deadlines Card -->
                <div class="card">
                    <div class="card-header">
                        <h3><i class="fa-solid fa-hourglass-half" style="color: var(--warning);"></i> Action Required & Deadlines</h3>
                        <span class="badge badge-danger">3 Pending</span>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <div class="flex-between" style="padding: 12px; background: var(--bg-surface-elevated); border-radius: var(--radius-md);">
                            <div>
                                <h4 style="font-size: 0.92rem;">DBMS Lab 4: B+ Tree Indexing</h4>
                                <p style="font-size: 0.78rem;">Submission portal closes tonight at 11:59 PM</p>
                            </div>
                            <button class="btn btn-sm btn-primary" onclick="Toast.show('Submission uploaded successfully!', 'success')">Submit</button>
                        </div>
                        <div class="flex-between" style="padding: 12px; background: var(--bg-surface-elevated); border-radius: var(--radius-md);">
                            <div>
                                <h4 style="font-size: 0.92rem;">Submit Resume for Google SDE Drive</h4>
                                <p style="font-size: 0.78rem;">Placement Cell portal deadline</p>
                            </div>
                            <button class="btn btn-sm btn-secondary" onclick="CampusApp.switchView('placement')">View Drive</button>
                        </div>
                    </div>
                </div>

                <!-- Campus Quick AI Card -->
                <div class="card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.15)); border: 1px dashed rgba(168, 85, 247, 0.4);">
                    <div class="card-header">
                        <h3><i class="fa-solid fa-wand-magic-sparkles" style="color: var(--ai-purple);"></i> Nova AI Copilot</h3>
                        <span class="badge badge-ai">Smart Campus Assistant</span>
                    </div>
                    <p style="font-size: 0.88rem; margin-bottom: 16px;">Have doubts about your timetable, attendance criteria, or placement interview questions?</p>
                    <button class="btn btn-primary" style="background: var(--ai-purple); width: 100%;" onclick="CampusApp.switchView('aiAssistant')">
                        <i class="fa-solid fa-message-bot"></i> Start Conversation
                    </button>
                </div>
            </div>
        `;
    }
};