# Implementation Plan

- [x] 1. Set up project structure and dependencies


  - Create directory structure for frontend and backend
  - Initialize Node.js project with package.json
  - Install Express.js, dotenv, cors for backend
  - Install Vitest and fast-check for testing
  - Create .env file for API key configuration
  - Set up basic HTML/CSS/JS structure for frontend
  - _Requirements: 11.1, 11.4_

- [x] 2. Implement input validation logic


  - Create validation functions for empty input detection
  - Create validation function for 500 character limit
  - Create validation function for multiple bullet point detection
  - Implement input sanitization to remove harmful characters
  - _Requirements: 1.3, 1.4, 12.1, 12.4_

- [ ]* 2.1 Write property test for input character acceptance
  - **Property 1: Input character acceptance**
  - **Validates: Requirements 1.2**

- [ ]* 2.2 Write property test for single bullet point enforcement
  - **Property 17: Single bullet point enforcement**
  - **Validates: Requirements 12.1, 12.4**

- [x] 3. Build frontend input interface


  - Create HTML structure with text area for bullet point input
  - Add character counter display (max 500 characters)
  - Create dropdown for optional job role selection with predefined roles
  - Add submit button with disabled state during loading
  - Implement real-time character counting
  - Style input section with responsive CSS
  - _Requirements: 1.1, 1.2, 2.1, 2.4, 8.1, 8.2, 8.3_

- [ ]* 3.1 Write unit tests for input UI components
  - Test character counter updates correctly
  - Test submit button state management
  - Test job role dropdown population
  - _Requirements: 1.1, 2.1, 2.4_

- [x] 4. Implement frontend validation and error display


  - Add client-side validation on form submission
  - Create error message display component
  - Implement error clearing on successful submission
  - Add visual feedback for validation errors
  - _Requirements: 1.3, 1.4, 9.1, 9.2, 9.5_

- [ ]* 4.1 Write property test for error message clearing
  - **Property 14: Error message clearing**
  - **Validates: Requirements 9.5**

- [x] 5. Create backend API server


  - Set up Express.js server with CORS configuration
  - Create POST /api/improve endpoint
  - Implement request body validation middleware
  - Add rate limiting middleware (10 requests per minute per IP)
  - Configure environment variable loading for API keys
  - Enable HTTPS enforcement
  - _Requirements: 3.1, 10.3_

- [ ]* 5.1 Write property test for HTTPS enforcement
  - **Property 16: HTTPS enforcement**
  - **Validates: Requirements 10.3**

- [ ]* 5.2 Write unit tests for API endpoint
  - Test request validation middleware
  - Test rate limiting logic
  - Test error response formatting
  - _Requirements: 3.1_

- [x] 6. Integrate AI service for bullet point improvement


  - Create AI service module with OpenAI API integration
  - Implement prompt construction with role-specific context
  - Add API call with timeout handling (10 second limit)
  - Parse and validate AI service responses
  - Handle AI service errors gracefully
  - _Requirements: 3.1, 4.2, 4.3_

- [ ]* 6.1 Write property test for role context inclusion
  - **Property 2: Role context inclusion**
  - **Validates: Requirements 2.2**

- [ ]* 6.2 Write property test for timeout error handling
  - **Property 5: Timeout error handling**
  - **Validates: Requirements 4.3**

- [ ]* 6.3 Write unit tests for AI service integration
  - Test prompt construction with and without job role
  - Test timeout handling
  - Test error response parsing
  - _Requirements: 3.1, 4.3_

- [x] 7. Build frontend API client


  - Create API client module for making requests to backend
  - Implement loading state management
  - Add timeout handling (10 second limit)
  - Handle network errors and display appropriate messages
  - Handle API errors (404, 500, 429) with user-friendly messages
  - _Requirements: 4.1, 4.3, 4.4, 9.3, 9.4_

- [ ]* 7.1 Write property test for API invocation
  - **Property 3: API invocation on valid input**
  - **Validates: Requirements 3.1**

- [ ]* 7.2 Write property test for loading state lifecycle
  - **Property 4: Loading state lifecycle**
  - **Validates: Requirements 4.1, 4.4**

