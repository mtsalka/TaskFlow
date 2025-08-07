import { Button } from "@/components/ui/button";
import { CheckCircle2, Target, Brain } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
            TaskFlow Pro
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Your intelligent task management companion. Organize projects, track progress, 
            and get AI-powered recommendations to boost your productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <Target className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Multi-Project Organization
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
              Keep your tasks organized across multiple projects with intuitive filtering and progress tracking.
            </p>
          </div>

          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <Brain className="h-10 w-10 sm:h-12 sm:w-12 text-purple-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">
              AI-Powered Insights
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
              Get intelligent task prioritization recommendations with emoji-enhanced suggestions from OpenAI.
            </p>
          </div>

          <div className="text-center p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg sm:col-span-2 lg:col-span-1">
            <CheckCircle2 className="h-10 w-10 sm:h-12 sm:w-12 text-green-600 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Progress Celebrations
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
              Celebrate your achievements with completion analytics and festive animations when projects finish.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 w-full sm:w-auto"
            data-testid="button-login"
          >
            Log In to Get Started
          </Button>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-3 sm:mt-4">
            Secure authentication powered by Replit
          </p>
        </div>
      </div>
    </div>
  );
}