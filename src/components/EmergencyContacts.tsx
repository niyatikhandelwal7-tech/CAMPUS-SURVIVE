import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Shield, 
  Users,
  Smartphone,
  AlertTriangle 
} from "lucide-react";

const EmergencyContacts = () => {
  const emergencyServices = [
    {
      service: "Police Emergency",
      number: "100",
      type: "National",
      responseTime: "5-8 mins",
      icon: <Shield className="h-5 w-5" />,
      color: "emergency"
    },
    {
      service: "Fire Brigade",
      number: "101",
      type: "Local",
      responseTime: "4-6 mins",
      icon: <AlertTriangle className="h-5 w-5" />,
      color: "warning"
    },
    {
      service: "Medical Emergency",
      number: "108",
      type: "National",
      responseTime: "6-10 mins",
      icon: <Phone className="h-5 w-5" />,
      color: "emergency"
    },
    {
      service: "Disaster Management",
      number: "1070",
      type: "State",
      responseTime: "10-15 mins",
      icon: <MapPin className="h-5 w-5" />,
      color: "primary"
    }
  ];

  const schoolContacts = [
    {
      role: "Safety Coordinator",
      name: "Dr. Priya Sharma",
      phone: "+91 98765 43210",
      available: "24/7"
    },
    {
      role: "Principal",
      name: "Mr. Rajesh Kumar",
      phone: "+91 98765 43211",
      available: "8 AM - 6 PM"
    },
    {
      role: "Nurse",
      name: "Ms. Anita Singh",
      phone: "+91 98765 43212",
      available: "School Hours"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <Phone className="w-4 h-4 mr-2" />
            Emergency Response
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Instant Access to Help
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quick access to emergency services, school safety coordinators, and parent communication systems
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Emergency Services */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Emergency Services</h3>
              <p className="text-muted-foreground">
                One-tap access to local emergency services with automatic location sharing
              </p>
            </div>

            <div className="space-y-4">
              {emergencyServices.map((service, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 bg-${service.color}/10 text-${service.color} rounded-lg group-hover:scale-110 transition-transform`}>
                          {service.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{service.service}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{service.type}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{service.responseTime}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-foreground">{service.number}</div>
                        <Button size="sm" variant={service.color as any} className="mt-2">
                          <Phone className="h-4 w-4 mr-1" />
                          Call Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* School Contacts */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">School Safety Team</h3>
              <p className="text-muted-foreground">
                Direct contact with your institution's safety coordinators and administration
              </p>
            </div>

            <div className="space-y-4">
              {schoolContacts.map((contact, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{contact.name}</h4>
                          <p className="text-sm text-muted-foreground">{contact.role}</p>
                          <p className="text-sm text-muted-foreground">Available: {contact.available}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Emergency Communication Features */}
            <Card className="bg-gradient-emergency text-white border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Smartphone className="h-5 w-5" />
                  <span>Emergency Communication Features</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Automatic location sharing with emergency services</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Mass parent notification system</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Real-time student accountability tracking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-white/90">Multi-language emergency instructions</span>
                  </div>
                </div>
                <Button variant="secondary" className="w-full mt-4">
                  Test Emergency System
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencyContacts;