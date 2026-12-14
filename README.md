# CS-465-Full-Stack-Development
Full Stack Development course project — Travlr Getaways MEAN stack application.

# CS 465 – Full Stack Development

## Architecture

Throughout this course, I worked with multiple approaches to frontend development. The customer-facing portion of the Travlr Getaways application used Express and Handlebars to render HTML pages on the server. JavaScript was used to provide functionality and process data throughout the application. The administrative portion used Angular to create a single-page application (SPA). Unlike the Express application, the Angular SPA allows users to navigate and interact with the application without requiring a complete page reload. Angular also provides a component-based structure that makes managing more complex user interfaces easier.

MongoDB was used for the backend because its document-based structure provides flexibility when storing and retrieving trip information. Unlike a traditional relational database, MongoDB does not require a rigid table structure. Its document format also works well with JavaScript objects and the JSON data exchanged throughout the application.

## Functionality

JavaScript is a programming language used to implement application logic, while JSON is a lightweight format used to store and exchange data. JSON connects the frontend and backend by providing a consistent format for transferring information through API requests and responses. In the Travlr application, trip information could be retrieved from MongoDB through the API and displayed within the frontend.

One example of refactoring was replacing hardcoded trip information with dynamically retrieved data. Another example was separating the application into controllers, routes, models, and reusable views. Within Angular, reusable components such as the trip card helped reduce duplicated code and maintain a consistent appearance. Reusable components also make applications easier to maintain because changes can be made in one location rather than throughout multiple pages.

## Testing

Testing a full stack application requires understanding how HTTP methods, API endpoints, and security work together. GET requests retrieve information, POST requests create resources, PUT requests update existing resources, and DELETE requests remove resources. Endpoints provide specific locations through which the frontend communicates with the backend.

Throughout the project, I used Postman to test API endpoints and verify responses. Adding security introduced additional considerations because protected endpoints required valid authentication credentials. The application used JSON Web Tokens (JWTs) to authenticate administrative users and authorize protected requests. Testing authentication required verifying that valid credentials provided access while unauthorized requests were rejected. This helped demonstrate the importance of testing both successful and unsuccessful requests.

## Reflection

This course helped strengthen my understanding of how the different components of a full stack application work together. As someone already working in software development, I found it valuable to gain additional experience with technologies outside of my regular development stack. Working with Express, Angular, MongoDB, REST APIs, and JWT authentication allowed me to expand my technical knowledge and become more comfortable working across different layers of an application.

The skills I developed throughout this course include API development, database integration, frontend component design, authentication, debugging, and application architecture. These skills are directly transferable to professional software development. Completing this project also reinforced the importance of maintainable code, reusable components, and testing throughout the development process. Having experience with multiple frameworks and architectural approaches will help me become a more adaptable and marketable software engineer.
