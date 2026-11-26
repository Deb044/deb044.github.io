interface Project {
  slug: string;
  title: string;
  description: string;
  detail: string;
  recognition?: string;
}

export const projects: Project[] = [
  {
    slug: 'vector-database',
    title: 'A Vector Database from Scratch in C++',
    description: 'A vector database built from scratch in C++ for fast similarity search. Newly added vectors can be searched while older segments are merged.',
    detail: 'Search uses cluster centers to narrow down which groups of vectors to check, then combines the best matches across segments. A capacity-aware clustering method distributes vectors more evenly, reducing measured variation in group size from 0.264 to 0.046. The database stores vectors in memory-mapped files and logs changes for crash recovery.',
  },
  {
    slug: 'demeter',
    title: 'Demeter - An Autonomous Multi Agent System for Hydroponic Farms',
    description: 'Demeter helps manage hydroponic farms by using plant photos, sensor readings, and past observations to recommend what to do next.',
    detail: 'An 11-agent LangGraph workflow uses GPT-4.1 to assess farm conditions. Azure Custom Vision and CLIP help identify plant diseases, and Qdrant lets the agents retrieve relevant past observations. A digital twin built with Azure Digital Twins and a PyTorch physics simulator models the farm.',
    recognition: 'This project won the 3rd Prize in Convolve 4.0 Multi-Agent Systems track and ranked among the top 50 teams nationwide in Microsoft AI Unlocked 2026.',
  },
  {
    slug: 'threadsafe-queue',
    title: 'Lock-free Threadsafe Queues',
    description: 'A C++20 queue library that lets one or more producer threads add items while a single consumer thread reads them.',
    detail: 'The queues use atomic operations to coordinate access across threads. Frequently accessed data sits on separate cache lines to reduce interference between threads. The library supports both fixed-capacity array storage and node-based storage that grows as needed.',
  },
  {
    slug: 'multimodal-campus-security-system',
    title: 'Multimodal Campus Security System',
    description: 'A real-time campus monitoring system that brings events from multiple data sources into a single timeline.',
    detail: 'A Kafka pipeline organizes incoming events. MTCNN detects faces, and FaceNet converts them into numerical representations for matching against more than 7,000 profiles. The system uses XGBoost to forecast daily activity patterns and Gemini to summarize security reports.',
    recognition: 'This project won First prize in the Product Development Track of Ethos 2025.',
  },
];
