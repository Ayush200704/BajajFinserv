# BajajFinserv

This repository contains the backend for the BFHL (Brototype Full Stack Hiring Level) API challenge, implemented using the MERN (MongoDB, Express.js, React, Node.js) stack. The API provides a `POST` endpoint to process an array of mixed data types, extracting and categorizing numbers, alphabets, and special characters, and performing specific calculations and string manipulations.

While this repository primarily focuses on the **backend (Node.js/Express.js with MongoDB)**, the project structure is laid out for a potential full MERN stack application.

## Table of Contents

*   [Features](#features)
*   [API Endpoints](#api-endpoints)
    *   [Authentication](#authentication)
    *   [BFHL Route](#bfhl-route)


## Features

*   **RESTful API:** Implemented with Node.js and Express.js.
*   **Data Processing:** `POST /bfhl` endpoint to categorize elements from an input array into even numbers, odd numbers, uppercased alphabets (preserving multi-character strings), and special characters.
*   **Calculations:** Calculates the sum of all numbers.
*   **String Manipulation:** Concatenates all alphabetical characters (reversed with alternating caps).
*   **Authentication:** User registration and login using JWT (JSON Web Tokens) for secure API access.
*   **Database:** MongoDB integration via Mongoose for user management.
*   **Error Handling:** Graceful error handling for API requests and database operations.
*   **Environment Variables:** Secure configuration using `.env` files.

## API Endpoints

All API endpoints are prefixed with the base URL of your deployed application (e.g., `https://bajajfinserv-gsy9.onrender.com`).

### Authentication

*   **`POST /api/users/register`**
    *   **Description:** Registers a new user with `fullName`, `email`, `password`, `rollNumber`, and `dateOfBirth`.
    *   **Access:** Public
    *   **Request Body Example:**
        ```json
        {
            "fullName": "John Doe",
            "email": "john.doe@example.com",
            "password": "password123",
            "rollNumber": "ABCD123",
            "dateOfBirth": "1999-09-17"
        }
        ```
    *   **Response Example (Success):**
        ```json
        {
            "_id": "651f6...",
            "fullName": "John Doe",
            "email": "john.doe@example.com",
            "rollNumber": "ABCD123",
            "token": "eyJhbGciOiJIUzI1Ni..."
        }
        ```

*   **`POST /api/users/login`**
    *   **Description:** Authenticates a user with `email` and `password`, returning a JWT upon success.
    *   **Access:** Public
    *   **Request Body Example:**
        ```json
        {
            "email": "john.doe@example.com",
            "password": "password123"
        }
        ```
    *   **Response Example (Success):**
        ```json
        {
            "_id": "651f6...",
            "fullName": "John Doe",
            "email": "john.doe@example.com",
            "rollNumber": "ABCD123",
            "token": "eyJhbGciOiJIUzI1Ni..."
        }
        ```

### BFHL Route

*   **`POST /bfhl`**
    *   **Description:** Processes an array of mixed data types as per the challenge requirements.
    *   **Access:** Private (requires a valid JWT in the `Authorization` header as `Bearer <token>`)
    *   **Request Body Example:**
        ```json
        {
            "data": ["a","1","334","4","R", "$", "Hello", "World!"]
        }
        ```
    *   **Response Example (Success):**
        ```json
        {
            "is_success": true,
            "user_id": "john_doe_17091999",
            "email": "john.doe@example.com",
            "roll_number": "ABCD123",
            "odd_numbers": ["1"],
            "even_numbers": ["334", "4"],
            "alphabets": ["A", "R", "HELLO", "WORLD"],
            "special_characters": ["$","!"],
            "sum": "339",
            "concat_string": "DLroWolleH Ra"
        }
        ```
    *   **Error Response Example (Invalid input):**
        ```json
        {
            "is_success": false,
            "message": "Invalid input: data must be an array"
        }
        ```
    *   **Error Response Example (Unauthorized - Missing/Invalid Token):**
        ```json
        {
            "message": "Not authorized, no token",
            "stack": "..." // (in development)
        }
        ```

