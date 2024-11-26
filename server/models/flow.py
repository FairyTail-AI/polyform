import uuid

from sqlalchemy import Column, UUID, String, Boolean, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base

class Flow(Base):
    __tablename__ = "flows"

    flow_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )
    title = Column(String, nullable=False)
    description = Column(String, nullable=False)
    is_published = Column(Boolean, default=False, nullable=False)
    settings = Column(JSON)

    first_step_id = Column(UUID(as_uuid=True))
    variables = Column(JSON, default={})

    # One-To-One -> Flow-FlowSetting
    flow_setting = relationship(
        "FlowSetting",
        back_populates="flow",
        primaryjoin="Flow.flow_id == FlowSetting.flow_setting_id",
    )