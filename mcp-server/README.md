# Room Booking MCP Server

A Model Context Protocol (MCP) server that integrates with GitHub Copilot to provide meeting room booking capabilities for the Room Booking System.

## 🚀 Overview

This MCP server allows GitHub Copilot to interact with your Room Booking System through natural language commands. Users can book rooms, check availability, list bookings, and manage reservations directly through Copilot.

## ✨ Features

### Available Tools

1. **`list_rooms`** - List all available meeting rooms
2. **`get_room`** - Get detailed information about a specific room
3. **`book_room`** - Book a meeting room for a specific date and time
4. **`list_bookings`** - List upcoming bookings (with optional filters)
5. **`cancel_booking`** - Cancel an existing booking
6. **`check_availability`** - Check if a room is available for a specific time slot

### Natural Language Examples

Users can interact with the system using natural language through GitHub Copilot:

- "Show me all available meeting rooms"
- "Book Room A for tomorrow from 2 PM to 4 PM for John Doe"
- "Check if Room B is available on December 15th from 10:00 to 12:00"
- "List all bookings for next Monday"
- "Cancel booking with ID abc123"

## 🛠️ Installation

### Prerequisites

- Node.js 18.0.0 or higher
- Your Room Booking System backend running on `http://localhost:3001`

### Setup

1. **Navigate to the MCP server directory:**
   ```bash
   cd mcp-server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the TypeScript code:**
   ```bash
   npm run build
   ```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the `mcp-server` directory:

```bash
# Room Booking API URL (optional, defaults to http://localhost:3001/api)
ROOM_BOOKING_API_URL=http://localhost:3001/api
```

### GitHub Copilot Integration

To integrate with GitHub Copilot, add the MCP server to your Copilot configuration:

1. **Create or update your MCP configuration file** (usually `~/.config/mcp/config.json` or similar):

```json
{
  "mcpServers": {
    "room-booking": {
      "command": "node",
      "args": ["/path/to/Room-booking/mcp-server/dist/index.js"],
      "env": {
        "ROOM_BOOKING_API_URL": "http://localhost:3001/api"
      }
    }
  }
}
```

2. **Restart GitHub Copilot** to load the new MCP server.

## 🚀 Usage

### Running the MCP Server

#### Development Mode
```bash
npm run dev
```

#### Production Mode
```bash
npm run build
npm start
```

### Example Interactions

Once integrated with GitHub Copilot, users can:

```
User: "Show me all meeting rooms"
Copilot: [Lists all rooms with capacity and floor information]

User: "Book Room A for tomorrow 2-4 PM for John Smith john@example.com"
Copilot: [Creates booking and shows confirmation]

User: "Is Room C available on 2025-01-15 from 10:00 to 12:00?"
Copilot: [Checks availability and reports status]

User: "List all bookings for Room B"
Copilot: [Shows filtered bookings for Room B]
```

## 📝 API Reference

### Tool Schemas

#### `list_rooms`
Lists all available meeting rooms.

**Parameters:** None

**Returns:** List of rooms with ID, name, capacity, and floor.

#### `get_room`
Gets detailed information about a specific room.

**Parameters:**
- `roomId` (number): Room ID to get information for

**Returns:** Room details with current availability status.

#### `book_room`
Books a meeting room for a specific date and time.

**Parameters:**
- `roomId` (number): Room ID to book
- `date` (string): Date in YYYY-MM-DD format
- `startTime` (string): Start time in HH:MM format
- `endTime` (string): End time in HH:MM format
- `userName` (string): Name of the person booking
- `userEmail` (string): Email address of the person booking

**Returns:** Booking confirmation with details.

#### `list_bookings`
Lists upcoming bookings with optional filters.

**Parameters (all optional):**
- `roomId` (number): Filter by room ID
- `date` (string): Filter by date in YYYY-MM-DD format

**Returns:** List of upcoming bookings.

#### `cancel_booking`
Cancels an existing booking.

**Parameters:**
- `bookingId` (string): ID of the booking to cancel

**Returns:** Cancellation confirmation.

#### `check_availability`
Checks if a room is available for a specific time slot.

**Parameters:**
- `roomId` (number): Room ID to check
- `date` (string): Date in YYYY-MM-DD format
- `startTime` (string): Start time in HH:MM format
- `endTime` (string): End time in HH:MM format

**Returns:** Availability status.

## 🔧 Development

### Project Structure

```
mcp-server/
├── src/
│   ├── index.ts          # Main MCP server implementation
│   ├── api-client.ts     # Room Booking API client
│   └── types.ts          # TypeScript types and Zod schemas
├── dist/                 # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

### Building

```bash
npm run build
```

### Development with Auto-reload

```bash
npm run dev
```

### Type Safety

The MCP server uses Zod for runtime type validation and TypeScript for compile-time type safety:

- All tool arguments are validated using Zod schemas
- API responses are typed using TypeScript interfaces
- Error handling provides clear, user-friendly messages

## 🔒 Security Considerations

- **Input Validation**: All user inputs are validated using Zod schemas
- **API Timeouts**: API calls have 10-second timeouts to prevent hanging
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Data Sanitization**: Email validation and string length limits

## 🐛 Troubleshooting

### Common Issues

1. **"Cannot connect to API"**
   - Ensure your Room Booking backend is running on `http://localhost:3001`
   - Check the `ROOM_BOOKING_API_URL` environment variable

2. **"Tool not found"**
   - Verify the MCP server is properly registered with GitHub Copilot
   - Check the configuration file path and syntax

3. **"Invalid arguments"**
   - Check that all required parameters are provided
   - Verify date/time formats (YYYY-MM-DD for dates, HH:MM for times)

### Debug Mode

Run with debug logging:
```bash
DEBUG=* npm run dev
```

## 📄 License

MIT License - see the main project's LICENSE file.

## 🤝 Contributing

Contributions are welcome! Please ensure:

1. All code follows TypeScript best practices
2. New tools include proper Zod validation schemas
3. Error handling is comprehensive
4. Documentation is updated for new features

## 🔗 Integration with Room Booking System

This MCP server connects to the existing Room Booking System backend:

- **Backend API**: Communicates with `http://localhost:3001/api`
- **Data Consistency**: Uses the same data models and validation rules
- **Real-time**: Provides up-to-date information from the booking system
- **Error Handling**: Forwards API error codes and messages to users
