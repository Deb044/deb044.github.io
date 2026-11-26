export const projects = [
  {
    title: 'Demeter',
    type: 'Applied AI',
    description: 'A multi-agent system for hydroponic farms that combines plant imagery, sensor data, and agronomic recommendations.',
    detail: 'Uses visual embeddings and a Qdrant-backed memory to provide context for nutrient, disease, and growth recommendations.',
    tags: ['FastAPI', 'CLIP', 'Qdrant'],
  },
  {
    title: 'TimeKAN',
    type: 'Time-series forecasting',
    description: 'A reproduction and extension of TimeKAN for long-term time-series forecasting.',
    detail: 'Explores frequency decomposition and Kolmogorov–Arnold networks in a forecasting pipeline.',
    tags: ['PyTorch', 'Forecasting'],
  },
  {
    title: 'Multi-agent scheduling',
    type: 'Reinforcement learning',
    description: 'A study of how scheduling periods affect collisions, throughput, jitter, and the freshness of updates.',
    detail: 'Compares prime-period and unrestricted schedules with bandit algorithms including UCB, EXP3, and Thompson sampling.',
    tags: ['Multi-armed bandits', 'Age of Information'],
  },
];
