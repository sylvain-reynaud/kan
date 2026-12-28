import Link from "next/link";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useRef } from "react";

import type { CardDragData } from "../dnd/types";
import type { BoardCard } from "../types";
import CardActionsButton from "./CardActionsButton";
import CardPreview from "./CardPreview";

interface SortableCardProps {
  card: BoardCard;
  listPublicId: string;
  cardPrefix: string;
  defaultColour: string | null;
  cardHref: string;
  canEditCard: boolean;
}

export default function SortableCard({
  card,
  listPublicId,
  cardPrefix,
  defaultColour,
  cardHref,
  canEditCard,
}: SortableCardProps) {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const isPlaceholder = card.publicId.startsWith("PLACEHOLDER");

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.publicId,
    data: { type: "CARD", listPublicId } satisfies CardDragData,
    disabled: !canEditCard || isPlaceholder,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="group/card relative mb-2">
      <Link
        data-board-draggable
        data-card-id={card.publicId}
        onClick={(e) => {
          if (isPlaceholder) e.preventDefault();
        }}
        href={cardHref}
        className={`flex flex-col ${
          isPlaceholder ? "pointer-events-none" : ""
        } ${
          canEditCard && !isPlaceholder && isDragging
            ? "cursor-grabbing"
            : "cursor-pointer"
        }`}
        ref={(node) => {
          linkRef.current = node;
          setActivatorNodeRef(node);
        }}
        {...attributes}
        {...listeners}
      >
        <CardPreview
          card={card}
          cardPrefix={cardPrefix}
          defaultColour={defaultColour}
        />
      </Link>
      {!isPlaceholder && (
        <CardActionsButton cardPublicId={card.publicId} cardRef={linkRef} />
      )}
    </div>
  );
}
