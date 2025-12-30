import React, { useRef, useEffect } from "react";
import p5 from "p5";

const ArtRenderer = ({ aiData, style }) => {
  const canvasRef = useRef();

  useEffect(() => {
    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(400, 300);
        p.background(0);
      };

      p.draw = () => {
        p.background(0, 20); // fade effect for painterly motion
        if (!aiData) return;

        // Painterly strokes
        const edges = aiData.edges || [];
        for (let i = 0; i < 50; i++) {
          p.stroke(
            p.random(50, 255),
            p.random(50, 255),
            p.random(50, 255),
            100
          );
          p.strokeWeight(p.random(1, 4));
          p.line(
            p.random(p.width),
            p.random(p.height),
            p.random(p.width),
            p.random(p.height)
          );
        }
      };
    };

    const myP5 = new p5(sketch, canvasRef.current);
    return () => myP5.remove();
  }, [aiData, style]);

  return <div ref={canvasRef}></div>;
};

export default ArtRenderer;