- [ ]* 7.3 Write unit tests for API client
  - Test error handling for different HTTP status codes
  - Test timeout behavior
  - Test loading state transitions
  - _Requirements: 4.1, 4.3, 4.4, 9.3, 9.4_

- [x] 8. Implement output display component


  - Create HTML structure for output section
  - Style output section with clear visual distinction from input
  - Implement output text rendering
  - Add logic to preserve output until new submission
  - _Requirements: 5.1, 5.3, 5.4_

- [ ]* 8.1 Write property test for output display and persistence
  - **Property 6: Output display and persistence**
  - **Validates: Requirements 5.1, 5.4**

- [x] 9. Add copy-to-clipboard functionality


  - Create copy button in output section
  - Implement clipboard API integration
  - Add success confirmation message (2 second display)
  - Handle clipboard API failures with fallback instructions
  - Handle clipboard permission denials
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ]* 9.1 Write property test for clipboard operation
  - **Property 7: Clipboard operation**
  - **Validates: Requirements 6.2**

- [ ]* 9.2 Write property test for copy success feedback
  - **Property 8: Copy success feedback**
  - **Validates: Requirements 6.3**

- [ ]* 9.3 Write property test for copy failure handling
  - **Property 9: Copy failure handling**
  - **Validates: Requirements 6.4**

- [ ]* 9.4 Write unit tests for clipboard functionality
  - Test clipboard API calls with correct text
  - Test success message display
  - Test error handling when clipboard unavailable
  - _Requirements: 6.2, 6.3, 6.4_

- [x] 10. Implement multiple submission support


  - Add logic to clear input field after submission
  - Ensure submit button re-enables after completion
  - Maintain output display while accepting new input
  - Test consecutive submissions without page reload
  - _Requirements: 7.1, 7.2, 7.3_

- [ ]* 10.1 Write property test for multiple submission support
  - **Property 10: Multiple submission support**
  - **Validates: Requirements 7.1, 7.3**

- [ ]* 10.2 Write property test for input clearing with output retention
  - **Property 11: Input clearing with output retention**
  - **Validates: Requirements 7.2**

- [x] 11. Checkpoint - Ensure all tests pass


  - Ensure all tests pass, ask the user if questions arise.

- [x] 12. Implement responsive design


  - Add CSS media queries for mobile (< 768px)
  - Add CSS media queries for tablet (768px - 1024px)
  - Add CSS media queries for desktop (> 1024px)
  - Test layout at various viewport sizes
  - Ensure touch-friendly button sizes on mobile
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ]* 12.1 Write property test for cross-device functionality
  - **Property 12: Cross-device functionality**
  - **Validates: Requirements 8.4**

- [ ]* 12.2 Write property test for state preservation during resize
  - **Property 13: State preservation during resize**
  - **Validates: Requirements 8.5**

- [x] 13. Implement privacy and security measures


  - Verify no persistent storage is used (no database writes)
  - Ensure API keys are stored in environment variables only
  - Implement Content Security Policy headers
  - Add input sanitization to prevent XSS attacks
  - Verify HTTPS is enforced for all connections
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

- [ ]* 13.1 Write property test for no persistent storage
  - **Property 15: No persistent storage**
  - **Validates: Requirements 10.1, 10.5**

- [x] 14. Add accessibility features


  - Add ARIA labels to all interactive elements
  - Implement keyboard navigation support (tab order)
  - Add focus indicators for keyboard users
  - Ensure color contrast meets WCAG AA standards
  - Add screen reader announcements for errors and success
  - Test with keyboard-only navigation
  - _Requirements: 8.4_

- [ ]* 14.1 Write unit tests for accessibility
  - Test ARIA labels are present
  - Test keyboard navigation works
  - Test focus management
  - _Requirements: 8.4_

- [x] 15. Final integration and polish


  - Test complete end-to-end user flow
  - Verify all error messages display correctly
  - Ensure loading states work smoothly
  - Test on multiple browsers (Chrome, Firefox, Safari, Edge)
  - Optimize performance (minimize bundle size, enable compression)
  - Add final styling polish and animations
  - _Requirements: All_

- [x] 16. Final Checkpoint - Ensure all tests pass



  - Ensure all tests pass, ask the user if questions arise.
