/**
 * CampusOS - Central Reactive State Store with LocalStorage Persistence
 */
const CampusState = {
    // Current Active Role (student, faculty, placement, admin)
    currentRole: localStorage.getItem("campus_role") || "student",

    // Current View (dashboard, academics, placement, events, notices, lostFound, aiAssistant)
    currentView: "dashboard",

    // State Datasets initialized from LocalStorage or Fallback Mock Data
    data: {
        user: CampusMockData.user,
        subjects: JSON.parse(localStorage.getItem("campus_subjects")) || CampusMockData.subjects,
        placementDrives: JSON.parse(localStorage.getItem("campus_placements")) || CampusMockData.placementDrives,
        events: JSON.parse(localStorage.getItem("campus_events")) || CampusMockData.events,
        lostAndFound: JSON.parse(localStorage.getItem("campus_lostfound")) || CampusMockData.lostAndFound,
        notices: JSON.parse(localStorage.getItem("campus_notices")) || CampusMockData.notices,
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
        return ((attendedClasses / totalClasses) * 100).toFixed(1);
    }
};