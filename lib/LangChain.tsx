import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"

export async function fetchAndExtractPdfText(fileUrl: string) {
    const responsr = await fetch(fileUrl)
    const blob = await responsr.blob()

    const arrayBuffer = await blob.arrayBuffer()
    const loader = new PDFLoader(new Blob([arrayBuffer]))

    const docs = awaot loader.load()

    // combine all pages

    return docs.map((doc) => doc.pageContent).join('\n')
}


//3:21:00