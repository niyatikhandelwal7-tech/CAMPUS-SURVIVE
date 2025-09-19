import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  TrendingUp, 
  BookOpen, 
  Shield, 
  CheckCircle,
  Star,
  Calendar,
  Award,
  Trophy
} from "lucide-react";
import cartoonKidsDrills from "@/assets/cartoon-kids-drills.jpg";

const ProgressTracker = () => {
  const skillCategories = [
    {
      name: "🔥 Fire Safety Master",
      progress: 92,
      level: "Expert",
      nextGoal: "Perfect 10 drills in a row",
      icon: <Shield className="h-5 w-5" />,
      color: "emergency",
      encouragement: "You're AMAZING at fire safety! 🔥💪"
    },
    {
      name: "🌊 Flood Response Hero", 
      progress: 78,
      level: "Advanced",
      nextGoal: "Complete water evacuation simulation",
      icon: <Target className="h-5 w-5" />,
      color: "info",
      encouragement: "Almost there, water warrior! 🌊⭐"
    },
    {
      name: "⚡ Earthquake Champion",
      progress: 85,
      level: "Advanced", 
      nextGoal: "Master building evacuation routes",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "warning",
      encouragement: "You're shaking up the competition! ⚡🏆"
    },
    {
      name: "🌪️ Weather Alert Pro",
      progress: 67,
      level: "Intermediate",
      nextGoal: "Learn storm shelter procedures",
      icon: <BookOpen className="h-5 w-5" />,
      color: "secondary",
      encouragement: "You're learning so fast! 🌪️🚀"
    }
  ];

  const weeklyGoals = [
    {
      goal: "Complete 3 fire drills",
      progress: 100,
      completed: true,
      points: "+50 points",
      celebration: "🎉 AMAZING JOB! 🎉"
    },
    {
      goal: "Learn 5 new safety facts",
      progress: 80,
      completed: false,
      points: "+30 points",
      celebration: "Almost there, superstar! ⭐"
    },
    {
      goal: "Help a friend during practice",
      progress: 100,
      completed: true,
      points: "+25 points",
      celebration: "🤝 Teamwork hero! 🤝"
    },
    {
      goal: "Perfect evacuation time under 3 mins",
      progress: 60,
      completed: false,
      points: "+75 points", 
      celebration: "You're getting faster! 🏃‍♀️💨"
    }
  ];

  const achievements = [
    { name: "🔥 Fire Safety Star", date: "Today", new: true },
    { name: "🏃‍♀️ Speed Demon", date: "Yesterday", new: true },
    { name: "🤝 Helping Hand", date: "2 days ago", new: false },
    { name: "🎯 Perfect Practice", date: "1 week ago", new: false }
  ];

  return (
    <section id="progress" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <Target className="w-4 h-4 mr-2" />
            📈 Your Amazing Progress! 📈
          </Badge>
          <h2 className="text-4xl font-bold bg-gradient-progress bg-clip-text text-transparent">
            Look How Far You've Come! 🌟
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every step forward makes you a STRONGER safety hero! Keep going - you're doing INCREDIBLE! 💪🎉
          </p>
          <div className="flex justify-center mt-6">
            <img 
              src={cartoonKidsDrills} 
              alt="Cartoon kids celebrating progress" 
              className="w-40 h-32 rounded-lg border-4 border-primary/20 object-cover"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skills Progress */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gradient-card border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <Star className="h-6 w-6 text-warning animate-spin" />
                  <span>🎯 Your Super Skills! 🎯</span>
                </CardTitle>
                <CardDescription className="text-lg">
                  You're becoming a MASTER at keeping everyone safe! Every skill level up makes you AMAZING! 🚀
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {skillCategories.map((skill, index) => (
                  <div key={index} className="space-y-3 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 bg-${skill.color}/10 text-${skill.color} rounded-lg`}>
                          {skill.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{skill.name}</h3>
                          <p className="text-sm text-primary font-medium">{skill.encouragement}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="font-bold">
                        {skill.level}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress to next level</span>
                        <span className="font-bold text-lg">{skill.progress}%</span>
                      </div>
                      <Progress value={skill.progress} className="h-3 bg-muted" />
                      <p className="text-sm text-muted-foreground">🎯 Next goal: {skill.nextGoal}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weekly Goals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-secondary" />
                  <span>🗓️ This Week's Super Challenges! 🗓️</span>
                </CardTitle>
                <CardDescription>
                  Complete these fun challenges to earn AWESOME rewards! You're doing SO WELL! 🌟
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {weeklyGoals.map((goal, index) => (
                  <div key={index} className={`p-4 rounded-lg transition-all ${
                    goal.completed 
                      ? 'bg-safety/20 border border-safety/30' 
                      : 'bg-muted/30 hover:bg-muted/50'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {goal.completed ? (
                          <CheckCircle className="h-5 w-5 text-safety" />
                        ) : (
                          <Target className="h-5 w-5 text-muted-foreground" />
                        )}
                        <span className={`font-medium ${goal.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {goal.goal}
                        </span>
                      </div>
                      <Badge variant={goal.completed ? "secondary" : "outline"}>
                        {goal.points}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <Progress value={goal.progress} className="h-2" />
                      <p className="text-sm text-primary font-medium">{goal.celebration}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Achievements */}
            <Card className="bg-gradient-achievement text-white border-0">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Award className="h-8 w-8 animate-bounce" />
                </div>
                <CardTitle className="text-xl">🏆 Latest Achievements! 🏆</CardTitle>
                <CardDescription className="text-white/90">
                  Look at all these AMAZING accomplishments! You're a STAR! ⭐
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className={`flex items-center justify-between p-3 bg-white/10 rounded-lg ${
                    achievement.new ? 'ring-2 ring-white/50 animate-pulse' : ''
                  }`}>
                    <div>
                      <p className="font-medium">{achievement.name}</p>
                      <p className="text-sm text-white/70">{achievement.date}</p>
                    </div>
                    {achievement.new && (
                      <Badge variant="secondary" className="bg-white text-primary">
                        NEW!
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Motivation Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-warning" />
                  <span>💪 You're INCREDIBLE! 💪</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-center">
                <div className="space-y-3">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <div className="text-3xl mb-2">🚀</div>
                    <p className="font-bold text-lg text-primary">Level 12 Safety Hero!</p>
                    <p className="text-sm text-muted-foreground">Only 156 XP to Level 13!</p>
                  </div>
                  <div className="p-4 bg-secondary/10 rounded-lg">
                    <div className="text-3xl mb-2">⚡</div>
                    <p className="font-bold">You're in the TOP 5%</p>
                    <p className="text-sm text-muted-foreground">of all safety champions!</p>
                  </div>
                  <div className="p-4 bg-warning/10 rounded-lg">
                    <div className="text-3xl mb-2">🎯</div>
                    <p className="font-bold">7-day streak!</p>
                    <p className="text-sm text-muted-foreground">Keep practicing daily!</p>
                  </div>
                </div>
                <Button variant="hero" size="lg" className="w-full">
                  <Trophy className="mr-2 h-5 w-5" />
                  Continue Your Journey! 🌟
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgressTracker;