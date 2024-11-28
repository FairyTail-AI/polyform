from sqlalchemy import JSON, Boolean, Column, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from database import Base


class QuizFlow(Base):
    """
    Represents the main configuration for a quiz flow in the BetterMe application.
    This model captures the overall structure and settings for a specific quiz flow.

    Example use case: Calisthenics workout plan quiz flow for females
    """

    __tablename__ = "quiz_flow"

    quiz_flow_id = Column(
        Integer,
        primary_key=True,
        index=True,
        doc="Unique identifier for the quiz flow. Corresponds to the flow's ID in the system.",
    )

    use_questionnaire_as_first_page = Column(
        Boolean,
        default=False,
        doc="Determines whether the questionnaire should be used as the first page of the flow.",
    )

    first_question_legal_consent_description = Column(
        Text,
        nullable=True,
        doc="Optional legal consent description for the first question or page.",
    )

    flow_style_type = Column(
        String(50),
        doc="Defines the visual style type for the flow (e.g., 'redesign').",
    )

    topic = Column(
        String(100),
        doc="The main topic of the quiz flow (e.g., 'calisthenicFemale').",
    )

    landing_page = Column(
        Text, nullable=True, doc="Optional landing page configuration."
    )

    sales_funnel_id = Column(
        Integer, doc="Identifier for the associated sales funnel."
    )

    first_page_id = Column(
        Integer, doc="ID of the first page in the quiz flow."
    )

    flow_type = Column(
        Integer, doc="Numeric code representing the type of flow (e.g., 1)."
    )

    ios_store_cpp = Column(
        String(100),
        nullable=True,
        doc="Unique identifier for iOS store configuration.",
    )

    # Relationships
    structure = relationship(
        "FlowStructure", back_populates="quiz_flow", uselist=False
    )
    styles = relationship(
        "FlowStyle", back_populates="quiz_flow", uselist=False
    )
    first_page = relationship(
        "FirstPageConfig", back_populates="quiz_flow", uselist=False
    )
    quiz = relationship(
        "QuizConfig", back_populates="quiz_flow", uselist=False
    )
    structure_groups = relationship(
        "StructureGroup", back_populates="quiz_flow"
    )


class FlowStructure(Base):
    """
    Represents the structural configuration of the quiz flow.
    Stores the dynamic page and content structure.

    Example: Contains page configurations with variables, images, and page-specific settings.
    """

    __tablename__ = "flow_structure"

    flow_structure_id = Column(Integer, primary_key=True, index=True)
    quiz_flow_id = Column(
        Integer,
        ForeignKey("quiz_flow.quiz_flow_id"),
        doc="Foreign key linking to the parent quiz flow.",
    )

    structure_data = Column(
        JSON,
        doc="""
        Stores the complex, nested structure of the quiz flow.
        Includes page configurations, variables, and dynamic content settings.
        Example structure might include page IDs, gender settings, 
        variable conditions, and page-specific attributes.
        """,
    )

    quiz_flow = relationship("QuizFlow", back_populates="structure")


class FlowStyle(Base):
    """
    Defines the visual styling and theming for the quiz flow.
    Includes color schemes, fonts, and UI element configurations.
    """

    __tablename__ = "flow_style"

    flow_style_id = Column(Integer, primary_key=True, index=True)
    quiz_flow_id = Column(Integer, ForeignKey("quiz_flow.quiz_flow_id"))

    # Color Configuration
    theme = Column(
        String(50), doc="Overall theme of the quiz flow (e.g., 'light')."
    )
    theme_primary_color = Column(
        String(20),
        doc="Primary color for the theme (e.g., '#A9448A' - a shade of pink).",
    )
    theme_accent_color = Column(
        String(20),
        doc="Accent color for the theme (e.g., '#3C8786' - a teal shade).",
    )
    content_primary_color = Column(
        String(20), doc="Primary text color (e.g., '#171717' - dark gray)."
    )
    content_secondary_color = Column(
        String(50), doc="Secondary text color with alpha transparency."
    )
    content_tertiary_color = Column(
        String(50), doc="Tertiary text color with alpha transparency."
    )

    # Typography and Branding
    font = Column(
        String(100), doc="Primary font used in the quiz flow (e.g., 'Gilroy')."
    )
    secondary_font = Column(
        String(100),
        doc="Secondary font for additional text elements (e.g., 'Inter').",
    )
    logo = Column(
        String(100),
        doc="Identifier or path for the logo used in the quiz flow.",
    )
    button_radius = Column(
        String(20),
        doc="Border radius for buttons (e.g., '24' for rounded buttons).",
    )

    quiz_flow = relationship("QuizFlow", back_populates="styles")


