import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini SDK lazily to avoid crashing if API key is missing
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai && process.env.GEMINI_API_KEY) {
    try {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log('Gemini AI SDK successfully initialized on the server.');
    } catch (e) {
      console.error('Failed to initialize Gemini AI Client:', e);
    }
  }
  return ai;
}

// In-Memory Database State loaded from seeded values
import {
  mockUsers,
  mockProperties,
  mockServices,
  mockBookings,
  mockReviews,
  mockChatMessages,
  mockLogs,
  mockInvoices
} from './src/data/mockData.js';

let users = [...mockUsers];
let properties = [...mockProperties];
let services = [...mockServices];
let bookings = [...mockBookings];
let reviews = [...mockReviews];
let chatMessages = [...mockChatMessages];
let logs = [...mockLogs];
let invoices = [...mockInvoices];

// Helper to push system logs
function addLog(category: 'AUTH' | 'PAYMENT' | 'PROPERTY' | 'SERVICE' | 'SYSTEM', level: 'INFO' | 'WARN' | 'ERROR', message: string) {
  const newLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    level,
    category,
    message
  };
  logs.unshift(newLog);
}

// API Routes
// 1. Auth Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, role } = req.body;
  let user = users.find(u => u.email === email);
  if (!user) {
    user = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].toUpperCase(),
      email,
      phone: '+1 (555) 123-4567',
      role: role || 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      walletBalance: 1000.00,
      isVerified: true,
      kycStatus: 'APPROVED',
      createdAt: new Date().toISOString().split('T')[0]
    };
    users.push(user);
  }
  addLog('AUTH', 'INFO', `User ${user.name} logged in successfully as ${user.role}.`);
  res.json({ success: true, user });
});

app.post('/api/auth/update-wallet', (req, res) => {
  const { userId, amount } = req.body;
  const user = users.find(u => u.id === userId);
  if (user) {
    user.walletBalance = Math.max(0, Number((user.walletBalance + amount).toFixed(2)));
    addLog('PAYMENT', 'INFO', `Wallet updated for ${user.name}. New Balance: $${user.walletBalance}`);
    res.json({ success: true, walletBalance: user.walletBalance });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// 2. Properties CRUD
app.get('/api/properties', (req, res) => {
  res.json(properties);
});

app.post('/api/properties', (req, res) => {
  const newProperty = {
    id: `prop-${Date.now()}`,
    ...req.body,
    rating: 5.0,
    reviewsCount: 0,
    areaSafetyScore: req.body.areaSafetyScore || Math.floor(Math.random() * 20) + 80,
    walkabilityScore: req.body.walkabilityScore || Math.floor(Math.random() * 20) + 80,
    noiseLevel: req.body.noiseLevel || 'Low'
  };
  properties.push(newProperty);
  addLog('PROPERTY', 'INFO', `Property listed: ${newProperty.title} by owner ${newProperty.ownerName}`);
  res.json({ success: true, property: newProperty });
});

app.delete('/api/properties/:id', (req, res) => {
  const { id } = req.params;
  properties = properties.filter(p => p.id !== id);
  addLog('PROPERTY', 'WARN', `Property with ID ${id} was deleted/deactivated.`);
  res.json({ success: true });
});

// 3. Services CRUD
app.get('/api/services', (req, res) => {
  res.json(services);
});

app.post('/api/services', (req, res) => {
  const newService = {
    id: `serv-${Date.now()}`,
    ...req.body,
    rating: 5.0,
    reviewsCount: 0
  };
  services.push(newService);
  addLog('SERVICE', 'INFO', `New service listed: ${newService.title} by provider ${newService.providerName}`);
  res.json({ success: true, service: newService });
});

// 4. Bookings Engine
app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

app.post('/api/bookings', (req, res) => {
  const { type, targetId, targetName, targetImage, userId, userName, startDate, endDate, timeSlot, amount, paymentMethod } = req.body;

  // Wallet payment check
  if (paymentMethod === 'WALLET') {
    const user = users.find(u => u.id === userId);
    if (!user || user.walletBalance < amount) {
      return res.status(400).json({ error: 'Insufficient Wallet balance.' });
    }
    user.walletBalance = Number((user.walletBalance - amount).toFixed(2));
    addLog('PAYMENT', 'INFO', `Wallet charged successfully. $${amount} for ${targetName}.`);
  }

  const newBooking = {
    id: `book-${Date.now()}`,
    type,
    targetId,
    targetName,
    targetImage,
    userId,
    userName,
    startDate,
    endDate,
    timeSlot,
    status: 'CONFIRMED' as const,
    amount,
    paymentStatus: 'PAID' as const,
    paymentMethod,
    createdAt: new Date().toISOString().split('T')[0]
  };

  bookings.unshift(newBooking);

  // Generate Invoice
  const newInvoice = {
    id: `inv-${Math.floor(Math.random() * 9000) + 1000}`,
    bookingId: newBooking.id,
    userId,
    userName,
    userEmail: users.find(u => u.id === userId)?.email || 'customer@example.com',
    targetName,
    amount,
    tax: Number((amount * 0.05).toFixed(2)),
    discount: 0,
    total: Number((amount * 1.05).toFixed(2)),
    paymentMethod: paymentMethod || 'STRIPE',
    createdAt: newBooking.createdAt
  };
  invoices.unshift(newInvoice);

  addLog('SYSTEM', 'INFO', `Booking confirmation & Invoice issued for ID: ${newBooking.id}`);
  res.json({ success: true, booking: newBooking, invoice: newInvoice });
});

app.post('/api/bookings/:id/cancel', (req, res) => {
  const { id } = req.params;
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.status = 'CANCELLED';
    booking.paymentStatus = 'REFUNDED';

    // Refund wallet if charged from Wallet
    if (booking.paymentMethod === 'WALLET') {
      const user = users.find(u => u.id === booking.userId);
      if (user) {
        user.walletBalance = Number((user.walletBalance + booking.amount).toFixed(2));
        addLog('PAYMENT', 'INFO', `Refund processed automatically to wallet: $${booking.amount}`);
      }
    }
    addLog('SYSTEM', 'WARN', `Booking cancelled: ${id}. Status marked as REFUNDED.`);
    res.json({ success: true, booking });
  } else {
    res.status(404).json({ error: 'Booking not found' });
  }
});

// 5. Invoices & Logs
app.get('/api/invoices', (req, res) => {
  res.json(invoices);
});

app.get('/api/logs', (req, res) => {
  res.json(logs);
});

// 6. Messaging & Calling Channels
app.get('/api/messages', (req, res) => {
  res.json(chatMessages);
});

app.post('/api/messages', (req, res) => {
  const { senderId, senderName, receiverId, text, fileUrl, fileType } = req.body;
  const newMsg = {
    id: `msg-${Date.now()}`,
    senderId,
    senderName,
    receiverId,
    text,
    timestamp: new Date().toISOString(),
    fileUrl,
    fileType,
    isRead: false
  };
  chatMessages.push(newMsg);

  // Trigger simulated response from Owner/Provider after 2 seconds
  setTimeout(() => {
    const systemResponse = {
      id: `msg-${Date.now() + 1}`,
      senderId: receiverId,
      senderName: 'Second Home Assistant',
      receiverId: senderId,
      text: `Hello! Thank you for your message. I am currently away but will review your details shortly. Please feel free to schedule a quick call in the dashboard!`,
      timestamp: new Date().toISOString(),
      isRead: false
    };
    chatMessages.push(systemResponse);
  }, 2000);

  res.json({ success: true, message: newMsg });
});

// 7. AI CO-PILOT SERVICES (Gemini API Integration)
app.post('/api/ai/copilot', async (req, res) => {
  const { task, data } = req.body;
  const client = getGeminiClient();

  if (!client) {
    // Elegant heuristic local AI fallback if GEMINI_API_KEY is not configured
    return simulateAiResponse(task, data, res);
  }

  try {
    let prompt = '';
    let sysInstruction = 'You are the Elite AI Co-pilot of Second Home, a luxury, minimalist digital accommodation and home services platform. Deliver precise, professional, visually beautiful, and clean insights.';

    switch (task) {
      case 'recommendation':
        prompt = `Recommend properties for a user searching with location: "${data.location || 'Any'}", budget: "${data.budget || 'Any'}", accommodation type: "${data.type || 'Any'}". Provide a highly engaging list of top 3 suggestions, styling layout with markdown bullet points, mentioning why they fit and an "Aesthetic Match" score. Ensure it fits the premium, Airbnb-like tone.`;
        break;

      case 'rent-prediction':
        prompt = `Predict the average rental cost for a property in "${data.location || 'General City Center'}". The specs are: Type: ${data.type || 'Apartment'}, Bedrooms: ${data.bedrooms || 1}, Key Amenities requested: ${data.amenities || 'WiFi, AC'}. Return a structured analysis with: 1. Predicted rent range ($/month) 2. Influencing key factors 3. Recommended pricing strategy to maximize landlord yield. Use beautiful markdown tables.`;
        break;

      case 'budget-planner':
        prompt = `Create a smart localized monthly cost of living budget planner for a tenant living in a "${data.type || 'Co-living space'}" in "${data.location || 'Bangalore'}". Rent is $${data.rent || 400}/month. Estimate other monthly costs including standard utilities, organic maid services, smart transit, dining out, and wifi. Sum them up dynamically and suggest 3 smart budget-saving life hacks. Use clear markdown formatting.`;
        break;

      case 'safety-score':
        prompt = `Generate an advanced Area Safety, Walkability, and Livability evaluation report for the neighborhood: "${data.location || 'Koramangala, Bangalore'}". Rate from 0 to 100 on: 1. Late-night safety 2. Walkability to transit hubs 3. Noise & Ambient clutter. Present this with an overall "Zen Livability Index" and neighborhood summary.`;
        break;

      case 'fraud-detection':
        prompt = `Run an AI risk and fraud scanner on the following listing details: Title: "${data.title || 'Cheap Luxury Duplex'}", Rent: $${data.rent || 50}/month (unusually low), Deposit: $${data.deposit || 100}, Verification status: "${data.isVerified ? 'Verified' : 'Unverified landlord'}". Check for suspicious indicators (e.g. price too good to be true, unverified status, asking for deposit before visit). Return a danger score (0-100) and actionable bullet points of safety cautions.`;
        break;

      default:
        prompt = `The user is asking: "${data.message}". Provide a helpful assistant answer focused on booking, properties, or home services on Second Home. Keep it brief, incredibly polished, and professional.`;
    }

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: sysInstruction,
        temperature: 0.7,
      }
    });

    const text = response.text || 'Unable to generate insights at this moment.';
    res.json({ success: true, text });
  } catch (error: any) {
    console.error('Gemini API call failed, calling simulation fallback:', error);
    simulateAiResponse(task, data, res);
  }
});

