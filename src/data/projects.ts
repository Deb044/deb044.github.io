interface Project {
  slug: string;
  title: string;
  description: string;
  detail?: string;
}

export const projects: Project[] = [
  {
    slug: 'vector-database',
    title: 'Vector Database',
    description: 'A database for storing vector embeddings and retrieving similar items.',
  },
  {
    slug: 'demeter',
    title: 'Demeter',
    description: 'A multi-agent system for hydroponic farms that combines plant imagery, sensor data, and agronomic recommendations.',
    detail: 'Uses visual embeddings and a Qdrant-backed memory to provide context for nutrient, disease, and growth recommendations.',
  },
  {
    slug: 'threadsafe-queue',
    title: 'Threadsafe Queue',
    description: 'A queue designed for concurrent use by multiple threads.',
  },
  {
    slug: 'multimodal-campus-security-system',
    title: 'Multimodal Campus Security System',
    description: 'A campus security system that combines information from multiple types of input.',
  },
];
