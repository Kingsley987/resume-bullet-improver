# Design Document

## Overview

The Resume Bullet Point Improver is a single-page web application built with modern web technologies. The system consists of a responsive frontend interface that communicates with an AI service to enhance resume bullet points. The architecture prioritizes simplicity, speed, and privacy while maintaining professional-grade output quality.

The application will be built using HTML, CSS, and JavaScript for the frontend, with integration to an AI API (such as OpenAI's GPT API) for text improvement. The design emphasizes client-side processing where possible, minimal data persistence, and a clean, intuitive user interface.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────┐
│         User's Browser                   │
│  ┌───────────────────────────────────┐  │
│  │     Frontend Application          │  │
│  │  - Input Form                     │  │
│  │  - Validation Logic               │  │
│  │  - UI State Management            │  │
│  │  - Output Display                 │  │
│  └───────────┬───────────────────────┘  │
└──────────────┼──────────────────────────┘
               │ HTTPS
               ▼
┌──────────────────────────────────────────┐
│      Backend API Server                  │
│  ┌────────────────────────────────────┐  │
│  │   API Endpoint Handler             │  │
│  │   - Request Validation             │  │
│  │   - Rate Limiting                  │  │
│  │   - Error Handling                 │  │
│  └────────┬───────────────────────────┘  │
└───────────┼──────────────────────────────┘
            │ API Call
            ▼
┌──────────────────────────────────────────┐
│      AI Service (e.g., OpenAI)           │
│  - Text Processing                       │
│  - Grammar & Style Enhancement           │
│  - Professional Tone Optimization        │
└──────────────────────────────────────────┘
```

### Technology Stack

**Frontend:**
- HTML5 for semantic structure
- CSS3 with Flexbox/Grid for responsive layout
- Vanilla JavaScript for interactivity and API communication
- No framework dependencies to minimize complexity

**Backend:**
- Node.js with Express.js for API server
- Environment variables for API key management
- CORS configuration for secure cross-origin requests

**AI Integration:**
- OpenAI API (GPT-3.5-turbo or GPT-4) for text improvement
- Structured prompts for consistent output quality

## Components and Interfaces

### Frontend Components

#### 1. Input Component
- Text area for bullet point input
- Character counter (max 500 characters)
- Optional dropdown for job role selection
- Submit button with loading state
- Real-time validation feedback

#### 2. Output Component
- Display area for improved bullet point
- Copy-to-clipboard button
- Success/error message display
- Clear visual separation from input

#### 3. Validation Component
- Client-side input validation
- Error message rendering
- Input sanitization

#### 4. API Client
- HTTP request handling
- Timeout management (10 second limit)
- Error response processing
- Loading state management

### Backend Components

#### 1. API Endpoint Handler
```javascript
POST /api/improve
Request Body: {
  bulletPoint: string,
  jobRole?: string
}
Response: {
  improved: string,
  success: boolean,
  error?: string
}
```

#### 2. AI Service Integration
- Prompt construction with role context
- API call management
- Response parsing and validation
- Error handling for API failures

#### 3. Validation Middleware
- Input length validation
- Content sanitization
- Rate limiting per IP address

## Data Models

### BulletPointRequest
```typescript
interface BulletPointRequest {
  bulletPoint: string;      // 1-500 characters
  jobRole?: string;         // Optional, predefined list
}
```

### BulletPointResponse
```typescript
interface BulletPointResponse {
  improved: string;         // Enhanced bullet point
  success: boolean;         // Operation status
  error?: string;          // Error message if failed
}
```

### JobRole
```typescript
type JobRole = 
  | "Software Engineer"
  | "Product Manager"
  | "Data Scientist"
  | "Marketing Manager"
  | "Sales Representative"
  | "Designer"
  | "General";
```

### UIState
```typescript
interface UIState {
  isLoading: boolean;
  currentInput: string;
  currentOutput: string;
  errorMessage: string | null;
  selectedRole: JobRole;
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Input character acceptance
*For any* string containing alphanumeric characters, punctuation, and common symbols (within the 500 character limit), the input field should accept and store the text without rejection.
**Validates: Requirements 1.2**

### Property 2: Role context inclusion
*For any* valid bullet point and selected job role, the API request payload should include the job role field when a role is selected.
**Validates: Requirements 2.2**

### Property 3: API invocation on valid input
*For any* valid bullet point input (non-empty, within character limit), submitting the form should trigger an API call to the improvement service.
**Validates: Requirements 3.1**

### Property 4: Loading state lifecycle
*For any* improvement request, the loading indicator should be displayed immediately upon submission and removed when the response is received or an error occurs.
**Validates: Requirements 4.1, 4.4**

### Property 5: Timeout error handling
*For any* API request that exceeds 10 seconds, the system should display a timeout error message and clear the loading state.
**Validates: Requirements 4.3**

### Property 6: Output display and persistence
*For any* successful improvement response, the improved text should be displayed in the output section and remain visible until a new submission occurs.
**Validates: Requirements 5.1, 5.4**

### Property 7: Clipboard operation
*For any* displayed improved bullet point, clicking the copy button should invoke the clipboard API with the exact improved text.
**Validates: Requirements 6.2**

### Property 8: Copy success feedback
*For any* successful clipboard operation, the system should display a confirmation message.
**Validates: Requirements 6.3**

### Property 9: Copy failure handling
*For any* failed clipboard operation, the system should display an error message with alternative instructions.
**Validates: Requirements 6.4**

### Property 10: Multiple submission support
*For any* sequence of valid bullet point submissions, the system should successfully process each submission without requiring page reload.
**Validates: Requirements 7.1, 7.3**

### Property 11: Input clearing with output retention
*For any* new bullet point submission, the input field should be cleared while the previous output remains displayed until the new result arrives.
**Validates: Requirements 7.2**

### Property 12: Cross-device functionality
*For any* viewport size (mobile, tablet, desktop), all core functionality (input, submit, output, copy) should remain operational.
**Validates: Requirements 8.4**

### Property 13: State preservation during resize
*For any* viewport size change, the current input text and output text should remain unchanged.
**Validates: Requirements 8.5**

### Property 14: Error message clearing
*For any* error state followed by a valid submission, the error message should be cleared when the new request is processed successfully.
**Validates: Requirements 9.5**

### Property 15: No persistent storage
*For any* bullet point processed by the system, no data should be written to persistent storage (databases, files, or server-side sessions).
**Validates: Requirements 10.1, 10.5**

### Property 16: HTTPS enforcement
*For any* API request made by the system, the request URL should use the HTTPS protocol.
**Validates: Requirements 10.3**

### Property 17: Single bullet point enforcement
*For any* input containing multiple bullet points (detected by multiple line breaks or bullet markers), the system should either process only the first bullet point or display a validation error.
**Validates: Requirements 12.1, 12.4**

## Error Handling

### Input Validation Errors

**Empty Input:**
- Trigger: User submits without entering text
- Response: Display "Please enter a bullet point to improve"
- Recovery: User enters text and resubmits

**Character Limit Exceeded:**
- Trigger: User submits text exceeding 500 characters
- Response: Display "Bullet point exceeds 500 character limit"
- Recovery: User reduces text length and resubmits

**Multiple Bullet Points:**
- Trigger: User submits text with multiple bullet points
- Response: Display "Please enter only one bullet point at a time"
- Recovery: User removes extra bullet points and resubmits

### API and Network Errors

**AI Service Failure:**
- Trigger: AI service returns error response
- Response: Display "Unable to process request. Please try again"
- Recovery: User clicks submit again to retry

**Network Error:**
- Trigger: Network connection fails during request
- Response: Display "Connection error. Please check your internet and retry"
- Recovery: User checks connection and resubmits

**Timeout Error:**
- Trigger: Request exceeds 10 second timeout
- Response: Display "Request timed out. Please try again"
- Recovery: User resubmits the request

### Clipboard Errors

**Clipboard API Unavailable:**
- Trigger: Browser doesn't support clipboard API
- Response: Display "Copy failed. Please select and copy the text manually"
- Recovery: User manually selects and copies text

**Clipboard Permission Denied:**
- Trigger: User denies clipboard permission
- Response: Display "Clipboard access denied. Please select and copy the text manually"
- Recovery: User manually selects and copies text

### Error Handling Principles

1. **User-Friendly Messages**: All error messages use plain language and avoid technical jargon
2. **Actionable Guidance**: Each error message suggests how to resolve the issue
3. **Non-Blocking**: Errors don't prevent the user from trying again
4. **State Recovery**: System returns to a valid state after errors
5. **Error Clearing**: Error messages disappear when the user takes corrective action

## Testing Strategy

### Unit Testing Approach

The system will use **Vitest** as the testing framework for both unit tests and property-based tests. Unit tests will focus on:

**Frontend Logic:**
- Input validation functions (empty check, character limit, multiple bullet point detection)
- UI state management (loading states, error states, output display)
- API client error handling
- Clipboard functionality with mocked APIs

**Backend Logic:**
- Request validation middleware
- API endpoint handlers
- Error response formatting
- Rate limiting logic

**Example Unit Tests:**
- Test that empty input validation returns appropriate error
- Test that character counter updates correctly
- Test that API client handles 404 responses
- Test that timeout logic triggers after 10 seconds

### Property-Based Testing Approach

The system will use **fast-check** (JavaScript property-based testing library) for property-based tests. Each property-based test will:

- Run a minimum of 100 iterations with randomly generated inputs
- Be tagged with a comment referencing the specific correctness property from this design document
- Use the format: `// Feature: resume-bullet-improver, Property X: [property text]`

**Property Test Coverage:**

Each correctness property listed in the Correctness Properties section will be implemented as a single property-based test. The tests will generate:

- Random valid bullet points (various lengths, character types)
- Random job role selections
- Random viewport sizes
- Random sequences of user actions

**Example Property Tests:**
- Property 1: Generate random strings with various character types and verify acceptance
- Property 3: Generate random valid inputs and verify API calls are made
- Property 10: Generate sequences of submissions and verify all process successfully

### Integration Testing

Integration tests will verify:
- Frontend-to-backend communication
- Backend-to-AI service communication
- End-to-end user flows (input → process → output → copy)

### Test Execution Strategy

1. **Development**: Run unit tests on file save
2. **Pre-commit**: Run all unit tests and property-based tests
3. **CI/CD**: Run full test suite including integration tests
4. **Property tests**: Configure to run 100+ iterations per property

### Testing Tools

- **Vitest**: Test runner and assertion library
- **fast-check**: Property-based testing library
- **Testing Library**: DOM testing utilities for frontend
- **MSW (Mock Service Worker)**: API mocking for integration tests

## Implementation Notes

### AI Prompt Engineering

The system will use carefully crafted prompts to ensure consistent, high-quality improvements:

```
System Prompt:
You are a professional resume writer. Improve the following resume bullet point by:
1. Correcting any grammar or spelling errors
2. Using strong action verbs
3. Quantifying achievements where possible
4. Maintaining professional tone
5. Keeping the output concise (one line)

[If job role provided:]
Optimize this bullet point for a {jobRole} position.

Bullet Point: {userInput}

Return only the improved bullet point, nothing else.
```

### Rate Limiting

To prevent abuse while maintaining free access:
- Limit: 10 requests per minute per IP address
- Response: 429 Too Many Requests with retry-after header
- Client behavior: Display "Too many requests. Please wait a moment and try again"

### Security Considerations

1. **Input Sanitization**: Remove potentially harmful characters before processing
2. **API Key Protection**: Store OpenAI API key in environment variables, never expose to client
3. **CORS Configuration**: Restrict API access to known frontend domains
4. **Content Security Policy**: Implement CSP headers to prevent XSS attacks
5. **HTTPS Only**: Enforce HTTPS for all connections

### Performance Optimization

1. **Lazy Loading**: Load AI service connection only when needed
2. **Request Debouncing**: Prevent duplicate submissions during loading
3. **Minimal Dependencies**: Use vanilla JavaScript to reduce bundle size
4. **CDN Delivery**: Serve static assets from CDN for faster load times
5. **Compression**: Enable gzip compression for API responses

### Accessibility

1. **Keyboard Navigation**: Full functionality accessible via keyboard
2. **Screen Reader Support**: Proper ARIA labels and semantic HTML
3. **Focus Management**: Clear focus indicators and logical tab order
4. **Color Contrast**: WCAG AA compliant color contrast ratios
5. **Error Announcements**: Screen reader announcements for errors and success messages