class FirstPageConfig(Base):
    """
    Represents the configuration for the first page of the quiz flow.
    Includes title, subtitle, and card configurations.
    """

    __tablename__ = "first_page_config"

    first_page_config_id = Column(Integer, primary_key=True, index=True)
    quiz_flow_id = Column(Integer, ForeignKey("quiz_flow.quiz_flow_id"))

    # First Page Configuration
    page_type = Column(
        String(50),
        doc="Type of the first page (e.g., 'generated', 'four_cards').",
    )
    title = Column(
        String(200),
        doc="Main title of the first page (e.g., 'CALISTHENICS WORKOUT PLAN').",
    )
    subtitle = Column(
        String(200),
        doc="Subtitle of the first page (e.g., 'BASED ON YOUR AGE').",
    )
    browser_tab_title = Column(
        String(200), doc="Title displayed in the browser tab."
    )

    # Card Configurations
    cards = relationship("FirstPageCard", back_populates="first_page")

    quiz_flow = relationship("QuizFlow", back_populates="first_page")


class FirstPageCard(Base):
    """
    Represents individual cards on the first page of the quiz flow.
    Stores card-specific details like images and footers.
    """

    __tablename__ = "first_page_card"

    first_page_card_id = Column(Integer, primary_key=True, index=True)
    first_page_config_id = Column(
        Integer, ForeignKey("first_page_config.first_page_config_id")
    )

    # Card Details
    card_index = Column(
        Integer, doc="Index or order of the card on the first page."
    )
    image = Column(String(100), doc="Image identifier or path for the card.")
    footer = Column(
        String(100), doc="Footer text for the card (e.g., 'Age: 18-29')."
    )

    first_page = relationship("FirstPageConfig", back_populates="cards")


class QuizConfig(Base):
    """
    Represents the basic configuration for the quiz.
    Stores initial quiz settings like name, gender, and activity level.
    """

    __tablename__ = "quiz_config"

    quiz_config_id = Column(Integer, primary_key=True, index=True)
    quiz_flow_id = Column(Integer, ForeignKey("quiz_flow.quiz_flow_id"))

    # Quiz Configuration
    name = Column(
        String(100),
        doc="Name associated with the quiz configuration (e.g., 'Friend').",
    )
    gender = Column(
        String(50), doc="Target gender for the quiz (e.g., 'female')."
    )
    activities = Column(
        String(50), doc="Initial activity level or type (e.g., '0')."
    )

    quiz_flow = relationship("QuizFlow", back_populates="quiz")


class StructureGroup(Base):
    """
    Represents groups within the quiz flow structure.
    Defines different sections or stages of the quiz.
    """

    __tablename__ = "structure_group"

    structure_group_id = Column(Integer, primary_key=True, index=True)
    quiz_flow_id = Column(Integer, ForeignKey("quiz_flow.quiz_flow_id"))

    # Structure Group Configuration
    group_id = Column(
        Integer, doc="Unique identifier for the structure group."
    )
    gender = Column(
        Integer, doc="Gender associated with the group (e.g., 0 for all)."
    )
    starts_from = Column(
        Integer, doc="Page or section number where this group starts."
    )
    name = Column(
        String(100),
        doc="Name of the structure group (e.g., 'My Profile', 'Activity').",
    )

    quiz_flow = relationship("QuizFlow", back_populates="structure_groups")
