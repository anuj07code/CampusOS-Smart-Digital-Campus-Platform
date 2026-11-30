/**
 * CampusOS - Campus Lost & Found Community Portal
 */
const LostFoundModule = {
    render() {
        const items = CampusState.data.lostAndFound;

        return `
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Campus Lost & Found Portal</h1>
                    <p>Report misplaced campus items or claim found electronics, IDs, and stationery.</p>
                </div>
                <button class="btn btn-primary" onclick="LostFoundModule.openReportModal()">
                    <i class="fa-solid fa-plus"></i> Report Item
                </button>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
                ${items.map(item => `
                    <div class="card">
                        <div class="flex-between" style="margin-bottom: 10px;">
                            <span class="badge ${item.type === 'Lost' ? 'badge-danger' : 'badge-success'}">${item.type}</span>
                            <span style="font-size: 0.75rem; color: var(--text-muted);"><i class="fa-regular fa-clock"></i> ${item.date}</span>
                        </div>
                        <h3 style="font-size: 1.15rem; margin-bottom: 6px;">${item.title}</h3>
                        <p style="font-size: 0.85rem; margin-bottom: 4px;"><i class="fa-solid fa-location-dot" style="color: var(--primary);"></i> ${item.location}</p>
                        <p style="font-size: 0.8rem; color: var(--text-muted);">Reported by: ${item.reportedBy}</p>

                        <div class="flex-between" style="margin-top: 16px; border-top: 1px solid var(--border-subtle); padding-top: 12px;">
                            <span class="badge badge-accent">${item.status}</span>
                            <button class="btn btn-sm btn-secondary" onclick="LostFoundModule.claimItem('${item.id}')">
                                Claim / Contact
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    openReportModal() {
        const modalHtml = `
            <h3>Report Lost or Found Campus Item</h3>
            <p style="font-size: 0.85rem; margin-bottom: 16px;">This listing will be visible to all campus students and security personnel.</p>
            
            <form id="reportItemForm" onsubmit="LostFoundModule.submitReport(event)">
                <div style="margin-bottom: 12px;">
                    <label style="font-size: 0.8rem; font-weight: 700;">Item Name</label>
                    <input type="text" id="reportTitle" class="form-select" style="width: 100%; padding: 8px;" placeholder="e.g. Blue Titan Water Bottle" required>
                </div>
                <div style="margin-bottom: 12px;">
                    <label style="font-size: 0.8rem; font-weight: 700;">Location (Where lost or found)</label>
                    <input type="text" id="reportLocation" class="form-select" style="width: 100%; padding: 8px;" placeholder="e.g. Science Block Canteen" required>
                </div>
                <div style="margin-bottom: 18px;">
                    <label style="font-size: 0.8rem; font-weight: 700;">Type</label>
                    <select id="reportType" class="form-select" style="width: 100%; padding: 8px;">
                        <option value="Lost">Lost Item</option>
                        <option value="Found">Found Item</option>
                    </select>
                </div>
                <div class="flex-center gap-3">
                    <button type="submit" class="btn btn-primary">Publish to Campus Board</button>
                    <button type="button" class="btn btn-secondary" onclick="Modal.close()">Cancel</button>
                </div>
            </form>
        `;
        Modal.open(modalHtml);
    },

    submitReport(e) {
        e.preventDefault();
        const title = document.getElementById("reportTitle").value;
        const location = document.getElementById("reportLocation").value;
        const type = document.getElementById("reportType").value;

        const newItem = {
            id: `lf-${Date.now()}`,
            title,
            location,
            date: "Today",
            type,
            reportedBy: `${CampusState.data.user.name} (${CampusState.data.user.id})`,
            status: "Unclaimed"
        };

        CampusState.data.lostAndFound.unshift(newItem);
        CampusState.save("lostAndFound");
        Modal.close();
        Toast.show("Item posted to Campus Lost & Found successfully!", "success");
        CampusApp.renderCurrentView();
    },

    claimItem(itemId) {
        Toast.show("Item owner details and security contact info sent to your campus email!", "info");
    }
};