export const internshipCategories = Array.from({ length: 45 }, (_, i) => ({
    id: i + 1,
    field: 'Computer science',
    title: [
        'Documentation & Regulatory Basics Internship',
        'Research & Behaviour Analysis Internship',
        'Question Paper Preparation Internship',
        'HR Psychology & People Analytics Internship',
        'UX Research Internship',
        'Corporate Communication Internship'
    ][i % 6],
    streams: 'B.Tech, B.E, BCA, MCA...',
    format: i % 3 === 0 ? 'Hybrid or remote' : 'Remote'
}));