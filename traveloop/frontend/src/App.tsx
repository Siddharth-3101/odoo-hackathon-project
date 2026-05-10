import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import AuthGuard from './components/AuthGuard';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import CreateTrip from './pages/CreateTrip';
import MyTrips from './pages/MyTrips';
import ItineraryBuilder from './pages/ItineraryBuilder';
import ItineraryView from './pages/ItineraryView';
import CitySearch from './pages/CitySearch';
import ActivitySearch from './pages/ActivitySearch';
import TripBudget from './pages/TripBudget';
import PackingChecklist from './pages/PackingChecklist';
import PublicItinerary from './pages/PublicItinerary';
import UserProfile from './pages/UserProfile';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/shared/:id" element={<PublicItinerary />} />
        <Route path="/" element={<AuthGuard><Layout /></AuthGuard>}>
          <Route index element={<Dashboard />} />
          <Route path="create-trip" element={<CreateTrip />} />
          <Route path="trips" element={<MyTrips />} />
          <Route path="trips/:id/builder" element={<ItineraryBuilder />} />
          <Route path="trips/:id/view" element={<ItineraryView />} />
          <Route path="trips/:id/budget" element={<TripBudget />} />
          <Route path="budget" element={<TripBudget />} />
          <Route path="trips/:id/packing" element={<PackingChecklist />} />
          <Route path="discover" element={<CitySearch />} />
          <Route path="activities" element={<ActivitySearch />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
