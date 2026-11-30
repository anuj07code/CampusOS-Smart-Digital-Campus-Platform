/**
 * CampusOS - Official Campus Circular & Notice Board
 */
const NoticesModule = {
    render() {
        const notices = CampusState.data.notices;

        return `
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Official Campus Notice Board</h1>
                    <p>Verified administrative, academic, and department circulars.</p>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px;">
                ${notices.map(n => `
                    <div class="card">
                        <div class="flex-between" style="margin-bottom: 8px;">
                            <div class="flex-center gap-2">
                                <span class="badge ${n.priority === 'High' ? 'badge-danger' : 'badge-info'}">${n.priority} Priority</span>
                                <span class="badge badge-accent">${n.dept}</span>
                            </div>
                            <span style="font-size: 0.8rem; color: var(--text-muted);"><i class="fa-regular fa-calendar"></i> ${n.date}</span>
                        </div>
                        <h3 style="font-size: 1.2rem; margin-bottom: 8px;">${n.title}</h3>
                        <p style="font-size: 0.92rem; line-height: 1.6;">${n.content}</p>
                        
                        <div style="margin-top: 14px; display: flex; gap: 10px;">
                            <button class="btn btn-sm btn-secondary" onclick="Toast.show('Official Signed Circular PDF downloaded', 'success')">
                                <i class="fa-solid fa-file-arrow-down"></i> Download Circular
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
};