"use client";

import z from "zod";
import UploadFormInput from "./Upload-Form-Input";
import { useUploadThing } from "@/utils/uploadthing";
import { toast } from "sonner";
import { generatePDFSummary } from "@/actions/UplaodActions";

const schema = z.object({
  file: z
    .instanceof(File, { message: "Invalid File" })
    .refine(
      (file) => file.size <= 20 * 1024 * 1024,
      "File must be less than 20MB"
    )
    .refine(
      (file) => file.type.startsWith("application/pdf"),
      "File must be a PDF"
    ),
});

const UploadForm = () => {

  const { startUpload, routeConfig } = useUploadThing("pdfUploader", {
    onClientUploadComplete: () => {
      console.log("uploaded successfully!");
    },
    onUploadError: (error) => {
      console.error("error occurred while uploading", error);
      toast.error(`Upload failed: ${error.message}`);
    },
    onUploadBegin: ({ file }) => {
      console.log("upload has begun for", file);
    },
  });

  const handelSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File;

    // validating the fields

    const validatedFields = schema.safeParse({ file });
    // console.log(validatedFields)
    if (!validatedFields.success) {
      toast.error(
        validatedFields.error.flatten().fieldErrors.file?.[0] ?? "Invalid file"
      );
      return
    }

    toast.success("Uploading...", {
      description: "Your file is being uploaded",
    });

    // upload the file to upload thing
    const resp = await startUpload([file]);
    if (!resp) {
        toast.error("Upload failed");
        return
    }

    toast.success("File uploaded successfully!", {
      description: "Processing your file...",
    });


    // parse the pdf using lang chain

    const summary = await generatePDFSummary(resp)
    // summarize the pdf uising AI
    // save the summary to the database
    // redirect to the [id] summary page
  };
  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
      <UploadFormInput onSubmit={handelSubmit} />
    </div>
  );
};

export default UploadForm;
