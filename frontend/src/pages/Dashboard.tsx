import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Calendar, Users, Sparkles, LogOut } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/auth');
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Welcome back, {user.email}!
            </h1>
            <p className="text-muted-foreground">Role: {user.role}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10 hover:shadow-glow transition-all">
            <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-center">My Events</h3>
            <p className="text-sm text-muted-foreground text-center">View and manage your events</p>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10 hover:shadow-glow transition-all">
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-center">Discover Events</h3>
            <p className="text-sm text-muted-foreground text-center">Find new events to attend</p>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10 hover:shadow-glow transition-all">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-center">Create Event</h3>
            <p className="text-sm text-muted-foreground text-center">Organize your own events</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
