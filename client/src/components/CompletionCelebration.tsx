import { useState, useEffect } from "react";

interface CompletionCelebrationProps {
  projectName: string;
  onClose?: () => void;
}

// 20 meme templates with "lines: 2" and positive/celebratory messages
const CELEBRATION_MEMES = [
  { template: "awesome", topText: "Finished every task", bottomText: "Like a champion!" },
  { template: "both", topText: "Quality and speed", bottomText: "Why not both?" },
  { template: "buzz", topText: "Achievements", bottomText: "Achievements everywhere!" },
  { template: "boat", topText: "Finished all tasks", bottomText: "I should celebrate!" },
  { template: "awesome-awkward", topText: "Complete all tasks perfectly", bottomText: "Celebrate with memes" },
  { template: "away", topText: "Productivity", bottomText: "Finds a way" },
  { template: "bender", topText: "I'll make my own celebration", bottomText: "With memes and confetti!" },
  { template: "aag", topText: "How did you finish so fast?", bottomText: "Productivity experts" },
  { template: "ackbar", topText: "All tasks completed!", bottomText: "It's a success!" },
  { template: "afraid", topText: "Don't know how I did it", bottomText: "But I'm too proud to ask" },
  { template: "ams", topText: "When you complete everything", bottomText: "And realize it's only Tuesday" },
  { template: "ants", topText: "Do you want productivity?", bottomText: "Because that's how you get productivity" },
  { template: "bad", topText: "Your procrastination is bad", bottomText: "And you should feel bad" },
  { template: "bihw", topText: "It ain't much", bottomText: "But it's completed work" },
  { template: "blb", topText: "Completes all tasks early", bottomText: "Boss adds more work" },
  { template: "awkward", topText: "Finish project ahead of schedule", bottomText: "Celebrate with memes" },
  { template: "awkward-awesome", topText: "Complete tasks by accident", bottomText: "Become productivity legend" },
  { template: "bs", topText: "What a surprise", bottomText: "You actually finished everything" },
  { template: "biw", topText: "Gets all tasks done", bottomText: "In record time" },
  { template: "bd", topText: "Can't stop working", bottomText: "Don't want to break the streak" }
];

export default function CompletionCelebration({ projectName, onClose }: CompletionCelebrationProps) {
  const [memeUrl, setMemeUrl] = useState("");

  useEffect(() => {
    // Randomly select a meme template and texts
    const randomMeme = CELEBRATION_MEMES[Math.floor(Math.random() * CELEBRATION_MEMES.length)];
    const { template, topText, bottomText } = randomMeme;
    
    // Generate meme URL using the API format
    const encodedTopText = encodeURIComponent(topText);
    const encodedBottomText = encodeURIComponent(bottomText);
    const url = `https://api.memegen.link/images/${template}/${encodedTopText}/${encodedBottomText}.jpeg`;
    
    setMemeUrl(url);
  }, [projectName]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="relative bg-white rounded-lg p-8 max-w-md mx-4 text-center" onClick={(e) => e.stopPropagation()}>
        {/* Salute Animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${20 + (i % 4) * 20}%`,
                top: `${15 + Math.floor(i / 4) * 25}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '2s'
              }}
            >
              🎉
            </div>
          ))}
        </div>

        {/* Celebration Content */}
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            🎊 Congratulations! 🎊
          </h2>
          
          <p className="text-lg mb-6 text-gray-700">
            You've completed all tasks in <strong>"{projectName}"</strong>!
          </p>

          {/* Meme Image */}
          {memeUrl && (
            <div className="mb-6">
              <img 
                src={memeUrl} 
                alt="Celebration meme" 
                className="max-w-full h-auto rounded-lg shadow-lg mx-auto"
                style={{ maxHeight: '300px' }}
              />
            </div>
          )}

          {/* Floating Confetti Animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(8)].map((_, i) => (
              <div
                key={`confetti-${i}`}
                className="absolute text-2xl animate-bounce"
                style={{
                  left: `${10 + i * 12}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: '3s'
                }}
              >
                {['🎊', '🎉', '✨', '🌟', '🎈', '🏆', '⭐', '💫'][i]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}