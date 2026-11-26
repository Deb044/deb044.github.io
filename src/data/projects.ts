interface Project {
  slug: string;
  title: string;
  description: string;
  detail: string;
}

export const projects: Project[] = [
  {
    slug: 'vector-database',
    title: 'Vector Database',
    description: 'I built a vector database from scratch in C++ with the Coding Club at IIT Guwahati. It finds similar vectors quickly and lets users search newly added data while older segments are merged.',
    detail: 'Search uses cluster centers to narrow down which groups of vectors to check, then combines the best matches across segments. I improved how evenly vectors are distributed across those groups, reducing the measured variation in group size from 0.264 to 0.046. The database uses memory-mapped files for storage and logs changes so it can recover after a crash.',
  },
  {
    slug: 'demeter',
    title: 'Demeter',
    description: 'Demeter helps manage hydroponic farms by using plant photos, sensor readings, and past observations to recommend what to do next. It placed third in the Multi-Agent Systems track at Convolve 4.0.',
    detail: 'I designed an 11-agent workflow in LangGraph that uses GPT-4.1 to reason about farm conditions. Azure Custom Vision and CLIP help identify plant diseases, while Qdrant lets the agents retrieve relevant past observations. I also built a digital twin of the farm using Azure Digital Twins and a PyTorch physics simulator.',
  },
  {
    slug: 'threadsafe-queue',
    title: 'Threadsafe Queue',
    description: 'I wrote a C++20 queue library with the Coding Club at IIT Guwahati. It lets one or more producer threads add items while a single consumer thread reads them.',
    detail: 'The queues use atomic operations to coordinate access across threads. I placed frequently accessed data on separate cache lines to reduce interference between threads. The library supports a fixed-capacity array and a node-based queue that grows as needed.',
  },
  {
    slug: 'multimodal-campus-security-system',
    title: 'Multimodal Campus Security System',
    description: 'This system brings events from different campus data sources into a single timeline as they arrive. It won the Product Development track at Ethos.',
    detail: 'I built a Kafka pipeline to organize the incoming events. MTCNN detects faces, and FaceNet converts them into numerical representations for matching against more than 7,000 profiles. The system uses XGBoost to forecast daily activity patterns and Gemini to summarize security reports.',
  },
];
