import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface PostCardProps {
  title: string;
  description: string;
  content: string;
  className?: string;
}

export const PostCard = ({title, description, content, className}: PostCardProps) => {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {content}
      </CardContent>
    </Card>
  );
}