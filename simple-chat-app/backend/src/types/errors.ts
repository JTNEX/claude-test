/**
 * Base application error class
 */
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Authentication and Authorization Errors
 */
export class AuthError extends AppError {
  constructor(message: string, code: string = 'AUTH_ERROR', statusCode: number = 401) {
    super(message, code, statusCode);
  }
}

export class InvalidCredentialsError extends AuthError {
  constructor(message: string = 'Invalid username or password') {
    super(message, 'INVALID_CREDENTIALS', 401);
  }
}

export class InvalidTokenError extends AuthError {
  constructor(message: string = 'Invalid or expired token') {
    super(message, 'INVALID_TOKEN', 401);
  }
}

export class UserAlreadyExistsError extends AuthError {
  constructor(message: string = 'Username already exists') {
    super(message, 'USER_ALREADY_EXISTS', 409);
  }
}

export class UnauthorizedError extends AuthError {
  constructor(message: string = 'Unauthorized access') {
    super(message, 'UNAUTHORIZED', 401);
  }
}

/**
 * Message-related Errors
 */
export class MessageError extends AppError {
  constructor(message: string, code: string = 'MESSAGE_ERROR', statusCode: number = 400) {
    super(message, code, statusCode);
  }
}

export class EmptyMessageError extends MessageError {
  constructor(message: string = 'Message content cannot be empty') {
    super(message, 'EMPTY_MESSAGE', 400);
  }
}

export class MessageTooLongError extends MessageError {
  constructor(message: string = 'Message exceeds maximum length of 1000 characters') {
    super(message, 'MESSAGE_TOO_LONG', 400);
  }
}

export class MessageNotFoundError extends MessageError {
  constructor(message: string = 'Message not found') {
    super(message, 'MESSAGE_NOT_FOUND', 404);
  }
}

/**
 * Room-related Errors
 */
export class RoomError extends AppError {
  constructor(message: string, code: string = 'ROOM_ERROR', statusCode: number = 400) {
    super(message, code, statusCode);
  }
}

export class RoomAlreadyExistsError extends RoomError {
  constructor(message: string = 'Room with this name already exists') {
    super(message, 'ROOM_ALREADY_EXISTS', 409);
  }
}

export class RoomNotFoundError extends RoomError {
  constructor(message: string = 'Room not found') {
    super(message, 'ROOM_NOT_FOUND', 404);
  }
}

export class AlreadyInRoomError extends RoomError {
  constructor(message: string = 'User is already in this room') {
    super(message, 'ALREADY_IN_ROOM', 400);
  }
}

export class NotInRoomError extends RoomError {
  constructor(message: string = 'User is not in this room') {
    super(message, 'NOT_IN_ROOM', 400);
  }
}

export class InvalidRoomNameError extends RoomError {
  constructor(message: string = 'Invalid room name') {
    super(message, 'INVALID_ROOM_NAME', 400);
  }
}

/**
 * Presence-related Errors
 */
export class PresenceError extends AppError {
  constructor(message: string, code: string = 'PRESENCE_ERROR', statusCode: number = 500) {
    super(message, code, statusCode);
  }
}

export class PresenceUpdateError extends PresenceError {
  constructor(message: string = 'Failed to update presence status') {
    super(message, 'PRESENCE_UPDATE_ERROR', 500);
  }
}

/**
 * Validation Errors
 */
export class ValidationError extends AppError {
  constructor(message: string, code: string = 'VALIDATION_ERROR', statusCode: number = 400) {
    super(message, code, statusCode);
  }
}

export class InvalidInputError extends ValidationError {
  constructor(message: string = 'Invalid input provided') {
    super(message, 'INVALID_INPUT', 400);
  }
}

/**
 * Database Errors
 */
export class DatabaseError extends AppError {
  constructor(message: string, code: string = 'DATABASE_ERROR', statusCode: number = 500) {
    super(message, code, statusCode);
  }
}

export class ConnectionError extends DatabaseError {
  constructor(message: string = 'Database connection error') {
    super(message, 'CONNECTION_ERROR', 503);
  }
}

/**
 * General Errors
 */
export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 'NOT_FOUND', 404);
  }
}

export class InternalServerError extends AppError {
  constructor(message: string = 'Internal server error') {
    super(message, 'INTERNAL_SERVER_ERROR', 500);
  }
}
