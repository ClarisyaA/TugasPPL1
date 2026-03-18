# 📦 Inventory API

API Manajemen Inventori Barang — RESTful API sederhana untuk mengelola data barang (CRUD), dibangun dengan Node.js + Express, terkontainerisasi dengan Docker, dan dilengkapi CI/CD via GitHub Actions.

---

## 1. Deskripsi Project

API ini digunakan untuk mengelola inventori barang di sebuah gudang atau toko. Pengguna dapat melakukan operasi CRUD (Create, Read, Update, Delete) terhadap data barang seperti nama, jumlah stok, harga, dan kategori.

---

## 2. Dokumentasi API

### Base URL
```
http://localhost:3000
```

### Endpoint List

| Method | Endpoint          | Deskripsi              |
|--------|-------------------|------------------------|
| GET    | /api/items        | Ambil semua barang     |
| GET    | /api/items/:id    | Ambil barang by ID     |
| POST   | /api/items        | Tambah barang baru     |
| PUT    | /api/items/:id    | Update barang by ID    |
| DELETE | /api/items/:id    | Hapus barang by ID     |
| GET    | /health           | Health check           |

---

### Format Response

#### ✅ Success Response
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
    }
  ]
}
```

#### ❌ Error Response
```json
{
  "success": false,
  "message": "Item not found",
  "data": null
}
```

---

### Contoh Request

#### POST /api/items — Tambah barang
```json
{
  "name": "Keyboard Mechanical",
  "quantity": 25,
  "price": 750000,
  "category": "Electronics"
}
```

#### PUT /api/items/1 — Update barang
```json
{
  "name": "Laptop Pro",
  "quantity": 5,
  "price": 20000000,
  "category": "Electronics"
}
```

---

## 3. Panduan Instalasi (Docker)

### Prasyarat
- Docker terinstall
- Docker Compose terinstall

### Langkah Menjalankan

```bash
# 1. Clone repository
git clone https://github.com/ClarisyaA/TugasPPL1.git
cd inventory-api

# 2. Jalankan dengan Docker Compose
docker-compose up --build

# 3. API siap diakses
curl http://localhost:3000/health
```

### Informasi Port

| Port Host | Port Container | Keterangan     |
|-----------|----------------|----------------|
| 3000      | 3000           | API endpoint   |

### Tanpa Docker (Development)
```bash
npm install
npm run dev
```

---

## 4. Alur Kerja Git

### Branch yang Digunakan

| Branch           | Fungsi                                    |
|------------------|-------------------------------------------|
| `main`           | Branch produksi, stabil                   |
| `develop`        | Branch integrasi, staging                 |
| `feature/xxx`    | Branch pengembangan fitur baru            |

### Alur Feature Branch Flow
```
feature/add-item → develop → main
```

### Conventional Commits

Format: `type(scope): deskripsi`

| Type     | Contoh                                          |
|----------|-------------------------------------------------|
| feat     | `feat: add POST /api/items endpoint`            |
| fix      | `fix: handle 404 on item not found`             |
| docs     | `docs: update README with API documentation`    |
| test     | `test: add unit test for DELETE endpoint`       |
| chore    | `chore: add Dockerfile and docker-compose`      |
| ci       | `ci: add GitHub Actions workflow`               |

---

## 5. Status Automasi (GitHub Actions)

### Workflow yang Dibuat

#### CI — Unit Testing (`ci.yml`)
- **Trigger**: Push/PR ke `main`, `develop`, `feature/**`
- **Steps**:
  1. Checkout code
  2. Setup Node.js 18
  3. Install dependencies (`npm install`)
  4. Jalankan unit test (`npm test`)
  5. Upload coverage report sebagai artifact

#### CS — Security Scan (`cs.yml`)
- **Trigger**: Push/PR ke `main`, `develop`, `feature/**`
- **Steps**:
  1. Checkout code
  2. Setup Node.js 18
  3. Install dependencies
  4. `npm audit` untuk cek vulnerability
  5. Dependency Review (khusus PR)

### Badge Status GitHub Actions
```markdown
![CI](https://github.com/ClarisyaA/TugasPPL1/actions/workflows/ci.yml/badge.svg)
![CS](https://github.com/ClarisyaA/TugasPPL1/actions/workflows/cs.yml/badge.svg)
```

---

## Struktur Project

```
inventory-api/
├── .github/
│   └── workflows/
│       ├── ci.yml          # CI: Unit Testing
│       └── cs.yml          # CS: Security Scan
├── src/
│   ├── app.js              # Express app & routes
│   └── server.js           # Entry point
├── tests/
│   └── app.test.js         # Unit tests
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```
