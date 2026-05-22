# Bonjour NB

App hỗ trợ người Việt mới định cư tại New Brunswick, Canada.

## Bước tiếp theo:

1. Điền API keys vào file `.env.local`
2. Mở VS Code, chạy:
   ```
   npm install
   npm run dev
   ```
3. Push GitHub:
   ```
   git init && git add . && git commit -m "initial commit"
   gh repo create bonjour-nb --public --source=. --push
   ```
4. Deploy Vercel:
   ```
   npx vercel --prod
   ```
5. Thêm env vars trong Vercel Dashboard → Settings → Environment Variables
6. Chạy `schema.sql` trong Supabase SQL Editor

## Các file cần tạo thêm (xem MISSING_FILES.txt)
