export const analyzeFrame = async (frameData) => {
  // In MVP, this is just a dummy
  // Later: send frameData to Hugging Face model (object detection / pose / emotion)
  return {
    objects: ["person", "chair"],
    emotions: { joy: 0.7, sadness: 0.2 },
  };
};
