const config = {
    links: {
        whatsapp: "https://wa.me/94758752404", // Updated with the number from the image
        discord: "https://discord.gg/bXExVvQ5", // Kept generic as not in image
        youtube: "https://youtube.com/@gamingizu-v4f?si=nXhEutidEldnzDOM"
    },
    packages: [
        {
            name: "BUDGET FRIENDLY OPTIMIZATION",
            price: "LKR 2,500",
            features: [
                "Low CPU Usage",
                "Play All Games Smoothly",
                "Fix FPS Drops"
            ],
            icon: "fa-cog" // Gear icon
        },
        {
            name: "ANY GAME PC OPTIMIZE",
            price: "LKR 3,500",
            features: [
                "Boost FPS (29 -> 240+)",
                "Windows Debloating",
                "Driver Optimization",
                "Low Ping",
                "1 Year Warranty",
                "CPU Usage Fix",
                "Low Latency"
            ],
            recommended: true,
            icon: "fa-gamepad"
        },
        {
            name: "PREMIUM OPTIMIZATION",
            price: "LKR 4,000",
            features: [
                "1 Year Warranty",
                "CPU Usage Fix",
                "Low Latency",
                "Aim Fix Reg Free",
                "Special Live Stream Optimize",
                "OBS / Streamlabs Config",
                "Zero Stream Lag",
                "Bitrate Optimization",
                "Encoding Fixes"
            ],
            badge: "LIVE",
            icon: "fa-video"
        }
    ],
    contact: {
        phone: "075 875 2404",
        hours: "24 HOURS SERVICE EVERYDAY"
    }
};

// Export for use in main script
window.siteConfig = config;
