// Result type and utilities
export {
  Result,
  Ok,
  Err,
  isOk,
  isErr,
  unwrap,
  unwrapOr,
  map,
  mapErr,
} from './result';

// Error types
export {
  AppError,
  AuthError,
  InvalidCredentialsError,
  InvalidTokenError,
  UserAlreadyExistsError,
  UnauthorizedError,
  MessageError,
  EmptyMessageError,
  MessageTooLongError,
  MessageNotFoundError,
  RoomError,
  RoomAlreadyExistsError,
  RoomNotFoundError,
  AlreadyInRoomError,
  NotInRoomError,
  InvalidRoomNameError,
  PresenceError,
  PresenceUpdateError,
  ValidationError,
  InvalidInputError,
  DatabaseError,
  ConnectionError,
  NotFoundError,
  InternalServerError,
} from './errors';

// Response types
export {
  SuccessResponse,
  ErrorResponse,
  ApiResponse,
  createSuccessResponse,
  createErrorResponse,
  createGenericErrorResponse,
  isSuccessResponse,
  isErrorResponse,
} from './response';
