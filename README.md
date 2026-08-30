🩸 BloodConnect — Blood Donation Management System

A full-stack blood donation platform that connects hospitals with nearby blood donors based on blood compatibility, availability, and geographic distance.



🌟 Overview

BloodConnect is a Blood Donation Management System designed to make emergency blood requests faster, smarter, and more organized.

The platform connects:

🏥 Hospitals → Create blood requests and find nearby compatible donors

🩸 Donors → Register, manage availability, and receive blood request notifications

⚙️ System → Matches compatible donors based on blood group, availability, and distance

The project is currently designed to run locally and has not been deployed to a public server.

✨ Key Features

🏥 Hospital Portal

Hospital registration and login

Create normal or emergency blood requests

Select required blood group

Configure donor search radius

Find nearby compatible donors

Calculate donor distance

View donor availability

Blood inventory tracking

Request history

Dashboard updates

🩸 Donor Portal

Donor registration

Blood group management

Location-based registration

Availability toggle

Donation eligibility information

Receive blood request notifications

View notification history

Mark notifications as read

Dedicated donor dashboard

🧠 Smart Donor Matching

The matching system considers:

Blood group compatibility

Donor availability

Geographic distance

Configurable search radius

Compatible donors are filtered and prioritized based on availability and distance.

🚨 Emergency Blood Requests

Hospitals can create emergency blood requests to quickly identify nearby compatible donors.

🗺️ Location & Maps

Leaflet Maps are integrated into the dashboards to visualize donor and hospital locations and nearby donor matches.

📱 Android Application

The web application can also be packaged as an Android application using Capacitor.

📲 SMS Notifications

Optional Fast2SMS integration is available.

If no Fast2SMS API key is configured, the system automatically falls back to simulated notifications so the project can still run without an external SMS service.

🛠️ Tech Stack

Frontend

HTML5

CSS3

JavaScript

Vanilla JavaScript

Leaflet.js

Backend

Node.js

Node.js HTTP Server

REST-style API endpoints

Data Storage

JSON-based persistence

SQLite for local database support

Mobile

Capacitor

Android

APIs & Services

Leaflet Maps

Fast2SMS API (Optional)

Browser Geolocation API

Development Tools

Visual Studio Code

Git

GitHub

Android Studio

npm

🧠 System Architecture

                     ┌─────────────────────┐
                     │     BloodConnect    │
                     └──────────┬──────────┘
                                │
               ┌────────────────┴────────────────┐
               │                                 │
        ┌──────▼──────┐                   ┌──────▼──────┐
        │   Hospital  │                   │    Donor    │
        │    Portal   │                   │    Portal   │
        └──────┬──────┘                   └──────┬──────┘
               │                                 │
               └──────────────┬──────────────────┘
                              │
                     ┌────────▼────────┐
                     │    Node.js API  │
                     │     Backend     │
                     └────────┬────────┘
                              │
              ┌───────────────┼────────────────┐
              │               │                │
       ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
       │   Matching  │ │ Notification│ │    Data     │
       │   Service   │ │   Service   │ │   Storage   │
       └─────────────┘ └──────┬──────┘ └─────────────┘
                              │
                     ┌────────▼────────┐
                     │    Fast2SMS     │
                     │    (Optional)   │
                     └─────────────────┘

📁 Project Structure

BloodConnect/
│
├── android/                    # Capacitor Android project
│
├── data/                       # Local data storage
│
├── scripts/
│   └── prepare-mobile.js       # Mobile preparation script
│
├── utils/
│   ├── dataStore.js            # Data persistence utilities
│   ├── matchService.js         # Donor matching logic
│   └── smsService.js           # SMS / notification service
│
├── www/
│   ├── index.html              # Main entry page
│   ├── Landing.html            # Landing page
│   ├── donor.html              # Donor registration/login
│   ├── donor-dashboard.html    # Donor dashboard
│   ├── hospital.html           # Hospital registration/login
│   ├── hospital-dashboard.html # Hospital dashboard
│   ├── admin.html              # Admin interface
│   ├── app-config.js           # Frontend API configuration
│   ├── style.css               # Main stylesheet
│   └── landingpage.png         # Project preview
│
├── server.js                   # Node.js backend server
├── package.json                # Project dependencies and scripts
├── package-lock.json
├── capacitor.config.json       # Capacitor configuration
└── README.md

🔄 How the System Works

1. Donor Registration

A donor registers by providing information such as:

Name

Age

Weight

Blood group

Contact information

Location

