const requests = [
    {
        title: "Need help making my portfolio responsive",
        description: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
        category: "Web Development",
        urgency: "High",
        user: "Sara Noor",
        location: "Karachi",
        helpers: 1
    },
    {
        title: "Mock interview support for internship",
        description: "Applying to frontend internships and need someone to practice behavioral questions.",
        category: "Career",
        urgency: "Low",
        user: "Ayesha Khan",
        location: "Remote",
        helpers: 2
    }
];

function loadRequests() {
    const feed = document.getElementById('requestFeed');
    feed.innerHTML = requests.map(req => `
        <div class="help-card">
            <div>
                <span class="badge badge-web">${req.category}</span>
                <span class="badge badge-high">${req.urgency}</span>
            </div>
            <h3>${req.title}</h3>
            <p style="color: #666;">${req.description}</p>
            <div class="card-footer">
                <div>
                    <strong>${req.user}</strong> • ${req.location} • ${req.helpers} helper interested
                </div>
                <button class="open-btn">Open details</button>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', loadRequests);