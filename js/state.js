/**
 * CampusOS - Central Reactive State Store with LocalStorage Persistence
 */
function CampusStateSafeRead(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        if (value == null) return fallback;
        if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
        if (fallback && typeof fallback === "object") return value && typeof value === "object" && !Array.isArray(value) ? value : fallback;
        return typeof value === typeof fallback ? value : fallback;
    } catch {
        return fallback;
    }
}
const CampusState = {
    // Current Active Role (student, faculty, placement, admin)
    currentRole: localStorage.getItem("campus_role") || "student",

    // Current View (dashboard, academics, placement, events, notices, lostFound, aiAssistant)
    currentView: "dashboard",

    // State Datasets initialized from LocalStorage or Fallback Mock Data
    data: {
        user: CampusMockData.user,
        subjects: CampusStateSafeRead("campus_subjects", CampusMockData.subjects),
        placementDrives: CampusStateSafeRead("campus_placements", CampusMockData.placementDrives),
        events: CampusStateSafeRead("campus_events", CampusMockData.events),
        lostAndFound: CampusStateSafeRead("campus_lostfound", CampusMockData.lostAndFound),
        notices: CampusStateSafeRead("campus_notices", CampusMockData.notices),
        notifications: [
            { id: 1, title: "Assignment Due Tonight", desc: "DBMS Lab Assignment 4 deadline at 11:59 PM", unread: true },
            { id: 2, title: "Google Drive Shortlist", desc: "Shortlist for Online Coding round released", unread: true },
            { id: 3, title: "Fee Receipt Generated", desc: "Odd semester tuition fee receipt available", unread: false }
        ]
    },

    // Save to LocalStorage
    save(key) {
        if (key && this.data[key]) {
            localStorage.setItem(`campus_${key}`, JSON.stringify(this.data[key]));
        }
    },

    // Switch Role
    setRole(newRole) {
        this.currentRole = newRole;
        localStorage.setItem("campus_role", newRole);
    },

    // Calculate Overall Campus Attendance %
    getOverallAttendance() {
        let totalClasses = 0;
        let attendedClasses = 0;
        this.data.subjects.forEach(sub => {
            totalClasses += sub.total;
            attendedClasses += sub.attended;
        });
        if (!totalClasses) return "0.0";
        return ((attendedClasses / totalClasses) * 100).toFixed(1);
    }
};