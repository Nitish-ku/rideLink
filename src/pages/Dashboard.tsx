import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  LogOut, Plus, Car, MapPin, Clock, Users, DollarSign, 
  CheckCircle, XCircle, Loader2, Search 
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Ride {
  id: string;
  driver_id: string;
  pickup_location: string;
  destination: string;
  departure_time: string;
  available_seats: number;
  price: number;
  status: string;
  notes: string | null;
  created_at: string;
  profiles?: { full_name: string } | null;
}

interface RideRequest {
  id: string;
  ride_id: string;
  rider_id: string;
  status: string;
  message: string | null;
  created_at: string;
  rides?: Ride;
  profiles?: { full_name: string } | null;
}

const Dashboard = () => {
  const { user, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [activeTab, setActiveTab] = useState<"browse" | "my-rides" | "requests">("browse");
  const [rides, setRides] = useState<Ride[]>([]);
  const [myRides, setMyRides] = useState<Ride[]>([]);
  const [myRequests, setMyRequests] = useState<RideRequest[]>([]);
  const [incomingRequests, setIncomingRequests] = useState<RideRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // New ride form
  const [showNewRide, setShowNewRide] = useState(false);
  const [newRide, setNewRide] = useState({
    pickup_location: "",
    destination: "",
    departure_time: "",
    available_seats: 3,
    price: 0,
    notes: "",
  });
  const [creatingRide, setCreatingRide] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchRides();
      fetchMyRides();
      fetchMyRequests();
      fetchIncomingRequests();
    }
  }, [user]);

  const fetchRides = async () => {
    const { data, error } = await supabase
      .from("rides")
      .select("*")
      .eq("status", "open")
      .gt("departure_time", new Date().toISOString())
      .order("departure_time", { ascending: true });
    
    if (!error && data) {
      setRides(data as Ride[]);
    }
    setLoading(false);
  };

  const fetchMyRides = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("rides")
      .select("*")
      .eq("driver_id", user.id)
      .order("created_at", { ascending: false });
    
    if (!error && data) {
      setMyRides(data);
    }
  };

  const fetchMyRequests = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("ride_requests")
      .select("*, rides(*)")
      .eq("rider_id", user.id)
      .order("created_at", { ascending: false });
    
    if (!error && data) {
      setMyRequests(data as RideRequest[]);
    }
  };

  const fetchIncomingRequests = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("ride_requests")
      .select("*, rides!inner(*)")
      .eq("rides.driver_id", user.id)
      .eq("status", "pending")
      .order("created_at", { ascending: false });
    
    if (!error && data) {
      // Fetch rider profiles separately
      const requestsWithProfiles = await Promise.all(
        data.map(async (request) => {
          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("user_id", request.rider_id)
            .single();
          return { ...request, profiles: profile } as RideRequest;
        })
      );
      setIncomingRequests(requestsWithProfiles);
    }
  };

  const handleCreateRide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setCreatingRide(true);
    
    const { error } = await supabase.from("rides").insert({
      driver_id: user.id,
      pickup_location: newRide.pickup_location,
      destination: newRide.destination,
      departure_time: newRide.departure_time,
      available_seats: newRide.available_seats,
      price: newRide.price,
      notes: newRide.notes || null,
    });
    
    if (error) {
      toast({
        variant: "destructive",
        title: "Failed to create ride",
        description: error.message,
      });
    } else {
      toast({
        title: "Ride created!",
        description: "Your ride has been posted successfully.",
      });
      setShowNewRide(false);
      setNewRide({
        pickup_location: "",
        destination: "",
        departure_time: "",
        available_seats: 3,
        price: 0,
        notes: "",
      });
      fetchRides();
      fetchMyRides();
    }
    
    setCreatingRide(false);
  };

  const handleRequestRide = async (rideId: string) => {
    if (!user) return;
    
    const { error } = await supabase.from("ride_requests").insert({
      ride_id: rideId,
      rider_id: user.id,
    });
    
    if (error) {
      if (error.message.includes("duplicate")) {
        toast({
          variant: "destructive",
          title: "Already requested",
          description: "You've already requested to join this ride.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Failed to request ride",
          description: error.message,
        });
      }
    } else {
      toast({
        title: "Request sent!",
        description: "The driver will be notified of your request.",
      });
      fetchMyRequests();
    }
  };

  const handleRequestAction = async (requestId: string, action: "accepted" | "rejected") => {
    const { error } = await supabase
      .from("ride_requests")
      .update({ status: action })
      .eq("id", requestId);
    
    if (error) {
      toast({
        variant: "destructive",
        title: "Failed to update request",
        description: error.message,
      });
    } else {
      toast({
        title: action === "accepted" ? "Request accepted!" : "Request rejected",
        description: action === "accepted" 
          ? "The rider has been added to your trip." 
          : "The rider's request has been declined.",
      });
      fetchIncomingRequests();
      fetchRides();
      fetchMyRides();
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const filteredRides = rides.filter(ride => 
    ride.pickup_location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ride.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">R</span>
            </div>
            <span className="font-display text-xl font-bold text-foreground">RideLink</span>
          </a>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user?.email}
            </span>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container pt-24 pb-12">
        {/* Tab navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button 
            variant={activeTab === "browse" ? "default" : "outline"}
            onClick={() => setActiveTab("browse")}
          >
            <Search className="w-4 h-4 mr-2" />
            Browse Rides
          </Button>
          <Button 
            variant={activeTab === "my-rides" ? "default" : "outline"}
            onClick={() => setActiveTab("my-rides")}
          >
            <Car className="w-4 h-4 mr-2" />
            My Rides
          </Button>
          <Button 
            variant={activeTab === "requests" ? "default" : "outline"}
            onClick={() => setActiveTab("requests")}
          >
            <Users className="w-4 h-4 mr-2" />
            Requests
            {incomingRequests.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {incomingRequests.length}
              </Badge>
            )}
          </Button>
          
          <Dialog open={showNewRide} onOpenChange={setShowNewRide}>
            <DialogTrigger asChild>
              <Button className="ml-auto">
                <Plus className="w-4 h-4 mr-2" />
                Post a Ride
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Post a New Ride</DialogTitle>
                <DialogDescription>
                  Share your upcoming trip and find riders to split costs.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateRide} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pickup">Pickup Location</Label>
                  <Input
                    id="pickup"
                    placeholder="e.g., Downtown Station"
                    value={newRide.pickup_location}
                    onChange={(e) => setNewRide({ ...newRide, pickup_location: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    placeholder="e.g., Airport Terminal 2"
                    value={newRide.destination}
                    onChange={(e) => setNewRide({ ...newRide, destination: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departure">Departure Time</Label>
                  <Input
                    id="departure"
                    type="datetime-local"
                    value={newRide.departure_time}
                    onChange={(e) => setNewRide({ ...newRide, departure_time: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="seats">Available Seats</Label>
                    <Input
                      id="seats"
                      type="number"
                      min="1"
                      max="8"
                      value={newRide.available_seats}
                      onChange={(e) => setNewRide({ ...newRide, available_seats: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price per Seat ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={newRide.price}
                      onChange={(e) => setNewRide({ ...newRide, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any additional info about the ride..."
                    value={newRide.notes}
                    onChange={(e) => setNewRide({ ...newRide, notes: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={creatingRide}>
                  {creatingRide ? "Creating..." : "Create Ride"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Browse Rides Tab */}
        {activeTab === "browse" && (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {filteredRides.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center">
                  <Car className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No rides available right now.</p>
                  <p className="text-sm text-muted-foreground">Be the first to post a ride!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredRides.map((ride) => (
                  <Card key={ride.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-primary" />
                            {ride.pickup_location}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-1 mt-1">
                            → {ride.destination}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary">
                          ${ride.price}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(ride.departure_time)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {ride.available_seats} seats
                        </span>
                      </div>
                      {ride.notes && (
                        <p className="text-sm text-muted-foreground">{ride.notes}</p>
                      )}
                      <Button 
                        className="w-full" 
                        onClick={() => handleRequestRide(ride.id)}
                        disabled={ride.driver_id === user?.id}
                      >
                        {ride.driver_id === user?.id ? "Your Ride" : "Request to Join"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Rides Tab */}
        {activeTab === "my-rides" && (
          <div className="space-y-4">
            {myRides.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center">
                  <Car className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">You haven't posted any rides yet.</p>
                  <Button className="mt-4" onClick={() => setShowNewRide(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Post Your First Ride
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {myRides.map((ride) => (
                  <Card key={ride.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{ride.pickup_location}</CardTitle>
                          <CardDescription>→ {ride.destination}</CardDescription>
                        </div>
                        <Badge variant={ride.status === "open" ? "default" : "secondary"}>
                          {ride.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatDate(ride.departure_time)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {ride.available_seats} left
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          ${ride.price}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-8">
            {/* Incoming requests */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Incoming Requests</h2>
              {incomingRequests.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">No pending requests for your rides.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {incomingRequests.map((request) => (
                    <Card key={request.id}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">
                          {(request.profiles as any)?.full_name || "Unknown Rider"}
                        </CardTitle>
                        <CardDescription>
                          Wants to join: {request.rides?.pickup_location} → {request.rides?.destination}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleRequestAction(request.id, "accepted")}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Accept
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRequestAction(request.id, "rejected")}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Decline
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* My requests */}
            <div>
              <h2 className="text-xl font-semibold mb-4">My Requests</h2>
              {myRequests.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">You haven't requested to join any rides.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {myRequests.map((request) => (
                    <Card key={request.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">
                              {request.rides?.pickup_location} → {request.rides?.destination}
                            </CardTitle>
                            <CardDescription>
                              {request.rides?.departure_time && formatDate(request.rides.departure_time)}
                            </CardDescription>
                          </div>
                          <Badge 
                            variant={
                              request.status === "accepted" ? "default" :
                              request.status === "rejected" ? "destructive" : "secondary"
                            }
                          >
                            {request.status}
                          </Badge>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
