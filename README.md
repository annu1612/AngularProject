# RentHub

A comprehensive Angular-based web application for apartment rentals, allowing landlords to post listings and tenants to find and express interest in properties.

## 📋 Project Overview

Rent-Hub is a complete frontend application built with Angular 20, featuring a modern UI with Angular Material components. The application enables users to:
- Post apartments for rent with detailed information
- Browse and search available listings
- Express interest by marking favorites
- Engage in discussions through a commenting system
- Filter listings by location, price, and amenities

## ✨ Key Features

### 1. **User Authentication**
- Secure signup and login system
- Role-based access (Landlord, Tenant, Both)
- Form validation with error handling
- Session management using localStorage

### 2. **Home Screen**
- Featured apartment carousel (auto-rotating)
- Paginated listing grid (6, 12, or 24 per page)
- Sort by: Price (Low/High), Date (Newest/Oldest)
- Quick actions: View Details, Mark as Favourite
- Responsive grid layout

### 3. **Search & Filter**
- Location-based search
- Price range filtering
- Amenity selection (WiFi, Parking, Gym, etc.)
- Real-time filter application
- Advanced filter panel

### 4. **Apartment Management**
- Create new apartment listings
- Comprehensive form with validation:
  - Basic info (Title, Description)
  - Location details (Address, City, State, ZIP)
  - Property details (Bedrooms, Bathrooms, Square Feet, Price)
  - Features (Furnished, Vegetarian Preference)
  - Amenities (Checkboxes for multiple selection)
  - Photo URLs (Multiple photos support)
  - Contact information (Email, Phone)
  - Featured listing option

### 5. **Apartment Details**
- Full property information display
- Photo gallery with navigation
- Landlord contact information
- Comments and reply system
- Nested comment threads
- Add to favourites functionality

### 6. **Favourites**
- Personal favourites list
- Quick access to saved listings
- One-click remove from favourites

### 7. **Preview & Submit (Bonus Feature) ✅**
- Preview apartment listing before submission
- Review all entered information
- Edit or confirm submission
- Photo gallery preview

### 8. **Comments System**
- Add comments to listings
- Reply to comments (nested structure)
- User attribution
- Timestamp display

## 🛠️ Technology Stack

- **Framework**: Angular 20.3.9
- **UI Library**: Angular Material 20.2.12
- **Routing**: Angular Router
- **Forms**: Reactive Forms with Validation
- **State Management**: Angular Signals
- **Storage**: LocalStorage for data persistence
- **Styling**: CSS3 with responsive design
- **Icons**: Material Icons

## 📁 Project Structure

```
src/app/
├── components/
│   ├── login/                 # Login component
│   ├── signup/                # User registration
│   ├── home/                  # Main listing page with carousel
│   ├── apartment-details/     # Detailed apartment view
│   ├── apartment-form/        # Create/edit apartment form
│   ├── preview-apartment/     # Preview before submission (Bonus)
│   ├── favourites/            # User's favourite listings
│   └── navbar/                # Navigation bar
├── models/
│   ├── user.model.ts          # User interfaces
│   ├── apartment.model.ts     # Apartment interfaces
│   ├── comment.model.ts       # Comment interfaces
│   └── favourite.model.ts     # Favourite interfaces
├── services/
│   ├── auth.service.ts        # Authentication logic
│   ├── storage.service.ts     # LocalStorage operations
│   ├── apartment.service.ts   # Apartment CRUD operations
│   ├── comment.service.ts     # Comment management
│   └── favourite.service.ts   # Favourites management
├── guards/
│   └── auth.guard.ts          # Route protection
└── app.routes.ts              # Application routing
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v20 or higher)

### Installation

1. **Clone the repository**
```bash
cd Rent-hub/rent-hub-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
ng serve
```

4. **Open your browser**
Navigate to `http://localhost:4200/`

### Default Test Users
The application uses localStorage for data persistence. You'll need to create a new user through the signup form.

**Sample Signup Data:**
- Email: test@example.com
- Password: test123
- First Name: Test
- Last Name: User
- Phone: +1-234-567-8900
- Role: Tenant/Landlord/Both

