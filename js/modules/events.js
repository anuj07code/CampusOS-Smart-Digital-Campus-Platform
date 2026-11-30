/**
 * CampusOS - Campus Events, Fests & Digital QR Pass Generator
 */
const EventsModule = {
    render() {
        const events = CampusState.data.events;

        return `
            <div class="flex-between" style="margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h1 style="font-size: 1.85rem; font-weight: 800;">Campus Events & Hackathons</h1>
                    <p>Register for technical, cultural, and sports fests. Instant QR admission pass generation.</p>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                ${events.map(evt => `
                    <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <div class="flex-between" style="margin-bottom: 12px;">
                                <span class="badge badge-info">${evt.tag}</span>
                                <span style="font-size: 0.8rem; font-weight: 700; color: var(--primary);">${evt.club}</span>
                            </div>
                            <h3 style="font-size: 1.2rem; margin-bottom: 8px;">${evt.title}</h3>
                            <p style="font-size: 0.85rem;"><i class="fa-regular fa-calendar" style="margin-right: 6px;"></i> ${evt.date}</p>
                            <p style="font-size: 0.85rem;"><i class="fa-solid fa-location-dot" style="margin-right: 6px;"></i> ${evt.venue}</p>
                            <div style="margin-top: 12px; padding: 8px 12px; background: var(--bg-surface-elevated); border-radius: var(--radius-sm); font-size: 0.82rem; font-weight: 600; color: var(--warning);">
                                <i class="fa-solid fa-trophy"></i> Rewards: ${evt.prize}
                            </div>
                        </div>

                        <div style="margin-top: 20px; border-top: 1px solid var(--border-subtle); padding-top: 16px;" class="flex-between">
                            ${evt.registered 
                                ? `<button class="btn btn-sm btn-success" onclick="EventsModule.showPass('${evt.id}')"><i class="fa-solid fa-qrcode"></i> View Digital Pass</button>`
                                : `<button class="btn btn-sm btn-primary" onclick="EventsModule.registerEvent('${evt.id}')"><i class="fa-solid fa-ticket"></i> Register Now</button>`
                            }
                            <span style="font-size: 0.78rem; color: var(--text-muted);">${evt.registered ? 'Pass Generated' : 'Free Entry'}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    registerEvent(eventId) {
        const evt = CampusState.data.events.find(e => e.id === eventId);
        if (evt) {
            evt.registered = true;
            CampusState.save("events");
            Toast.show(`Registered for ${evt.title}! Your QR Pass is ready.`, "success");
            CampusApp.renderCurrentView();
            this.showPass(eventId);
        }
    },

    showPass(eventId) {
        const evt = CampusState.data.events.find(e => e.id === eventId);
        if (!evt) return;

        const passContent = `
            <div class="event-pass-card">
                <div style="margin-bottom: 12px;">
                    <span class="badge" style="background: rgba(255,255,255,0.2); color: #fff;">OFFICIAL CAMPUS ENTRY PASS</span>
                    <h3 style="color: #fff; margin-top: 8px; font-size: 1.3rem;">${evt.title}</h3>
                    <p style="color: #94a3b8; font-size: 0.85rem;">Attendee: ${CampusState.data.user.name} (${CampusState.data.user.id})</p>
                </div>

                <div class="pass-qr-wrap">
                    <div id="qrcodeContainer"></div>
                </div>

                <p style="font-size: 0.75rem; color: #cbd5e1;">Scan at entry gate with security scanner to verify authenticity.</p>

                <div style="margin-top: 18px;" class="flex-center gap-3">
                    <button class="btn btn-sm btn-primary" onclick="window.print()"><i class="fa-solid fa-print"></i> Print / Save Pass</button>
                    <button class="btn btn-sm btn-secondary" onclick="Modal.close()">Close</button>
                </div>
            </div>
        `;

        Modal.open(passContent);

        // Generate Real QR Code inside Modal
        setTimeout(() => {
            const qrEl = document.getElementById("qrcodeContainer");
            if (qrEl && window.QRCode) {
                qrEl.innerHTML = "";
                new QRCode(qrEl, {
                    text: `CAMPUS-PASS:${evt.id}:${CampusState.data.user.id}:VERIFIED`,
                    width: 140,
                    height: 140,
                    colorDark : "#0f172a",
                    colorLight : "#ffffff"
                });
            }
        }, 100);
    }
};