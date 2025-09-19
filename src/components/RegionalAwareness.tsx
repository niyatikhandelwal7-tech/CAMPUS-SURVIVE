import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Waves, Mountain, Flame, Cloud, Wind } from "lucide-react";

const RegionalAwareness = () => {
  const regions = [
    {
      icon: <Mountain className="h-6 w-6" />,
      region: "Himalayan States",
      risks: ["Earthquakes", "Landslides", "Flash Floods"],
      color: "bg-blue-50 text-blue-600",
      description: "Specialized training for seismic zones and mountain-specific emergencies"
    },
    {
      icon: <Waves className="h-6 w-6" />,
      region: "Coastal Areas",
      risks: ["Cyclones", "Tsunamis", "Storm Surges"],
      color: "bg-cyan-50 text-cyan-600",
      description: "Maritime emergency protocols and evacuation procedures"
    },
    {
      icon: <Flame className="h-6 w-6" />,
      region: "Drought-Prone Zones",
      risks: ["Wildfires", "Water Scarcity", "Heat Waves"],
      color: "bg-orange-50 text-orange-600",
      description: "Heat safety and water conservation emergency measures"
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      region: "Monsoon Regions",
      risks: ["Floods", "Lightning", "Urban Drainage"],
      color: "bg-green-50 text-green-600",
      description: "Flood safety and monsoon-related emergency response"
    },
    {
      icon: <Wind className="h-6 w-6" />,
      region: "Urban Centers",
      risks: ["Building Collapse", "Chemical Hazards", "Traffic Emergencies"],
      color: "bg-purple-50 text-purple-600",
      description: "Metropolitan emergency protocols and crowd management"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Localized Training
          </Badge>
          <h2 className="text-4xl font-bold text-foreground">
            Region-Specific Disaster Preparedness
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tailored emergency education based on your geographic location and local threat assessment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {regions.map((region, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="space-y-3">
                <div className={`w-12 h-12 rounded-lg ${region.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {region.icon}
                </div>
                <CardTitle className="text-lg text-foreground">
                  {region.region}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-muted-foreground">
                  {region.description}
                </CardDescription>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Primary Risks:</p>
                  <div className="flex flex-wrap gap-2">
                    {region.risks.map((risk, riskIndex) => (
                      <Badge key={riskIndex} variant="secondary" className="text-xs">
                        {risk}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-card p-8 rounded-2xl shadow-card">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Smart Location Detection
              </h3>
              <p className="text-muted-foreground">
                Our platform automatically identifies your institution's location and provides 
                customized training modules, emergency contacts, and evacuation plans specific 
                to your regional threats and local infrastructure.
              </p>
              <div className="flex space-x-4">
                <Button variant="hero">
                  Set Your Location
                </Button>
                <Button variant="outline">
                  View All Regions
                </Button>
              </div>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground">Detecting your location...</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-secondary rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Loading regional protocols...</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Customizing emergency contacts...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionalAwareness;