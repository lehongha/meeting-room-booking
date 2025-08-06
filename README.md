# Meeting Room Booking System

A modern web-based meeting room booking system built with **React + TypeScript** frontend and **Node.js + TypeScript** backend. This system allows users to book meeting rooms, prevent conflicts, and view upcoming bookings.

## 🏗️ Architecture

- **Frontend**: React 18 + TypeScript + CSS
- **Backend**: Node.js + Express + TypeScript
- **Data Storage**: In-memory (can be easily extended to use databases)
- **API**: RESTful API with type-safe interfaces

## ✨ Features

- **Room Selection**: Choose from 5 predefined meeting rooms with different capacities and floors
- **Date & Time Selection**: Select booking date and time slots with validation
- **User Information**: Enter name and email for booking
- **Conflict Prevention**: Automatically prevents overlapping bookings for the same room
- **Booking Display**: View all upcoming bookings with filtering options
- **Real-time Updates**: Frontend automatically refreshes data after operations
- **Responsive Design**: Works on desktop and mobile devices
- **Type Safety**: Full TypeScript support for better development experience

## 🏢 Meeting Rooms Available

1. **Room A** - Capacity: 10 people, Floor 1
2. **Room B** - Capacity: 5 people, Floor 1  
3. **Room C** - Capacity: 15 people, Floor 2
4. **Room D** - Capacity: 8 people, Floor 2
5. **Room E** - Capacity: 20 people, Floor 3

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- A modern web browser

### Installation

1. **Clone/Download the project**:
   ```bash
   cd Room-booking
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

#### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
The backend server will start on `http://localhost:3001`

#### 2. Start the Frontend Development Server
```bash
cd frontend
npm start
```
The frontend will start on `http://localhost:3000` and automatically open in your browser.

### Building for Production

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
```

## 📁 Project Structure

```
Room-booking/
├── backend/                    # Node.js + TypeScript backend
│   ├── src/
│   │   ├── types/
│   │   │   └── index.ts       # Shared TypeScript interfaces
│   │   ├── services/
│   │   │   └── BookingService.ts  # Business logic
│   │   ├── routes/
│   │   │   └── api.ts         # API routes
│   │   └── server.ts          # Express server setup
│   ├── package.json
│   └── tsconfig.json
├── frontend/                   # React + TypeScript frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── BookingForm.tsx
│   │   │   ├── BookingList.tsx
│   │   │   ├── RoomCard.tsx
│   │   │   └── MessageDisplay.tsx
│   │   ├── services/
│   │   │   └── api.ts         # API service layer
│   │   ├── types/
│   │   │   └── index.ts       # TypeScript interfaces
│   │   ├── App.tsx            # Main React component
│   │   └── index.tsx          # React entry point
│   ├── package.json
│   └── tsconfig.json
├── index.html                  # Original vanilla version
├── script.js                   # Original vanilla version
├── styles.css                  # Original vanilla version
└── README.md
```

## 🔧 API Endpoints

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get room by ID

### Bookings
- `GET /api/bookings` - Get all bookings (with optional filters)
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `DELETE /api/bookings/:id` - Delete booking

### Health Check
- `GET /health` - Server health check

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev     # Start with nodemon for auto-reload
npm run build   # Build TypeScript to JavaScript
npm run watch   # Watch for TypeScript changes
```

### Frontend Development
```bash
cd frontend
npm start       # Start development server
npm run build   # Build for production
npm test        # Run tests
```

## 📝 Usage

### Making a Booking

1. **Select Room**: Choose from the available meeting rooms
2. **Pick Date**: Select the date for your meeting (today or future dates only)
3. **Set Time**: Choose start and end times (minimum 30 minutes, maximum 8 hours)
4. **Enter Details**: Provide your name and email address
5. **Submit**: Click "Book Room" to confirm your booking

### Viewing Bookings

- All upcoming bookings are displayed in the "Upcoming Bookings" section
- Use the filter controls to view bookings by specific room or date
- Bookings are sorted chronologically
- Click "Cancel Booking" to remove a booking

### Booking Rules

- **Minimum Duration**: 30 minutes
- **Maximum Duration**: 8 hours
- **No Past Bookings**: Can only book for current time or future
- **No Conflicts**: System prevents overlapping bookings for the same room
- **Required Fields**: All form fields must be completed
- **Email Validation**: Valid email format required

## 🔒 Type Safety

The project uses TypeScript throughout for better development experience:

- **Shared Types**: Common interfaces used by both frontend and backend
- **API Contracts**: Type-safe API requests and responses
- **Component Props**: Strongly typed React component properties
- **State Management**: Type-safe state updates

## 🎨 Customization

### Adding More Rooms
Edit the `meetingRooms` array in `backend/src/services/BookingService.ts`:

```typescript
const meetingRooms: Room[] = [
    { id: 6, name: "Room F", capacity: 12, floor: 3 },
    // Add more rooms here
];
```

### Modifying Booking Rules
Update validation in `backend/src/services/BookingService.ts`:
- `validateBooking()` - Change time limits, required fields
- `checkBookingConflicts()` - Modify conflict detection logic

### Styling Changes
Edit CSS files in `frontend/src/components/` to customize:
- Colors and themes
- Layout and spacing
- Responsive breakpoints

## 🔄 Migration from Vanilla Version

The original vanilla HTML/CSS/JavaScript files are preserved in the root directory:
- `index.html` - Original HTML version
- `script.js` - Original JavaScript functionality
- `styles.css` - Original CSS styling

You can still run the original version by opening `index.html` in a browser.

## 🚀 Future Enhancements

Consider these improvements for production use:

1. **Database Integration**:
   - PostgreSQL/MongoDB support
   - Data persistence
   - User management

2. **Authentication & Authorization**:
   - User login/registration
   - Role-based access control
   - JWT tokens

3. **Advanced Features**:
   - Recurring bookings
   - Email notifications
   - Calendar integration (Google Calendar, Outlook)
   - Room availability calendar view
   - Booking approval workflow

4. **DevOps & Deployment**:
   - Docker containerization
   - Environment configurations
   - CI/CD pipelines
   - Monitoring and logging

## 🧪 Testing

Add tests for both frontend and backend:

```bash
# Backend testing (add jest)
cd backend
npm install --save-dev jest @types/jest ts-jest
npm run test

# Frontend testing (included with create-react-app)
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
- Can be deployed to services like Heroku, Railway, or Vercel
- Environment variables for configuration
- Build with `npm run build`

### Frontend Deployment
- Can be deployed to Netlify, Vercel, or any static hosting
- Build with `npm run build`
- Serve the `build` folder

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**: Backend runs on 3001, frontend on 3000
2. **CORS Issues**: Backend configured for localhost:3000
3. **TypeScript Errors**: Run `npm install` in both directories
4. **Node Version**: Ensure Node.js v16+ is installed

### Environment Variables

Create `.env` files for configuration:

**Backend (.env)**:
```
PORT=3001
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**:
```
REACT_APP_API_URL=http://localhost:3001/api
```

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
