import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Trophy, 
  Medal, 
  Crown, 
  Star,
  TrendingUp,
  Award
} from "lucide-react";
import cartoonSafetyAnimals from "@/assets/cartoon-safety-animals.jpg";

const Leaderboard = () => {
  const topPerformers = [
    {
      rank: 1,
      name: "Sunshine Elementary",
      score: 98,
      badges: 15,
      avatar: "🏆",
      improvement: "+12%",
      speciality: "Fire Safety Champions"
    },
    {
      rank: 2,
      name: "Mountain View High",
      score: 95,
      badges: 12,
      avatar: "🥈",
      improvement: "+8%",
      speciality: "Earthquake Heroes"
    },
    {
      rank: 3,
      name: "Green Valley School",
      score: 92,
      badges: 10,
      avatar: "🥉",
      improvement: "+15%",
      speciality: "Flood Safety Stars"
    },
    {
      rank: 4,
      name: "River Side Academy",
      score: 89,
      badges: 9,
      avatar: "⭐",
      improvement: "+6%",
      speciality: "All-Round Safety"
    },
    {
      rank: 5,
      name: "Bright Future College",
      score: 87,
      badges: 8,
      avatar: "🌟",
      improvement: "+10%",
      speciality: "Quick Responders"
    }
  ];

  const achievements = [
    {
      title: "Safety Superstar",
      description: "Complete 100 drills with perfect scores",
      icon: <Crown className="h-5 w-5 text-warning" />,
      unlocked: 12
    },
    {
      title: "Hero Helper",
      description: "Help 50 fellow students during drills",
      icon: <Award className="h-5 w-5 text-secondary" />,
      unlocked: 8
    },
    {
      title: "Knowledge Champion",
      description: "Master all regional disaster protocols",
      icon: <Trophy className="h-5 w-5 text-primary" />,
      unlocked: 5
    }
  ];

  return (
    <section id="leaderboard" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <Trophy className="w-4 h-4 mr-2" />
            🏆 Achievement Central 🏆
          </Badge>
          <h2 className="text-4xl font-bold bg-gradient-achievement bg-clip-text text-transparent">
            Amazing Safety Champions! 🌟
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Celebrating our incredible safety heroes who are making their schools and communities safer every day! 
            You're all AMAZING! 🎉
          </p>
          <div className="flex justify-center mt-6">
            <img 
              src={cartoonSafetyAnimals} 
              alt="Cartoon safety animals cheering" 
              className="w-32 h-32 rounded-full border-4 border-primary/20"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center space-x-2 text-2xl">
                  <Trophy className="h-6 w-6 text-warning" />
                  <span>🏆 Champions Hall of Fame 🏆</span>
                </CardTitle>
                <CardDescription className="text-lg">
                  Incredible schools leading the way in disaster preparedness! You're all HEROES! 💪
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topPerformers.map((school, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                      school.rank === 1 
                        ? 'bg-gradient-achievement text-white' 
                        : school.rank <= 3 
                        ? 'bg-primary/10 border border-primary/20' 
                        : 'bg-muted/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`text-2xl ${school.rank === 1 ? 'animate-pulse' : ''}`}>
                        {school.avatar}
                      </div>
                      <div className="text-sm font-bold opacity-70">
                        #{school.rank}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-lg">{school.name}</h3>
                        {school.rank <= 3 && (
                          <Crown className="h-4 w-4 text-warning animate-bounce" />
                        )}
                      </div>
                      <p className="text-sm opacity-75">{school.speciality}</p>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-warning" />
                        <span className="font-bold text-lg">{school.score}%</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <TrendingUp className="h-3 w-3 text-secondary" />
                        <span className="text-secondary font-medium">{school.improvement}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {school.badges} badges
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Medal className="h-5 w-5 text-secondary" />
                  <span>🎯 This Week's Achievements 🎯</span>
                </CardTitle>
                <CardDescription>
                  Look at all these amazing accomplishments! Every achievement makes you stronger! 💪
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-safety/10 rounded-lg">
                    <div className="text-3xl font-bold text-safety">1,247</div>
                    <div className="text-sm text-muted-foreground">Students Trained</div>
                    <div className="text-xs text-secondary">+156 this week!</div>
                  </div>
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <div className="text-3xl font-bold text-primary">89</div>
                    <div className="text-sm text-muted-foreground">Perfect Drills</div>
                    <div className="text-xs text-secondary">+23 this week!</div>
                  </div>
                  <div className="text-center p-4 bg-warning/10 rounded-lg">
                    <div className="text-3xl font-bold text-warning">2.4m</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                    <div className="text-xs text-safety">-0.8m improved!</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements Sidebar */}
          <div className="space-y-6">
            <Card className="bg-gradient-hero text-white border-0">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                  <Crown className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">🏆 Unlock New Badges! 🏆</CardTitle>
                <CardDescription className="text-white/90">
                  Keep practicing to earn these AWESOME achievements! You're doing GREAT! 🌟
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-white/10 rounded-lg">
                    <div className="p-2 bg-white/20 rounded-lg">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{achievement.title}</p>
                      <p className="text-sm text-white/80">{achievement.description}</p>
                      <p className="text-xs text-white/60">{achievement.unlocked} schools unlocked</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-warning" />
                  <span>🎊 Fun Facts 🎊</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-primary/10 rounded-lg text-center">
                  <div className="text-2xl">🚀</div>
                  <p className="text-sm font-medium">You're 87% safer than last month!</p>
                </div>
                <div className="p-3 bg-secondary/10 rounded-lg text-center">
                  <div className="text-2xl">🌈</div>
                  <p className="text-sm font-medium">Every drill makes you a superhero!</p>
                </div>
                <div className="p-3 bg-warning/10 rounded-lg text-center">
                  <div className="text-2xl">⭐</div>
                  <p className="text-sm font-medium">Knowledge saves lives - You're AMAZING!</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;