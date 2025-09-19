import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Users, BookOpen, AlertTriangle, Star } from "lucide-react";
import heroMascot from "@/assets/hero-cartoon-mascot.jpg";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-background to-muted py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit animate-pulse">
                <Star className="w-4 h-4 mr-2 text-warning" />
                🦸‍♀️ Become a Safety Superhero! 🦸‍♂️
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-foreground">
                🌟 YOU Can Be a 
                <span className="bg-gradient-hero bg-clip-text text-transparent"> Safety Champion!</span> 🌟
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Join thousands of AMAZING students learning to keep everyone safe! 🚀 
                Fun games, cool drills, and super powers await! Every hero started with learning! 💪✨
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4 animate-pulse">
                🚀 Start Your Hero Journey! 🚀
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 hover:scale-105 transition-transform">
                🎯 See Amazing Demo! 🎯
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">10,000+ Students Trained</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">50+ Institutions</span>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <span className="text-sm text-muted-foreground">Real-time Alerts</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative">
              <img 
                src={heroMascot} 
                alt="Friendly safety superhero mascot encouraging students" 
                className="rounded-2xl shadow-hero w-full animate-fade-in"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl" />
              <div className="absolute -top-4 -right-4 animate-bounce">
                <div className="bg-warning text-warning-foreground px-3 py-1 rounded-full text-sm font-bold">
                  🌟 You're AMAZING! 🌟
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-emergency text-emergency-foreground p-3 rounded-full shadow-lg animate-pulse">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-safety text-safety-foreground p-3 rounded-full shadow-lg">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;