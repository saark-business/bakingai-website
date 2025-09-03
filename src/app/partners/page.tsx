import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Handshake, Users } from "lucide-react";

const Partners = () => {
  const partner = {
    name: "The Hubitz",
    logo: "https://www.thehubitz.com/logo.png",
    description:
      "Discover a coworking space designed for innovators, creators and entrepreneurs",
    partnership: "Co-Working Partner",
    since: "2025",
    website: "https://www.thehubitz.com",
    services: ["Cloud Infrastructure", "Data Analytics", "Security Solutions"],
    stats: {
      projects: "5+",
      clients: "20+",
      satisfaction: "97%",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <section className="relative">
        {/* Background image */}
        <div className="relative min-h-[72vh] flex items-center">
          <img
            src="partners.jpg"
            alt="Notary stamp and documents on a desk"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/60" />

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
            <h1 className="text-4xl text-white md:text-6xl font-bold tracking-tight mb-6">
              Trusted{" "}
              <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                Partners
              </span>
            </h1>
            <p className="text-white text-base md:text-lg mb-8">
              We collaborate with industry leaders to deliver exceptional
              solutions and drive innovation together.
            </p>
            <Button
              size="lg"
              className="bg-zapier-blue text-primary-foreground  px-8 py-3"
            >
              Schedule an Appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Partner Card */}
          <div className="max-w-4xl mx-auto">
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md bg-zapier-offwhite/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl bg-background shadow-sm p-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                      <CardTitle className="text-2xl">{partner.name}</CardTitle>
                      <Badge variant="outline" className="w-fit">
                        {partner.partnership}
                      </Badge>
                    </div>
                    <CardDescription className="text-lg leading-relaxed">
                      {partner.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              {/*
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Core Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {partner.services.map((service, index) => (
                      <Badge key={index} variant="secondary" className="bg-muted hover:bg-muted/80 transition-colors">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
                 */}
              <CardContent className="relative space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {partner.stats.projects}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Joint Projects
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {partner.stats.clients}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Shared Clients
                    </div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/50">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {partner.stats.satisfaction}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Success Rate
                    </div>
                  </div>
                </div>

                {/* Partnership Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Partners since {partner.since}
                    </div>
                  </div>
                  <a href={partner.website}>
                    <Button
                      variant="outline"
                      className="group/btn hover:bg-zapier-blue hover:text-primary-foreground transition-all duration-300"
                    >
                      Visit Partner
                      <ExternalLink className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">
                Interested in Partnership?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join our network of trusted partners and let's create something
                amazing together.
              </p>
              <Button
                size="lg"
                className="bg-zapier-blue hover:bg-zapier-blue/90 text-primary-foreground"
              >
                <Handshake className="h-4 w-4 mr-2" />
                Become a Partner
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;
