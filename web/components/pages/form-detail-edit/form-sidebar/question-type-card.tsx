import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {cn} from "@/lib/utils";

interface QuestionTypeCardProps {
  title: string;
  description: string;
  onClick: () => void;
  disabled: boolean;
}

const QuestionTypeCard = ({title, description, onClick, disabled}: QuestionTypeCardProps) => {
  return (
    <Card
      className={cn(
        "hover:cursor-pointer h-full",
        disabled && "hover:cursor-not-allowed"
      )}
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export default QuestionTypeCard;