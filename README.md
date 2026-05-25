# ALLO Inventory Reservation System

## Overview

ALLO Inventory Reservation System is a full-stack inventory management application built using Next.js, Prisma, PostgreSQL, Supabase, and Tailwind CSS.

The system allows users to:
- View products
- Manage warehouses
- Assign inventory
- Reserve stock
- Confirm or cancel reservations
- Track reservation expiry with a live countdown timer

---

## Tech Stack

- Next.js 16
- TypeScript
- Prisma ORM
- PostgreSQL
- Supabase
- Tailwind CSS

---

## Features

### Dashboard
- Total products
- Total reservations
- Total warehouses

### Product Management
- Add new products
- View all products
- Real-time stock availability

### Warehouse Management
- Add warehouses
- Assign inventory to warehouses

### Inventory Reservation
- Reserve product stock
- Confirm reservations
- Cancel reservations
- Auto inventory updates

### Reservation Expiry
- Live countdown timer
- Automatic reservation cleanup
- Restores stock after expiry

### UI Features
- Modern dark-themed UI
- Responsive design
- Sidebar navigation
- Success and error notifications

---

## API Endpoints

### Products
- GET `/api/products`

### Reservations
- GET `/api/reservations`
- POST `/api/reserve`
- POST `/api/release`
- POST `/api/confirm`

### Cleanup
- POST `/api/cleanup`

---

## Installation

Clone the repository:

```bash
git clone <your-github-repo-url>