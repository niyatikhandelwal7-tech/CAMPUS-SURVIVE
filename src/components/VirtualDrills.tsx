import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Timer, 
  Trophy, 
  Users, 
  CheckCircle, 
  Target,
  ArrowRight 
} from "lucide-react";

const VirtualDrills = () => {
  const drillTypes = [
    {
      title: "Earthquake Response",
      description: "Drop, Cover, and Hold On procedures with building evacuation",
      duration: "15 mins",
      participants: "25-30 students",
      difficulty: "Beginner",
      completion: 87,
      icon: <Target className="h-5 w-5" />
    },
    {
      title: "Fire Emergency",
      description: "Fire alarm response and safe evacuation route navigation",
      duration: "12 mins",
      participants: "30-35 students",
      difficulty: "Intermediate",
      completion: 92,
      icon: <Target className="h-5 w-5" />
    },
    {
      title: "Flood Evacuation",
      description: "Water emergency protocols and vertical evacuation procedures",
      duration: "20 mins",
      participants: "20-25 students",
      difficulty: "Advanced",
      completion: 76,
      icon: <Target className="h-5 w-5" />
    }
  ];

  return (
    <section id="drills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <Play className="w-4 h-4 mr-2" />
            Virtual Training
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Practice Makes Perfect
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Safe, controlled virtual environments to practice emergency procedures without real-world risks
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              {drillTypes.map((drill, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:scale-110 transition-transform">
                          {drill.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg text-foreground">
                            {drill.title}
                          </CardTitle>
                          <CardDescription className="text-sm">
                            {drill.description}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {drill.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Timer className="h-4 w-4" />
                        <span>{drill.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{drill.participants}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Completion Rate</span>
                        <span className="font-medium text-foreground">{drill.completion}%</span>
                      </div>
                      <Progress value={drill.completion} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button variant="hero" size="lg" className="w-full">
              <Play className="mr-2 h-5 w-5" />
              Start Virtual Drill Session
            </Button>
          </div>

          <div className="space-y-8">
            <Card className="bg-gradient-hero text-white border-0">
              <CardHeader className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Trophy className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl">Gamified Achievement System</CardTitle>
                <CardDescription className="text-white/80">
                  Earn points, badges, and certificates as you master emergency procedures
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-white/80 text-sm">Points Earned</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-white/80 text-sm">Badges Unlocked</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-white/80 text-sm">Certificates</div>
                  </div>
                </div>
                <Button variant="secondary" className="w-full">
                  View Leaderboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-safety" />
                  <span>Latest Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-safety/10 rounded-lg">
                  <div className="w-8 h-8 bg-safety text-safety-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Fire Safety Expert</p>
                    <p className="text-sm text-muted-foreground">Completed 5 fire drills with 100% accuracy</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Quick Responder</p>
                    <p className="text-sm text-muted-foreground">Evacuation time under 3 minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualDrills;