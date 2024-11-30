""" Module containing common exception class for typical LEAN FastAPI projects """

from typing import Any

from fastapi import status


class CommonError(Exception):
    code: str
    message: str
    additional: Any = None
    status: int = status.HTTP_400_BAD_REQUEST

    def content(self):
        return {
            "code": self.code,
            "message": self.message,
            "additional_info": self.additional,
        }


class InvalidUserCredentials(CommonError):
    code = "invalid_user_credentials"
    message = "Only authorized users are allowed to access this resource."
    status = status.HTTP_401_UNAUTHORIZED


class NotFound(CommonError):
    code = "not_found"
    message = "Resource not found."
    status = status.HTTP_404_NOT_FOUND
