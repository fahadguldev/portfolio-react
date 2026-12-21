// Source of truth: Muhammad Fahad's CV.
// `experience` is shown under each skill — it names where the skill was actually used.
export const skillsData = {
    frontend: [
        { name: "React JS", slug: "react", experience: "AitchTech · SUBIS · personal projects" },
        { name: "Next.js", slug: "nextdotjs", experience: "DaftarHub · AitchTech" },
        { name: "TypeScript", slug: "typescript", experience: "DaftarHub · AitchTech" },
        { name: "Tailwind CSS", slug: "tailwindcss", experience: "Most projects" },
        { name: "Angular", slug: "angular", experience: "MEAN stack" },
        { name: "SWR", slug: "swr", experience: "VaultX (replaced Zustand)" },
        { name: "Vega Charts", slug: "", experience: "Magnt (6 chart types)" },
    ],
    backend: [
        { name: "Python", slug: "python", experience: "Django · AI Second Brain" },
        { name: "Django", slug: "django", experience: "Smart University Transport System" },
        { name: "NestJS", slug: "nestjs", experience: "SUBIS bus-tracking service" },
        { name: "Node.js", slug: "nodedotjs", experience: "SUBIS timetable service · MERN apps" },
        { name: "Express", slug: "express", experience: "MERN apps" },
        { name: "REST APIs", slug: "", experience: "AitchTech · SUBIS" },
    ],
    databases: [
        { name: "PostgreSQL", slug: "postgresql", experience: "DaftarHub · SUBIS" },
        { name: "Prisma ORM", slug: "prisma", experience: "DaftarHub" },
        { name: "Supabase", slug: "supabase", experience: "DaftarHub (auth + RBAC)" },
        { name: "MongoDB", slug: "mongodb", experience: "SUBIS · MERN apps" },
        { name: "Redis", slug: "redis", experience: "SUBIS (OTP + timetable caching)" },
    ],
    devops: [
        { name: "Docker", slug: "docker", experience: "SUBIS (prod + dev Compose files)" },
        { name: "GitHub Actions", slug: "githubactions", experience: "SUBIS CI/CD to AWS EC2" },
        { name: "CI/CD Pipelines", slug: "", experience: "Build image → redeploy on change" },
        { name: "Kubernetes", slug: "kubernetes", experience: "Basics" },
        { name: "Vercel", slug: "vercel", experience: "DaftarHub · SUBIS · AI Second Brain" },
        { name: "DigitalOcean", slug: "digitalocean", experience: "Deployments" },
    ],
    aws: [
        { name: "EC2", slug: "", experience: "SUBIS bus-tracking service" },
        { name: "S3", slug: "", experience: "" },
        { name: "RDS", slug: "", experience: "" },
        { name: "IAM", slug: "", experience: "" },
        { name: "Lambda", slug: "", experience: "" },
        { name: "CloudFront", slug: "", experience: "" },
        { name: "Load Balancer", slug: "", experience: "" },
        { name: "Auto Scaling Group", slug: "", experience: "" },
    ],
    ai: [
        { name: "RAG", slug: "", experience: "AI Second Brain" },
        { name: "Vector / Hybrid Search", slug: "", experience: "Dense + sparse retrieval" },
        { name: "Embedding & LLM APIs", slug: "", experience: "AI Second Brain" },
        { name: "Context Injection", slug: "", experience: "Grounded generation" },
        { name: "AI Agents", slug: "", experience: "Currently exploring" },
    ],
    languages: [
        { name: "JavaScript", slug: "javascript", experience: "" },
        { name: "TypeScript", slug: "typescript", experience: "" },
        { name: "Python", slug: "python", experience: "" },
    ],
    versioncontrol: [
        { name: "Git", slug: "git", experience: "" },
        { name: "GitHub", slug: "github", experience: "" },
    ],
};
