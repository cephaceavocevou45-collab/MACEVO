from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import SimpleTestCase
from unittest.mock import patch

from assistant.services import AssistantService, _select_document_excerpts


class AssistantDocumentServiceTests(SimpleTestCase):
    def test_long_document_context_is_bounded_and_marks_partial_coverage(self):
        pages = [
            f"--- PAGE {page} ---\n"
            + (("Climate adaptation evidence and findings. " if page == 4 else "Baseline research observation. ") * 90)
            for page in range(1, 9)
        ]

        excerpts, coverage = _select_document_excerpts(
            "\n".join(pages),
            "Summarize climate adaptation findings",
        )

        self.assertLessEqual(len(excerpts), 5000)
        self.assertIn("--- PAGE 4 ---", excerpts)
        self.assertIn("pas l'intégralité", coverage)
        self.assertIn("4", coverage)

    @patch("assistant.document_service.DocumentService.extract_text")
    def test_document_extraction_errors_are_not_silently_ignored(self, extract_text):
        extract_text.side_effect = ValueError("PDF scanned; OCR unavailable")
        attachment = SimpleUploadedFile(
            "scan.pdf", b"pdf", content_type="application/pdf"
        )

        with self.assertRaisesMessage(ValueError, "PDF scanned; OCR unavailable"):
            AssistantService._extract_document_text(attachment, conversation=None)
