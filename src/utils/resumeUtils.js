

// ========================================
// PDF WORKER CONFIGURATION
// ========================================


// ========================================
// FILE CONFIGURATION
// ========================================

export const MAX_FILE_SIZE = 10 * 1024 * 1024

export const SUPPORTED_FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

export const SUPPORTED_EXTENSIONS = [
  'pdf',
  'docx',
]

// ========================================
// GET FILE EXTENSION
// ========================================

export function getFileExtension(fileName) {
  return fileName
    .split('.')
    .pop()
    .toLowerCase()
}

// ========================================
// FORMAT FILE SIZE
// ========================================

export function formatFileSize(bytes) {
  if (bytes === 0) {
    return '0 Bytes'
  }

  const units = [
    'Bytes',
    'KB',
    'MB',
    'GB',
  ]

  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  )

  return (
    Number(
      (bytes / Math.pow(1024, index)).toFixed(2)
    ) +
    ' ' +
    units[index]
  )
}

// ========================================
// VALIDATE RESUME FILE
// ========================================

export function validateResumeFile(file) {
  if (!file) {
    return {
      valid: false,
      error: 'Please select a resume file.',
    }
  }

  const extension =
    getFileExtension(file.name)

  if (
    !SUPPORTED_EXTENSIONS.includes(extension)
  ) {
    return {
      valid: false,
      error:
        'Unsupported file format. Please upload a PDF or DOCX file.',
    }
  }

  if (
    file.type &&
    file.type !== 'application/octet-stream' &&
    !SUPPORTED_FILE_TYPES.includes(file.type)
  ) {
    return {
      valid: false,
      error: 'Invalid resume file type.',
    }
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error:
        'Your resume exceeds the maximum file size of 10 MB.',
    }
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: 'The selected file is empty.',
    }
  }

  return {
    valid: true,
    error: null,
  }
}

// ========================================
// CLEAN EXTRACTED TEXT
// ========================================

export function cleanResumeText(text) {
  if (typeof text !== 'string') {
    return ''
  }

  return text
    .normalize('NFKC')
    .replace(/\r\n?/g, '\n')
    .replace(/\u0000/g, '')
    .replace(/\u00AD/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

// ========================================
// EXTRACT TEXT FROM PDF
// ========================================

export async function extractPDFText(file) {
  const [pdfjsLib, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ])

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    workerModule.default

  const arrayBuffer = await file.arrayBuffer()

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    isEvalSupported: false,
  })

  try {
    const pdf = await loadingTask.promise
    const pages = []

    for (
      let pageNumber = 1;
      pageNumber <= pdf.numPages;
      pageNumber++
    ) {
      const page = await pdf.getPage(pageNumber)
      const textContent = await page.getTextContent()

      const pageText = textContent.items
        .map((item) => {
          if (typeof item.str !== 'string') {
            return ''
          }

          return item.str +
            (item.hasEOL ? '\n' : ' ')
        })
        .join('')

      pages.push(pageText)
    }

    return {
      text: cleanResumeText(pages.join('\n\n')),
      pageCount: pdf.numPages,
    }
  } finally {
    await loadingTask.destroy()
  }
}



// ========================================
// EXTRACT TEXT FROM DOCX
// ========================================


export async function extractDOCXText(file) {
  const mammothModule = await import(
    'mammoth/mammoth.browser'
  )

  const mammoth =
    mammothModule.default ?? mammothModule

  const arrayBuffer = await file.arrayBuffer()

  const result = await mammoth.extractRawText({
    arrayBuffer,
  })

  return {
    text: cleanResumeText(result.value),
    pageCount: null,
  }
}

// ========================================
// COUNT WORDS
// ========================================

export function countWords(text) {
  const cleanedText =
    cleanResumeText(text)

  if (!cleanedText) {
    return 0
  }

  return cleanedText
    .split(/\s+/)
    .filter(Boolean)
    .length
}

// ========================================
// MAIN RESUME EXTRACTION FUNCTION
// ========================================

export async function extractResumeText(file) {
  const validation =
    validateResumeFile(file)

  if (!validation.valid) {
    throw new Error(validation.error)
  }

  const extension =
    getFileExtension(file.name)

  let result

  try {
    if (extension === 'pdf') {
      result = await extractPDFText(file)
    } else if (extension === 'docx') {
      result = await extractDOCXText(file)
    }
  } catch (error) {
    console.error(
      'Resume extraction failed:',
      error
    )

    throw new Error(
      'Unable to read this resume. Please make sure the file is not damaged or password-protected.'
    )
  }

  if (!result?.text?.trim()) {
    throw new Error(
      'No readable text was found. Scanned resumes may require OCR.'
    )
  }

  return {
    fileName: file.name,
    fileSize: file.size,
    formattedSize: formatFileSize(file.size),
    fileType: extension.toUpperCase(),
    text: result.text,
    pageCount: result.pageCount,
    wordCount: countWords(result.text),
    characterCount: result.text.length,
    extractedAt: new Date().toISOString(),
  }
}

// ========================================
// VALIDATE JOB DESCRIPTION
// ========================================

export function validateJobDescription(text) {
  if (typeof text !== 'string' || !text.trim()) {
    return {
      valid: false,
      error: 'Please enter a job description.',
    }
  }

  if (countWords(text) < 20) {
    return {
      valid: false,
      error:
        'Please enter a job description containing at least 20 words.',
    }
  }

  if (text.length > 30000) {
    return {
      valid: false,
      error:
        'The job description exceeds 30,000 characters.',
    }
  }

  return {
    valid: true,
    error: null,
  }
}

// ========================================
// PREPARE TEXT FOR NLP ANALYSIS
// ========================================

export function normalizeTextForAnalysis(text) {
  return cleanResumeText(text)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
}