// Local Simulation Engine for zero-key mode
function simulateAiResponse(task: string, data: any, res: any) {
  let text = '';
  switch (task) {
    case 'recommendation':
      text = `### 🌟 Smart AI Property Matches

Here are the top matches curated for your profile in **${data.location || 'Bangalore'}**:

1. **The Sterling Heights Luxury Suite** (Apartment) - **98% Aesthetic Match**
   - *Why it fits:* Matches your premium preference. Features double-height glass walls and smart locks close to major transit options.
   - *Rent:* $1,200/month

2. **Serene Co-Living PG** (PG) - **92% Budget Match**
   - *Why it fits:* Exceptional pricing with multi-cuisine buffet meals included. Perfectly located near colleges and office corridors.
   - *Rent:* $350/month

3. **Aditya Girls Luxury Hostel** (Hostel) - **89% Security Match**
   - *Why it fits:* Premium 3-tier security specifically designed for comfort and peace of mind.
   - *Rent:* $250/month`;
      break;

    case 'rent-prediction':
      const basePrice = data.type === 'Villa' ? 2500 : data.type === 'Apartment' ? 1000 : 300;
      const calculatedRent = basePrice + (Number(data.bedrooms || 1) * 150);
      text = `### 📊 AI Rental Cost Analysis & Predictor

Based on local market intelligence for **${data.location || 'Silicon Corridor'}**, here is your custom evaluation:

| Parameter | Market Trend / Detail |
| :--- | :--- |
| **Property Type** | ${data.type || 'Apartment'} |
| **Bedrooms** | ${data.bedrooms || 1} Bedrooms |
| **Average Local Rent** | $${calculatedRent - 100} - $${calculatedRent + 150} / month |
| **Landlord Yield Potential** | High (7.2% annual appreciation) |

#### 💡 Premium Recommendations to Maximize Landlord Yield:
- Install high-speed smart locks and mesh routers to command up to **12% higher rental value**.
- Offer co-working friendly desk setups, which attracts high-earning remote professionals.`;
      break;

    case 'budget-planner':
      const rentAmount = Number(data.rent || 400);
      const foodAndDrink = 150;
      const utilityBill = 60;
      const transitCost = 40;
      const serviceCost = 80;
      const totalBudget = rentAmount + foodAndDrink + utilityBill + transitCost + serviceCost;

      text = `### 💸 Localized Monthly Expense Breakdown

Estimated monthly expenses for **${data.location || 'Bangalore, IND'}**:

* **Monthly Rent:** $${rentAmount}
* **Standard Utilities (Electricity, Gas, WiFi):** $${utilityBill}
* **Food & Gourmet Grocery Delivery:** $${foodAndDrink}
* **Premium Housekeeping/Maid service:** $${serviceCost}
* **Transit & Metro Commute:** $${transitCost}
* **TOTAL ESTIMATED EXPENSES:** **$${totalBudget} / month**

#### 💡 Smart Life Hacks for Renters:
1. **Mesh Network Bundling:** Bundle high-speed internet setup with roommates to slice utility rates by up to **40%**.
2. **Weekly Subscriptions:** Subscribe to Second Home's weekly deep cleaning instead of ad-hoc bookings to unlock a **15% discount**.`;
      break;

    case 'safety-score':
      text = `### 🛡️ Neighborhood Livability & Safety Profile

Evaluation report for **${data.location || 'Koramangala, Bangalore'}**:

* **Late-Night Safety Index:** 🌟 **94 / 100** (Exceptional street lighting and 24/7 private patrolling)
* **Walkability Index:** 🚶‍♂️ **88 / 100** (Tree-lined pedestrian footpaths, 4 minutes walk to major metro lines)
* **Noise and Clutter Rating:** 🔇 **Low** (Mainly residential zoning with soundproofing tree canopies)

**Zen Livability Score:** **91 / 100 (Highly Recommended)**`;
      break;

    case 'fraud-detection':
      const isSus = Number(data.rent || 100) < 150;
      const score = isSus ? 85 : 15;
      text = `### 🚨 Second Home AI Fraud Guard Scan

We have scanned the listing detail metrics:

* **Title:** "${data.title || 'Luxury Room'}"
* **Reported Rent:** $${data.rent || 400} (Deposit: $${data.deposit || 800})
* **AI Danger Indicator Score:** **${score} / 100**

${isSus ? `#### ⚠️ Crucial Risk Flags Detected:
- **Price Anomaly:** Rent ($${data.rent}) is significantly below local average ($350+) for this category.
- **Verification Flag:** Landlord account has not finalized secondary biometric KYC validation.

#### 🔒 Landlord Cautions:
1. Do NOT transfer a deposit until you have personally visited the site or requested a 360 virtual live walkthrough.
2. Ensure you sign your rental lease exclusively inside Second Home's verified, secure signature panel.` : `#### ✅ Safe Listing Verification:
- Price perfectly aligns with local benchmarks. Landlord is fully verified with KYC.`}`;
      break;

    default:
      text = `Hello there! I am your Second Home AI Assistant. I can help recommend rental properties, predict monthly expenses, check neighbor safety indices, and schedule premier cleaning services. How can I guide you today?`;
  }
  res.json({ success: true, text });
}

// Vite and static build handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Second Home full-stack backend running on port ${PORT}`);
  });
}

startServer();
