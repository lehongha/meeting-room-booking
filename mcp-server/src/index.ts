#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  CallToolResult,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { RoomBookingApiClient } from './api-client.js';
import {
  ListRoomsArgsSchema,
  GetRoomArgsSchema,
  BookRoomArgsSchema,
  ListBookingsArgsSchema,
  CancelBookingArgsSchema,
  CheckAvailabilityArgsSchema,
} from './types.js';

class RoomBookingMCPServer {
  private server: Server;
  private apiClient: RoomBookingApiClient;

  constructor() {
    this.server = new Server(
      {
        name: 'room-booking-mcp-server',
        version: '1.0.0',
      }
    );

    // Initialize API client with configurable base URL
    const apiBaseUrl = process.env.ROOM_BOOKING_API_URL || 'http://localhost:3001/api';
    this.apiClient = new RoomBookingApiClient(apiBaseUrl);

    this.setupToolHandlers();
  }

  private setupToolHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'list_rooms',
            description: 'List all available meeting rooms with their details (capacity, floor, etc.)',
            inputSchema: {
              type: 'object',
              properties: {},
              required: [],
            },
          },
          {
            name: 'get_room',
            description: 'Get detailed information about a specific meeting room by ID',
            inputSchema: {
              type: 'object',
              properties: {
                roomId: {
                  type: 'number',
                  description: 'The ID of the room to get information for',
                  minimum: 1,
                },
              },
              required: ['roomId'],
            },
          },
          {
            name: 'book_room',
            description: 'Book a meeting room for a specific date and time',
            inputSchema: {
              type: 'object',
              properties: {
                roomId: {
                  type: 'number',
                  description: 'The ID of the room to book',
                  minimum: 1,
                },
                date: {
                  type: 'string',
                  description: 'The date for the booking in YYYY-MM-DD format',
                  pattern: '^\\d{4}-\\d{2}-\\d{2}$',
                },
                startTime: {
                  type: 'string',
                  description: 'The start time in HH:MM format (24-hour)',
                  pattern: '^\\d{2}:\\d{2}$',
                },
                endTime: {
                  type: 'string',
                  description: 'The end time in HH:MM format (24-hour)',
                  pattern: '^\\d{2}:\\d{2}$',
                },
                userName: {
                  type: 'string',
                  description: 'The name of the person booking the room',
                  minLength: 1,
                },
                userEmail: {
                  type: 'string',
                  description: 'The email address of the person booking the room',
                  format: 'email',
                },
              },
              required: ['roomId', 'date', 'startTime', 'endTime', 'userName', 'userEmail'],
            },
          },
          {
            name: 'list_bookings',
            description: 'List all upcoming bookings, optionally filtered by room or date',
            inputSchema: {
              type: 'object',
              properties: {
                roomId: {
                  type: 'number',
                  description: 'Optional: Filter bookings by room ID',
                  minimum: 1,
                },
                date: {
                  type: 'string',
                  description: 'Optional: Filter bookings by date in YYYY-MM-DD format',
                  pattern: '^\\d{4}-\\d{2}-\\d{2}$',
                },
              },
              required: [],
            },
          },
          {
            name: 'cancel_booking',
            description: 'Cancel an existing booking by booking ID',
            inputSchema: {
              type: 'object',
              properties: {
                bookingId: {
                  type: 'string',
                  description: 'The ID of the booking to cancel',
                  minLength: 1,
                },
              },
              required: ['bookingId'],
            },
          },
          {
            name: 'check_availability',
            description: 'Check if a room is available for a specific date and time slot',
            inputSchema: {
              type: 'object',
              properties: {
                roomId: {
                  type: 'number',
                  description: 'The ID of the room to check',
                  minimum: 1,
                },
                date: {
                  type: 'string',
                  description: 'The date to check in YYYY-MM-DD format',
                  pattern: '^\\d{4}-\\d{2}-\\d{2}$',
                },
                startTime: {
                  type: 'string',
                  description: 'The start time in HH:MM format (24-hour)',
                  pattern: '^\\d{2}:\\d{2}$',
                },
                endTime: {
                  type: 'string',
                  description: 'The end time in HH:MM format (24-hour)',
                  pattern: '^\\d{2}:\\d{2}$',
                },
              },
              required: ['roomId', 'date', 'startTime', 'endTime'],
            },
          },
        ] satisfies Tool[],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'list_rooms':
            return await this.handleListRooms(args);
          
          case 'get_room':
            return await this.handleGetRoom(args);
          
          case 'book_room':
            return await this.handleBookRoom(args);
          
          case 'list_bookings':
            return await this.handleListBookings(args);
          
          case 'cancel_booking':
            return await this.handleCancelBooking(args);
          
          case 'check_availability':
            return await this.handleCheckAvailability(args);
          
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${errorMessage}`,
            },
          ],
          isError: true,
        } satisfies CallToolResult;
      }
    });
  }

  private async handleListRooms(args: unknown): Promise<CallToolResult> {
    ListRoomsArgsSchema.parse(args);
    
    const rooms = await this.apiClient.getRooms();
    
    const roomsList = rooms.map(room => 
      `🏢 **${room.name}**\n` +
      `   📍 Floor ${room.floor}\n` +
      `   👥 Capacity: ${room.capacity} people\n` +
      `   🆔 ID: ${room.id}`
    ).join('\n\n');
    
    return {
      content: [
        {
          type: 'text',
          text: `📋 **Available Meeting Rooms**\n\n${roomsList}`,
        },
      ],
      isError: false,
    };
  }

  private async handleGetRoom(args: unknown): Promise<CallToolResult> {
    const { roomId } = GetRoomArgsSchema.parse(args);
    
    const roomWithAvailability = await this.apiClient.getRoomWithAvailability(roomId);
    
    const availabilityStatus = roomWithAvailability.isAvailable 
      ? '✅ Available' 
      : `❌ Occupied${roomWithAvailability.nextAvailable ? ` (Next available: ${roomWithAvailability.nextAvailable})` : ''}`;
    
    return {
      content: [
        {
          type: 'text',
          text: `🏢 **${roomWithAvailability.name}** (ID: ${roomWithAvailability.id})\n\n` +
                `📍 **Floor:** ${roomWithAvailability.floor}\n` +
                `👥 **Capacity:** ${roomWithAvailability.capacity} people\n` +
                `📅 **Status:** ${availabilityStatus}`,
        },
      ],
      isError: false,
    };
  }

  private async handleBookRoom(args: unknown): Promise<CallToolResult> {
    const bookingRequest = BookRoomArgsSchema.parse(args);
    
    // First check if the room exists
    await this.apiClient.getRoom(bookingRequest.roomId);
    
    // Check availability
    const isAvailable = await this.apiClient.checkAvailability(
      bookingRequest.roomId,
      bookingRequest.date,
      bookingRequest.startTime,
      bookingRequest.endTime
    );
    
    if (!isAvailable) {
      return {
        content: [
          {
            type: 'text',
            text: `❌ **Booking Failed**\n\nThe requested time slot is not available. Please choose a different time.`,
          },
        ],
        isError: true,
      };
    }
    
    // Create the booking
    const booking = await this.apiClient.createBooking(bookingRequest);
    
    const room = await this.apiClient.getRoom(bookingRequest.roomId);
    
    return {
      content: [
        {
          type: 'text',
          text: `✅ **Booking Confirmed**\n\n` +
                `🏢 **Room:** ${room.name}\n` +
                `📅 **Date:** ${booking.date}\n` +
                `⏰ **Time:** ${booking.startTime} - ${booking.endTime}\n` +
                `👤 **Booked by:** ${booking.userName} (${booking.userEmail})\n` +
                `🆔 **Booking ID:** ${booking.id}`,
        },
      ],
      isError: false,
    };
  }

  private async handleListBookings(args: unknown): Promise<CallToolResult> {
    const filter = ListBookingsArgsSchema.parse(args);
    
    const bookings = await this.apiClient.getBookings(filter);
    
    if (bookings.length === 0) {
      return {
        content: [
          {
            type: 'text',
            text: '📅 **No upcoming bookings found.**',
          },
        ],
        isError: false,
      };
    }
    
    const rooms = await this.apiClient.getRooms();
    const roomMap = new Map(rooms.map(room => [room.id, room.name]));
    
    const bookingsList = bookings.map(booking => {
      const roomName = roomMap.get(booking.roomId) || `Room ${booking.roomId}`;
      return `🏢 **${roomName}**\n` +
             `📅 ${booking.date} | ⏰ ${booking.startTime} - ${booking.endTime}\n` +
             `👤 ${booking.userName} (${booking.userEmail})\n` +
             `🆔 ${booking.id}`;
    }).join('\n\n');
    
    return {
      content: [
        {
          type: 'text',
          text: `📋 **Upcoming Bookings**\n\n${bookingsList}`,
        },
      ],
      isError: false,
    };
  }

  private async handleCancelBooking(args: unknown): Promise<CallToolResult> {
    const { bookingId } = CancelBookingArgsSchema.parse(args);
    
    await this.apiClient.cancelBooking(bookingId);
    
    return {
      content: [
        {
          type: 'text',
          text: `✅ **Booking Cancelled**\n\nBooking ${bookingId} has been successfully cancelled.`,
        },
      ],
      isError: false,
    };
  }

  private async handleCheckAvailability(args: unknown): Promise<CallToolResult> {
    const { roomId, date, startTime, endTime } = CheckAvailabilityArgsSchema.parse(args);
    
    const room = await this.apiClient.getRoom(roomId);
    const isAvailable = await this.apiClient.checkAvailability(roomId, date, startTime, endTime);
    
    const status = isAvailable ? '✅ Available' : '❌ Not Available';
    const emoji = isAvailable ? '✅' : '❌';
    
    return {
      content: [
        {
          type: 'text',
          text: `${emoji} **Availability Check**\n\n` +
                `🏢 **Room:** ${room.name}\n` +
                `📅 **Date:** ${date}\n` +
                `⏰ **Time:** ${startTime} - ${endTime}\n` +
                `📊 **Status:** ${status}`,
        },
      ],
      isError: false,
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Room Booking MCP Server running on stdio');
  }
}

// Start the server
const server = new RoomBookingMCPServer();
server.run().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
