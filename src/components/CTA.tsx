import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Users, 
  ArrowRight, 
  CheckCircle, 
  Phone, 
  BookOpen 
} from "lucide-react";

const CTA = () => {
  const benefits = [
    "Interactive disaster education modules",
    "Virtual drill simulations",
    "Real-time emergency alerts",
    "Comprehensive admin dashboard",
    "24/7 emergency contact system",
    "Gamified learning experience"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/90"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
            <Shield className="w-4 h-4 mr-2" />
            Join the Safety Revolution
          </Badge>
          
          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
            Ready to Make Your Institution
            <span className="block text-white/90">Disaster-Ready?</span>
          </h2>
          
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Join thousands of students and educators who are already building safer, more prepared communities 
            through our comprehensive disaster education platform.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">For Institutions</h3>
                    <p className="text-white/80">Schools & Colleges</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  {benefits.slice(0, 3).map((benefit, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-white/80" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" className="w-full">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">For Educators</h3>
                    <p className="text-white/80">Teachers & Administrators</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  {benefits.slice(3, 6).map((benefit, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-white/80" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" className="w-full">
                  Schedule Demo
                  <Phone className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 pt-8">
            <Button variant="secondary" size="lg" className="text-lg px-12 py-4">
              Get Started Now - It's Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <p className="text-white/70 text-sm">
              No credit card required • Set up in under 5 minutes • NDMA compliance included
            </p>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
    </section>
  );
};

export default CTA;