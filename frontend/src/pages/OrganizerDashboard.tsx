import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash2, BarChart3, Users, Calendar, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch events on component mount
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/events/organizer`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const mockEvents = [
    {
      id: 1,
      name: "Tech Conference 2024",
      description: "Annual technology conference",
      date: "2024-02-15",
      time: "10:00 AM",
      venue: "Convention Center",
      category: "Technology",
      status: "approved",
      registrations: 150,
      poster: "/api/placeholder/300/200",
    },
    {
      id: 2,
      name: "Music Festival",
      description: "Summer music festival",
      date: "2024-02-20",
      time: "6:00 PM",
      venue: "Central Park",
      category: "Entertainment",
      status: "pending",
      registrations: 0,
      poster: "/api/placeholder/300/200",
    },
  ];

  const handleCreateEvent = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const eventData = {
        name: (document.getElementById('event-name') as HTMLInputElement)?.value,
        description: (document.getElementById('event-description') as HTMLTextAreaElement)?.value,
        date: (document.getElementById('event-date') as HTMLInputElement)?.value,
        time: (document.getElementById('event-time') as HTMLInputElement)?.value,
        venue: (document.getElementById('event-venue') as HTMLInputElement)?.value,
        category: (document.getElementById('event-category') as HTMLInputElement)?.value,
        registrationLink: (document.getElementById('event-registration-link') as HTMLInputElement)?.value,
        poster: (document.getElementById('event-poster') as HTMLInputElement)?.value,
      };

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(eventData)
      });

      if (response.ok) {
        const newEvent = await response.json();
        setEvents([...events, newEvent.event]);
        setIsCreateDialogOpen(false);
        // Clear form
        (document.getElementById('event-name') as HTMLInputElement).value = '';
        (document.getElementById('event-description') as HTMLTextAreaElement).value = '';
        (document.getElementById('event-date') as HTMLInputElement).value = '';
        (document.getElementById('event-time') as HTMLInputElement).value = '';
        (document.getElementById('event-venue') as HTMLInputElement).value = '';
        (document.getElementById('event-registration-link') as HTMLInputElement).value = '';
        (document.getElementById('event-poster') as HTMLInputElement).value = '';
      } else {
        console.error('Failed to create event');
      }
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setIsEditDialogOpen(true);
  };

  const handleUpdateEvent = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const eventData = {
        name: (document.getElementById('edit-event-name') as HTMLInputElement)?.value,
        description: (document.getElementById('edit-event-description') as HTMLTextAreaElement)?.value,
        date: (document.getElementById('edit-event-date') as HTMLInputElement)?.value,
        time: (document.getElementById('edit-event-time') as HTMLInputElement)?.value,
        venue: (document.getElementById('edit-event-venue') as HTMLInputElement)?.value,
        category: (document.getElementById('edit-event-category') as HTMLInputElement)?.value,
        registrationLink: (document.getElementById('edit-event-registration-link') as HTMLInputElement)?.value,
        poster: (document.getElementById('edit-event-poster') as HTMLInputElement)?.value,
      };

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/events/${editingEvent._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(eventData)
      });

      if (response.ok) {
        fetchEvents();
        setIsEditDialogOpen(false);
        setEditingEvent(null);
      } else {
        console.error('Failed to update event');
      }
    } catch (error) {
      console.error('Error updating event:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalytics = (event) => {
    // TODO: Implement analytics functionality
    console.log('Analytics for event:', event);
  };

  const handleDeleteEvent = async (event) => {
    if (confirm('Are you sure you want to delete this event?')) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5001/api/events/${event._id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          setEvents(events.filter(e => e._id !== event._id));
        } else {
          console.error('Failed to delete event');
        }
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const handleStatusChange = async (event, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/events/${event._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        fetchEvents();
      }
    } catch (error) {
      console.error('Error updating event status:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/auth');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Hi {user.email?.split('@')[0]}!
            </h1>
            <p className="text-muted-foreground">Manage your events and track their success</p>
          </div>
          <div className="flex items-center gap-4">
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="event-name">Event Name</Label>
                    <Input id="event-name" placeholder="Enter event name" />
                  </div>
                  <div>
                    <Label htmlFor="event-description">Description</Label>
                    <Textarea id="event-description" placeholder="Event description" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="event-date">Date</Label>
                      <Input id="event-date" type="date" />
                    </div>
                    <div>
                      <Label htmlFor="event-time">Time</Label>
                      <Input id="event-time" type="time" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="event-venue">Venue</Label>
                    <Input id="event-venue" placeholder="Event venue" />
                  </div>
                  <div>
                    <Label htmlFor="event-category">Category</Label>
                    <Select onValueChange={(value) => (document.getElementById('event-category') as HTMLInputElement).value = value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="entertainment">Entertainment</SelectItem>
                        <SelectItem value="arts">Arts</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input id="event-category" type="hidden" />
                  </div>
                  <div>
                    <Label htmlFor="event-registration-link">Registration Link (e.g., Google Form URL)</Label>
                    <Input id="event-registration-link" placeholder="https://forms.google.com/..." />
                  </div>
                  <div>
                    <Label htmlFor="event-poster">Poster URL</Label>
                    <Input id="event-poster" placeholder="https://example.com/poster.jpg" />
                  </div>
                  <Button className="w-full" onClick={handleCreateEvent} disabled={isLoading}>
                    {isLoading ? 'Creating...' : 'Create Event'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Edit Event</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-event-name">Event Name</Label>
                    <Input id="edit-event-name" placeholder="Enter event name" defaultValue={editingEvent?.name} />
                  </div>
                  <div>
                    <Label htmlFor="edit-event-description">Description</Label>
                    <Textarea id="edit-event-description" placeholder="Event description" defaultValue={editingEvent?.description} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="edit-event-date">Date</Label>
                      <Input id="edit-event-date" type="date" defaultValue={editingEvent?.date} />
                    </div>
                    <div>
                      <Label htmlFor="edit-event-time">Time</Label>
                      <Input id="edit-event-time" type="time" defaultValue={editingEvent?.time} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="edit-event-venue">Venue</Label>
                    <Input id="edit-event-venue" placeholder="Event venue" defaultValue={editingEvent?.venue} />
                  </div>
                  <div>
                    <Label htmlFor="edit-event-category">Category</Label>
                    <Select onValueChange={(value) => (document.getElementById('edit-event-category') as HTMLInputElement).value = value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" defaultValue={editingEvent?.category} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="entertainment">Entertainment</SelectItem>
                        <SelectItem value="arts">Arts</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input id="edit-event-category" type="hidden" defaultValue={editingEvent?.category} />
                  </div>
                  <div>
                    <Label htmlFor="edit-event-registration-link">Registration Link (e.g., Google Form URL)</Label>
                    <Input id="edit-event-registration-link" placeholder="https://forms.google.com/..." defaultValue={editingEvent?.registrationLink} />
                  </div>
                  <div>
                    <Label htmlFor="edit-event-poster">Poster URL</Label>
                    <Input id="edit-event-poster" placeholder="https://example.com/poster.jpg" defaultValue={editingEvent?.poster} />
                  </div>
                  <Button className="w-full" onClick={handleUpdateEvent} disabled={isLoading}>
                    {isLoading ? 'Updating...' : 'Update Event'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button onClick={handleLogout} variant="outline">
              Logout
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10">
            <div className="flex items-center gap-4">
              <Calendar className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{events.length}</p>
                <p className="text-sm text-muted-foreground">Total Events</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10">
            <div className="flex items-center gap-4">
              <Users className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{events.reduce((sum, event) => sum + event.registrations, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Registrations</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 bg-card/80 backdrop-blur-xl border border-primary/10">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-sm text-muted-foreground">Avg. Engagement</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {(events.length > 0 ? events : mockEvents).map((event) => (
            <Card key={event.id} className="overflow-hidden bg-card/80 backdrop-blur-xl border border-primary/10">
              <img src={event.poster} alt={event.name} className="w-full h-32 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{event.name}</h3>
                  <Badge className={`${getStatusColor(event.status)} text-white`}>
                    {event.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {event.date} at {event.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    {event.venue}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {event.registrations} registrations
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditEvent(event)}>
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleAnalytics(event)}>
                    <BarChart3 className="w-4 h-4 mr-1" />
                    Analytics
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-500 hover:text-red-700" onClick={() => handleDeleteEvent(event)}>
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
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

export default OrganizerDashboard;
