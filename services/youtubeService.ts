
/**
 * In a real production environment, transcript fetching requires a backend 
 * (like Python's youtube-transcript-api) due to CORS and API limitations.
 * For this demo, we simulate a robust transcript extraction process.
 */

export const extractVideoId = (url: string): string | null => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const fetchTranscript = async (videoId: string): Promise<string> => {
  // Simulating network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Example dummy transcript to demonstrate functionality
  // In a real app, you would fetch this from an API endpoint.
  return `
    Hello everyone and welcome back to our channel. Today we're diving deep into the world of Artificial Intelligence and its impact on the 21st century. 
    AI is no longer just a buzzword; it's a transformative technology that is reshaping industries from healthcare to finance. 
    First, let's talk about machine learning. Machine learning is a subset of AI that focuses on building systems that learn from data. 
    Deep learning, which uses neural networks, is the driving force behind most modern breakthroughs. 
    One of the major benefits of AI is its ability to process vast amounts of data much faster than humans can. 
    However, this also raises ethical concerns, such as bias in algorithms and privacy issues. 
    Many experts believe that the key to a successful future is human-AI collaboration, where AI handles data processing and humans focus on creativity and empathy. 
    In the next decade, we expect to see even more integration of AI in self-driving cars, personalized medicine, and smart home technologies. 
    In conclusion, AI is a powerful tool that, when used responsibly, can help solve some of the world's most pressing challenges. 
    Thanks for watching, and don't forget to subscribe for more insights.
  `.repeat(5); // Make it long enough for significant summarization
};
