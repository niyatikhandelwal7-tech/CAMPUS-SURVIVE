import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Calendar, 
  Award,
  Activity,
  AlertCircle 
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Overall Preparedness Score",
      value: "87%",
      change: "+12%",
      trend: "up",
      icon: <Target className="h-5 w-5" />,
      color: "primary"
    },
    {
      title: "Students Trained",
      value: "1,247",
      change: "+156",
      trend: "up",
      icon: <Users className="h-5 w-5" />,
      color: "secondary"
    },
    {
      title: "Drills Completed",
      value: "89",
      change: "+23",
      trend: "up",
      icon: <Activity className="h-5 w-5" />,
      color: "safety"
    },
    {
      title: "Response Time",
      value: "2.4m",
      change: "-0.8m",
      trend: "down",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "warning"
    }
  ];

  const recentActivities = [
    {
      activity: "Fire Drill Completed",
      class: "Class 10-A",
      score: "95%",
      time: "2 hours ago",
      status: "excellent"
    },
    {
      activity: "Earthquake Simulation",
      class: "Class 8-B",
      score: "78%",
      time: "5 hours ago",
      status: "good"
    },
    {
      activity: "Emergency Training",
      class: "Staff Meeting",
      score: "92%",
      time: "1 day ago",
      status: "excellent"
    }
  ];

  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <BarChart3 className="w-4 h-4 mr-2" />
            Analytics Dashboard
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Track Your Institution's Preparedness
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive analytics and insights to monitor training progress and emergency readiness
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between space-y-0 pb-2">
                  <div className={`p-2 bg-${stat.color}/10 text-${stat.color} rounded-lg group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                  </div>
                  <div className={`text-sm ${stat.trend === 'up' ? 'text-safety' : 'text-warning'}`}>
                    {stat.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span>Training Progress by Grade</span>
                </CardTitle>
                <CardDescription>
                  Emergency preparedness training completion across different grades
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { grade: "Grade 12", completion: 95, students: 120 },
                  { grade: "Grade 11", completion: 87, students: 135 },
                  { grade: "Grade 10", completion: 92, students: 142 },
                  { grade: "Grade 9", completion: 78, students: 128 },
                  { grade: "Grade 8", completion: 84, students: 156 }
                ].map((grade, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">{grade.grade}</span>
                      <span className="text-muted-foreground">{grade.completion}% ({grade.students} students)</span>
                    </div>
                    <Progress value={grade.completion} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-secondary" />
                  <span>Upcoming Drills & Training</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { event: "Monthly Fire Drill", date: "Tomorrow, 10:00 AM", participants: "All Students" },
                  { event: "Earthquake Simulation", date: "March 20, 2:00 PM", participants: "Grade 9-12" },
                  { event: "Staff Emergency Training", date: "March 25, 9:00 AM", participants: "Faculty & Staff" }
                ].map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{event.event}</p>
                      <p className="text-sm text-muted-foreground">{event.participants}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{event.date}</p>
                      <Badge variant="secondary" className="mt-1">Scheduled</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-info" />
                  <span>Recent Activities</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground">{activity.activity}</p>
                      <Badge 
                        variant={activity.status === 'excellent' ? 'secondary' : 'outline'}
                        className="text-xs"
                      >
                        {activity.score}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{activity.class}</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-warning" />
                  <span>Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-safety/10 rounded-lg">
                    <div className="w-8 h-8 bg-safety text-safety-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      ★
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Safety Champion</p>
                      <p className="text-sm text-muted-foreground">95%+ completion rate</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      ⚡
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Quick Responders</p>
                      <p className="text-sm text-muted-foreground">Sub-3 minute evacuations</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-warning border-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-warning">
                  <AlertCircle className="h-5 w-5" />
                  <span>Action Required</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Grade 9 requires additional flood safety training to meet compliance standards.
                </p>
                <Button variant="warning" size="sm" className="w-full">
                  Schedule Training
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-16">
          <Button variant="hero" size="lg">
            <BarChart3 className="mr-2 h-5 w-5" />
            Access Full Analytics Dashboard
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;