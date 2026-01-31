// Destination Data for Explore Assam
const destinationsData = [
    {
        id: 1,
        name: "Umrangso",
        location: "Dima Hasao District",
        description: "A serene hill station known for its orange orchards and breathtaking views of the Barail Range. Home to the Dimasa tribe with rich cultural heritage.",
        popularFor: "Orange gardens, tribal culture, panoramic mountain views",
        bestTime: "October to March",
        howToReach: "Nearest airport: Dibrugarh (120 km). Well connected by road from major cities.",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Umrangso,Assam",
        responsibleTourism: "Respect tribal customs, support local orange farmers, avoid plastic waste",
        badges: ["Cultural Sensitivity", "Tribal Consent Required"],
        tourismPressure: "Low"
    },
    {
        id: 2,
        name: "Panimoor Falls",
        location: "Karbi Anglong District",
        description: "Picturesque waterfall cascading from 300 feet height, surrounded by lush green forests. Sacred site for local Karbi communities.",
        popularFor: "Waterfall trekking, natural pools, forest walks",
        bestTime: "June to September (monsoon)",
        howToReach: "From Diphu town (85 km), then 15 km trek through forest paths",
        imageUrl: "https://images.unsplash.com/photo-1511882150382-421056c89033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Panimoor+Falls,Assam",
        responsibleTourism: "Stay on marked trails, don't disturb wildlife, carry all waste back",
        badges: ["Tribal Consent Required", "Eco-Sensitive Zone"],
        tourismPressure: "Very Low"
    },
    {
        id: 3,
        name: "Jatinga",
        location: "Dima Hasao District",
        description: "Famous for the mysterious bird suicide phenomenon during migration season. Rich biodiversity and Dimasa tribal culture.",
        popularFor: "Bird watching, migration phenomenon, tribal villages",
        bestTime: "September to November (bird migration)",
        howToReach: "Haflong (50 km) by road, then local transport to Jatinga village",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Jatinga,Assam",
        responsibleTourism: "Visit only during designated times, respect village boundaries, photography restrictions apply",
        badges: ["Cultural Sensitivity", "Scientific Research Site"],
        tourismPressure: "Seasonal"
    },
    {
        id: 4,
        name: "Dibru-Saikhowa River Islands",
        location: "Tinsukia District",
        description: "Unique river island ecosystem with rare white-winged wood ducks and Gangetic dolphins. Meeting point of Brahmaputra and Lohit rivers.",
        popularFor: "River cruises, dolphin spotting, bird watching",
        bestTime: "November to April",
        howToReach: "Dibrugarh city (direct access), boat services available",
        imageUrl: "https://images.unsplash.com/photo-1542384557-0824d90731ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Dibru-Saikhowa,Assam",
        responsibleTourism: "Use eco-friendly boats, maintain distance from wildlife, no feeding animals",
        badges: ["Wildlife Sanctuary", "UNESCO Biosphere Reserve"],
        tourismPressure: "Moderate"
    },
    {
        id: 5,
        name: "Kakochang Waterfalls",
        location: "Golaghat District",
        description: "Stunning three-tiered waterfall surrounded by dense tropical forests. Popular among adventure enthusiasts and nature lovers.",
        popularFor: "Waterfall photography, jungle trekking, natural swimming pools",
        bestTime: "May to October",
        howToReach: "Golaghat town (25 km), then 8 km forest trek",
        imageUrl: "https://images.unsplash.com/photo-1511882150382-421056c89033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Kakochang+Waterfalls,Assam",
        responsibleTourism: "Hire local guides, stay on designated paths, no soap/shampoo in water",
        badges: ["Adventure Tourism", "Forest Area"],
        tourismPressure: "Low"
    },
    {
        id: 6,
        name: "Dehing Patkai Rainforest (Interiors)",
        location: "Tinsukia District",
        description: "Asia's largest lowland rainforest with incredible biodiversity. Home to 293 bird species and ancient tribal communities.",
        popularFor: "Rainforest trekking, wildlife spotting, canopy walks",
        bestTime: "November to March",
        howToReach: "Dibrugarh/Sibsagar, then jeep to forest entry points",
        imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Dehing+Patkai,Assam",
        responsibleTourism: "Strict guided tours only, no solo exploration, minimal group sizes",
        badges: ["Rainforest Conservation", "Tribal Protected Area"],
        tourismPressure: "Very Low - Controlled Access"
    },
    {
        id: 7,
        name: "Longding-Sarpo Hills",
        location: "Lohit District (Arunachal Pradesh border)",
        description: "Remote hill region with pristine landscapes and Wakhi tribal communities. Ancient trade route connecting Assam with Tibet.",
        popularFor: "Mountain trekking, tribal cultural experiences, border views",
        bestTime: "April to June, September to November",
        howToReach: "Tezu town, then 45 km mountain road to Longding",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Longding+Sarpo+Hills,Assam",
        responsibleTourism: "Special permits required, respect border security zones, community-based tourism only",
        badges: ["Border Area", "Tribal Community Tourism"],
        tourismPressure: "Minimal - Restricted Access"
    },
    {
        id: 8,
        name: "Bhairabkunda",
        location: "Sonitpur District",
        description: "Sacred lake formed by the confluence of three rivers. Important pilgrimage site with ancient temples and natural beauty.",
        popularFor: "Religious pilgrimage, natural lake, temple architecture",
        bestTime: "October to March",
        howToReach: "Tezpur (50 km) by road, then local transport",
        imageUrl: "https://images.unsplash.com/photo-1542384557-0824d90731ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Bhairabkunda,Assam",
        responsibleTourism: "Maintain religious decorum, no photography during rituals, respect temple timings",
        badges: ["Religious Site", "Cultural Sensitivity"],
        tourismPressure: "Peak during festivals"
    },
    {
        id: 9,
        name: "Dhansiri Valley",
        location: "Karbi Anglong District",
        description: "Rolling hills and valleys with traditional Karbi villages. Known for terraced farming and indigenous agricultural practices.",
        popularFor: "Village homestays, terrace farming, traditional crafts",
        bestTime: "October to March",
        howToReach: "Diphu town (60 km), then village roads",
        imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Dhansiri+Valley,Assam",
        responsibleTourism: "Stay in community homestays, participate in farming activities, learn local crafts",
        badges: ["Community-Based Tourism", "Traditional Agriculture"],
        tourismPressure: "Very Low"
    },
    {
        id: 10,
        name: "Bogamati (Interior Areas)",
        location: "Goalpara District",
        description: "Remote wetland area with unique ecosystem and Garo tribal communities. Traditional fishing practices and rice cultivation.",
        popularFor: "Wetland ecology, traditional fishing, rural lifestyle",
        bestTime: "October to March",
        howToReach: "Goalpara town, then boat/cycle to interior areas",
        imageUrl: "https://images.unsplash.com/photo-1542384557-0824d90731ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Bogamati,Assam",
        responsibleTourism: "Respect fishing schedules, don't disturb wetland birds, support local fishing cooperatives",
        badges: ["Wetland Conservation", "Indigenous Fishing Communities"],
        tourismPressure: "Low"
    },
    {
        id: 11,
        name: "Sadiya",
        location: "Tinsukia District",
        description: "Historic town marking the easternmost point of India. Ancient Ahom kingdom ruins and Brahmaputra river views.",
        popularFor: "Historical ruins, river cruises, sunrise/sunset points",
        bestTime: "October to March",
        howToReach: "Dibrugarh (150 km) by road, nearest airport Dibrugarh",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Sadiya,Assam",
        responsibleTourism: "Preserve archaeological sites, respect local history, hire certified guides",
        badges: ["Historical Site", "Easternmost Point"],
        tourismPressure: "Low-Moderate"
    },
    {
        id: 12,
        name: "Haflong Lake Outskirts",
        location: "Haflong, Dima Hasao District",
        description: "Scenic lake surrounded by rolling hills and pine forests. Popular picnic spot with boating facilities and local markets.",
        popularFor: "Lake boating, hill walking, local cuisine, handicrafts",
        bestTime: "October to April",
        howToReach: "Haflong town center, direct access to lake area",
        imageUrl: "https://images.unsplash.com/photo-1542384557-0824d90731ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        mapUrl: "https://maps.google.com/?q=Haflong+Lake,Assam",
        responsibleTourism: "Dispose waste properly, respect local vendors, maintain lake cleanliness",
        badges: ["Recreational Area", "Local Market"],
        tourismPressure: "Moderate"
    }
];

// Sample Reports Data (for demonstration)
const sampleReports = [
    {
        id: 1,
        placeName: "Dehing Patkai Entrance",
        description: "Illegal logging activity observed near the entrance area. Large trees being cut without authorization.",
        date: "2026-01-28",
        status: "pending",
        imageUrl: null
    },
    {
        id: 2,
        placeName: "Bhairabkunda Temple Area",
        description: "Plastic waste dumped around the sacred lake. Tourists leaving garbage despite bins being available.",
        date: "2026-01-25",
        status: "reviewed",
        imageUrl: null
    },
    {
        id: 3,
        placeName: "Umrangso Orange Gardens",
        description: "Unauthorized construction of commercial establishments encroaching on traditional orange farming lands.",
        date: "2026-01-20",
        status: "pending",
        imageUrl: null
    }
];

// Export data for use in main.js
window.destinationsData = destinationsData;
window.sampleReports = sampleReports;