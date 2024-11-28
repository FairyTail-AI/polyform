import uuid

from sqlalchemy import UUID, Boolean, Column, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


class FlowSettings(Base):
    __tablename__ = "flow_settings"

    flow_setting_id: Mapped[UUID] = mapped_column(
        UUID, primary_key=True, default=uuid.uuid4
    )

    background_color: str = Column(String, default="#FFFFFF", nullable=False)
    show_progress_bar: bool = Column(Boolean, default=True, nullable=False)
    allow_back_navigation: bool = Column(Boolean, default=True, nullable=False)

    # TODO add custom them (Colors, Fonts, etc.)
    # custom_theme: Optional[Dict[str, Any]] = None
    # TODO add analytics like (Google, Facebook, etc.)
    # analytics_settings: Optional[Dict[str, Any]] = None

    # One-To-One -> Flow-FlowSetting
    flow_id: Mapped[uuid.UUID] = mapped_column(
        UUID,
        ForeignKey("flows.flow_id", name="fk_flowsetting_flow"),
        nullable=False,
    )
    flow = relationship(
        "Flow",
        back_populates="flow_setting",
        primaryjoin="Flow.flow_id == FlowSetting.flow_setting_id",
        uselist=False,
    )
