# Restaurant Management System (RMS)

A full-stack restaurant management application designed to streamline restaurant operations through centralized menu management, table management, order processing, and real-time communication between waiters and kitchen staff.

**Project Status:** In Development

## Overview

The Restaurant Management System (RMS) is designed to digitize everyday restaurant operations and improve coordination between different restaurant departments.

The system provides role-based interfaces for administrators, waiters, and kitchen staff. It uses REST APIs for application operations and WebSocket communication to deliver real-time order updates between the waiter and kitchen interfaces.

The application is designed with a client-server architecture and supports deployment within a local network.

## Key Features

### 1. Role-Based Access Control (RBAC)

Different users have access to different functionalities based on their roles.

| Role | Responsibilities |
|---|---|
| Admin | Manage restaurant operations, menus, tables, employees, customers, and reports. |
| Waiter | Manage tables, view menus, create orders, and monitor order status. |
| Kitchen | Receive incoming orders, manage preparation, and update order status. |

### 2. Menu Management
- Manage restaurant menu items.
- Organize menu items by categories.
- Maintain menu information and pricing.
- Make menu information available to waiters.

### 3. Table Management
- View and manage restaurant tables.
- Monitor table availability.
- Associate customer orders with restaurant tables.

### 4. Order Management
- Create and manage customer orders.
- Track order progress through different statuses.
- Coordinate order processing between waiters and kitchen staff.

**Order Lifecycle:**

```text
PENDING → PREPARING → READY → COMPLETED
                       |
                    WAITER
```

Supported order statuses:

- `PENDING`
- `PREPARING`
- `READY`
- `COMPLETED`
- `CANCELLED`

### 5. Real-Time Communication

The application integrates WebSocket and STOMP to enable real-time communication between the waiter and kitchen interfaces.

Example workflow:

1. A waiter creates a customer order.
2. The backend processes and stores the order.
3. A real-time event notifies the kitchen interface.
4. Kitchen staff receive the incoming order.
5. Kitchen staff update the preparation status.
6. The waiter interface receives the updated status without manually refreshing the page.

### 6. Authentication and Security
- User authentication.
- JWT-based authentication.
- Role-based authorization.
- Protected backend API endpoints.
- Stateless authentication using Spring Security.

## System Architecture

```mermaid
flowchart TB
    subgraph Frontend["React Frontend"]
        A["Admin Dashboard"]
        W["Waiter Interface"]
        K["Kitchen Interface"]
    end

    subgraph Backend["Spring Boot Backend"]
        API["REST API"]
        WS["WebSocket / STOMP"]
        AUTH["Spring Security / JWT"]
        SERVICE["Business Logic"]
    end

    DB[("MySQL Database")]

    A --> API
    W --> API
    K --> API

    W <--> WS
    K <--> WS

    API --> AUTH
    API --> SERVICE
    WS --> SERVICE
    SERVICE --> DB
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Authentication | Spring Security, JWT |
| Real-Time Communication | WebSocket, STOMP, SockJS |
| API Architecture | REST API |
| Development Tools | IntelliJ IDEA, VS Code, Git |

## Project Structure

```text
Restaurant-Management-System/
│
├── restaurant-Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── restaurant-Backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following development tools:

- Java 21
- Node.js and npm
- MySQL
- Git
- IntelliJ IDEA (recommended for backend development)
- VS Code (recommended for frontend development)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Restaurant-Management-System.git

cd Restaurant-Management-System
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE restaurant_db;
```

Configure your database connection in the backend's `application.properties` or environment configuration.

Example:

```properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

### 3. Run the Backend

Navigate to the backend directory:

```bash
cd restaurant-Backend
```

Run using Maven:

```bash
./mvnw spring-boot:run
```

Alternatively, open the project in IntelliJ IDEA and run the Spring Boot application.

Backend default address:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal:

```bash
cd restaurant-Frontend

npm install

npm run dev
```

Open the local URL displayed by Vite in your browser.

### 5. Configure Real-Time Communication

The application uses WebSocket/STOMP for real-time order communication.

WebSocket endpoints:

```text
/ws
/ws-sockjs
```

STOMP destinations:

```text
/topic
/app
```

Make sure the frontend and backend are configured to communicate through the correct backend address.

## Real-Time Order Workflow

```mermaid
sequenceDiagram
    participant W as Waiter
    participant B as Spring Boot Backend
    participant D as MySQL
    participant K as Kitchen

    W->>B: Create Order (REST API)
    B->>D: Save Order
    D-->>B: Order Saved
    B-->>W: Order Confirmation
    B-->>K: Notify New Order (WebSocket)

    K->>B: Update Order Status
    B->>D: Update Order
    B-->>W: Broadcast Status Update
    W-->>W: Update Order Interface
```

## Engineering Highlights

- Implemented a multi-role application architecture.
- Integrated REST APIs with a React frontend.
- Designed role-based authentication and authorization.
- Integrated WebSocket/STOMP for real-time order updates.
- Designed a workflow connecting waiters and kitchen staff.
- Used MySQL for persistent application data.
- Structured the system using separate frontend and backend applications.

## Future Improvements

- Real-time table availability updates.
- Advanced sales and revenue analytics.
- Customer management and order history.
- Digital receipts and billing.
- Inventory and ingredient management.
- Improved reporting and business insights.
- Mobile application support.

## Author

**Tun Aung Lin (Arzuro)**

Computer Science Student | Full-Stack Developer

GitHub: https://github.com/tunaunglin-ghimire

---

*Developed as a practical full-stack software engineering project focused on restaurant workflow automation, role-based access control, and real-time communication.*
