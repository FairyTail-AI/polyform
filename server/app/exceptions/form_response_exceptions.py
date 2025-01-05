from fastapi import HTTPException, status


class FormValidationError(HTTPException):
    def __init__(self, detail: str = "Form validation failed"):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST, detail=detail
        )
