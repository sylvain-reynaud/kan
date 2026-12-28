import type { BoardCard } from "../types";
import Card from "./Card";

interface CardPreviewProps {
  card: BoardCard;
  cardPrefix: string;
  defaultColour: string | null;
}

export default function CardPreview({
  card,
  cardPrefix,
  defaultColour,
}: CardPreviewProps) {
  return (
    <Card
      hasActions
      title={card.title}
      ticketNumber={
        card.cardNumber != null ? `${cardPrefix}-${card.cardNumber}` : null
      }
      labels={card.labels}
      members={card.members}
      summary={card.summary}
      checklists={card.checklists}
      description={card.description ?? null}
      comments={card.comments}
      attachments={card.attachments}
      dueDate={card.dueDate ?? null}
      claudeStartedAt={card.claudeStartedAt}
      defaultColour={defaultColour}
    />
  );
}
