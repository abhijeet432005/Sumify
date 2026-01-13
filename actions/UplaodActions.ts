'use server'
import { fetchAndExtractPdfText } from "@/lib/LangChain";


export async function generatePDFSummary(uploadResponse: [{
    serverData: {
        userId: string;
        file: {
            ufs: string;
            name: string;
        }
    }
}]) {
    if (!uploadResponse ) {
        return {
            success: false,
            message: "File upload failed",
            data: null
        }
    }

    const {
        serverData: { userId, file: { ufs: pdfUrl, name: fileName } }    
    } = uploadResponse[0]

    if (!pdfUrl) {
        return {
            success: false,
            message: "File upload failed",
            data: null
        }
    }

    try {
        const pdfText = await fetchAndExtractPdfText(pdfUrl);
    } catch (err) {
        return {
            success: false,
            message: "File upload failed",
            data: null
        }
    }
}