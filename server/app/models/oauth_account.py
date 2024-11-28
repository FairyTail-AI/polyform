from fastapi_users_db_sqlalchemy import SQLAlchemyBaseOAuthAccountTableUUID

from database import Base


class OAuthAccount(SQLAlchemyBaseOAuthAccountTableUUID, Base):
    pass
