import { Project } from "@/types";

export const projects: Project[] = [
    {
        slug: "wildfire-watch",
        title: "Wildfire Watch",
        category: "Full-Stack / ML",
        role: "Full-Stack and Machine Learning Developer",
        year: "2026",
        summary:
            "A full-stack wildfire intelligence platform combining live satellite detections, weather and terrain data, TensorFlow predictions, interactive maps, and emergency resource coordination.",
        overview:
            "Wildfire Watch connects live environmental data and AI inference to an operational web experience. Users can inspect fire locations on interactive maps, upload images for computer-vision wildfire detection, receive 19-feature sequence predictions, inspect visual explanations, track history, and submit emergency resource requests while administrators and agencies coordinate responses.",
        problem:
            "Wildfire monitoring depends on asynchronous external data sources with inconsistent availability and heterogeneous weather, terrain, vegetation, and fire-history inputs, while raw AI outputs remain difficult for users and response teams to interpret and coordinate across roles.",
        solution:
            "Built a React and Express/MongoDB platform backed by two dedicated Python/Flask TensorFlow inference services and AWS S3 storage—unifying Haversine detection clustering, a shared 19-feature schema with environmental fallbacks, Grad-CAM-style heatmaps, and role-based user, agency, and admin workflows.",
        process: [
            "Built a live environmental pipeline fetching VIIRS/NASA FIRMS detections alongside Open-Meteo, OpenWeather, Open-Elevation, ISRIC SoilGrids, and NASA Earthdata, applying Haversine clustering and database caching.",
            "Engineered a 19-feature, 143-timestep sequence pipeline in Flask (port 5002) where a TensorFlow classification model routes inputs between two specialized fire-growth and fire-area regression models.",
            "Created a separate Flask vision service (port 5003) using AWS S3 storage, a 0.8 classification quality gate on 224x224 RGB inputs, and Grad-CAM-style heatmap overlays for visual interpretation.",
            "Developed a 14-route React frontend with Leaflet maps, Recharts analytics, Framer Motion, JWT/Google OAuth/OTP authentication, DeepSeek AI chat support, News API feeds, and agency resource coordination.",
        ],
        results: [
            { metric: "19", label: "Shared fire-weather, terrain & history features across 143-timestep sequences" },
            { metric: "0.8+", label: "Classification suitability gate for 224x224 RGB wildfire & CAM inference" },
            { metric: "14", label: "Frontend routes spanning user, agency, and administrator dashboards" },
        ],
        tools: [
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "Python",
            "Flask",
            "TensorFlow",
            "Keras",
            "OpenCV",
            "Tailwind CSS",
            "Material UI",
            "Leaflet",
            "Recharts",
            "Framer Motion",
            "AWS S3",
            "JWT / Google OAuth",
            "DeepSeek API",
        ],
        repoUrl: "https://github.com/basharmlk657/Wildfire-Watch",
        coverGradient: "from-[#2a1512] via-[#171214] to-[#2e1a14]",
        cardImage: "/images/Wildfire watch/firelogo.webp",
        detailImage: "/images/Wildfire watch/wf1.png",
        gallery: [
            {
                caption: "Wildfire Watch interactive Leaflet map displaying live NASA FIRMS detections, environmental layers, and prediction overlays.",
                aspect: "16/9",
                gradient: "from-[#281512] via-[#151214] to-[#301B14]",
                image: "/images/Wildfire watch/wf2.png",
            },
            {
                caption: "224x224 satellite image classification with Grad-CAM-style visualization stored via AWS S3.",
                aspect: "4/3",
                gradient: "from-[#241914] via-[#141416] to-[#2E1F17]",
                image: "/images/Wildfire watch/wf3.png",
            },
            {
                caption: "Wildfire analytics dashboard with prediction totals, average fire risk and temperature, active alerts, risk trends, and comparative metrics.",
                aspect: "4/3",
                gradient: "from-[#1C1E26] via-[#131418] to-[#2A1C19]",
                images: [
                    "/images/Wildfire watch/wf4.png",
                    "/images/Wildfire watch/wf5.png",
                ],
            },
        ],
    },
    {
        slug: "batchline",
        title: "BatchLine",
        category: "ASP.NET MVC",
        role: "Full-Stack .NET Developer",
        year: "2025",
        summary:
            "A bakery inventory and batch-tracking web application built in ASP.NET MVC to manage ingredients, daily production batches, stock levels, and supplier restocks.",
        overview:
            "Batchline streamlines bakery stock and production workflows through a structured ASP.NET MVC web application. Staff and managers can track raw ingredient quantities, log daily baking batches, monitor low-stock thresholds and expiry windows, and coordinate supplier purchase orders from one central dashboard.",
        problem:
            "Manual spreadsheets and paper batch logs made it difficult to track perishable ingredient consumption against daily baking schedules, leading to unexpected stockouts, over-ordering, and ingredient waste.",
        solution:
            "Engineered a strongly typed ASP.NET MVC web application backed by Entity Framework and SQL Server with role-based access, recipe-level ingredient deduction, automated low-stock alerts, and audit-ready batch history.",
        process: [
            "Modeled relational SQL Server schemas with Entity Framework for ingredients, recipes, production batches, suppliers, and stock adjustments.",
            "Built MVC controllers, Razor views, and server-side validation flows for daily batch logging, automatic ingredient deduction, and wastage tracking.",
            "Implemented role-based authorization separating bakery staff stock updates from manager procurement approvals and reporting views.",
            "Added low-stock threshold alerts, expiry tracking filters, and printable inventory summaries for weekly reconciliation.",
        ],
        results: [
            { metric: "MVC", label: "Layered ASP.NET architecture separating controllers, models, and Razor views" },
            { metric: "FIFO", label: "Batch and expiry-aware stock tracking for perishable bakery ingredients" },
            { metric: "RBAC", label: "Role-based workflows for kitchen staff, inventory managers, and admins" },
        ],
        tools: ["ASP.NET MVC", "C#", "Entity Framework", "MSSQL", "Razor Views", "Bootstrap", "LINQ"],
        repoUrl: "https://github.com/basharmlk657/BatchLine",
        coverGradient: "from-[#182825] via-[#121817] to-[#243B35]",
        cardImage: "/images/BatchLine/bakelogo.webp",
        detailImage: "/images/BatchLine/b1.webp",
        gallery: [
            {
                caption: "Inventory overview dashboard highlighting ingredient stock levels, low-stock alerts, and upcoming expirations.",
                aspect: "16/9",
                gradient: "from-[#142623] via-[#111716] to-[#1E3833]",
                image: "/images/BatchLine/b2.png",
            },
            {
                caption: "Reports dashboard with date-range sales filtering, top-product revenue summaries, low-stock reports, and sales detail tracking.",
                aspect: "4/3",
                gradient: "from-[#1E242B] via-[#131619] to-[#27313B]",
                image: "/images/BatchLine/b3.png",
            },
            {
                caption: "Supplier management and restock order workflow built with ASP.NET MVC and Entity Framework.",
                aspect: "4/3",
                gradient: "from-[#222920] via-[#141713] to-[#2D3829]",
                images: [
                    "/images/BatchLine/b4.jpeg",
                    "/images/BatchLine/b5.jpeg",
                ],
            },
        ],
    },
    {
        slug: "westward",
        title: "WESTWARD",
        category: "Full-Stack",
        role: "Full-Stack MERN Developer",
        year: "2024",
        summary:
            "An international e-commerce and export order web application built with the MERN stack for browsing export catalogs, managing bulk inquiries, and tracking global shipments.",
        overview:
            "WESTWARD is a MERN-stack e-commerce platform tailored for export-oriented product catalogs and cross-border buyers. It provides searchable product listings, multi-item cart and export order workflows, JWT-authenticated buyer accounts, and an admin panel for managing inventory, orders, and dispatch status.",
        problem:
            "Export businesses often rely on static PDF catalogs and fragmented email threads to handle international inquiries, making product availability, bulk order specifications, and order status updates slow and error-prone.",
        solution:
            "Built a full-stack MongoDB, Express, React, and Node.js web application with a responsive catalog, structured cart and order-placement flows, RESTful API endpoints, and a centralized admin management dashboard.",
        process: [
            "Designed MongoDB schemas with Mongoose for export products, categories, user accounts, shopping carts, and international order records.",
            "Built RESTful Express and Node.js APIs with JWT authentication, protected admin routes, input validation, and order status lifecycle endpoints.",
            "Developed a responsive React storefront featuring category filtering, product detail pages, persistent cart state, and streamlined checkout workflows.",
            "Created an admin management interface to add or update export catalog items, review buyer orders, and update fulfillment and shipping stages.",
        ],
        results: [
            { metric: "MERN", label: "End-to-end JavaScript stack across MongoDB, Express, React, and Node.js" },
            { metric: "REST", label: "Modular API architecture with JWT authentication and protected admin routes" },
            { metric: "B2B/C", label: "Unified storefront and order-tracking flow for international export buyers" },
        ],
        tools: ["React", "Express", "Node.js", "MongoDB", "Mongoose", "JWT", "REST APIs", "Tailwind CSS"],
        repoUrl: "",
        coverGradient: "from-[#281D35] via-[#15121C] to-[#3B2239]",
        cardImage: "/images/WESTWARD/WESTlogo.webp",
        detailImage: "",
        gallery: [
            {
                caption: "WESTWARD export storefront featuring categorized product discovery, search filtering, and responsive product cards.",
                aspect: "16/9",
                gradient: "from-[#271B36] via-[#15111C] to-[#381F36]",
                image: "",
            },
            {
                caption: "Product detail view and persistent cart workflow for configuring export quantities and placing orders.",
                aspect: "4/3",
                gradient: "from-[#1E1B2E] via-[#14131C] to-[#292342]",
                image: "",
            },
            {
                caption: "MERN admin dashboard for managing catalog inventory, buyer orders, and shipment fulfillment status.",
                aspect: "4/3",
                gradient: "from-[#2E1B2B] via-[#181217] to-[#3D2238]",
                image: "",
            },
        ],
    },
];