## 📱 Application Screens

### 1. **Sign Up Screen**
- Collects user information
- Form validation (email format, password strength, phone pattern)
- Role selection (Landlord/Tenant/Both)

### 2. **Login Screen**
- Email and password authentication
- "Remember me" functionality via localStorage
- Redirect to home after successful login

### 3. **Home Screen**
- Featured carousel (top section)
- Search bar and sort dropdown
- Advanced filter panel (expandable)
- Apartment grid with pagination
- Quick actions on each card

### 4. **Apartment Form**
- Multi-section form
- Real-time validation
- Photo URL input with preview
- Amenity checkboxes
- Furnished/Vegetarian radio buttons
- Preview button (Bonus Feature)

### 5. **Preview Screen (Bonus)**
- Full listing preview
- Photo gallery
- Edit or Confirm options
- All details displayed as they will appear

### 6. **Apartment Details**
- Full photo gallery
- Complete property information
- Amenities list
- Comments section
- Reply functionality
- Favourite toggle button

### 7. **Favourites**
- Grid view of saved apartments
- Remove from favourites option
- Navigate to full details

## 🧪 Testing

### Unit Tests ✅

The project includes unit tests for key components and services:

1. **Component Tests**
   - Home Component (listing, filtering, pagination)
   - Login Component (form validation)
   - Apartment Form Component (form handling)

2. **Service Tests**
   - Auth Service (login, signup, logout)
   - Apartment Service (CRUD operations, filtering)
   - Storage Service (localStorage operations)

3. **Module Tests**
   - Guards (authentication)
   - Routes (navigation)

**Run Tests:**
```bash
ng test
```

**Test Coverage:**
```bash
ng test --code-coverage
```

## 🎨 Design Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px, 968px, 1400px
- Flexible grid layouts
- Touch-friendly controls

### UI/UX Enhancements
- Smooth transitions and animations
- Loading states
- Error handling with user-friendly messages
- Intuitive navigation
- Color-coded actions (primary, warn, accent)
- Material Design principles

### Accessibility
- ARIA labels
- Keyboard navigation support
- Screen reader friendly
- High contrast color schemes

## 💾 Data Persistence

The application uses **localStorage** to simulate backend persistence:

- **Users**: Stored with hashed passwords (mock implementation)
- **Apartments**: Full apartment listings with photos
- **Comments**: Hierarchical comment structure
- **Favourites**: User-specific favourite lists
- **Session**: Current user and authentication token

**LocalStorage Keys:**
- `rent_hub_users`
- `rent_hub_apartments`
- `rent_hub_comments`
- `rent_hub_favourites`
- `rent_hub_current_user`
- `rent_hub_auth_token`

## 🔒 Security Features

- Route guards (auth-protected routes)
- Form validation (client-side)
- XSS protection (Angular built-in)
- Input sanitization
- Session token management

## 📦 Build & Deployment

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

Build artifacts will be stored in the `dist/` directory.

### Deployment Options
- Firebase Hosting
- Netlify
- Vercel
- AWS S3 + CloudFront
- Azure Static Web Apps

## 🌟 Bonus Features Implemented

✅ **Preview and Submit Screen**
- Complete preview before submission
- Photo gallery preview
- All form data displayed
- Edit or confirm options

✅ **Enhanced UI/UX**
- Carousel for featured listings
- Smooth animations
- Loading states
- Responsive design

✅ **Advanced Filtering**
- Multiple filter criteria
- Real-time updates
- Clear filters option

## 📝 Form Validations

All forms include comprehensive validation:
- **Email**: Valid email format
- **Password**: Minimum 6 characters
- **Phone**: International format (+1-234-567-8900)
- **ZIP Code**: 5-digit US format
- **Title**: Minimum 10 characters
- **Description**: Minimum 50 characters
- **Numbers**: Positive values only
- **Required Fields**: All mandatory fields validated

## 🐛 Known Limitations

- No real backend integration (uses localStorage)
- Photos via URLs only (no file upload)
- No image optimization
- No email notifications
- No payment integration
- No real-time updates



## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
