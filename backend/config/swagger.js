/**
 * Swagger Configuration
 * API documentation for Flight Booking Application
 */

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SkyVoyage Flight Booking API',
      version: '1.0.0',
      description: 'API documentation for SkyVoyage Flight Booking Application',
      contact: {
        name: 'API Support',
        email: 'support@skyvoyage.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000/api',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            phone: { type: 'string' }
          }
        },
        Flight: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            airline: { type: 'string' },
            airline_code: { type: 'string' },
            flight_number: { type: 'string' },
            source: { type: 'string' },
            destination: { type: 'string' },
            departure_time: { type: 'string' },
            arrival_time: { type: 'string' },
            duration: { type: 'string' },
            stops: { type: 'string' },
            price: { type: 'number' },
            cabin: { type: 'string' },
            available_seats: { type: 'integer' }
          }
        },
        Booking: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            user_id: { type: 'integer' },
            flight_id: { type: 'integer' },
            passengers: { type: 'integer' },
            total_price: { type: 'number' },
            status: { type: 'string', enum: ['confirmed', 'cancelled', 'completed'] },
            payment_status: { type: 'string', enum: ['pending', 'paid', 'refunded'] },
            booking_reference: { type: 'string' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' }
          }
        }
      }
    },
    paths: {
      '/auth/register': {
        post: {
          tags: ['Authentication'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'email', 'password'],
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', minLength: 6 },
                    phone: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            201: { description: 'User registered successfully' },
            400: { description: 'Bad request' }
          }
        }
      },
      '/auth/login': {
        post: {
          tags: ['Authentication'],
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email', 'password'],
                  properties: {
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: 'Login successful' },
            401: { description: 'Invalid credentials' }
          }
        }
      },
      '/flights': {
        get: {
          tags: ['Flights'],
          summary: 'Get all flights',
          responses: {
            200: { description: 'List of flights' }
          }
        }
      },
      '/flights/search': {
        get: {
          tags: ['Flights'],
          summary: 'Search flights',
          parameters: [
            { name: 'source', in: 'query', required: true, schema: { type: 'string' } },
            { name: 'destination', in: 'query', required: true, schema: { type: 'string' } },
            { name: 'date', in: 'query', required: true, schema: { type: 'string', format: 'date' } }
          ],
          responses: {
            200: { description: 'Search results' }
          }
        }
      },
      '/bookings': {
        post: {
          tags: ['Bookings'],
          summary: 'Create a new booking',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['flight_id', 'passengers', 'passenger_details'],
                  properties: {
                    flight_id: { type: 'integer' },
                    passengers: { type: 'integer' },
                    passenger_details: { type: 'object' }
                  }
                }
              }
            }
          },
          responses: {
            201: { description: 'Booking created' },
            401: { description: 'Unauthorized' }
          }
        },
        get: {
          tags: ['Bookings'],
          summary: 'Get user bookings',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'User bookings' },
            401: { description: 'Unauthorized' }
          }
        }
      },
      '/payments/create-intent': {
        post: {
          tags: ['Payments'],
          summary: 'Create payment intent',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['amount'],
                  properties: {
                    amount: { type: 'number' },
                    currency: { type: 'string', default: 'usd' },
                    bookingId: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: 'Payment intent created' }
          }
        }
      },
      '/health': {
        get: {
          tags: ['Health'],
          summary: 'Health check endpoint',
          responses: {
            200: { description: 'Service is healthy' }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
