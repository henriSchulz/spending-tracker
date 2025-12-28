# Spending Tracker

This is a Next.js application for tracking your spending by uploading receipts. It uses Prisma for the database and ShadcnUI for the user interface.

## Getting Started

First, you need to set up your environment variables. Create a `.env` file in the root of the project and add the following:

```
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

Next, install the dependencies:

```bash
npm install
```

Then, you need to set up the database. Run the following command to create the database and apply the migrations:

```bash
npx prisma migrate dev
```

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Production Considerations

This application uses the local filesystem to store uploaded receipt images. This is not suitable for a production environment, as the filesystem is ephemeral on most hosting platforms. For production use, you should implement a more robust file storage solution, such as a cloud storage provider like AWS S3.

## Learn More

To learn more about the technologies used in this project, take a a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Prisma Documentation](https://www.prisma.io/docs/) - learn about Prisma and how to use it.
- [ShadcnUI Documentation](https://ui.shadcn.com/) - learn about ShadcnUI and its components.
- [Gemini API Documentation](https://ai.google.dev/docs) - learn about the Gemini API.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
