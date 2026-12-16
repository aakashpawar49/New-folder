// Skill groups, in the order they appear in the Skills table.
const skills = [
    { code: 'S1', group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { code: 'S2', group: 'Front end', items: ['React', 'TanStack Query', 'Tailwind CSS', 'Vite'] },
    {
        code: 'S3',
        group: 'Back end',
        items: ['FastAPI', 'Node.js', 'Express.js', 'SQLAlchemy', 'Pydantic', 'REST APIs'],
    },
    {
        code: 'S4',
        group: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Alembic migrations', 'Pinecone'],
    },
    { code: 'S5', group: 'AI', items: ['LangGraph', 'OpenAI API'] },
    {
        code: 'S6',
        group: 'Testing and DevOps',
        items: ['pytest', 'Vitest', 'React Testing Library', 'GitHub Actions CI', 'Sentry', 'Git', 'Azure', 'Docker'],
    },
];

export default skills;
