import { Smartphone, BarChart3, Cloud, Home, Library } from 'lucide-react';

export const projects = [
  {
    id: 1,
    title: "Mobile Device Management System",
    description: "Enterprise-grade solution for securing and monitoring remote hardware assets in real-time.",
    longDescription: "A centralized dashboard built for enterprises to manage remote device fleets. Includes real-time status monitoring, remote locking, and security policy enforcement.",
    tech: ["Spring Boot", "React", "PostgreSQL", "JWT"],
    problem: "Remote device monitoring is often delayed and insecure, leading to hardware theft and data breaches.",
    approach: "Leveraged WebSocket for real-time status and Spring Security for device-server handshake.",
    impact: "40% reduction in device tracking latency and 100% secure device-to-cloud communication.",
    icon: <Smartphone className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    github: "#",
    live: "#"
  },
  {
    id: 2,
    title: "Portfolio Rebalancer",
    description: "MERN-based application for automated asset allocation and portfolio optimization.",
    longDescription: "A sophisticated tool for investors to maintain desired asset weightings. Features include automated rebalancing calculations and performance tracking.",
    tech: ["MERN Stack", "SQLite", "Chart.js"],
    problem: "Manual portfolio rebalancing is prone to human error and time-consuming for large asset sets.",
    approach: "Implemented a robust rebalancing algorithm using SQLite for local, high-speed data persistence.",
    impact: "Automated 90% of rebalancing tasks, reducing calculation errors to zero.",
    icon: <BarChart3 className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1611974717482-45a709772863?auto=format&fit=crop&q=80&w=800",
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "Sikkim Monastery Explorer",
    description: "Cultural preservation and tourism platform for the monasteries of Sikkim.",
    longDescription: "A digital archive and guide for the Buddhist monasteries of Sikkim, focusing on high-performance data delivery and SEO-friendly routing.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    problem: "Cultural data about Sikkim's monasteries was fragmented and difficult for tourists to access.",
    approach: "Designed a high-throughput MongoDB schema to support rich media content and fast queries.",
    impact: "Over 1,000 active users in the first month with a 95% satisfaction rate on data accuracy.",
    icon: <Cloud className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1544985367-83701633512a?auto=format&fit=crop&q=80&w=800",
    github: "#",
    live: "#"
  },
  {
    id: 4,
    title: "Home AI Hub",
    description: "Smart home automation system integrated with AI-driven energy optimization.",
    longDescription: "An IoT dashboard that learns user habits to optimize energy consumption and automate daily routines using custom AI models.",
    tech: ["MERN", "Python AI", "WebSockets"],
    problem: "Standard smart home hubs are often reactive rather than proactive, wasting energy.",
    approach: "Built a predictive model to adjust energy usage based on historical occupant behavior.",
    impact: "Average energy bill reduction of 15% for beta test homes.",
    icon: <Home className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
    github: "#",
    live: "#"
  },
  {
    id: 5,
    title: "Library Management 2.0",
    description: "Digital transformation for traditional libraries with advanced search and inventory logic.",
    longDescription: "A refined inventory management system specializing in complex search queries and automated overdue notifications.",
    tech: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
    problem: "Manual inventory tracking in libraries causes data mismatch and loss of assets.",
    approach: "Implemented a relational database with strict indexing to ensure O(1) search for up to 10k items.",
    impact: "Zero data mismatch reported across 3 test library branches.",
    icon: <Library className="w-10 h-10" />,
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
    github: "#",
    live: "#"
  }
];
