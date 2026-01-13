import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({ pdf: { maxFileSize: "32MB" } })
    .middleware(async () => {
      return {
        uploadedAt: Date.now(),
      };
    })
    .onUploadComplete(async ({ file }) => {
      console.log("UPLOAD COMPLETE");
      console.log("FILE URL:", file.ufsUrl);
      return { file };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;