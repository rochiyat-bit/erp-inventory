# 🚀 Panduan Setup ERP Inventory System

Panduan lengkap setup sistem ERP Inventory Management dalam Bahasa Indonesia.

## 📋 Prasyarat

Pastikan Anda sudah menginstall:
- **Node.js 18+** (Cek: `node --version`)
- **PostgreSQL 15+** (Cek: `psql --version`)
- **npm** atau **yarn**

## 🛠️ Langkah-langkah Instalasi

### 1. Clone Repository (Sudah dilakukan)

```bash
cd /home/user/erp-inventory
```

### 2. Install Dependencies

```bash
npm install
```

Ini akan menginstall semua package yang diperlukan seperti Next.js, Sequelize, PostgreSQL driver, dll.

### 3. Setup Database PostgreSQL

#### Opsi A: Menggunakan PostgreSQL Lokal

```bash
# Login ke PostgreSQL
sudo -u postgres psql

# Buat database baru
CREATE DATABASE erp_inventory;

# Buat user baru (opsional)
CREATE USER erp_user WITH PASSWORD 'your_password';

# Berikan akses ke database
GRANT ALL PRIVILEGES ON DATABASE erp_inventory TO erp_user;

# Keluar dari psql
\q
```

#### Opsi B: Menggunakan Database Cloud

Anda juga bisa menggunakan:
- **Supabase** (gratis tier tersedia)
- **Neon** (gratis tier tersedia)
- **ElephantSQL**
- **Vercel Postgres**

### 4. Konfigurasi Environment Variables

Buat file `.env.local` dari template:

```bash
cp .env.example .env.local
```

Edit file `.env.local` dengan database Anda:

```env
# Database - Sesuaikan dengan konfigurasi Anda
DATABASE_URL="postgresql://user:password@localhost:5432/erp_inventory"
# Atau jika menggunakan cloud database:
# DATABASE_URL="postgresql://user:password@host.cloud.com:5432/dbname"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="ganti-dengan-string-random-minimal-32-karakter"

# JWT
JWT_SECRET="ganti-dengan-string-random-untuk-jwt"
JWT_EXPIRES_IN="7d"

# App Config
NODE_ENV="development"
APP_NAME="ERP Inventory System"
APP_URL="http://localhost:3000"
```

**💡 Tips:** Untuk generate secret key, gunakan:
```bash
openssl rand -base64 32
```

### 5. Migrasi dan Seeding Database

Ada 3 cara untuk setup database:

#### Opsi A: Setup Otomatis (Recommended) ✨

```bash
npm run setup
```

Script ini akan:
1. Membuat semua tabel di database
2. Mengisi data awal (users, categories, products, dll)

#### Opsi B: Manual Step-by-Step

```bash
# 1. Migrasi database (buat tabel)
npm run db:migrate

# 2. Seed data awal
npm run db:seed
```

#### Opsi C: Force Sync (Hati-hati! Akan hapus semua data)

```bash
# Set environment variable
export FORCE_SYNC=true

# Run migration
npm run db:migrate
```

### 6. Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses: **http://localhost:3000**

## 🔑 Akun Default

Setelah seeding, Anda akan mendapatkan 3 akun user:

### Super Admin
- **Email:** admin@example.com
- **Password:** Admin@123
- **Akses:** Full akses ke seluruh sistem

### Warehouse Manager
- **Email:** manager@example.com
- **Password:** Manager@123
- **Akses:** Manajemen warehouse dan stock

### Sales
- **Email:** sales@example.com
- **Password:** Sales@123
- **Akses:** Manajemen sales order

## 📊 Data Sample yang Dibuat

Seeding akan membuat data sample:

### Company
- Demo Company (DEMO)

### Warehouses
- Main Warehouse (WH-MAIN)
- Branch Warehouse (WH-BRANCH)

### Units
- Piece (pcs)
- Box (box)
- Kilogram (kg)
- Liter (L)

### Categories
- Electronics
  - Computers (sub-category)
- Raw Materials
- Finished Goods

### Products
- Business Laptop (LAPTOP-001)
- Wireless Mouse (MOUSE-001)
- USB-C Cable (CABLE-USB-001)

## 🔧 Troubleshooting

### Error: "Cannot connect to database"

**Solusi:**
1. Pastikan PostgreSQL sudah running:
   ```bash
   sudo systemctl status postgresql
   # atau
   sudo service postgresql status
   ```

2. Cek koneksi database:
   ```bash
   psql -U your_user -d erp_inventory -h localhost
   ```

3. Periksa DATABASE_URL di `.env.local` sudah benar

### Error: "relation does not exist"

**Solusi:**
Jalankan ulang migrasi:
```bash
npm run db:migrate
```

### Error: "Unique constraint violation"

**Solusi:**
Data sudah ada di database. Jika ingin reset:
```bash
# HATI-HATI: Ini akan menghapus semua data!
export FORCE_SYNC=true
npm run db:migrate
npm run db:seed
```

### Error: Port 3000 sudah digunakan

**Solusi:**
```bash
# Gunakan port lain
PORT=3001 npm run dev
```

## 📱 Struktur Project

```
erp-inventory/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Halaman authentication
│   ├── (dashboard)/       # Halaman dashboard
│   └── api/               # API routes
├── lib/
│   ├── auth/              # Konfigurasi authentication
│   ├── db/
│   │   ├── models/        # 28 Sequelize models
│   │   ├── seeders/       # Database seeders
│   │   └── sequelize.ts   # Database connection
│   └── services/          # Business logic
├── components/            # React components
├── .env.local            # Environment variables (buat sendiri)
└── package.json          # Dependencies
```

## 🚀 Langkah Selanjutnya

Setelah setup selesai, Anda bisa:

1. **Login ke sistem**
   - Akses http://localhost:3000
   - Login dengan akun admin

2. **Eksplorasi fitur:**
   - Dashboard dengan KPI
   - Product management
   - Stock tracking
   - Warehouse management

3. **Mulai development:**
   - Tambah fitur baru di `app/`
   - Buat API route baru di `app/api/`
   - Tambah model baru di `lib/db/models/`

## 📚 Dokumentasi Lainnya

- **README.md** - Dokumentasi lengkap dalam Bahasa Inggris
- **API Documentation** - Lihat di README.md
- **Database Schema** - Lihat di `lib/db/models/`

## 💡 Tips Development

### Hot Reload
Next.js akan otomatis reload ketika Anda edit file. Tidak perlu restart server.

### Database Changes
Jika mengubah model:
```bash
# Development: alter tables
export ALTER_SYNC=true
npm run db:migrate
```

### Melihat Database
```bash
# Akses PostgreSQL CLI
psql -U your_user -d erp_inventory

# Lihat semua tabel
\dt

# Lihat data users
SELECT * FROM users;
```

### Debug Mode
Untuk melihat SQL queries:
```env
# Di .env.local, set:
NODE_ENV=development
```

Sequelize akan print semua SQL queries di console.

## 🎯 Fitur yang Tersedia

- ✅ Authentication & Authorization (7 user roles)
- ✅ Multi-warehouse inventory
- ✅ Product management dengan variants
- ✅ Stock tracking real-time
- ✅ Purchase order management
- ✅ Sales order management
- ✅ Stock transfers antar warehouse
- ✅ Stock adjustments
- ✅ Audit logging
- ✅ Low stock alerts

## 🆘 Butuh Bantuan?

Jika mengalami masalah:
1. Cek troubleshooting di atas
2. Lihat logs di terminal
3. Cek README.md untuk dokumentasi lengkap
4. Buat issue di GitHub repository

---

**Selamat menggunakan ERP Inventory System! 🎉**
