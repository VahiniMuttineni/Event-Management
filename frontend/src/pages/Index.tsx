import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";
import { Calendar, Users, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <div 
        className="relative min-h-screen flex items-center justify-center bg-gradient-subtle overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
        
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <div className="inline-block mb-4 animate-float">
            <Sparkles className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
            Welcome to EventHub
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Modern event management made beautiful and simple
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/auth">
              <Button variant="gradient" size="lg" className="text-lg px-8">
                Get Started
              </Button>
            </Link>
            <Button variant="glass" size="lg" className="text-lg px-8">
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            {[
              { icon: Calendar, title: "Discover Events", desc: "Find amazing events tailored to you" },
              { icon: Users, title: "Organize", desc: "Create and manage events effortlessly" },
              { icon: Sparkles, title: "Connect", desc: "Build your community" }
            ].map((feature, i) => (
              <div key={i} className="bg-card/80 backdrop-blur-xl p-6 rounded-2xl shadow-card border border-primary/10 hover:shadow-glow transition-all hover:-translate-y-1">
                <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
