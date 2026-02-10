document.addEventListener('DOMContentLoaded', () => {
    // Load config
    const config = window.siteConfig;

    if (!config) {
        console.error("Config not found!");
        return;
    }

    // 1. Update Community Links
    const whatsappLink = document.getElementById('whatsapp-link');
    const discordLink = document.getElementById('discord-link');
    const youtubeLink = document.getElementById('youtube-link');

    if (whatsappLink) whatsappLink.href = config.links.whatsapp;
    if (discordLink) discordLink.href = config.links.discord;
    if (youtubeLink && config.links.youtube) youtubeLink.href = config.links.youtube;

    // 2. Render Pricing Packages
    const pricingContainer = document.getElementById('pricing-container');

    if (pricingContainer) {
        config.packages.forEach(pkg => {
            const card = document.createElement('div');
            card.className = `pricing-card ${pkg.recommended ? 'recommended' : ''}`;

            // Build features list HTML
            const featuresHtml = pkg.features.map(feature =>
                `<li><i class="fas fa-check"></i> ${feature}</li>`
            ).join('');

            card.innerHTML = `
                ${pkg.badge ? `<div class="badge" style="position:absolute; top:10px; right:10px; background:red; color:white; padding:5px 10px; font-weight:bold; border-radius:5px;">${pkg.badge}</div>` : ''}
                <div style="font-size: 3rem; margin-bottom: 10px; color: var(--primary-color)"><i class="fas ${pkg.icon || 'fa-gamepad'}"></i></div>
                <h3 class="card-title">${pkg.name}</h3>
                <div class="price">${pkg.price}</div>
                <ul class="features-list">
                    ${featuresHtml}
                </ul>
                <a href="https://wa.me/94758752404?text=I want to buy ${encodeURIComponent(pkg.name)}" target="_blank" class="card-btn"><i class="fab fa-whatsapp"></i> Buy Now</a>
            `;

            pricingContainer.appendChild(card);
        });
    }

    // 3. Custom Cursor (Optional polish)
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        if (cursor && follower) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }
    });

    // Add hover effect to links for cursor
    const interactiveElements = document.querySelectorAll('a, button');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (follower) follower.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            if (follower) follower.classList.remove('active');
        });
    });
});
