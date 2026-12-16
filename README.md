# TechPath Academy

Сургалтын төвийн вэб сайт. Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Ажиллуулах

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Бүтэц

- `data/courses.ts` — сургалтууд (нэмэх, засах)
- `data/blogs.ts` — блог нийтлэлүүд
- `data/site.ts` — сайтын нэр, холбоо барих мэдээлэл, статистик, сэтгэгдэл, FAQ
- `app/` — хуудсууд (`/`, `/courses`, `/courses/[slug]`, `/blogs`, `/blogs/[slug]`, `/about`, `/contact`)
- `app/api/register/route.ts` — бүртгэлийн форм хүлээн авах API
- `components/` — Header, Footer, CourseCard, CoursesExplorer (хайлт/шүүлтүүр), Faq, CountUp, RegisterForm

## Дараагийн алхам

1. `data/site.ts` дотор өөрийн нэр, утас, хаяг, өнгийг солих (`tailwind.config.ts`).
2. `app/api/register/route.ts` доторх TODO хэсэгт MongoDB / и-мэйл холбох.
3. `data/*.ts` файлуудыг өгөгдлийн сан эсвэл CMS-ээс авдаг болгох.
4. Vercel дээр deploy хийх.
