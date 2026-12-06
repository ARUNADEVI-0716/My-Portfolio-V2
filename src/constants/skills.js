export const skillGroups = [
    { name: "Programming", skills: [
        ["JavaScript", "javascript"], ["TypeScript", "typescript"], ["SQL", "sql"],
    ] },
    { name: "Frontend Development", skills: [
        ["Tailwind CSS", "tailwindcss"],
    ] },
    { name: "Backend Development", skills: [
        ["Express.js", "express"], ["Flask", "flask"], ["FastAPI", "fastapi"],
    ] },
    { name: "Artificial Intelligence and Machine Learning", skills: [
        ["Scikit-learn", "scikitlearn"], ["XGBoost", "xgboost"], ["PyTorch", "pytorch"],
        ["Natural Language Processing", "nlp"],
    ] },
    { name: "Generative AI", skills: [
        ["Retrieval-Augmented Generation (RAG)", "rag"], ["Large Language Models (LLMs)", "llm"],
        ["Embeddings", "embeddings"], ["AI Agents", "agent"], ["Knowledge Graphs", "graph"],
    ] },
    { name: "Databases", skills: [
        ["PostgreSQL", "postgresql"], ["Supabase", "supabase"], ["Microsoft SQL Server", "microsoftsqlserver"],
    ] },
    { name: "Developer Tools", skills: [
        ["Git", "git"], ["GitHub", "github"], ["Jupyter", "jupyter"], ["Visual Studio Code", "vscode"],
    ] },
    { name: "Deployment and Cloud Platforms", skills: [
        ["Vercel", "vercel"], ["Render", "render"], ["Streamlit Cloud", "streamlit"],
    ] },
];

export const concepts = {
    sql: {
        nodes: [[0, 0.7, 0], [0, 0, 0], [0, -0.7, 0]],
        edges: [], shape: "cylinder",
    },
    nlp: {
        nodes: [[-0.8, 0.5, 0], [0.2, 0.5, 0.2], [0.9, 0.5, -0.2], [-0.5, -0.5, 0.3], [0.6, -0.5, 0]],
        edges: [[0, 3], [1, 3], [1, 4], [2, 4]], shape: "box",
    },
    rag: {
        nodes: [[-1, 0.7, 0], [-1, -0.15, 0], [0, 0.25, 0.2], [1, 0.25, 0]],
        edges: [[0, 2], [1, 2], [2, 3]], shape: "box",
    },
    llm: {
        nodes: [[-0.9, 0.65, 0], [-0.9, -0.65, 0], [0, 0.7, 0.35], [0, 0, 0.15], [0, -0.7, 0.35], [0.9, 0, 0]],
        edges: [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]],
    },
    embeddings: {
        nodes: [[-0.8, -0.45, 0], [0.8, 0.65, 0], [0.55, 0.25, 0.35], [0.7, 0.4, -0.45], [-0.1, 0.9, -0.15]],
        edges: [[0, 1], [0, 2], [0, 3], [0, 4]],
    },
    agent: {
        nodes: [[0, 0, 0], [-0.9, 0.65, 0.2], [0.9, 0.65, -0.2], [0, -0.9, 0.25]],
        edges: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]], shape: "box",
    },
    graph: {
        nodes: [[0, 0, 0.5], [-0.9, 0.6, 0], [0.9, 0.55, -0.35], [0.7, -0.65, 0.1], [-0.65, -0.7, -0.25]],
        edges: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [1, 4]],
    },
};
