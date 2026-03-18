# Inventory Management API (Tugas PPL 1)

## Deskripsi
Repository ini berisi tugas mata kuliah Proyek Perangkat Lunak 1. Sistem yang dibuat adalah REST API sederhana untuk manajemen data inventori barang. API ini dibangun menggunakan Node.js (Express), dibungkus menggunakan Docker, dan sudah terintegrasi dengan GitHub Actions untuk CI (Unit Testing) dan CS (Security Scan).
Data disimpan sementara di dalam memori (array) sesuai kebutuhan minimal tugas.

---

## Dokumentasi API

Base URL: `http://localhost:3000/api`

### 1. Get All Items
- URL: `/items`
- Method: `GET`
- Response Success (200 OK):
```json
{
  "success": true,
  "message": "Items retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "quantity": 10,
      "price": 15000000,
      "category": "Electronics"
    },
    {
      "id": 2,
      "name": "Mouse",
      "quantity": 50,
      "price": 250000,
      "category": "Electronics"
    }
  ]
}
```

### 2. Get Item by ID
- URL: `/items/:id`
- Method: `GET`
- Response Success (200 OK):
```json
{
  "success": true,
  "message": "Item retrieved successfully",
  "data": {
    "id": 1,
    "name": "Laptop",
    "quantity": 10,
    "price": 15000000,
    "category": "Electronics"
  }
}
```
- Response Error (404 Not Found):
```json
{
  "success": false,
  "message": "Item not found",
  "data": null
}
```

### 3. Create New Item
- URL: `/items`
- Method: `POST`
- Body Request (JSON):
```json
{
  "name": "Keyboard Mechanical",
  "quantity": 25,
  "price": 750000,
  "category": "Electronics"
}
```
- Response Success (201 Created):
```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "id": 3,
    "name": "Keyboard Mechanical",
    "quantity": 25,
    "price": 750000,
    "category": "Electronics"
  }
}
```
- Response Error (400 Bad Request):
```json
{
  "success": false,
  "message": "name, quantity, price, category are required",
  "data": null
}
```

### 4. Update Item
- URL: `/items/:id`
- Method: `PUT`
- Body Request (JSON):
```json
{
  "name": "Laptop Pro",
  "quantity": 5,
  "price": 20000000,
  "category": "Electronics"
}
```
- Response Success (200 OK):
```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "id": 1,
    "name": "Laptop Pro",
    "quantity": 5,
    "price": 20000000,
    "category": "Electronics"
  }
}
```
- Response Error (404 Not Found):
```json
{
  "success": false,
  "message": "Item not found",
  "data": null
}
```

### 5. Delete Item
- URL: `/items/:id`
- Method: `DELETE`
- Response Success (200 OK):
```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": null
}
```
- Response Error (404 Not Found):
```json
{
  "success": false,
  "message": "Item not found",
  "data": null
}
```

### 6. Health Check
- URL: `/health`
- Method: `GET`
- Response Success (200 OK):
```json
{
  "status": "OK",
  "timestamp": "2026-03-18T09:00:00.000Z"
}
```

---

## Cara Menjalankan Aplikasi (Docker)

Pastikan sistem kamu sudah terinstall Docker dan Docker Compose.

1. Clone repo ini ke lokal:
```bash
git clone https://github.com/ClarisyaA/TugasPPL1.git
cd TugasPPL1
```

2. Build dan jalankan container:
```bash
docker-compose up --build
```

3. Test API via Postman atau browser di `http://localhost:3000/api/items`

4. Untuk mematikan container:
```bash
docker-compose down
```

### Informasi Port

| Port Host | Port Container | Keterangan   |
|-----------|----------------|--------------|
| 3000      | 3000           | API endpoint |

---

## Git Workflow & Standar Commit

Repository ini menerapkan Feature Branch Flow:
- `main`: Kode stabil untuk production.
- `develop`: Branch integrasi utama.
- `feature/*`: Branch untuk pengerjaan fitur spesifik.

Format commit wajib mengikuti standar Conventional Commits:

| Type  | Contoh                                            |
|-------|---------------------------------------------------|
| feat  | `feat: add CRUD API endpoints for inventory items` |
| fix   | `fix: handle 404 on item not found`               |
| docs  | `docs: add README with full documentation`        |
| test  | `test: add unit tests for all API endpoints`      |
| chore | `chore: add Dockerfile for containerization`      |
| ci    | `ci: add GitHub Actions workflow for unit testing`|

---

## Otomatisasi (GitHub Actions)

Terdapat 2 workflow di `.github/workflows/` yang akan tereksekusi otomatis setiap ada Push atau Pull Request ke branch `main`, `develop`, dan `feature/**`.

### CI — Unit Testing (`ci.yml`)
Menguji fungsionalitas API menggunakan Jest dan Supertest.
- Checkout code
- Setup Node.js 18
- Install dependencies (`npm install`)
- Jalankan unit test (`npm test`)
- Upload coverage report sebagai artifact

### CS — Security Scan (`cs.yml`)
Memeriksa kerentanan library yang digunakan via `npm audit`.
- Checkout code
- Setup Node.js 18
- Install dependencies (`npm install`)
- Jalankan `npm audit --audit-level=high`