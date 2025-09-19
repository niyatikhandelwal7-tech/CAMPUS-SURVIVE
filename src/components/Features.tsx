import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Target, 
  BarChart3, 
  Phone, 
  MapPin, 
  Gamepad2, 
  Bell, 
  Users,
  ArrowRight 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Interactive Learning Modules",
      description: "Comprehensive disaster education covering earthquakes, floods, fires, and region-specific threats with interactive content.",
      badge: "Core Feature",
      color: "primary"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Virtual Drill Simulator",
      description: "Practice emergency procedures in safe virtual environments with realistic scenarios and immediate feedback.",
      badge: "Popular",
      color: "safety"
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: "Gamified Learning",
      description: "Engaging point systems, achievement badges, and leaderboards to motivate students and track progress.",
      badge: "Engaging",
      color: "secondary"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Admin Dashboard",
      description: "Comprehensive analytics for school administrators to track preparedness scores and drill participation.",
      badge: "Analytics",
      color: "info"
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Emergency Contacts",
      description: "Instant access to local emergency services, school safety coordinators, and parent communication systems.",
      badge: "Essential",
      color: "emergency"
    },
    {
      icon: <Bell className="h-8 w-8" />,
      title: "Real-time Alerts",
      description: "Location-based early warning systems and emergency notifications for immediate threat awareness.",
      badge: "Critical",
      color: "warning"
    }
  ];

  return (
    <section id="modules" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            Platform Features
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Comprehensive Disaster Preparedness Tools
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything your institution needs to build a culture of safety and preparedness
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 border-0 bg-gradient-card">
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg bg-${feature.color}/10 text-${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
                <Button variant="ghost" className="w-full group/btn">
                  Learn More 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="hero" size="lg">
            <Users className="mr-2 h-5 w-5" />
            Join 50+ Schools Already Using DisasterReady
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;