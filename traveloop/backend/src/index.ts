import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const prisma = new PrismaClient({ log: ['query', 'info', 'warn', 'error'] });
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

import bcrypt from 'bcrypt';

// --- AUTH ROUTES ---
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Email already exists' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword }
    });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });
    
    res.json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ error: 'Failed to login' });
  }
});

// --- ROUTES ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Traveloop Backend is running' });
});

// Get all trips for a specific user
app.get('/api/trips', async (req, res) => {
  try {
    const userId = req.query.userId as string;
    
    if (!userId) {
      return res.status(400).json({ error: 'userId query parameter is required' });
    }

    const trips = await prisma.trip.findMany({
      where: { userId: userId },
      include: {
        itineraries: {
          include: { activities: true }
        },
        budgets: true,
        packings: true,
        notes: true,
      }
    });
    
    res.json(trips);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch trips' });
  }
});

// Get a single trip by ID
app.get('/api/trips/:id', async (req, res) => {
  try {
    const trip = await prisma.trip.findUnique({
      where: { id: req.params.id },
      include: {
        itineraries: {
          include: { activities: true }
        }
      }
    });
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trip' });
  }
});

// Create a new trip
app.post('/api/trips', async (req, res) => {
  try {
    const { title, destination, startDate, endDate, userId, totalBudget } = req.body;
    
    const newTrip = await prisma.trip.create({
      data: {
        title,
        description: destination, 
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        userId,
        totalBudget: totalBudget ? parseFloat(totalBudget) : 50000
      }
    });
    
    res.status(201).json(newTrip);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create trip' });
  }
});

// Update a trip
app.patch('/api/trips/:id', async (req, res) => {
  try {
    const trip = await prisma.trip.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update trip' });
  }
});

// Delete a trip
app.delete('/api/trips/:id', async (req, res) => {
  try {
    await prisma.trip.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete trip' });
  }
});

// Fetch user profile
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id }
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user profile
app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { name, email }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user profile
app.delete('/api/users/:id', async (req, res) => {
  try {
    await prisma.user.delete({
      where: { id: req.params.id }
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// --- TRIP NOTES ---
app.get('/api/trips/:tripId/notes', async (req, res) => {
  const notes = await prisma.note.findMany({ where: { tripId: req.params.tripId } });
  res.json(notes);
});

app.post('/api/trips/:tripId/notes', async (req, res) => {
  const { title, content } = req.body;
  const newNote = await prisma.note.create({
    data: { title, content, tripId: req.params.tripId }
  });
  res.json(newNote);
});

app.put('/api/notes/:id', async (req, res) => {
  const { title, content } = req.body;
  const updatedNote = await prisma.note.update({
    where: { id: req.params.id },
    data: { title, content }
  });
  res.json(updatedNote);
});

app.delete('/api/notes/:id', async (req, res) => {
  await prisma.note.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

// --- PACKING ITEMS ---
app.get('/api/trips/:tripId/packing', async (req, res) => {
  const items = await prisma.packingItem.findMany({ where: { tripId: req.params.tripId } });
  res.json(items);
});

app.post('/api/trips/:tripId/packing', async (req, res) => {
  const { category, name } = req.body;
  const newItem = await prisma.packingItem.create({
    data: { category, name, tripId: req.params.tripId }
  });
  res.json(newItem);
});

app.put('/api/packing/:id', async (req, res) => {
  const { isPacked } = req.body;
  const updatedItem = await prisma.packingItem.update({
    where: { id: req.params.id },
    data: { isPacked }
  });
  res.json(updatedItem);
});

app.delete('/api/packing/:id', async (req, res) => {
  await prisma.packingItem.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

// --- ITINERARY & ACTIVITIES ---
app.get('/api/trips/:tripId/itineraries', async (req, res) => {
  const itineraries = await prisma.itinerary.findMany({ 
    where: { tripId: req.params.tripId },
    include: { activities: true }
  });
  res.json(itineraries);
});

app.post('/api/trips/:tripId/itineraries', async (req, res) => {
  const { dayIndex, date, city } = req.body;
  const newItinerary = await prisma.itinerary.create({
    data: { dayIndex, date: new Date(date), city, tripId: req.params.tripId }
  });
  res.json(newItinerary);
});

app.post('/api/itineraries/:id/activities', async (req, res) => {
  const { title, type, cost, location, startTime } = req.body;
  const newActivity = await prisma.activity.create({
    data: { title, type, cost, location, startTime: new Date(startTime), itineraryId: req.params.id }
  });
  res.json(newActivity);
});

app.put('/api/activities/:id', async (req, res) => {
  const { title, type, cost, location, startTime } = req.body;
  const updatedActivity = await prisma.activity.update({
    where: { id: req.params.id },
    data: { 
      title, 
      type, 
      cost: parseFloat(cost), 
      location, 
      startTime: new Date(startTime) 
    }
  });
  res.json(updatedActivity);
});

app.delete('/api/activities/:id', async (req, res) => {
  await prisma.activity.delete({
    where: { id: req.params.id }
  });
  res.json({ success: true });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