The donor can also manage their availability status.

2. Hospital Creates Request

A hospital creates a blood request by specifying:

Required blood group

Number of units

Location

Search radius

Emergency or normal request

3. Donor Matching

The backend identifies suitable donors by checking:

Blood Compatibility
        ↓
Donor Availability
        ↓
Geographic Distance
        ↓
Search Radius
        ↓
Compatible Donor List

4. Notifications

Matching donors receive notifications about the blood request.

Notifications can be:

Simulated through the application

Sent using Fast2SMS when configured

5. Donor Response

The donor can view the request through the donor dashboard and manage their availability/respond accordingly.

🔗 Backend API Routes

Health

GET /health

Checks whether the backend server is running.

Donors

GET /donors

Returns registered donors.

POST /add-donor

Registers a new donor.

POST /donors/update-status

Updates donor availability.

GET /donors/nearby?lat=&lon=&bloodGroup=&radius=&available=

Finds compatible donors near a given location.

Blood Requests

GET /requests

Returns blood requests.

POST /request-blood

Creates a new blood request.

Notifications

GET /notifications?donorId=

Returns notifications for a donor.

POST /notifications/mark-read

Marks a notification as read.

SMS

POST /send-sms

Sends an SMS notification when Fast2SMS is configured.

Analytics

GET /analytics?lat=&lon=&radius=

Returns location-based donor/request analytics.

🚀 How to Run Locally

Prerequisites

Make sure you have installed:

Node.js

npm

Git

1. Clone the Repository

git clone https://github.com/Desaisamiksha01/blood-donation-management-system.git

2. Open the Project

cd blood-donation-management-system

3. Install Dependencies

npm install

4. Start the Backend

npm start

The backend will run at:

http://localhost:3002

5. Open the Frontend

Open the required HTML page from the www folder.

For example:

www/index.html

⚙️ Environment Configuration

For optional Fast2SMS integration, create a .env file:

FAST2SMS_API_KEY=your_api_key_here
DEFAULT_RADIUS_KM=8
PORT=3002

Never commit your .env file or API keys to GitHub.

If FAST2SMS_API_KEY is not configured, the application uses simulated notification results.

📱 Android Application

The project includes a Capacitor Android wrapper.

Prepare the mobile web bundle

npm run mobile:prepare

Sync web files with Android

npm run mobile:sync

Open the Android project

npm run mobile:open

Backend URLs

For a browser running on the same computer:

http://localhost:3002

For an Android emulator:

http://10.0.2.2:3002

For a physical Android device connected to the same network:

http://YOUR_COMPUTER_LAN_IP:3002

Example:

http://192.168.1.5:3002

The frontend API base URL is configured through:

app-config.js

🔐 Security Considerations

This project is primarily an academic/software demonstration.

For production deployment, additional security measures should be implemented, including:

Password hashing

JWT/session-based authentication

HTTPS

Input sanitization

Rate limiting

Secure API authentication

Database access controls

Proper secret management

Production-grade database infrastructure

📊 Project Highlights

Full-stack web application

REST-style backend APIs

Location-based donor matching

Blood compatibility logic

Configurable search radius

Emergency blood request functionality

Donor availability management

Notification system

Interactive maps

Optional SMS integration

Android application support

JSON persistence

Local SQLite support

Pure Node.js backend without Express

🎯 Learning Outcomes

Through this project, the following concepts were implemented and explored:

Frontend and backend integration

REST API development

Node.js server development

CRUD operations

JSON data persistence

SQLite database usage

Location-based services

Geolocation APIs

Distance calculation

Blood group compatibility logic

Asynchronous JavaScript

API communication using Fetch

Mobile application packaging using Capacitor

Git and GitHub version control

🔮 Future Enhancements

Possible future improvements include:

AI-based donor prioritization

Hospital verification

Secure authentication and authorization

Push notifications

Real SMS and WhatsApp integration

Blood bank integration

Hospital database integration

Advanced analytics dashboard

Donation history

Digital donor certificates

Cloud database

Cloud deployment

Real-time WebSocket notifications

Production-grade security

⚠️ Disclaimer

BloodConnect is an academic/software project created for demonstration and learning purposes.

The donor matching and eligibility information should not be treated as medical advice. Real-world deployment would require appropriate medical validation, privacy protection, security controls, and integration with authorized healthcare organizations.

👩‍💻 Developer

Samiksha Desai

Information Technology Engineering Student

GitHub:
https://github.com/Desaisamiksha01

⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub.
