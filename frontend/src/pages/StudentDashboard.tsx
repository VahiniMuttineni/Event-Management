import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Calendar, MapPin, Clock, Star, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [events, setEvents] = useState([]);

  // Fetch events on component mount
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/events`);
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  // Mock data for events (fallback)
  const mockEvents = [
    {
      id: 1,
      name: "Tech Conference 2024",
      date: "2024-02-15",
      time: "10:00 AM",
      venue: "Convention Center",
      category: "Technology",
      poster: "/api/placeholder/300/200",
      registered: false,
      reminder: false,
    },
    {
      id: 2,
      name: "Music Festival",
      date: "2024-02-20",
      time: "6:00 PM",
      venue: "Central Park",
      category: "Entertainment",
      poster: "/api/placeholder/300/200",
      registered: true,
      reminder: true,
    },
    {
      id: 3,
      name: "Art Workshop",
      date: "2024-02-25",
      time: "2:00 PM",
      venue: "Art Gallery",
      category: "Arts",
      poster: "/api/placeholder/300/200",
      registered: false,
      reminder: false,
    },
  ];

  const handleRegister = (event) => {
    if (event.registrationLink) {
      window.open(event.registrationLink, '_blank');
    } else {
      // Fallback: redirect to a generic registration page or show message
      alert('Registration link not available. Please contact the organizer.');
    }
  };

  const handleSetReminder = (event) => {
    // TODO: Implement reminder functionality
    console.log('Set reminder for event:', event);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/auth');
  };

  const displayEvents = events.length > 0 ? events : mockEvents;

  const filteredEvents = displayEvents.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterCategory === "all" || event.category === filterCategory)
  );

  return (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Hi {user.email?.split('@')[0]}!
            </h1>
            <p className="text-muted-foreground">Discover amazing events tailored for you</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon">
              <Bell className="w-4 h-4" />
            </Button>
            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Technology">Technology</SelectItem>
              <SelectItem value="Entertainment">Entertainment</SelectItem>
              <SelectItem value="Arts">Arts</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden bg-card/80 backdrop-blur-xl border border-primary/10 hover:shadow-glow transition-all">
              <img src={event.poster} alt={event.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{event.name}</h3>
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {event.venue}
                  </div>
                </div>
                <Badge variant="secondary" className="mb-4">{event.category}</Badge>
                <div className="flex gap-2">
                  <Button
                    variant={event.registered ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => handleRegister(event)}
                  >
                    {event.registered ? "Registered" : "Register"}
                  </Button>
                  <Button
                    variant={event.reminder ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => handleSetReminder(event)}
                  >
                    {event.reminder ? "Reminder Set" : "Set Reminder"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
