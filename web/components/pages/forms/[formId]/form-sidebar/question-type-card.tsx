import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {QuestionType} from "@/types/generated";

interface QuestionTypeCardProps {
  type: QuestionType;
  title: string;
  description: string;
  onClick: (
    type: QuestionType,
    title: string,
    description: string,
  ) => void;
}

const QuestionTypeCard = ({type, title, description, onClick}: QuestionTypeCardProps) => {
  return (
    <Card
      className="hover:cursor-pointer h-full"
      onClick={() => onClick(type, title, description)}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export default QuestionTypeCard;