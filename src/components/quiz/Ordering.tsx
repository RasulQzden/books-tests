import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { OrderingQuestion } from '../../types/question';
import { shuffleArray } from '../../utils/shuffleArray';

interface Props {
  question: OrderingQuestion;
  value: string[];
  onChange: (value: string[]) => void;
}

function SortableItem({ id, text, index }: { id: string; text: string; index: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 bg-surface border-2 border-border rounded-xl p-3 select-none ${
        isDragging ? 'opacity-50 shadow-lg z-50 border-primary-400' : ''
      }`}
    >
      <span className="w-8 h-8 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
        {index + 1}
      </span>
      <span className="flex-1 text-text text-sm">{text}</span>
      <div
        {...attributes}
        {...listeners}
        className="drag-handle w-8 h-8 rounded-lg bg-surface-secondary hover:bg-border flex items-center justify-center shrink-0 border border-border"
      >
        <svg className="w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
        </svg>
      </div>
    </div>
  );
}

export default function Ordering({ question, value, onChange }: Props) {
  const [items, setItems] = useState(value.length > 0 ? value : []);

  useEffect(() => {
    if (value.length === 0) {
      const shuffled = shuffleArray(question.items.map((i) => i.id));
      setItems(shuffled);
      onChange(shuffled);
    }
  }, [question.id]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = items.indexOf(active.id as string);
      const newIndex = items.indexOf(over.id as string);
      const newItems = arrayMove(items, oldIndex, newIndex);
      setItems(newItems);
      onChange(newItems);
    }
  };

  const getItemText = (id: string) => question.items.find((i) => i.id === id)?.text || '';

  return (
    <div className="space-y-2">
      <p className="text-sm text-text-muted mb-3">Перетащите элементы в правильном порядке</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {items.map((itemId, index) => (
            <SortableItem
              key={itemId}
              id={itemId}
              text={getItemText(itemId)}
              index={index}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}
