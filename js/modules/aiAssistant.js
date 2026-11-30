/**
 * CampusOS - "Nova" Campus AI Copilot Assistant Module
 */
const AiAssistantModule = {
    messages: [
        {
            sender: "bot",
            text: "Hello Ananya! 👋 I am **Nova**, your CampusOS Intelligent Digital Assistant. You can ask me anything about your current attendance, timetable, placement criteria, or upcoming assignment deadlines. How can I assist you today?"
        }
    ],

    render() {
        return `
            <div class="ai-chat-container">
                <div class="ai-chat-header">
                    <div class="flex-center gap-3">
                        <div class="stat-icon" style="width: 40px; height: 40px; border-radius: var(--radius-full); background: var(--ai-gradient); color: #fff; font-size: 1rem;">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                        </div>
                        <div>
                            <h4 style="font-size: 1rem; font-weight: 700;">Nova Campus AI Copilot</h4>
                            <p style="font-size: 0.72rem; color: var(--success);"><i class="fa-solid fa-circle" style="font-size: 0.5rem;"></i> Active Campus Model v2.4</p>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-secondary" onclick="AiAssistantModule.clearChat()"><i class="fa-solid fa-trash-can"></i> Clear</button>
                </div>

                <!-- Chat History -->
                <div class="ai-chat-messages" id="aiChatBox">
                    ${this.messages.map(m => `
                        <div class="chat-bubble ${m.sender}">
                            ${m.text}
                        </div>
                    `).join('')}
                </div>

                <!-- Quick Prompts Suggestions -->
                <div class="ai-quick-prompts">
                    <span class="ai-quick-pill" onclick="AiAssistantModule.quickAsk('What is my attendance status in DBMS?')">📊 Attendance in DBMS</span>
                    <span class="ai-quick-pill" onclick="AiAssistantModule.quickAsk('What is the deadline for Google drive?')">💼 Google Placement Deadline</span>
                    <span class="ai-quick-pill" onclick="AiAssistantModule.quickAsk('What is my next class right now?')">⏰ Next Lecture</span>
                    <span class="ai-quick-pill" onclick="AiAssistantModule.quickAsk('How do I register for HackCampus?')">🎟️ Hackathon Entry</span>
                </div>

                <!-- Input Field -->
                <form class="ai-chat-input-bar" onsubmit="AiAssistantModule.handleUserSubmit(event)">
                    <input type="text" id="aiUserInput" placeholder="Type your question for Nova (e.g., Can I bunk tomorrow's algorithms class?)..." autocomplete="off">
                    <button type="submit" class="btn btn-primary" style="background: var(--ai-purple);"><i class="fa-solid fa-paper-plane"></i></button>
                </form>
            </div>
        `;
    },

    quickAsk(text) {
        const input = document.getElementById("aiUserInput");
        if (input) {
            input.value = text;
            this.handleUserSubmit(new Event('submit'));
        }
    },

    handleUserSubmit(e) {
        e.preventDefault();
        const input = document.getElementById("aiUserInput");
        if (!input || !input.value.trim()) return;

        const query = input.value.trim();
        this.messages.push({ sender: "user", text: query });
        input.value = "";
        this.updateChatUI();

        // Intelligent Simulated AI Campus Response
        setTimeout(() => {
            const botResponse = this.generateResponse(query.toLowerCase());
            this.messages.push({ sender: "bot", text: botResponse });
            this.updateChatUI();
        }, 600);
    },

    generateResponse(q) {
        if (q.includes("attendance") || q.includes("bunk")) {
            const dbms = CampusState.data.subjects[0];
            return `Based on your live record in **${dbms.name}**, your attendance is currently **${dbms.percentage}%** (${dbms.attended}/${dbms.total} classes). You are comfortably above the mandatory 75% bar and can afford to miss up to **3 more classes** without getting debarred.`;
        } else if (q.includes("google") || q.includes("placement") || q.includes("job")) {
            return `The on-campus drive for **Google India (Associate Software Engineer - ₹ 32.5 LPA)** is closing **Tonight at 11:59 PM**. Your current CGPA of **${CampusState.data.user.cgpa}** qualifies for the 8.0 minimum cutoff. Make sure your resume is submitted in the Placement tab!`;
        } else if (q.includes("next class") || q.includes("lecture") || q.includes("timetable")) {
            return `Right now you have **Database Management Systems** in Lab 4 with Dr. Rajeshwar Rao until 10:30 AM. Your next class is **Computer Networks at 11:00 AM** in Turing Block Room 204.`;
        } else if (q.includes("hackathon") || q.includes("event") || q.includes("pass")) {
            return `**HackCampus 2026** is happening on Nov 28 with a ₹1,50,000 cash prize pool! You can click on the 'Events & Clubs' tab to register and immediately generate your QR Digital Admission Pass.`;
        } else {
            return `I've analyzed your request: "${q}". All your current records show healthy academic progression with an **8.92 CGPA** and an overall attendance of **${CampusState.getOverallAttendance()}%**. Check the left sidebar to navigate directly to any specialized portal!`;
        }
    },

    updateChatUI() {
        const chatBox = document.getElementById("aiChatBox");
        if (chatBox) {
            chatBox.innerHTML = this.messages.map(m => `
                <div class="chat-bubble ${m.sender}">
                    ${m.text}
                </div>
            `).join('');
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    },

    clearChat() {
        this.messages = [
            { sender: "bot", text: "Chat history cleared. How else can Nova help you today?" }
        ];
        this.updateChatUI();
    }
};