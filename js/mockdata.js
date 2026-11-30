/**
 * CampusOS - Realistic Central Campus Mock Datasets
 */
const CampusMockData = {
    user: {
        id: "CS21B108",
        name: "Ananya Verma",
        email: "ananya.v@campus.edu",
        course: "B.Tech Computer Science & Engg",
        semester: "Semester 6",
        cgpa: 8.92,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
        role: "student"
    },

    liveLecture: {
        subject: "Database Management Systems (DBMS)",
        code: "CS-302",
        faculty: "Dr. Rajeshwar Rao",
        room: "Lab 4, Turing Block",
        timing: "09:00 AM - 10:30 AM",
        status: "In Progress (35 mins remaining)",
        nextLecture: "Computer Networks @ 11:00 AM (Room 204)"
    },

    subjects: [
        {
            id: "CS-302",
            name: "Database Management Systems",
            faculty: "Dr. Rajeshwar Rao",
            attended: 31,
            total: 35,
            percentage: 88.5,
            credits: 4
        },
        {
            id: "CS-304",
            name: "Design & Analysis of Algorithms",
            faculty: "Prof. Sunita Sharma",
            attended: 28,
            total: 36,
            percentage: 77.7,
            credits: 4
        },
        {
            id: "CS-306",
            name: "Computer Networks",
            faculty: "Dr. Anand Sengupta",
            attended: 29,
            total: 40,
            percentage: 72.5,
            credits: 4
        },
        {
            id: "CS-308",
            name: "Software Engineering & Agile",
            faculty: "Prof. Vikram Malhotra",
            attended: 26,
            total: 28,
            percentage: 92.8,
            credits: 3
        },
        {
            id: "CS-310",
            name: "Artificial Intelligence & ML",
            faculty: "Dr. Neha Kapoor",
            attended: 22,
            total: 30,
            percentage: 73.3,
            credits: 4
        }
    ],

    placementDrives: [
        {
            id: "job-1",
            company: "Google India",
            role: "Associate Software Engineer",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
            ctc: "₹ 32.5 LPA",
            location: "Bengaluru / Hyderabad",
            deadline: "Tonight, 11:59 PM",
            minCgpa: 8.0,
            eligibleBranches: ["CSE", "IT", "ECE"],
            skillsRequired: ["Data Structures", "Algorithms", "System Design", "C++ / Java"],
            applied: false
        },
        {
            id: "job-2",
            company: "Microsoft",
            role: "Software Development Engineer (SDE 1)",
            logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
            ctc: "₹ 28.0 LPA",
            location: "Noida / Bengaluru",
            deadline: "22 Nov 2026",
            minCgpa: 7.5,
            eligibleBranches: ["CSE", "IT"],
            skillsRequired: ["Problem Solving", "C# / Java", "Cloud / Azure Basics"],
            applied: true
        },
        {
            id: "job-3",
            company: "Atlassian",
            role: "Graduate Software Engineer",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/confluence/confluence-original.svg",
            ctc: "₹ 25.0 LPA",
            location: "Remote (India)",
            deadline: "25 Nov 2026",
            minCgpa: 7.0,
            eligibleBranches: ["All Engineering Branches"],
            skillsRequired: ["JavaScript", "React", "Python / Go", "REST APIs"],
            applied: false
        }
    ],

    events: [
        {
            id: "evt-101",
            title: "HackCampus 2026: 36-Hour National Hackathon",
            club: "Google Developer Student Club (GDSC)",
            date: "Nov 28 - Nov 30, 2026",
            venue: "Campus Innovation Auditorium",
            prize: "₹ 1,50,000 Cash Pool",
            tag: "Flagship Hackathon",
            registered: false
        },
        {
            id: "evt-102",
            title: "Hands-on Deep Learning & LLM Workshop",
            club: "AI & Robotics Society",
            date: "Dec 04, 2026 • 2:00 PM",
            venue: "Seminar Hall B",
            prize: "Certificate + NVIDIA Badges",
            tag: "Technical Workshop",
            registered: true
        },
        {
            id: "evt-103",
            title: "Battle of the Bands: Campus Rock Fest",
            club: "Cadence Music Club",
            date: "Dec 12, 2026 • 6:30 PM",
            venue: "Open Air Amphitheatre",
            prize: "Trophies & Studio Recording",
            tag: "Cultural Event",
            registered: false
        }
    ],

    lostAndFound: [
        {
            id: "lf-1",
            title: "Apple AirPods Pro (2nd Gen)",
            location: "Central Library, 2nd Floor Reading Hall",
            date: "18 Nov 2026",
            type: "Lost",
            reportedBy: "Saurabh Mishra (EC21B045)",
            status: "Unclaimed"
        },
        {
            id: "lf-2",
            title: "Scientific Calculator Casio fx-991EX",
            location: "Turing Block Room 204",
            date: "17 Nov 2026",
            type: "Found",
            reportedBy: "Lab Attendant Rakesh",
            status: "Available at Security Desk"
        },
        {
            id: "lf-3",
            title: "Dell 65W USB-C Laptop Charger",
            location: "Cafeteria Table 7",
            date: "16 Nov 2026",
            type: "Found",
            reportedBy: "Pooja Hegde (CS22B011)",
            status: "Claimed & Returned"
        }
    ],

    notices: [
        {
            id: "not-1",
            title: "Mid-Term Examination Schedule - Autumn 2026",
            dept: "Academic Affairs",
            date: "18 Nov 2026",
            priority: "High",
            content: "The mid-term examination timetable for 3rd and 4th year undergraduate programs has been finalized. Hall tickets can be downloaded starting tomorrow."
        },
        {
            id: "not-2",
            title: "Campus Wi-Fi Maintenance & Bandwidth Upgrade",
            dept: "IT Infrastructure Desk",
            date: "17 Nov 2026",
            priority: "Medium",
            content: "Campus hostel Wi-Fi networks will undergo scheduled fiber-optic routine maintenance from 2:00 AM to 5:00 AM tonight."
        },
        {
            id: "not-3",
            title: "Annual Sports Meet 'Athlos 2026' Registrations Open",
            dept: "Sports Council",
            date: "15 Nov 2026",
            priority: "Normal",
            content: "Inter-department sports trials for cricket, football, basketball, and athletics begin next Monday. Register with your house captains."
        }
    ]
};