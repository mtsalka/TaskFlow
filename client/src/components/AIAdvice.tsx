import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Lightbulb } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface TaskRecommendation {
  taskName: string;
  position: number;
  positionLogic: string;
}

interface AIAdviceProps {
  projectId: number;
}

export function AIAdvice({ projectId }: AIAdviceProps) {
  const [recommendations, setRecommendations] = useState<TaskRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasRecommendations, setHasRecommendations] = useState(false);

  const getAIAdvice = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/ai-advice`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get AI recommendations");
      }
      
      const data = await response.json();
      setRecommendations(data);
      setHasRecommendations(true);
    } catch (error) {
      console.error("Error getting AI advice:", error);
      alert(`Error getting AI advice: ${error instanceof Error ? error.message : 'Unknown error'}`);
      // You could add toast notification here for better error handling
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-4 sm:mt-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-base sm:text-lg font-semibold flex items-center gap-2">
          <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
          <span className="hidden sm:inline">AI Task Prioritization Advice</span>
          <span className="sm:hidden">AI Advice</span>
        </h3>
        <Button
          onClick={getAIAdvice}
          disabled={isLoading}
          className="flex items-center gap-2 text-xs sm:text-sm h-8 sm:h-auto px-2 sm:px-4"
          data-testid="button-get-ai-advice"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="hidden sm:inline">Getting advice...</span>
              <span className="sm:hidden">Loading...</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Get AI advice</span>
              <span className="sm:hidden">Get advice</span>
            </>
          )}
        </Button>
      </div>

      {hasRecommendations && recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recommended Task Order</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 sm:space-y-3">
              {recommendations
                .sort((a, b) => a.position - b.position)
                .map((rec, index) => (
                  <div
                    key={`${rec.taskName}-${index}`}
                    className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 border rounded-lg bg-gray-50 dark:bg-gray-800"
                    data-testid={`recommendation-${index}`}
                  >
                    <Badge
                      variant="secondary"
                      className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm"
                    >
                      {rec.position}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-xs sm:text-sm" data-testid={`task-name-${index}`}>
                        {rec.taskName}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1" data-testid={`task-logic-${index}`}>
                        {rec.positionLogic}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {hasRecommendations && recommendations.length === 0 && (
        <Card>
          <CardContent className="text-center py-6">
            <p className="text-gray-600 dark:text-gray-400">
              No incomplete tasks to prioritize.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}